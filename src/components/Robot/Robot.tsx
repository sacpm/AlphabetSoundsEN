import './Robot.css';

interface RobotProps {
  isSpeaking: boolean;
}

export function Robot({ isSpeaking }: RobotProps) {
  return (
    <div className="robot-container">
      <div className={`reachy ${isSpeaking ? 'reachy--speaking' : ''}`}>
        {/* Antennas */}
        <div className="reachy__antennas">
          <div className="reachy__antenna reachy__antenna--left">
            <div className="reachy__antenna-ball" />
            <div className="reachy__antenna-stick" />
          </div>
          <div className="reachy__antenna reachy__antenna--right">
            <div className="reachy__antenna-ball" />
            <div className="reachy__antenna-stick" />
          </div>
        </div>

        {/* Head */}
        <div className="reachy__head">
          <div className="reachy__eyes">
            <div className="reachy__eye reachy__eye--left">
              <div className="reachy__eye-ring" />
              <div className="reachy__pupil" />
              <div className="reachy__eye-highlight" />
            </div>
            <div className="reachy__eye reachy__eye--right">
              <div className="reachy__eye-ring" />
              <div className="reachy__pupil" />
              <div className="reachy__eye-highlight" />
            </div>
          </div>
          <div className="reachy__mouth" />
        </div>

        {/* Body */}
        <div className="reachy__body">
          <div className="reachy__body-light" />
        </div>
      </div>

      {/* Speech bubble */}
      <div className={`speech-bubble ${isSpeaking ? 'speech-bubble--hidden' : ''}`}>
        Tap a letter, Walter!
      </div>
    </div>
  );
}
