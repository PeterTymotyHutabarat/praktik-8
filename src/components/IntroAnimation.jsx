import { useEffect, useState } from 'react';

function IntroAnimation({ onComplete }) {
  // Step 0: Steve enter
  // Step 1: Mining animation
  // Step 2: Screen crack + particles
  // Step 3: Anim complete

  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 1000), // mulai mining after 1s
      setTimeout(() => setStep(2), 3000), // mulai crack after 3s
      setTimeout(() => setStep(3), 4500), // fade out start
      setTimeout(() => onComplete(), 5000), // end at 5s
    ];

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className={`intro-animation${step === 3 ? ' fade-out' : ''}`}>
      <div className={`steve${step >= 1 ? ' mining' : ''}`}>
        <div className="steve-body"></div>
        <div className="steve-arm left"></div>
        <div className="steve-arm right"></div>
        <div className="pickaxe"></div>
      </div>

      {step >= 2 && <div className="mining-effect"></div>}
      {step >= 2 && <div className="screen-crack"></div>}
      {step >= 2 && <div className="particles"></div>}
    </div>
  );
}

export default IntroAnimation;