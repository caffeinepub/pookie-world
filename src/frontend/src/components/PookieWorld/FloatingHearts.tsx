import { useEffect, useRef } from 'react';

interface Heart {
  id: number;
  left: number;
  size: number;
  duration: number;
  opacity: number;
  delay: number;
}

export default function FloatingHearts() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heartsRef = useRef<Heart[]>([]);
  const nextIdRef = useRef(0);

  useEffect(() => {
    // Generate initial hearts
    const initialHearts: Heart[] = [];
    for (let i = 0; i < 20; i++) {
      initialHearts.push({
        id: nextIdRef.current++,
        left: Math.random() * 100,
        size: 8 + Math.random() * 8, // 8-16px
        duration: 8 + Math.random() * 6, // 8-14s
        opacity: 0.5 + Math.random() * 0.3, // 0.5-0.8
        delay: Math.random() * 8, // 0-8s stagger
      });
    }
    heartsRef.current = initialHearts;

    // Add new hearts periodically
    const interval = setInterval(() => {
      if (heartsRef.current.length < 30) {
        heartsRef.current.push({
          id: nextIdRef.current++,
          left: Math.random() * 100,
          size: 8 + Math.random() * 8,
          duration: 8 + Math.random() * 6,
          opacity: 0.5 + Math.random() * 0.3,
          delay: 0,
        });
        // Force re-render
        if (containerRef.current) {
          containerRef.current.setAttribute('data-update', String(Date.now()));
        }
      }
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hearts" ref={containerRef}>
      {heartsRef.current.map((heart) => (
        <div
          key={heart.id}
          className="heart"
          style={{
            left: `${heart.left}%`,
            width: `${heart.size}px`,
            height: `${heart.size}px`,
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
            opacity: heart.opacity,
          }}
        >
          <div className="heart-before" style={{ width: `${heart.size}px`, height: `${heart.size}px` }} />
          <div className="heart-after" style={{ width: `${heart.size}px`, height: `${heart.size}px` }} />
        </div>
      ))}
    </div>
  );
}
