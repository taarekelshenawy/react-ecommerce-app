import Navbar from '../Components/Navbar/Navbar';
import Footer from '../Components/Footer/BottomFooter';
import Newsletter from '../Components/Newsletter/Newsletter';
import { Outlet } from 'react-router-dom';
import ScrollToTop from '../../shared/ScrollToTop';

export default function Layout() {
  return (
    <div>
      <ScrollToTop />
      <Navbar />
      <main className="mt-10">
        <Outlet />
        <Newsletter />
      </main>

      <Footer />
    </div>
  );
}
