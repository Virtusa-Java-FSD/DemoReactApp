import { useEffect, useState } from "react";

interface FetchResult<T>{
    data: T | null;
    loading: boolean;
    error: string | null;
}

const useFetch = <T>(url:string):FetchResult<T> => {
    const [result, setResult] = useState<FetchResult<T>>(
        {
            data: null,
            loading: true,
            error:null
        }
    );

    useEffect(
        ()=>{
            const fecthData = async()=>{
                try{
                    const response = await fetch(url);
                    if(!response.ok) throw new Error("Network response not ok");
                    const res:T = await response.json();
                    setResult({data:res, loading:false, error:null})
                   
                }catch(err){
                    setResult({data:null, loading:false, error:(err as Error).message})
                }
            
            }

            fecthData();
        }, [url]
    )

    return result;

}

export default useFetch;