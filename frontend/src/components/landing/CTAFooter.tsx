import { Link } from 'react-router-dom';
import argusLogo from '@/assets/argus-logo.png';

const CrossGridCorner = ({ position }: { position: string }) => {
  return (
    <div className={`absolute ${position} pointer-events-none opacity-[0.2]`} style={{ width: 15, height: 15 }}>
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-slate-900 -translate-y-1/2" />
      <div className="absolute left-1/2 top-0 h-full w-[1px] bg-slate-900 -translate-x-1/2" />
    </div>
  );
};

export const Footer = () => {
  return (
    <footer className="relative bg-[#FDFCFF] overflow-hidden pt-20 pb-10">
      {/* Background Gradient matching the bottom of Hero slightly */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none opacity-40 mix-blend-multiply"
        style={{
          background: 'linear-gradient(180deg, rgba(255,255,255,0) 0%, #FAECF9 50%, #F5F0FF 100%)'
        }}
      />
      
      {/* Decorative lines to create the grid effect */}
      <div className="absolute top-24 left-0 w-full h-[1px] bg-slate-200/50 z-0" />
      <div className="absolute top-[calc(100%-80px)] left-0 w-full h-[1px] bg-slate-200/50 z-0" />
      
      <div className="max-w-6xl mx-auto px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Brand */}
          <div className="md:col-span-4 relative pt-12">
            <CrossGridCorner position="-top-3 -left-3" />
            <CrossGridCorner position="-top-3 -right-3" />
            <div className="flex items-center gap-2.5 mb-2">
              <img
                src={argusLogo}
                alt="Argus logo"
                className="w-7 h-7 rounded-md object-cover border border-slate-300/90"
              />
              <span className="font-semibold text-[17px] tracking-tight text-slate-900">Argus</span>
            </div>
          </div>

          {/* Links Section */}
          <div className="md:col-span-8 grid grid-cols-2 lg:grid-cols-4 gap-8 pt-12 relative">
            <CrossGridCorner position="-top-3 -left-3" />
            
            {/* Column 1 */}
            <div>
              <h4 className="text-[11px] font-semibold text-slate-500 mb-6 uppercase tracking-wider">Product</h4>
              <div className="space-y-4">
                <Link to="/employee" className="block text-[13px] font-medium text-slate-600 hover:text-slate-900 transition-colors">Employee Portal</Link>
                <Link to="/agent" className="block text-[13px] font-medium text-slate-600 hover:text-slate-900 transition-colors">Agent Dashboard</Link>
                <Link to="/agent/simulator" className="block text-[13px] font-medium text-slate-600 hover:text-slate-900 transition-colors">Simulator Sandbox</Link>
              </div>
            </div>

            {/* Column 2 */}
            <div>
              <h4 className="text-[11px] font-semibold text-slate-500 mb-6 uppercase tracking-wider">Hackathon</h4>
              <div className="space-y-4">
                <a href="https://unstop.com/p/srijan-2026-bigger-better-internship-opportunities-with-stipends-and-cash-rewards-atos-global-it-solutions-and-service-1632514" target="_blank" rel="noopener noreferrer" className="block text-[13px] font-medium text-slate-600 hover:text-slate-900 transition-colors">Hackathon Post</a>
              </div>
            </div>

            {/* Column 3 */}
            <div>
              <h4 className="text-[11px] font-semibold text-slate-500 mb-6 uppercase tracking-wider">Information</h4>
              <div className="space-y-4">
                <a href="#pipeline" className="block text-[13px] font-medium text-slate-600 hover:text-slate-900 transition-colors">Pipeline Design</a>
                <a href="#architecture" className="block text-[13px] font-medium text-slate-600 hover:text-slate-900 transition-colors">Architecture</a>
              </div>
            </div>

            {/* Column 4 - Developers */}
            <div>
              <h4 className="text-[11px] font-semibold text-slate-500 mb-6 uppercase tracking-wider">Developers</h4>
              <div className="space-y-4">
                <p className="block text-[13px] font-medium text-slate-600">Krishna Somani</p>
                <p className="block text-[13px] font-medium text-slate-600">Abhay Kumar</p>
                <p className="block text-[13px] font-medium text-slate-600">Vishnu Gupta</p>
              </div>
            </div>

            <CrossGridCorner position="-top-3 -right-3" />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-20 pt-8 pb-4 flex flex-col sm:flex-row items-center justify-between gap-4 relative">
          <CrossGridCorner position="-top-3 -left-3" />
          <div className="text-[12px] font-medium text-slate-500">
            &copy; 2026 Argus Inc.
          </div>
          <div className="flex items-center gap-6">
          </div>
          <CrossGridCorner position="-top-3 -right-3" />
        </div>
      </div>
    </footer>
  );
};
