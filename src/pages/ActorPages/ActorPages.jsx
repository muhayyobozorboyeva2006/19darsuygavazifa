import { useState } from "react"
import ActorTabel from "../../componets/ActorTabel"
import useGet from "../../hooks/useGet";

const ActorPages = () => {
    const { data } = useGet({ url: "actor" })
  console.log(data);
  

    return (
        <ActorTabel data={data} />
    )
}
export default ActorPages