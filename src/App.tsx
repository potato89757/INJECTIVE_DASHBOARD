import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Portal from './components/Portal';
import Dashboard from './pages/Dashboard';
import Community from './pages/Community';
import DataHub from './pages/DataHub'; // 导入新页面

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Portal />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/community" element={<Community />} />
        <Route path="/data" element={<DataHub />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;