
import Navber from "./Navber";
import Footer from "./Footer"; 

export default function DashboardLayout({ children }) {
  return (
    <div>
      <div className="flex h-screen bg-black text-white">
    
        <div className="flex-1 flex flex-col">
          <Navber />
          <main className="flex-1 p-6 bg-black overflow-y-auto">
            {children}
          </main>
        </div>
      </div>
      <Footer />
    </div>
  );
}