import AnalogWindow from '../components/anlaogWindow';
import { useState } from 'react';
function IndexPage() {
  const [isOpen, setIsOpen] = useState(true);
  const [onMinimize, setOnMinimize] = useState(false);

  return (
    <>
      <div className="bg-theme-container h-[calc(100vh-252px)]">
        <AnalogWindow
          isOpen={isOpen}
          onMinimize={() => setOnMinimize(false)}
          onClose={() => setIsOpen(false)}
        />
      </div>
    </>
  );
}

export default IndexPage;
