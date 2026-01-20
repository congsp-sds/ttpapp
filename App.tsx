
import React, { useState, useEffect } from 'react';
import { AppTab, User, UserRole } from './types';
import Dashboard from './components/Dashboard';
import ProductLookup from './components/ProductLookup';
import DataEntry from './components/DataEntry';
import ProductionReport from './components/ProductionReport';
import ProductManagement from './components/ProductManagement';
import ColorManagement from './components/ColorManagement';
import Login from './components/Login';
import AccountManagement from './components/AccountManagement';

const INITIAL_USERS: User[] = [
  { id: 1, name: 'Quản Trị Viên', role: 'ADMIN', avatar: 'AD', username: 'admin', password: '123' },
  { id: 2, name: 'NV Kỹ Thuật', role: 'DATA_ENTRY', avatar: 'KT', username: 'data', password: '123' },
  { id: 3, name: 'NV Kho/Chứng Từ', role: 'WAREHOUSE', avatar: 'WH', username: 'ware', password: '123' },
];

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.DASHBOARD);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setIsLoggedIn(true);
    setActiveTab(AppTab.DASHBOARD);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setShowUserMenu(false);
  };

  if (!isLoggedIn || !currentUser) {
    return <Login users={users} onLogin={handleLogin} />;
  }

  const renderContent = () => {
    const role = currentUser.role;
    switch (activeTab) {
      case AppTab.DASHBOARD: return <Dashboard onNavigate={setActiveTab} />;
      case AppTab.LOOKUP: return <ProductLookup />;
      case AppTab.ENTRY: return <DataEntry userRole={role} />;
      case AppTab.REPORT: return <ProductionReport />;
      case AppTab.PRODUCT_LIST: return <ProductManagement userRole={role} />;
      case AppTab.COLOR_LIST: return <ColorManagement userRole={role} />;
      case AppTab.ACCOUNTS: return role === 'ADMIN' ? <AccountManagement users={users} onUpdateUsers={setUsers} /> : <Dashboard onNavigate={setActiveTab} />;
      default: return <Dashboard onNavigate={setActiveTab} />;
    }
  };

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const canAccess = (tab: AppTab) => {
    const role = currentUser.role;
    if (role === 'ADMIN') return true;
    if (tab === AppTab.ACCOUNTS) return false;
    return true;
  };

  return (
    <div className="min-h-screen flex bg-gray-100 overflow-hidden font-sans">
      {!isSidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={toggleSidebar}></div>
      )}

      <aside className={`fixed md:relative z-50 h-screen factory-gradient text-white flex flex-col shrink-0 transition-all duration-300 ease-in-out shadow-2xl ${isSidebarOpen ? 'w-64 translate-x-0' : 'w-0 -translate-x-full md:w-0'}`}>
        <div className={`flex flex-col h-full overflow-hidden ${!isSidebarOpen ? 'opacity-0' : 'opacity-100'} transition-opacity duration-200`}>
          <div className="p-6 border-b border-slate-700 flex justify-between items-center whitespace-nowrap">
            <div>
              <h1 className="text-xl font-bold flex items-center gap-2">
                <i className="fas fa-industry text-blue-400"></i> FACTORY OS
              </h1>
              <p className="text-[9px] text-slate-400 mt-1 uppercase tracking-[0.2em]">RBAC Enterprise v1.5</p>
            </div>
            <button onClick={toggleSidebar} className="md:hidden text-slate-400 hover:text-white">
              <i className="fas fa-times text-lg"></i>
            </button>
          </div>
          
          <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto custom-scrollbar">
            {canAccess(AppTab.DASHBOARD) && <NavItem active={activeTab === AppTab.DASHBOARD} icon="fa-chart-pie" label="Tổng Quan" onClick={() => setActiveTab(AppTab.DASHBOARD)} />}
            {canAccess(AppTab.PRODUCT_LIST) && <NavItem active={activeTab === AppTab.PRODUCT_LIST} icon="fa-boxes-stacked" label="Danh Mục SP" onClick={() => setActiveTab(AppTab.PRODUCT_LIST)} />}
            {canAccess(AppTab.COLOR_LIST) && <NavItem active={activeTab === AppTab.COLOR_LIST} icon="fa-palette" label="Danh Mục Màu" onClick={() => setActiveTab(AppTab.COLOR_LIST)} />}
            {canAccess(AppTab.LOOKUP) && <NavItem active={activeTab === AppTab.LOOKUP} icon="fa-qrcode" label="Tra Cứu / QR" onClick={() => setActiveTab(AppTab.LOOKUP)} />}
            {canAccess(AppTab.ENTRY) && <NavItem active={activeTab === AppTab.ENTRY} icon="fa-edit" label="Nhập Dữ Liệu" onClick={() => setActiveTab(AppTab.ENTRY)} />}
            {canAccess(AppTab.REPORT) && <NavItem active={activeTab === AppTab.REPORT} icon="fa-file-lines" label="Báo Cáo" onClick={() => setActiveTab(AppTab.REPORT)} />}
            {canAccess(AppTab.ACCOUNTS) && (
               <div className="pt-4 mt-4 border-t border-slate-700">
                  <p className="px-4 mb-2 text-[9px] font-black text-slate-500 uppercase tracking-[0.2em]">Hệ Thống</p>
                  <NavItem active={activeTab === AppTab.ACCOUNTS} icon="fa-users-cog" label="Quản Lý Tài Khoản" onClick={() => setActiveTab(AppTab.ACCOUNTS)} />
               </div>
            )}
          </nav>

          <div className="p-4 bg-slate-900/50 border-t border-slate-800">
             <div className="flex items-center gap-3 bg-slate-800/50 p-3 rounded-xl border border-slate-700">
                <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center text-xs font-bold text-white shadow-inner">{currentUser.avatar}</div>
                <div className="flex-1 min-w-0">
                   <p className="text-xs font-bold truncate">{currentUser.name}</p>
                   <p className="text-[9px] text-emerald-400 font-bold uppercase tracking-tighter">{currentUser.role}</p>
                </div>
             </div>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="bg-white border-b border-gray-200 h-16 flex items-center px-4 md:px-8 shrink-0 justify-between shadow-sm z-30">
          <div className="flex items-center gap-4">
            <button onClick={toggleSidebar} className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-blue-600 transition-colors focus:outline-none">
              <i className={`fas ${isSidebarOpen ? 'fa-indent' : 'fa-outdent'} text-xl`}></i>
            </button>
            <h2 className="text-sm font-black text-slate-700 hidden sm:block uppercase tracking-widest">
              {activeTab.replace('_', ' ')}
            </h2>
          </div>

          <div className="flex items-center gap-4 relative">
             <div className="hidden md:block text-right">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Đang làm việc</p>
                <p className="text-xs font-black text-slate-800">{currentUser.name}</p>
             </div>
             <button 
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="h-10 w-10 bg-slate-800 text-white rounded-full flex items-center justify-center font-bold shadow-lg cursor-pointer hover:scale-110 transition-transform active:scale-95 border-2 border-slate-100 overflow-hidden"
             >
               {currentUser.avatar}
             </button>

             {showUserMenu && (
               <div className="absolute right-0 top-full mt-2 w-56 bg-white border border-slate-200 rounded-2xl shadow-2xl p-2 z-50 animate-slideDown">
                  <div className="p-4 border-b border-slate-50 text-center">
                     <div className="h-12 w-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center font-black text-sm mx-auto mb-2">{currentUser.avatar}</div>
                     <p className="text-xs font-black text-slate-800">{currentUser.name}</p>
                     <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">{currentUser.role}</p>
                  </div>
                  <button 
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-50 text-red-600 transition-colors text-left mt-2"
                  >
                    <i className="fas fa-sign-out-alt"></i>
                    <span className="text-xs font-black uppercase tracking-widest">Đăng Xuất</span>
                  </button>
               </div>
             )}
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar bg-slate-50/50">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
        .animate-slideDown { animation: slideDown 0.2s ease-out; }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fadeIn { animation: fadeIn 0.4s ease-out; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      `}</style>
    </div>
  );
};

const NavItem: React.FC<{ active: boolean; icon: string; label: string; onClick: () => void }> = ({ active, icon, label, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all whitespace-nowrap ${active ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20 font-bold' : 'hover:bg-slate-700/50 text-slate-300 font-medium'}`}
  >
    <i className={`fas ${icon} w-5 text-sm`}></i>
    <span className="text-xs tracking-wide">{label}</span>
  </button>
);

export default App;
