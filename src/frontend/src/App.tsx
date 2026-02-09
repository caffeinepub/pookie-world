import PookieWorld from './components/PookieWorld/PookieWorld';
import { useBarettaWorldPromotion } from './hooks/useBarettaWorldPromotion';

export default function App() {
  useBarettaWorldPromotion();
  
  return <PookieWorld />;
}
