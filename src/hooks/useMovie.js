import axios from "axios";
import { useState, useCallback } from "react";

const useMovie = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState([]);

  const fetchMovie = useCallback(async (url) => {
    setLoading(true);
    setData("");
    setError("");
    try {
      const response = await axios.get(url);
      if (response.data.Response === "False") {
        setError(response.data.Error);
      }
      setData(response.data);
    } catch {
      setError("Movie not Found");
    } finally {
      setLoading(false);
    }
  }, []);
  return { loading, error, data, fetchMovie };
};

export default useMovie;
