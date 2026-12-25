/* eslint-disable react-hooks/set-state-in-effect */
import axios from "axios";
import { useEffect, useState } from "react";
import RequestCard from "../components/RequestCard";

const Requests = () => {
  const [data, setData] = useState([]);

  const fetchRequests = async () => {
    try {
      const res = await axios.get("/feed.json");
      console.log(res?.data);
      setData(res?.data ?? []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  return (
    <div className="flex flex-col my-5 gap-3">
      {data.map((item) => (
        <RequestCard cardItem={item} key={item._id} />
      ))}
    </div>
  );

  //   return (<div>{data.length ? <TinderCard cardItem={data && data[0]}/> : null}</div>);
};

export default Requests;
