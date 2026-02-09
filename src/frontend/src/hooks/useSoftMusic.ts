import { useEffect, useRef, useState } from 'react';

export function useSoftMusic() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const gainNodesRef = useRef<GainNode[]>([]);

  const start = () => {
    if (audioContextRef.current) return; // Already playing

    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      audioContextRef.current = audioContext;

      // Create a soft, dreamy soundscape with multiple oscillators
      const frequencies = [261.63, 329.63, 392.0, 523.25]; // C, E, G, C (major chord)
      
      frequencies.forEach((freq, index) => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        const filter = audioContext.createBiquadFilter();

        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(freq, audioContext.currentTime);

        // Very soft volume
        gainNode.gain.setValueAtTime(0, audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.03 + index * 0.005, audioContext.currentTime + 2);

        // Low-pass filter for softness
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(800, audioContext.currentTime);
        filter.Q.setValueAtTime(1, audioContext.currentTime);

        oscillator.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.start();

        oscillatorsRef.current.push(oscillator);
        gainNodesRef.current.push(gainNode);
      });

      setIsPlaying(true);
    } catch (error) {
      console.error('Failed to start audio:', error);
    }
  };

  const stop = () => {
    if (!audioContextRef.current) return;

    try {
      // Fade out
      const currentTime = audioContextRef.current.currentTime;
      gainNodesRef.current.forEach((gainNode) => {
        gainNode.gain.linearRampToValueAtTime(0, currentTime + 0.5);
      });

      // Stop oscillators after fade
      setTimeout(() => {
        oscillatorsRef.current.forEach((osc) => {
          try {
            osc.stop();
          } catch (e) {
            // Already stopped
          }
        });

        if (audioContextRef.current) {
          audioContextRef.current.close();
          audioContextRef.current = null;
        }

        oscillatorsRef.current = [];
        gainNodesRef.current = [];
      }, 600);

      setIsPlaying(false);
    } catch (error) {
      console.error('Failed to stop audio:', error);
    }
  };

  const toggle = () => {
    if (isPlaying) {
      stop();
    } else {
      start();
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (audioContextRef.current) {
        oscillatorsRef.current.forEach((osc) => {
          try {
            osc.stop();
          } catch (e) {
            // Already stopped
          }
        });
        audioContextRef.current.close();
      }
    };
  }, []);

  return { isPlaying, toggle, start, stop };
}
