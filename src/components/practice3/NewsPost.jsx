import styled from "styled-components";

const Post = styled.li`
  display: flex;
  align-items: center;
  gap: 15px;
  margin: 20px 40px;
  padding-bottom: 20px;
  border-bottom: 1px solid #000000;
`;

const ImageContainer = styled.img`
  height: 100px;
  width: 150px;
`;

const NewsPost = ({ article }) => {
  return (
    <Post>
      <ImageContainer src={article.urlToImage} alt={article.title} />
      <p>{article.title}</p>
    </Post>
  );
};

export default NewsPost;
