import React, { useRef, useState, useEffect } from 'react';

const Carousel = ({ children, className = '', style = {} }) => {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [itemsCount, setItemsCount] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      setItemsCount(scrollRef.current.children.length);
    }
  }, [children]);

  const handleScroll = () => {
    if (!scrollRef.current || !isMobile) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    
    // Calculate the index based on scroll position
    // Each item has a width of 85vw + gap. We can estimate based on scroll fraction.
    if (itemsCount === 0) return;
    
    const maxScroll = scrollWidth - clientWidth;
    if (maxScroll <= 0) {
      setActiveIndex(0);
      return;
    }
    
    let index = Math.round((scrollLeft / maxScroll) * (itemsCount - 1));
    // clamp just in case
    index = Math.max(0, Math.min(index, itemsCount - 1));
    setActiveIndex(index);
  };

  return (
    <div className="carousel-wrapper" style={{ ...style, position: 'relative' }}>
      <div 
        className={`grid-cards ${className}`} 
        ref={scrollRef} 
        onScroll={handleScroll}
      >
        {children}
      </div>
      
      {isMobile && itemsCount > 1 && (
        <div className="carousel-dots">
          {Array.from({ length: itemsCount }).map((_, i) => (
            <div 
              key={i} 
              className={`carousel-dot ${i === activeIndex ? 'active' : ''}`}
              onClick={() => {
                if (scrollRef.current) {
                  const item = scrollRef.current.children[i];
                  if (item) {
                    item.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
                  }
                }
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Carousel;
