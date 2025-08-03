import './App.css';
import { Route, Routes } from 'react-router-dom';
import BlogDetail from './components/BlogDetail';
import BlogList from './components/BlogList';
import EditBlog from './pages/EditBlog';
import CreateBlog from './pages/CreateBlog';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<BlogList />} />
        <Route path="/blog/:id" element={<BlogDetail />} />
        <Route path="/create" element={<CreateBlog />} />
        <Route path="/edit/:id" element={<EditBlog />} />
      </Routes>
    </div>
  );
}

export default App; 