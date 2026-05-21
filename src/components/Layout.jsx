import Sidebar from './Sidebar';

export default function Layout({ children }) {
  return (
    <div className="flex h-screen overflow-hidden w-full">
      <Sidebar />
      <div className="flex-1 overflow-auto" style={{ background: '#f5f4f2' }}>
        {children}
      </div>
    </div>
  );
}
