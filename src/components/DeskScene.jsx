import { useCallback, useEffect, useRef, useState } from 'react';
import { StickyNotesBoard } from './StickyNotesBoard';
import { LaptopStation } from './LaptopStation';
import { DesktopMonitor } from './DesktopMonitor';
import { DeskClock } from './DeskClock';
import { CoffeeMugOverlay } from './CoffeeMugOverlay';
import { HeadphonesOverlay } from './HeadphonesOverlay';
import { GuitarOverlay } from './GuitarOverlay';
import { DeskPropsOverlay } from './DeskPropsOverlay';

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

  const zoomedScreenRef = useRef(null);
  const activeZonesRef = useRef({
    laptop: { sensor: false, screen: false },
    monitor: { sensor: false, screen: false },
  });
  const dwellTimerRef = useRef(null);
  const leaveTimerRef = useRef(null);

  useEffect(() => {
    zoomedScreenRef.current = zoomedScreen;
  }, [zoomedScreen]);

  const clearTimers = useCallback(() => {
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
    clearTimers();
    activeZonesRef.current.laptop = { sensor: false, screen: false };
    activeZonesRef.current.monitor = { sensor: false, screen: false };
    setPeekingScreen(null);
    setZoomedScreen(null);
  }, [clearTimers]);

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
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dismissZoom]);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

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

    // Stage 2: Only zoom into center after intentional hover dwell
    if (dwellTimerRef.current) {
      window.clearTimeout(dwellTimerRef.current);
    }

    dwellTimerRef.current = window.setTimeout(() => {
      const latestZones = activeZonesRef.current[screenId];
      if (latestZones.screen || latestZones.sensor) {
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

    // Cancel pending dwell immediately so sweeping across never triggers zoom
    if (dwellTimerRef.current) {
      window.clearTimeout(dwellTimerRef.current);
      dwellTimerRef.current = null;
    }

    // Clear gentle hover pop immediately when moving off a resting screen
    setPeekingScreen((current) => (current === screenId ? null : current));

    // If currently zoomed, allow a short grace period before gliding back to the desk
    if (zoomedScreenRef.current === screenId) {
      if (leaveTimerRef.current) {
        window.clearTimeout(leaveTimerRef.current);
      }

      leaveTimerRef.current = window.setTimeout(() => {
        const latestZones = activeZonesRef.current[screenId];
        if (!latestZones.sensor && !latestZones.screen) {
          setZoomedScreen((current) => (current === screenId ? null : current));
        }
        leaveTimerRef.current = null;
      }, LEAVE_GRACE_MS);
    }
  }, []);

  const handleScreenActivate = useCallback((screenId) => {
    if (dwellTimerRef.current) {
      window.clearTimeout(dwellTimerRef.current);
      dwellTimerRef.current = null;
    }
    if (leaveTimerRef.current) {
      window.clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }

    activeZonesRef.current[screenId].screen = true;
    setPeekingScreen(null);
    setZoomedScreen(screenId);
  }, []);

  const getScreenMode = (screenId) => {
    if (zoomedScreen === screenId) return 'zoomed';
    if (peekingScreen === screenId) return 'peek';
    return 'rest';
  };

  return (
    <div className="desk-viewport" id="desk-portfolio-stage">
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
        <StickyNotesBoard />
        <LaptopStation
          viewMode={getScreenMode('laptop')}
          viewportMetrics={layout.viewportMetrics}
          onZoneEnter={handleScreenEnter}
          onZoneLeave={handleScreenLeave}
          onActivate={handleScreenActivate}
        />
        <DesktopMonitor
          viewMode={getScreenMode('monitor')}
          viewportMetrics={layout.viewportMetrics}
          onZoneEnter={handleScreenEnter}
          onZoneLeave={handleScreenLeave}
          onActivate={handleScreenActivate}
        />
        <DeskClock />
        <CoffeeMugOverlay />
        <DeskPropsOverlay />
        <GuitarOverlay />
      </div>

      {/* Cinematic subtle outer room vignette */}
      <div className="room-atmosphere-overlay" aria-hidden="true" />
    </div>
  );
}
