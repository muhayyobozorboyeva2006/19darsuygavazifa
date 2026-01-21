import { useState } from "react"

const useGet = () => {
    const [data, setData] = useState([])
    const [loading , setLoading] = useState(true)
    const getData = async() => {
        try{

        }catch(err){
            console.log(err);
        }
    }

    return(
        <>
        </>
    )
}
export default useGet