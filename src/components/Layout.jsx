import Navigation from './Navigation';

function Layout({ children }) {
  return (
    <>
      <Navigation />
      <main>{children}</main>
      <footer>
        © 2024 My React App, Pertemuan 8 - React Router
      </footer>
    </>
  );
}

export default Layout;