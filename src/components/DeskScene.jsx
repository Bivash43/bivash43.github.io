import { useCallback, useEffect, useRef, useState } from 'react';
import { StickyNotesBoard } from './StickyNotesBoard';
import { LaptopStation } from './LaptopStation';
import { DesktopMonitor } from './DesktopMonitor';
import { DeskClock } from './DeskClock';
import { CoffeeMugOverlay } from './CoffeeMugOverlay';
import { HeadphonesOverlay } from './HeadphonesOverlay';
import { GuitarOverlay } from './GuitarOverlay';
import { DeskPropsOverlay } from './DeskPropsOverlay';
import {
  EDUCATION_ENTRIES,
  EXPERIENCE_ROLES,
  PROFILE,
  PROJECTS,
} from '../data/portfolioData';

const STAGE_WIDTH = 1024;
const STAGE_HEIGHT = 768;
const FOCAL_Y = 336;
const MIN_VISIBLE_PHOTO_HEIGHT = 576;
const DWELL_ZOOM_MS = 800;
const LEAVE_GRACE_MS = 140;

function computeStageTransform() {
  if (typeof window === 'undefined') {
    return {
      scale: 1,
      scaledW: STAGE_WIDTH,
      scaledH: STAGE_HEIGHT,
      offsetX: 0,
      offsetY: 0,
      viewportMetrics: {
        visibleWidth: STAGE_WIDTH,
        visibleHeight: STAGE_HEIGHT,
        centerX: STAGE_WIDTH / 2,
        centerY: FOCAL_Y,
      },
    };
  }

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const viewportAspect = vw / vh;
  const photoAspect = STAGE_WIDTH / STAGE_HEIGHT;

  let scale;
  if (viewportAspect < photoAspect) {
    // Narrower than 4:3: fit full width so laptop & guitar never clip horizontally
    scale = vw / STAGE_WIDTH;
  } else {
    // 4:3, 3:2, 16:10, 16:9: true full-bleed cover, capped on ultrawide to keep sticky notes & keyboard in frame
    scale = Math.min(vw / STAGE_WIDTH, vh / MIN_VISIBLE_PHOTO_HEIGHT);
  }

  const scaledW = STAGE_WIDTH * scale;
  const scaledH = STAGE_HEIGHT * scale;

  const offsetX = (vw - scaledW) / 2;

  let offsetY;
  if (scaledH <= vh) {
    offsetY = (vh - scaledH) / 2;
  } else {
    // Anchor around the desk's vertical focal center (screens + wall notes + keyboard)
    const desiredOffsetY = vh / 2 - FOCAL_Y * scale;
    const minOffsetY = vh - scaledH;
    offsetY = Math.max(minOffsetY, Math.min(0, desiredOffsetY));
  }

  // Visible viewport expressed in native 1024x768 stage coordinates
  const visibleWidth = vw / scale;
  const visibleHeight = vh / scale;
  const centerX = (vw / 2 - offsetX) / scale;
  const centerY = (vh / 2 - offsetY) / scale;

  return {
    scale,
    scaledW,
    scaledH,
    offsetX,
    offsetY,
    viewportMetrics: {
      visibleWidth,
      visibleHeight,
      centerX,
      centerY,
    },
  };
}

export function DeskScene() {
  const [layout, setLayout] = useState(computeStageTransform);
  const [peekingScreen, setPeekingScreen] = useState(null);
  const [zoomedScreen, setZoomedScreen] = useState(null);
  const [pinnedZoomScreen, setPinnedZoomScreen] = useState(null);
  const [calibrationMode, setCalibrationMode] = useState(false);

  // Dual-screen Master-Detail Navigation State
  const [activeSection, setActiveSection] = useState('home');
  const [selectedExperienceId, setSelectedExperienceId] = useState(
    EXPERIENCE_ROLES[0].id
  );
  const [projectFilter, setProjectFilter] = useState('All');
  const [selectedProjectId, setSelectedProjectId] = useState(PROJECTS[0].id);
  const [selectedEducationId, setSelectedEducationId] = useState(
    EDUCATION_ENTRIES[0].id
  );
  const [copiedEmail, setCopiedEmail] = useState(false);

  const zoomedScreenRef = useRef(null);
  const pinnedZoomRef = useRef(null);
  const activeZonesRef = useRef({
    laptop: { sensor: false, screen: false },
    monitor: { sensor: false, screen: false },
  });
  const dwellTimerRef = useRef(null);
  const leaveTimerRef = useRef(null);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    zoomedScreenRef.current = zoomedScreen;
  }, [zoomedScreen]);

  useEffect(() => {
    pinnedZoomRef.current = pinnedZoomScreen;
  }, [pinnedZoomScreen]);

  const clearHoverTimers = useCallback(() => {
    if (dwellTimerRef.current) {
      window.clearTimeout(dwellTimerRef.current);
      dwellTimerRef.current = null;
    }
    if (leaveTimerRef.current) {
      window.clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
  }, []);

  const dismissZoom = useCallback(() => {
    clearHoverTimers();
    activeZonesRef.current.laptop = { sensor: false, screen: false };
    activeZonesRef.current.monitor = { sensor: false, screen: false };
    zoomedScreenRef.current = null;
    pinnedZoomRef.current = null;
    setPeekingScreen(null);
    setZoomedScreen(null);
    setPinnedZoomScreen(null);
  }, [clearHoverTimers]);

  useEffect(() => {
    const handleResize = () => {
      setLayout(computeStageTransform());
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        dismissZoom();
        return;
      }

      const tag = event.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      // Preserve D-key calibration HUD toggle
      if (event.key === 'd' || event.key === 'D') {
        setCalibrationMode((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dismissZoom]);

  useEffect(() => {
    return () => {
      clearHoverTimers();
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, [clearHoverTimers]);

  const handleScreenEnter = useCallback((screenId, zone) => {
    if (leaveTimerRef.current) {
      window.clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }

    activeZonesRef.current[screenId][zone] = true;

    // If this screen is already zoomed, keep it open without restarting dwell
    if (zoomedScreenRef.current === screenId) {
      return;
    }

    // Do not steal focus while another screen is actively zoomed
    if (zoomedScreenRef.current && zoomedScreenRef.current !== screenId) {
      return;
    }

    // Stage 1: Immediate gentle hover pop so the screen feels interactable
    setPeekingScreen(screenId);

    // Stage 2: Smoothly glide to center after intentional hover dwell
    if (dwellTimerRef.current) {
      window.clearTimeout(dwellTimerRef.current);
    }

    dwellTimerRef.current = window.setTimeout(() => {
      const latestZones = activeZonesRef.current[screenId];
      if (latestZones.screen || latestZones.sensor) {
        zoomedScreenRef.current = screenId;
        setZoomedScreen(screenId);
        setPeekingScreen(null);
      }
      dwellTimerRef.current = null;
    }, DWELL_ZOOM_MS);
  }, []);

  const handleScreenLeave = useCallback((screenId, zone) => {
    activeZonesRef.current[screenId][zone] = false;

    const zones = activeZonesRef.current[screenId];
    if (zones.sensor || zones.screen) {
      return;
    }

    // Cancel pending dwell immediately so quick cursor sweeps never trigger zoom
    if (dwellTimerRef.current) {
      window.clearTimeout(dwellTimerRef.current);
      dwellTimerRef.current = null;
    }

    setPeekingScreen((current) => (current === screenId ? null : current));

    // If zoomed via hover dwell (not pinned by Focus button), glide back smoothly on leave
    if (
      zoomedScreenRef.current === screenId &&
      pinnedZoomRef.current !== screenId
    ) {
      if (leaveTimerRef.current) {
        window.clearTimeout(leaveTimerRef.current);
      }

      leaveTimerRef.current = window.setTimeout(() => {
        const latestZones = activeZonesRef.current[screenId];
        if (
          !latestZones.sensor &&
          !latestZones.screen &&
          pinnedZoomRef.current !== screenId
        ) {
          if (zoomedScreenRef.current === screenId) {
            zoomedScreenRef.current = null;
          }
          setZoomedScreen((current) => (current === screenId ? null : current));
        }
        leaveTimerRef.current = null;
      }, LEAVE_GRACE_MS);
    }
  }, []);

  const handleToggleZoom = useCallback(
    (screenId) => {
      clearHoverTimers();
      setPeekingScreen(null);

      if (zoomedScreenRef.current === screenId) {
        activeZonesRef.current[screenId] = { sensor: false, screen: false };
        zoomedScreenRef.current = null;
        pinnedZoomRef.current = null;
        setZoomedScreen(null);
        setPinnedZoomScreen(null);
      } else {
        activeZonesRef.current[screenId].screen = true;
        zoomedScreenRef.current = screenId;
        pinnedZoomRef.current = screenId;
        setZoomedScreen(screenId);
        setPinnedZoomScreen(screenId);
      }
    },
    [clearHoverTimers]
  );

  const handleSelectSection = useCallback((sectionId) => {
    setActiveSection(sectionId);
  }, []);

  const handleGoHome = useCallback(() => {
    setActiveSection('home');
  }, []);

  const handleSelectProjectFilter = useCallback((filter) => {
    setProjectFilter(filter);
    const matching =
      filter === 'All'
        ? PROJECTS
        : PROJECTS.filter((p) => p.categories.includes(filter));
    if (matching.length > 0) {
      setSelectedProjectId((current) =>
        matching.some((p) => p.id === current) ? current : matching[0].id
      );
    }
  }, []);

  const handleSelectFocusNote = useCallback((note) => {
    setActiveSection(note.targetSection);
    if (note.targetSection === 'projects' && note.targetItemId) {
      setProjectFilter('All');
      setSelectedProjectId(note.targetItemId);
    } else if (note.targetSection === 'education' && note.targetItemId) {
      setSelectedEducationId(note.targetItemId);
    }
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
      } else {
        const temp = document.createElement('textarea');
        temp.value = PROFILE.email;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
    } catch {
      // Fallback gracefully if clipboard permission is restricted
    }

    setCopiedEmail(true);
    if (copyTimerRef.current) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedEmail(false);
      copyTimerRef.current = null;
    }, 2200);
  }, []);

  const getScreenMode = (screenId) => {
    if (zoomedScreen === screenId) return 'zoomed';
    if (peekingScreen === screenId) return 'peek';
    return 'rest';
  };

  return (
    <div
      className={`desk-viewport ${
        calibrationMode ? 'desk-viewport--calibration' : ''
      }`}
      id="desk-portfolio-stage"
    >
      {/* Native-resolution full-bleed desk photo (sized directly in viewport pixels to avoid CSS scale blur) */}
      <div
        className="desk-photo-layer"
        style={{
          left: `${layout.offsetX}px`,
          top: `${layout.offsetY}px`,
          width: `${layout.scaledW}px`,
          height: `${layout.scaledH}px`,
        }}
      >
        <img
          src="/IMG_3005.jpg?v=5"
          alt="Bivash Thapa Magar's developer desk setup with laptop, desktop monitor, mechanical keyboard, coffee mug, headphones, and PRS electric guitar"
          className="desk-photo"
          draggable="false"
        />
        <div className="desk-photo-grade" aria-hidden="true" />
      </div>

      <div
        className="desk-stage"
        style={{
          transform: `translate3d(${layout.offsetX}px, ${layout.offsetY}px, 0) scale(${layout.scale})`,
        }}
      >
        {/* Subtle screen spill cohesion over photo */}
        <div className="screen-ambient-glow screen-ambient-glow--monitor" aria-hidden="true" />
        <div className="screen-ambient-glow screen-ambient-glow--laptop" aria-hidden="true" />

        {/* Soft focus dim layer when inspecting an enlarged screen */}
        <div
          className={`screen-focus-backdrop ${
            zoomedScreen ? 'screen-focus-backdrop--visible' : ''
          }`}
          aria-hidden="true"
          onClick={dismissZoom}
        />

        {/* Interactive Perspective-Aligned Overlays */}
        <HeadphonesOverlay />
        <StickyNotesBoard
          activeSection={activeSection}
          selectedProjectId={selectedProjectId}
          selectedEducationId={selectedEducationId}
          onSelectSection={handleSelectSection}
          onSelectFocusNote={handleSelectFocusNote}
        />
        <LaptopStation
          viewMode={getScreenMode('laptop')}
          viewportMetrics={layout.viewportMetrics}
          activeSection={activeSection}
          selectedExperienceId={selectedExperienceId}
          selectedProjectId={selectedProjectId}
          selectedEducationId={selectedEducationId}
          onSelectSection={handleSelectSection}
          onZoneEnter={handleScreenEnter}
          onZoneLeave={handleScreenLeave}
          onToggleZoom={() => handleToggleZoom('laptop')}
        />
        <DesktopMonitor
          viewMode={getScreenMode('monitor')}
          viewportMetrics={layout.viewportMetrics}
          activeSection={activeSection}
          selectedExperienceId={selectedExperienceId}
          projectFilter={projectFilter}
          selectedProjectId={selectedProjectId}
          selectedEducationId={selectedEducationId}
          copiedEmail={copiedEmail}
          onGoHome={handleGoHome}
          onSelectExperience={setSelectedExperienceId}
          onSelectProjectFilter={handleSelectProjectFilter}
          onSelectProject={setSelectedProjectId}
          onSelectEducation={setSelectedEducationId}
          onCopyEmail={handleCopyEmail}
          onZoneEnter={handleScreenEnter}
          onZoneLeave={handleScreenLeave}
          onToggleZoom={() => handleToggleZoom('monitor')}
        />
        <DeskClock />
        <CoffeeMugOverlay />
        <DeskPropsOverlay />
        <GuitarOverlay />
      </div>

      {/* Optional D-key calibration HUD */}
      {calibrationMode && (
        <div className="calibration-hud" role="status">
          <span>CALIBRATION MODE (D to exit)</span>
          <span>
            scale={layout.scale.toFixed(3)} &bull; offset=({Math.round(layout.offsetX)},{' '}
            {Math.round(layout.offsetY)}) &bull; tab={activeSection}
          </span>
        </div>
      )}

      {/* Cinematic subtle outer room vignette */}
      <div className="room-atmosphere-overlay" aria-hidden="true" />
    </div>
  );
}
