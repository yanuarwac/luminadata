import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';

export default function DashboardLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-surface">
      {/* SideNavBar Shell */}
      <nav className="flex flex-col h-screen w-64 fixed left-0 top-0 bg-surface border-r border-outline-variant z-50 py-4 px-2">
        <div className="mb-8 px-2 flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-on-primary">
            <span className="material-symbols-outlined">data_object</span>
          </div>
          <div>
            <h1 className="font-display text-headline-md font-bold text-primary leading-tight">Lumina Data</h1>
            <p className="text-xs text-on-surface-variant font-medium opacity-70">Data Operations</p>
          </div>
        </div>

        <div className="flex-grow flex flex-col gap-1">
          {/* Upload Link */}
          <NavLink
            to="/upload"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-secondary-container text-on-secondary-container font-semibold'
                  : 'text-secondary hover:bg-surface-container-high transition-colors'
              }`
            }
          >
            <span className="material-symbols-outlined">cloud_upload</span>
            <span>Upload</span>
          </NavLink>

          {/* Mapping Link */}
          <NavLink
            to="/mapping"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-secondary-container text-on-secondary-container font-semibold'
                  : 'text-secondary hover:bg-surface-container-high transition-colors'
              }`
            }
          >
            <span className="material-symbols-outlined">schema</span>
            <span>Mapping & Preview</span>
          </NavLink>

          {/* History Link */}
          <NavLink
            to="/history"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-secondary-container text-on-secondary-container font-semibold'
                  : 'text-secondary hover:bg-surface-container-high transition-colors'
              }`
            }
          >
            <span className="material-symbols-outlined">history</span>
            <span>History</span>
          </NavLink>
        </div>

        <div className="mt-auto border-t border-outline-variant pt-4 px-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center overflow-hidden">
                <img
                  className="w-full h-full object-cover"
                  alt="Alex Chen Profile"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfuTnHH44CY7AzwLTKwNbbYoZ_3E9l_39_D-7IUhpRiZ7ZV-NfY81fWGrSoSywTuf-Xu5YWyvDRkGUm_Pt-sHJKkCo_PGSBFadCMYOn5kXFW3rXiEBHPvsD4NqlnE--0o7qIqugE9CKBbdjXD5tMKVCiYDAvr7JR2ZX8l3f2FHEv5rUT33ZZ0ne6pBbnY_77MWnOo0ACvfM_BIeS_hkYcU1pfVk9iksjf1S3fazjBGcJGNWtj6T1JWAGsQBZLyCsTZelmrXmfzH1Oe"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-on-surface text-sm">Alex Chen</span>
                <span className="text-xs text-on-surface-variant">Admin Level</span>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-8 h-8 flex items-center justify-center text-secondary hover:text-error hover:bg-error-container rounded-full transition-all"
              title="Logout"
            >
              <span className="material-symbols-outlined">logout</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="ml-64 min-h-screen flex flex-col flex-grow">
        {/* TopAppBar */}
        <header className="flex justify-between items-center h-16 px-margin-desktop w-full sticky top-0 z-40 bg-surface-container-lowest border-b border-outline-variant backdrop-blur-sm bg-opacity-90">
          <div className="flex items-center gap-4">
            <h2 className="font-headline-lg text-headline-lg font-black text-primary">Lumina Data</h2>
            <nav className="hidden md:flex ml-8 gap-4 h-full">
              <NavLink to="/upload" className="text-on-surface-variant hover:text-primary transition-colors flex items-center h-16">
                Dashboard
              </NavLink>
              <NavLink to="/history" className="text-on-surface-variant hover:text-primary transition-colors flex items-center h-16">
                Workspaces
              </NavLink>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high rounded-full transition-all">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <button className="w-10 h-10 flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high rounded-full transition-all">
              <span className="material-symbols-outlined">help_outline</span>
            </button>
            <div className="h-8 w-px bg-outline-variant mx-1"></div>
            <div className="w-8 h-8 rounded-full overflow-hidden bg-surface-container border border-outline-variant cursor-pointer">
              <img
                className="w-full h-full object-cover"
                alt="Profile Avatar"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBr5wj9RT3FjnFYy_jKVsaWH9M5UvXzL5r-4j3X0cBZF3VnQ0yHWnFM-GRUVTe4dxnlIjHXw20uS2xHzeuw60xQoa7LRmdxVCMmONjkzpwyu3ojZJ6FOtR5YPFwamd9Hr4uVvcg1bTy3NfZ5Ybpw7bj604vLSV1ubFMaOzt_MSWE-fQTBM_L3FGx-XOyte2Ob6AOD-QGJynR-_XheC_6NHPAaAjwufoUi70dgLDnmjyb8TLxCM7UiZYyHLxizLhbYMAtvrKdfAjkPhU"
              />
            </div>
          </div>
        </header>

        {/* Canvas */}
        <main className="flex-grow flex flex-col p-6 max-w-[1200px] mx-auto w-full">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
