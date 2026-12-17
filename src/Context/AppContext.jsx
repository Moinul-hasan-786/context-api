import { createContext, useState } from "react";
import { BaseUrl } from "../Baseurl.jsx";
export const AppContext = createContext();

export function AppContextProvider({children}) {
    const [loading , setLoading] = useState(false);
    const [posts , setPosts] = useState([]);
    const [page , setPage] = useState(1);
    const [totalPages , setTotalPages] = useState(1);

    const value = {
        posts , 
        setPosts ,
        loading,
        setLoading,
        page , 
        setPage,
        totalPages,
        setTotalPages,
        handlePageChange,
        fetchBlogPosts
    }
    
    //data filling pending
    async function fetchBlogPosts(page = 1) {
        setLoading(true)
        let url = `${BaseUrl}?page=${page}` 
        try {
            const result = await fetch(url)
            if (!result.ok) {
                throw new Error(`Request failed with status ${result.status}`)
            }
            const data = await result.json()
            setPage(data.page)
            setPosts(data.posts)
            setTotalPages(data.totalPages)

        }
        catch(error) {
            console.error("Error in fetching data:", error)
            setPage(1)
            setPosts([])
            setTotalPages(null)
        }
        finally{
            setLoading(false)
        }
    }

    function handlePageChange(nextPage) {
        setPage(nextPage)
        fetchBlogPosts(nextPage)
    }

 return <AppContext.Provider value={value}>
        {children}
    </AppContext.Provider>
}