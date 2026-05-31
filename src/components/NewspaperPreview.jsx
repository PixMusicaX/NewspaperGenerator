import React from 'react';

const FILLER = [
  "Our correspondent witnessed remarkable scenes as the event unfolded before a crowd of several thousand. Authorities praised the occasion as a resounding success, and further gatherings of this nature are anticipated in the coming months.",
  "The matter has attracted considerable attention from observers of discernment across the city. Those who attended report scenes of great animation and interest, with the principal participants acquitting themselves admirably throughout.",
  "Reports from the field confirm that the situation continues to develop with some rapidity. Experts consulted by this publication expressed measured optimism, though cautioned that further developments must be awaited before definitive conclusions may be drawn.",
  "A gathering of note took place this past week, drawing participants from all walks of life. The proceedings were conducted with great efficiency and the results are expected to bear fruit in due course.",
  "Our special correspondent writes that the affair exceeded all expectations set beforehand. The principal figures involved were received with considerable enthusiasm by those assembled, many of whom had travelled considerable distances to be present.",
  "Eyewitnesses have furnished us with the following account, which we reproduce here in condensed form for the edification of our readers. The particulars, as verified by multiple sources, are as follows.",
  "In related developments, civic leaders have convened an emergency session to address the rising tide of public interest. Initial statements suggest a consensus is forming, though details remain closely guarded by senior officials.",
  "A retrospective analysis reveals that similar conditions occurred nearly a century ago, during a period of comparable transformation. Scholars note the parallels with interest, suggesting history may indeed repeat itself.",
  "Local merchants report a substantial increase in patronage following the announcement, with many expressing hope that this trend will persist. Optimism runs high along the principal thoroughfares and commercial districts.",
  "A delegation of visitors from neighbouring counties arrived early yesterday morning to examine the mechanisms first-hand. Their impressions, according to close aides, were highly favourable and collaborative ventures are now under discussion.",
  "The technical challenges, though formidable, are being systematically resolved by the engineering committee. A spokesperson indicated that the primary hurdles have been overcome, clearing the path for the next phase of the enterprise.",
  "Spectators gathered along the esplanade were treated to a display of rare virtuosity as the exhibition reached its climax. Cheers erupted from the crowd, marking a fitting conclusion to a memorable chapter in our community's annals."
];

// Stable deterministic shuffle using a string seed
function seededShuffle(arr, seedString) {
  let seed = 0;
  for (let i = 0; i < seedString.length; i++) {
    seed = (seed << 5) - seed + seedString.charCodeAt(i);
    seed |= 0;
  }
  
  const shuffled = [...arr];
  let h = seed;
  const random = () => {
    let t = h += 0x6D2B79F5;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    const temp = shuffled[i];
    shuffled[i] = shuffled[j];
    shuffled[j] = temp;
  }
  return shuffled;
}

const ArticleBlock = ({ topic, imgNums, imgFormats, size, bodyFont }) => {
  const headClass = { hero: 'xl', lg: 'lg', md: 'md', sm: 'sm' }[size] || 'md';
  const isHero = size === 'hero';
  const isLg = size === 'lg';

  const myImgs = [...imgNums];
  const formats = imgFormats || [];

  // Filter images dynamically to fit inside the physical height constraints of the broadsheet
  // Total broadsheet inner column content height is ~810px (excluding margins and headline area)
  const visibleImages = [];
  let currentImagesHeight = 0;
  const maxImagesHeight = 560; // Leave at least 250px for text to guarantee layout balance

  myImgs.forEach((imgNum, idx) => {
    const format = formats[idx] || 'portrait';
    let imgHeight = 0;
    if (format === 'landscape') {
      imgHeight = 208; // 190px + margins
    } else if (format === 'portrait') {
      imgHeight = 165; // 200px tall floated height share
    } else {
      imgHeight = 120; // 150px tall floated height share
    }

    if (currentImagesHeight + imgHeight <= maxImagesHeight) {
      visibleImages.push({
        num: imgNum,
        format,
        float: visibleImages.filter(img => img.format !== 'landscape').length % 2 === 0 ? 'right' : 'left'
      });
      currentImagesHeight += imgHeight;
    }
  });

  // Calculate remaining height for text based on visible images
  const remainingHeightForText = Math.max(120, 810 - currentImagesHeight);
  // Each text line is ~16.7px high (11.5px font * 1.45 line height)
  const approximateLinesNeeded = Math.ceil(remainingHeightForText / 16.7);
  // Each paragraph runs ~5.5 lines, so compute required paragraphs count
  const targetParagraphsCount = Math.max(1, Math.min(8, Math.ceil(approximateLinesNeeded / 5.5)));

  // Construct text paragraphs
  let paragraphs = [];
  if (topic.body) {
    paragraphs = topic.body.split('\n').filter(p => p.trim() !== '');
  }

  // Backfill with filler text up to calculated threshold
  const neededFiller = targetParagraphsCount - paragraphs.length;
  if (neededFiller > 0) {
    const startIdx = imgNums[0] || 0;
    for (let idx = 0; idx < neededFiller; idx++) {
      paragraphs.push(FILLER[(startIdx + idx) % FILLER.length]);
    }
  }

  // Map visible images to paragraph indices
  const imageAssignments = [];
  visibleImages.forEach((img, idx) => {
    // Distribute images every 2 paragraphs
    let pIdx = idx * 2;
    if (pIdx >= paragraphs.length) {
      pIdx = paragraphs.length - 1;
    }
    imageAssignments.push({
      num: img.num,
      format: img.format,
      paragraphIndex: pIdx,
      float: img.float
    });
  });

  return (
    <>
      <div className={`np-article-head ${headClass}`}>{topic.head || 'Untitled'}</div>
      <div className="np-byline">By Our Correspondent</div>
      
      <div className="np-body-text" style={{ fontFamily: `'${bodyFont}', serif` }}>
        {paragraphs.map((paraText, pIdx) => {
          const imgsForPara = imageAssignments.filter(img => img.paragraphIndex === pIdx);
          const landscapeImgs = imgsForPara.filter(img => img.format === 'landscape');
          const floatedImgs = imgsForPara.filter(img => img.format !== 'landscape');
          
          const hasDropcap = pIdx === 0 && (isHero || isLg);

          return (
            <React.Fragment key={pIdx}>
              {/* Landscape blocks render full width before paragraph */}
              {landscapeImgs.map((img, lIdx) => (
                <div 
                  key={`land-${lIdx}`} 
                  className="np-img-box landscape" 
                  style={{ width: '100%', height: '190px', marginBottom: '8px', marginTop: '4px' }}
                >
                  <div className="np-img-box-num">{String(img.num).padStart(2, '0')}</div>
                  <div className="np-img-box-label">Landscape Box</div>
                </div>
              ))}

              <p className={hasDropcap ? 'dropcap' : ''} style={{ position: 'relative' }}>
                {/* Floated portrait or square images render inside paragraph tag */}
                {floatedImgs.map((img, fIdx) => {
                  const isSquare = img.format === 'square';
                  const width = isSquare ? '150px' : '140px';
                  const height = isSquare ? '150px' : '200px';
                  const label = isSquare ? 'Square' : 'Portrait';

                  return (
                    <span 
                      key={`float-${fIdx}`}
                      className={`np-img-box ${img.format}`}
                      style={{
                        float: img.float,
                        width,
                        height,
                        marginRight: img.float === 'left' ? '14px' : '0px',
                        marginLeft: img.float === 'right' ? '14px' : '0px',
                        marginBottom: '6px',
                        marginTop: '2px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <span className="np-img-box-num">{String(img.num).padStart(2, '0')}</span>
                      <span className="np-img-box-label" style={{ fontSize: '8px', letterSpacing: '1px' }}>
                        {label}
                      </span>
                    </span>
                  );
                })}
                {paraText}
              </p>
            </React.Fragment>
          );
        })}
      </div>
    </>
  );
};

export const NewspaperPreview = ({
  name,
  tagline,
  date,
  headline,
  vol,
  landscapeCount,
  portraitCount,
  squareCount,
  topics,
  paperColor,
  inkColor,
  titleFont,
  bodyFont,
  zoom
}) => {
  const imgCount = landscapeCount + portraitCount + squareCount;
  let imgNum = 1;
  const numCols = Math.min(Math.max(topics.length, 3), 6);
  
  // Calculate allocations per topic
  const imgsPerTopic = [];
  let assigned = 0;
  topics.forEach((t, i) => {
    const isHero = t.size === 'hero' || i === 0;
    const base = isHero ? 3 : t.size === 'lg' ? 2 : 1;
    imgsPerTopic.push(base);
    assigned += base;
  });
  
  let remaining = imgCount - assigned;
  let ri = 0;
  while (remaining > 0) {
    imgsPerTopic[ri % topics.length]++;
    remaining--;
    ri++;
  }

  // Create formats pool and shuffle deterministically
  const formatPool = [
    ...Array(landscapeCount).fill('landscape'),
    ...Array(portraitCount).fill('portrait'),
    ...Array(squareCount).fill('square')
  ];
  
  const shuffleSeed = `${name}-${date}-${landscapeCount}-${portraitCount}-${squareCount}`;
  const shuffledFormats = seededShuffle(formatPool, shuffleSeed);
  
  const tickerItems = topics.map(t => t.head || 'Untitled').join(' · ');

  const scale = zoom / 100;
  const wrapperStyle = {
    width: `${Math.round(1920 * scale)}px`,
    height: `${Math.round(1080 * scale)}px`,
  };

  const newspaperStyle = {
    transform: `scale(${scale})`,
    backgroundColor: paperColor,
    color: inkColor,
    '--paper-color': paperColor,
    '--ink-default': inkColor,
    '--ink-secondary': inkColor,
    '--ink-muted': inkColor,
    '--rule-color': inkColor,
  };

  const titleStyle = {
    fontFamily: `'${titleFont}', cursive`
  };

  const bodyFontStyle = {
    fontFamily: `'${bodyFont}', serif`
  };

  const cols = [];
  let poolIdx = 0;
  
  topics.forEach((topic, i) => {
    const myImgs = [];
    const myFormats = [];
    const topicImgCount = imgsPerTopic[i] || 0;
    
    for (let k = 0; k < topicImgCount; k++) {
      myImgs.push(imgNum++);
      myFormats.push(shuffledFormats[poolIdx++] || 'portrait');
    }
    
    const size = i === 0 ? (topic.size === 'hero' ? 'hero' : topic.size) : topic.size;
    cols.push(
      <ArticleBlock
        key={i}
        topic={topic}
        imgNums={myImgs}
        imgFormats={myFormats}
        size={size}
        bodyFont={bodyFont}
      />
    );
  });

  while (cols.length < numCols) {
    cols.push(
      <div key={`ad-${cols.length}`} className="np-ad-box">
        <div className="np-ad-title" style={titleStyle}>Notices</div>
        <div className="np-ad-body" style={bodyFontStyle}>
          Subscriptions taken at the office · Annual rate: 12 shillings · Enquire within
        </div>
      </div>
    );
  }

  return (
    <div className="newspaper-wrapper" style={wrapperStyle}>
      <div id="newspaper-root" className="newspaper" style={newspaperStyle}>
        <div className="np-vignette"></div>
        <div className="np-masthead">
          <div className="np-masthead-meta" style={bodyFontStyle}>
            <span>{vol}</span>
            <span style={{ fontSize: '9px', letterSpacing: '3px' }}>✦ &nbsp; ✦ &nbsp; ✦</span>
            <span>ESTABLISHED 1926 · PRICE: ONE RUPEE</span>
          </div>
          <hr />
          <div className="np-title" style={titleStyle}>{name}</div>
          <div className="np-tagline" style={bodyFontStyle}>{tagline}</div>
          <hr />
          <div className="np-masthead-meta" style={bodyFontStyle}>
            <span>{date}</span>
            <span style={{ fontSize: '9.5px', fontStyle: 'italic', fontFamily: `'${bodyFont}', serif` }}>
              "{headline}"
            </span>
            <span>SALT LAKE EDITION</span>
          </div>
        </div>
        
        <div className="np-ticker" style={bodyFontStyle}>
          ✦ &nbsp; {tickerItems} &nbsp; ✦ &nbsp; Read All About It &nbsp; ✦
        </div>

        <div className="np-body">
          {cols.map((colContent, idx) => (
            <React.Fragment key={idx}>
              {idx > 0 && <div className="np-col-rule"></div>}
              <div className="np-col">
                {colContent}
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};
