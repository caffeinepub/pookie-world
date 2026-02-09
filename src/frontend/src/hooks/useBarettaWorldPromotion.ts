import { useEffect, useState } from 'react';
import { useActor } from './useActor';

const PROMOTION_KEY = 'baretta_world_promoted';

export function useBarettaWorldPromotion() {
  const { actor, isFetching } = useActor();
  const [isPromoting, setIsPromoting] = useState(false);
  const [permanentUrl, setPermanentUrl] = useState<string | null>(null);

  useEffect(() => {
    const attemptPromotion = async () => {
      // Check if already promoted
      const alreadyPromoted = localStorage.getItem(PROMOTION_KEY);
      if (alreadyPromoted || !actor || isFetching) {
        return;
      }

      try {
        setIsPromoting(true);
        
        // Call backend to activate Baretta World
        await actor.activateBarettaWorld();
        
        // Derive permanent URL from current location
        const url = window.location.origin;
        setPermanentUrl(url);
        
        // Store in localStorage to prevent repeated calls
        localStorage.setItem(PROMOTION_KEY, 'true');
        
        // Make URL available globally for debugging/verification
        (window as any).barettaWorldPermanentUrl = url;
        
        // Log for verification
        console.log('Baretta World promoted to permanent URL:', url);
      } catch (error) {
        console.error('Failed to promote Baretta World:', error);
      } finally {
        setIsPromoting(false);
      }
    };

    attemptPromotion();
  }, [actor, isFetching]);

  return { isPromoting, permanentUrl };
}
