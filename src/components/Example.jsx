import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const url = `https://api.github.com/users?per_page=100`;
const Example = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const resp = await axios.get(url);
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

  if (loading) {
    return <h1>Loading...</h1>;
  }

  if (err) {
    return <h1>Something went wrong....</h1>;
  }

  return (
    <>
      {data?.map((user) => {
        const { avatar_url, login, id } = user;
        return (
          <Link to={`/${id}`}>
            <div style={{ marginTop: "20px" }}>
              <img src={avatar_url} alt={login} />
              <h3>{login}</h3>
            </div>
          </Link>
        );
      })}
    </>
  );
};

export default Example;
