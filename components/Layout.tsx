import React from 'react';
import Header from './Header';
import Footer from './Footer';
import { PageKey } from '../constants/siteConfig';

interface LayoutProps {
  activePage: PageKey;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ activePage, children }) => {
  return (
    <div className="bg-slate-50 text-slate-800 antialiased overflow-x-hidden min-h-screen flex flex-col">
      <Header activePage={activePage} />
      <main className="flex-grow">{children}</main>
      <Footer activePage={activePage} />
    </div>
  );
};

export default Layout;
