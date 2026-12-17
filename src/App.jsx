import React, { useContext, useEffect } from "react";
import Header from "./Component/Header.jsx";
import Blogs from "./Component/Blogs.jsx";
import Pagination from "./Component/Pagination.jsx";
import { AppContext } from "./Context/AppContext.jsx";
const App = () => {
  const {fetchBlogPosts} = useContext(AppContext)
  useEffect(() => {
    fetchBlogPosts();
  }, [])
  return (
    <div className="w-full h-full bg-white flex flex-col gap-y-1 justify-center items-center relative">
      <Header />
      <Blogs />
      <Pagination />
    </div>
  );
};

export default App;
