import { useEffect, useState } from "react";
import axios from "axios";
import styled from "styled-components";
import NewsCategory from "./NewsCategory";
import NewsPost from "./NewsPost";

const D = styled.div`
  width: 100%;
  max-width: 1000px;
  margin: 0 auto;
`;

const NewsList = () => {

  const { VITE_NEWS_API_KEY } = import.meta.env;
  const [articles, setArticles] = useState([]);
  const [category, setCategory] = useState("");

  const fetchNewsData = async () => {
    try {
      const categoryParam = category ? `&category=${category}` : "";
      const response = await axios.get(
        `https://newsapi.org/v2/top-headlines?country=us${categoryParam}&apiKey=${VITE_NEWS_API_KEY}`
      );
      setArticles(response.data.articles);
    } catch (error) {
      console.error('에러 내용:', error);
    }
  };

  useEffect(() => {
    fetchNewsData();
  }, [category]);

  return(
    <D>
      <NewsCategory selected={category} onSelect={setCategory} />
      <ul>
        {articles.map((article) => (
          <NewsPost key={article.url} article={article} />
        ))}
      </ul>
    </D>
  )
};

export default NewsList;
