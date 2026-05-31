import React, { useState } from 'react';
import { ControlPanel } from './components/ControlPanel';
import { NewspaperPreview } from './components/NewspaperPreview';
import { downloadAsHTML, downloadAsPNG, downloadAsPDF } from './utils/export';
import { ZoomIn, ZoomOut } from 'lucide-react';

const INITIAL_TOPICS = [
  { head: 'Fireworks Spectacular', body: '', size: 'hero' },
  { head: 'The Perfect Omelette', body: '', size: 'md' },
  { head: 'Midsummer Graduation', body: '', size: 'md' },
  { head: 'Catching Pokémon', body: '', size: 'lg' },
  { head: 'Siberian Tigers', body: '', size: 'sm' },
  { head: 'Neapolitan Pizza', body: '', size: 'sm' },
];

function App() {
  // Broadsheet identity state
  const [name, setName] = useState('The January Chronicle');
  const [tagline, setTagline] = useState('News of Distinction · Printed for the Discerning Reader');
  const [date, setDate] = useState('Monday, The First of January');
  const [headline, setHeadline] = useState('January');
  const [vol, setVol] = useState('VOL. MCMXXV · No. 1');
  const [topics, setTopics] = useState(INITIAL_TOPICS);

  // Global Image count states
  const [landscapeCount, setLandscapeCount] = useState(5);
  const [portraitCount, setPortraitCount] = useState(8);
  const [squareCount, setSquareCount] = useState(7);

  // Styling state
  const [paperColor, setPaperColor] = useState('#e8d9b5');
  const [inkColor, setInkColor] = useState('#1a0f00');
  const [titleFont, setTitleFont] = useState('UnifrakturMaguntia');
  const [bodyFont, setBodyFont] = useState('IM Fell English');

  // Preview zoom factor
  const [zoom, setZoom] = useState(55);

  const imgCount = landscapeCount + portraitCount + squareCount;

  const handleExportHTML = () => {
    downloadAsHTML('newspaper-root', name, paperColor, inkColor, titleFont, bodyFont);
  };

  const handleExportPNG = () => {
    downloadAsPNG('newspaper-root', name);
  };

  const handleExportPDF = () => {
    downloadAsPDF('newspaper-root', name);
  };

  return (
    <div className="app-container">
      {/* Configuration Control Panel Panel */}
      <ControlPanel
        name={name}
        setName={setName}
        tagline={tagline}
        setTagline={setTagline}
        date={date}
        setDate={setDate}
        headline={headline}
        setHeadline={setHeadline}
        vol={vol}
        setVol={setVol}
        landscapeCount={landscapeCount}
        setLandscapeCount={setLandscapeCount}
        portraitCount={portraitCount}
        setPortraitCount={setPortraitCount}
        squareCount={squareCount}
        setSquareCount={setSquareCount}
        topics={topics}
        setTopics={setTopics}
        paperColor={paperColor}
        setPaperColor={setPaperColor}
        inkColor={inkColor}
        setInkColor={setInkColor}
        titleFont={titleFont}
        setTitleFont={setTitleFont}
        bodyFont={bodyFont}
        setBodyFont={setBodyFont}
        onExportHTML={handleExportHTML}
        onExportPNG={handleExportPNG}
        onExportPDF={handleExportPDF}
      />

      {/* Broadsheet Rendering Workspace */}
      <main className="preview-area">
        <div className="preview-toolbar">
          <div className="zoom-controls">
            <ZoomOut size={14} />
            <input 
              type="range" 
              min="20" 
              max="100" 
              value={zoom} 
              onChange={(e) => setZoom(parseInt(e.target.value))} 
              title="Zoom preview"
            />
            <ZoomIn size={14} />
            <span>{zoom}%</span>
          </div>

          <div className="preview-status">
            {imgCount} slots ({landscapeCount}L, {portraitCount}P, {squareCount}S) across {topics.length} columns
          </div>
        </div>

        <NewspaperPreview
          name={name}
          tagline={tagline}
          date={date}
          headline={headline}
          vol={vol}
          landscapeCount={landscapeCount}
          portraitCount={portraitCount}
          squareCount={squareCount}
          topics={topics}
          paperColor={paperColor}
          inkColor={inkColor}
          titleFont={titleFont}
          bodyFont={bodyFont}
          zoom={zoom}
        />
      </main>
    </div>
  );
}

export default App;
