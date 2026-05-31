import React from 'react';
import { 
  FileText, 
  Palette, 
  BookOpen, 
  Plus, 
  Trash2, 
  Sparkles, 
  FileCode, 
  FileImage 
} from 'lucide-react';

const FONTS_TITLE = [
  { name: 'Gothic (UnifrakturMaguntia)', value: 'UnifrakturMaguntia' },
  { name: 'Cinzel Decorative', value: 'Cinzel Decorative' },
  { name: 'Old Standard TT', value: 'Old Standard TT' },
];

const FONTS_BODY = [
  { name: 'Vintage Press (IM Fell English)', value: 'IM Fell English' },
  { name: 'Libre Baskerville', value: 'Libre Baskerville' },
  { name: 'Typewriter (Special Elite)', value: 'Special Elite' },
  { name: 'Old Standard TT', value: 'Old Standard TT' },
  { name: 'Fraunces Roman', value: 'Fraunces' }
];

const PAPER_COLORS = [
  { name: 'Aged Parchment', value: '#e8d9b5' },
  { name: 'Warm Sepia', value: '#dfcfa5' },
  { name: 'Ashen Grey', value: '#e2dfd5' },
  { name: 'Clean White', value: '#ffffff' }
];

const INK_COLORS = [
  { name: 'Charcoal Black', value: '#1a0f00' },
  { name: 'Prussian Blue', value: '#0a1c2a' },
  { name: 'Dark Sepia', value: '#2b1d0c' }
];

export const ControlPanel = ({
  // States
  name, setName,
  tagline, setTagline,
  date, setDate,
  headline, setHeadline,
  vol, setVol,
  landscapeCount, setLandscapeCount,
  portraitCount, setPortraitCount,
  squareCount, setSquareCount,
  topics, setTopics,
  paperColor, setPaperColor,
  inkColor, setInkColor,
  titleFont, setTitleFont,
  bodyFont, setBodyFont,
  
  // Actions
  onExportHTML,
  onExportPNG,
  onExportPDF
}) => {

  const addTopic = () => {
    if (topics.length >= 8) {
      alert("Maximum 8 topics allowed for Broad-sheet layout constraints.");
      return;
    }
    setTopics([...topics, { head: '', body: '', size: 'md' }]);
  };

  const removeTopic = (index) => {
    setTopics(topics.filter((_, idx) => idx !== index));
  };

  const updateTopic = (index, field, value) => {
    const nextTopics = topics.map((t, idx) => {
      if (idx === index) {
        return { ...t, [field]: value };
      }
      return t;
    });
    setTopics(nextTopics);
  };

  const totalImgs = landscapeCount + portraitCount + squareCount;

  return (
    <aside className="sidebar">
      {/* Sidebar Header */}
      <div className="sidebar-header">
        <h1>Broadsheet</h1>
        <p>Dynamic broadsheet generator & vintage layout designer</p>
      </div>

      <div className="sidebar-content">
        {/* Newspaper Identity Section */}
        <section>
          <h2 className="form-section-title">
            <FileText size={16} /> Newspaper Identity
          </h2>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="np-name-input">Title</label>
              <input 
                id="np-name-input"
                type="text" 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                placeholder="e.g. The Chronicle" 
              />
            </div>
            <div className="form-group">
              <label htmlFor="np-vol-input">Volume / Issue</label>
              <input 
                id="np-vol-input"
                type="text" 
                value={vol} 
                onChange={(e) => setVol(e.target.value)} 
                placeholder="e.g. VOL. I · No. 1" 
              />
            </div>
          </div>
          <div className="form-grid full">
            <div className="form-group">
              <label htmlFor="np-tagline-input">Tagline / Motto</label>
              <input 
                id="np-tagline-input"
                type="text" 
                value={tagline} 
                onChange={(e) => setTagline(e.target.value)} 
                placeholder="e.g. News of Distinction" 
              />
            </div>
            <div className="form-group" style={{ marginTop: '12px' }}>
              <label htmlFor="np-date-input">Publication Date</label>
              <input 
                id="np-date-input"
                type="text" 
                value={date} 
                onChange={(e) => setDate(e.target.value)} 
                placeholder="e.g. Monday, The First of January" 
              />
            </div>
            <div className="form-group" style={{ marginTop: '12px' }}>
              <label htmlFor="np-headline-input">Masthead Sub-Headline</label>
              <input 
                id="np-headline-input"
                type="text" 
                value={headline} 
                onChange={(e) => setHeadline(e.target.value)} 
                placeholder="e.g. Late City Edition Headline" 
              />
            </div>
          </div>
        </section>

        {/* Styling Customizer Section */}
        <section>
          <h2 className="form-section-title">
            <Palette size={16} /> Aesthetics & Styling
          </h2>
          
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="np-title-font-select">Title Font</label>
              <select 
                id="np-title-font-select"
                value={titleFont} 
                onChange={(e) => setTitleFont(e.target.value)}
              >
                {FONTS_TITLE.map(f => (
                  <option key={f.value} value={f.value}>{f.name}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="np-body-font-select">Body Font</label>
              <select 
                id="np-body-font-select"
                value={bodyFont} 
                onChange={(e) => setBodyFont(e.target.value)}
              >
                {FONTS_BODY.map(f => (
                  <option key={f.value} value={f.value}>{f.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-grid" style={{ marginTop: '12px' }}>
            <div className="form-group">
              <label htmlFor="np-paper-color-select">Paper Tint</label>
              <select 
                id="np-paper-color-select"
                value={paperColor} 
                onChange={(e) => setPaperColor(e.target.value)}
              >
                {PAPER_COLORS.map(c => (
                  <option key={c.value} value={c.value}>{c.name}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="np-ink-color-select">Ink Tone</label>
              <select 
                id="np-ink-color-select"
                value={inkColor} 
                onChange={(e) => setInkColor(e.target.value)}
              >
                {INK_COLORS.map(c => (
                  <option key={c.value} value={c.value}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Global Image Format Count Customizers */}
          <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span style={{ fontSize: '10px', color: 'var(--accent-gold)', letterSpacing: '1.5px', textTransform: 'uppercase', fontWeight: 'bold' }}>
              Image Shapes Pool (Total: {totalImgs})
            </span>
            <div className="form-group">
              <label htmlFor="np-landscape-count-input">Landscape Boxes ({landscapeCount})</label>
              <input 
                id="np-landscape-count-input"
                type="range" 
                min="0" 
                max="15" 
                value={landscapeCount} 
                onChange={(e) => setLandscapeCount(parseInt(e.target.value))} 
                style={{ accentColor: 'var(--accent-gold)' }}
              />
            </div>
            <div className="form-group">
              <label htmlFor="np-portrait-count-input">Portrait Boxes ({portraitCount})</label>
              <input 
                id="np-portrait-count-input"
                type="range" 
                min="0" 
                max="15" 
                value={portraitCount} 
                onChange={(e) => setPortraitCount(parseInt(e.target.value))} 
                style={{ accentColor: 'var(--accent-gold)' }}
              />
            </div>
            <div className="form-group">
              <label htmlFor="np-square-count-input">Square Boxes ({squareCount})</label>
              <input 
                id="np-square-count-input"
                type="range" 
                min="0" 
                max="15" 
                value={squareCount} 
                onChange={(e) => setSquareCount(parseInt(e.target.value))} 
                style={{ accentColor: 'var(--accent-gold)' }}
              />
            </div>
          </div>
        </section>

        {/* Articles Configuration Section */}
        <section>
          <h2 className="form-section-title">
            <BookOpen size={16} /> Articles & Stories
          </h2>

          <div className="articles-list">
            {topics.map((topic, index) => (
              <div key={index} className="article-item">
                <div className="article-item-header">
                  <span className="article-item-title">Article #{index + 1} {index === 0 && ' (Hero Slot)'}</span>
                  <button 
                    className="btn-danger-outline" 
                    onClick={() => removeTopic(index)}
                    title="Remove Article"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
                
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor={`article-headline-${index}`}>Headline</label>
                    <input 
                      id={`article-headline-${index}`}
                      type="text" 
                      value={topic.head} 
                      onChange={(e) => updateTopic(index, 'head', e.target.value)} 
                      placeholder="Article Headline" 
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor={`article-size-${index}`}>Size</label>
                    <select 
                      id={`article-size-${index}`}
                      value={topic.size} 
                      onChange={(e) => updateTopic(index, 'size', e.target.value)}
                    >
                      <option value="hero">Hero</option>
                      <option value="lg">Large</option>
                      <option value="md">Medium</option>
                      <option value="sm">Small</option>
                    </select>
                  </div>
                </div>

                <div className="form-group" style={{ marginTop: '8px' }}>
                  <label htmlFor={`article-body-${index}`}>Body Text (Leave empty for filler prose)</label>
                  <textarea 
                    id={`article-body-${index}`}
                    rows={2} 
                    value={topic.body} 
                    onChange={(e) => updateTopic(index, 'body', e.target.value)} 
                    placeholder="Enter custom content..." 
                  />
                </div>
              </div>
            ))}
          </div>

          <button className="btn-add" onClick={addTopic} style={{ marginTop: '16px' }}>
            <Plus size={14} style={{ marginRight: '4px' }} /> Add Article Story
          </button>
        </section>
      </div>

      {/* Control Panel Exporters Footer */}
      <div className="sidebar-footer">
        <button className="btn btn-primary" onClick={onExportPDF}>
          <Sparkles size={16} /> Save Broadsheet PDF
        </button>
        <div className="export-grid">
          <button className="btn btn-secondary" onClick={onExportPNG}>
            <FileImage size={14} /> Save PNG
          </button>
          <button className="btn btn-secondary" onClick={onExportHTML}>
            <FileCode size={14} /> Download HTML
          </button>
        </div>
      </div>
    </aside>
  );
};
