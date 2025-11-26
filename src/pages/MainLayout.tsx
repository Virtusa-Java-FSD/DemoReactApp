import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";
import useFetch from "../hooks/useFetch";

interface PostResponse{
    userId:number;
    id:number;
    title:string;
    body: string;
}

export default function MainLayout(){

    const {data, loading, error} = useFetch<PostResponse[]>("https://jsonplaceholder.typicode.com/posts");
    console.log(data);
    if (loading) return <p>Loading...</p>
    if (error) return <p>{error}</p>

    return(
        <>
            <Header></Header>
            <p>API RESPONSE</p>
            {data && data.map((post)=>{
                    return <p>{post.body}</p>
            })}
        

                <main style={{
                    margin: "10px"
                }}>
                    <Outlet/>
                </main>
            <Footer></Footer>
        </>
    )
}