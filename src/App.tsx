import { Route, Routes } from "react-router-dom";
import { SiteLayout } from "./components/SiteLayout";
import { DevBlog } from "./pages/DevBlog";
import { Feed } from "./pages/Feed";
import { Landing } from "./pages/Landing";
import { NoEncontrada } from "./pages/NoEncontrada";
import { PostPage } from "./pages/PostPage";
import { AdminLayout } from "./pages/admin/AdminLayout";
import { AdminPosts } from "./pages/admin/AdminPosts";
import { Editor } from "./pages/admin/Editor";
import { Login } from "./pages/admin/Login";

export function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<Landing />} />
        <Route path="devblog" element={<DevBlog />} />
        <Route path="devblog/:slug" element={<PostPage />} />
        <Route path="feed" element={<Feed />} />
        <Route path="*" element={<NoEncontrada />} />
      </Route>
      <Route path="admin/login" element={<Login />} />
      <Route path="admin" element={<AdminLayout />}>
        <Route index element={<AdminPosts />} />
        <Route path="entrada/:slug?" element={<Editor />} />
      </Route>
    </Routes>
  );
}
