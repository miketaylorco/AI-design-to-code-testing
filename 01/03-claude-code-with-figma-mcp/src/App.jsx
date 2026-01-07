import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import BlogIndex from './pages/BlogIndex';
import BlogArticle from './pages/BlogArticle';

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<BlogIndex />} />
          <Route path="/article/:id" element={<BlogArticle />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
