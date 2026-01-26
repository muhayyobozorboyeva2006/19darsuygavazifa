import axios from "axios"
import { useEffect, useState } from "react"

const useGet = ({url}) => {
    const [data, setData] = useState([])
    const [loading , setLoading] = useState(true)
    const getData = async() => {
        try{
            let res = await axios.get(`https://x8ki-letl-twmt.n7.xano.io/api:j6hO02gL/${url}`)
            console.log(res?.data?.data);
            setData(res?.data)
            setLoading(false)
        }catch(err){
            console.log(err);
        }
    }
useEffect(() => {
    getData()
} , [url])
    return{data , loading}
}
export default useGet