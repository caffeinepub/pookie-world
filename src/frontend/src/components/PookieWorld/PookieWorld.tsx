import { useState } from 'react';
import FloatingHearts from './FloatingHearts';
import { useSoftMusic } from '../../hooks/useSoftMusic';

export default function PookieWorld() {
  const [currentPage, setCurrentPage] = useState<1 | 2>(1);
  const { isPlaying, toggle } = useSoftMusic();

  const goToPage2 = () => {
    setCurrentPage(2);
  };

  return (
    <div className="pookie-world">
      <FloatingHearts />

      {/* Page 1 */}
      <div className={`page ${currentPage !== 1 ? 'hidden' : ''}`}>
        <div className="card">
          <div className="icons">
            <div className="icon">🎀</div>
            <div className="icon">💄</div>
            <div className="icon">💗</div>
            <div className="icon">✨</div>
          </div>

          <h1>Hey Baretta</h1>
          <p>
            I made a tiny pink world just for you.
            <br />
            Soft, cute, and full of love — like you.
          </p>

          <button className="btn" onClick={goToPage2}>
            Continue 💗
          </button>
        </div>
      </div>

      {/* Page 2 */}
      <div className={`page ${currentPage !== 2 ? 'hidden' : ''}`}>
        <div className="card">
          <div className="icons">
            <div className="icon">💎</div>
            <div className="icon">🌸</div>
            <div className="icon">🩷</div>
          </div>

          <h1>You're Literally That Girl ✨</h1>
          <p>
            Luxury vibes, soft heart, main character energy.
            <br />
            Never forget how special you are.
          </p>

          <p className="small-text">(This page exists only because you exist 💕)</p>

          <button className="music-btn" onClick={toggle}>
            🎶 Toggle Soft Music {isPlaying ? '(Playing)' : ''}
          </button>
        </div>
      </div>
    </div>
  );
}
