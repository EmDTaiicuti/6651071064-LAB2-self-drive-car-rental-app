import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthModal } from './components/AuthModal';
import { CarFormModal } from './components/CarFormModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ToastContainer } from './components/ToastContainer';
import { AppProvider } from './context/AppContext';
import { DetailPage } from './pages/DetailPage';
import { ListPage } from './pages/ListPage';

export function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <div className="flex min-h-screen flex-col bg-paper text-ink">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<ListPage />} />
              <Route path="/item/:id" element={<DetailPage />} />
              <Route path="*" element={<ListPage />} />
            </Routes>
          </main>
          <Footer />
          <CarFormModal />
          <AuthModal />
          <ToastContainer />
        </div>
      </AppProvider>
    </BrowserRouter>
  );
}

export default App;
