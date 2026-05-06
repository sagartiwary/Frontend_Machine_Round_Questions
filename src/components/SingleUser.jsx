import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const SingleUser = () => {
  const { id } = useParams();
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const resp = await axios.get(`https://api.github.com/users/${id}`);
        console.log(resp.data);
        setData(resp.data);
        setLoading(false);
      } catch (error) {
        console.log(err);
        setLoading(false);
        console.log(err);
        setErr(err);
      }
    };

    fetchData();
  }, []);

  const { avatar_url, login, bio, public_repos, followers }=data

  return (
    <div>
      <img src={avatar_url} alt={login} />
      <h3>{login}</h3>
      <h4>{bio}</h4>
      <p>{public_repos}</p>
      <p>{followers}</p>
    </div>
  );
};

export default SingleUser;
