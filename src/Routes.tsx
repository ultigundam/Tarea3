import { Routes, Route } from 'react-router-dom';
import App from './App';
import MiTabla from './Tbala';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/tabla" element={<MiTabla/>}/>
    </Routes>
  );
}
