import { useState } from "react";
import axios from "axios";
import Title from "../common/Title";
import {
  BtnWrapper,
  BtnContainer,
  PostWrapper,
  PostResultWrapper,
  ContentInput,
  PostInputWrapper,
} from "./Practice1.styles";

const ApiPostPractice = () => {
  const [newPost, setNewPost] = useState({ // newpost에 정보를 따로 담아둠(코드 가독성 및 볼륨 조절을 위해)
    userId: "1",
    title: "",
    body: "",
  });
  const [postResponse, setPostResponse] = useState(null);
  // 포스트 핵심 내용
  const postData = async () => { // post를 버튼에 넣어야 함 (버튼을 클릭했을 떄 전송이 되어야 하기 때문에)
    try {
      const response = await axios.post(
        "https://jsonplaceholder.typicode.com/posts",
        newPost,
      );
      console.log(response);
      setPostResponse(response.data); // 적은 내용을 setPostResponse에 넣겠다
    } catch (error) {
      console.error("에러 내용:", error);
    }
  };

  return (
    <>
      <Title title={"새 게시글 작성"} />
      <PostWrapper>
        <PostInputWrapper>
          <ContentInput>
            제목:
            <textarea
              type="text"
              value={newPost.title}
              onChange={(e) =>
                setNewPost({ ...newPost, title: e.target.value })
              }
            />
          </ContentInput>
          <ContentInput>
            내용:
            <textarea
              value={newPost.body}
              onChange={(e) => setNewPost({ ...newPost, body: e.target.value })}
            />
          </ContentInput>
        </PostInputWrapper>

        {postResponse && !postResponse.error && (
          <PostResultWrapper>
            <h2>✨ 게시글 작성 성공! (응답 데이터)</h2>
            <div>ID: {postResponse.id}</div>
            <div>제목: {postResponse.title}</div>
            <div>내용: {postResponse.body}</div>
            <div>사용자 ID: {postResponse.userId}</div>
          </PostResultWrapper>
        )}
      </PostWrapper>
      <BtnWrapper>
        <BtnContainer onClick={postData}>데이터 POST해보기</BtnContainer>
      </BtnWrapper>
    </>
  );
};

export default ApiPostPractice;
