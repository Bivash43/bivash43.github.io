import { useEffect, useState } from 'react';
import { RoomBackdrop } from './RoomBackdrop';
import { WallHeadphones } from './WallHeadphones';
import { StickyNotesBoard } from './StickyNotesBoard';
import { LaptopStation } from './LaptopStation';
import { DesktopMonitor } from './DesktopMonitor';
import { DeskClock } from './DeskClock';
import { MechanicalKeyboard } from './MechanicalKeyboard';
import { WirelessMouse } from './WirelessMouse';
import { CoffeeMug } from './CoffeeMug';
import { PRSGuitar } from './PRSGuitar';

const STAGE_WIDTH = 1600;
const STAGE_HEIGHT = 900;

function computeStageScale() {
  if (typeof window === 'undefined') return 1;
  return Math.min(
    window.innerWidth / STAGE_WIDTH,
    window.innerHeight / STAGE_HEIGHT
  );
}

export function DeskScene() {
  const [scale, setScale] = useState(computeStageScale);

  useEffect(() => {
    const handleResize = () => {
      setScale(computeStageScale());
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="room-viewport" id="desk-portfolio-stage">
      <div
        className="desk-stage-scaler"
        style={{ transform: `scale(${scale})` }}
      >
        <div className="desk-stage">
          <RoomBackdrop />
          <WallHeadphones />
          <StickyNotesBoard />
          <LaptopStation />
          <DesktopMonitor />
          <DeskClock />
          <CoffeeMug />
          <MechanicalKeyboard />
          <WirelessMouse />
          <PRSGuitar />
        </div>
      </div>

      {/* Soft cinematic room vignette */}
      <div className="room-atmosphere-overlay" aria-hidden="true" />
    </div>
  );
}
