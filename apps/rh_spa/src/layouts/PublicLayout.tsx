import { Outlet } from 'react-router-dom';
import { TopBar } from '@/components/site/TopBar';
import { Header } from '@/components/site/Header';
import { Footer } from '@/components/site/Footer';

export function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col font-site">
      <TopBar />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
