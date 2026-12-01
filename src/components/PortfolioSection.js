import React, { useState } from 'react';
import './PortfolioSection.css';
import { Element } from 'react-scroll';
import { useNavigate } from 'react-router-dom';

const images = [
  { id: 1, src: '/images/Twenty26/Portfolio-04.jpg', alt: 'Photo 1' },
  { id: 2, src: '/images/Twenty26/Portfolio-01.jpg', alt: 'Photo 2' },
  { id: 3, src: '/images/portfolio/photo3.jpg', alt: 'Photo 3' },
  { id: 4, src: '/images/portfolio/photo4.jpg', alt: 'Photo 4' },
  { id: 5, src: '/images/Twenty26/beauty-queen.jpg', alt: 'Photo 5' },
  { id: 6, src: '/images/Twenty26/editorial-beauty.jpg', alt: 'Photo 6' },
  { id: 7, src: '/images/Twenty26/Portfolio-05.jpg', alt: 'Photo 7' },
  { id: 8, src: '/images/Twenty26/face-card-01.jpg', alt: 'Photo 8' },
  { id: 9, src: '/images/Twenty26/Portfolio-06v2.jpg', alt: 'Photo 9' },
  { id: 10, src: '/images/portfolio/photo10.jpg', alt: 'Photo 10' },
];

const PortfolioSection = () => {
  const [popupImg, setPopupImg] = useState(null);
  const navigate = useNavigate();

  return (
    <Element name='portfolio'>
      <section className="portfolio-section">
        <h2 className="portfolio-title">Portfolio</h2>
        <div className="portfolio-grid">
          {images.map((img, index) => (
            <div className={`portfolio-item item-${index + 1}`} key={img.id}>
              <img
                src={img.src}
                alt={img.alt}
                className="portfolio-img"
                onClick={() => setPopupImg(img.src)}
              />
            </div>
          ))}
        </div>

        {/* Buttons stacked for mobile by default */}
        <div className="portfolio-actions">
          <button
            className="view-more-btn"
            onClick={() => navigate('/portfolio')}
            aria-label="View more photos in my portfolio"
          >
            View More
          </button>

          <button
            className="view-more-btn secondary"
            onClick={() => navigate('/videos')}
            aria-label="Watch behind the scene videos"
          >
            Watch Behind the Scene
          </button>
        </div>

        {popupImg && (
          <div className="popup-overlay" onClick={() => setPopupImg(null)}>
            <img src={popupImg} alt="Enlarged" className="popup-img" />
          </div>
        )}
      </section>
    </Element>
  );
};

export default PortfolioSection;

