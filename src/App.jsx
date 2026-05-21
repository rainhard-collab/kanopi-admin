import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Members from './pages/Members';
import MemberDetail from './pages/MemberDetail';
import CarePlans from './pages/CarePlans';
import CareWorkspace from './pages/CareWorkspace';
import Medications from './pages/Medications';
import Contracts from './pages/Contracts';
import Notifications from './pages/Notifications';
import Tickets from './pages/Tickets';
import Stock from './pages/Stock';
import Subscriptions from './pages/Subscriptions';
import Reports from './pages/Reports';
import AISuite from './pages/AISuite';
import SettingsPage from './pages/Settings';
import Schedule from './pages/Schedule';

export default function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/members" element={<Members />} />
          <Route path="/members/:id" element={<MemberDetail />} />
          <Route path="/care-plans" element={<CarePlans />} />
          <Route path="/workspace" element={<CareWorkspace />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/medications" element={<Medications />} />
          <Route path="/contracts" element={<Contracts />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/tickets" element={<Tickets />} />
          <Route path="/stock" element={<Stock />} />
          <Route path="/subscriptions" element={<Subscriptions />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/ai-suite" element={<AISuite />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}
