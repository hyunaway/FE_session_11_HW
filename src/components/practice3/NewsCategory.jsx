import styled from "styled-components";

const CategoryContainer = styled.div`
  border: 1px solid #000000;
  margin-top: 30px;
  margin-left: 20px;
  margin-right: 20px;
  height: 55px;
  display: flex;
  align-items: center;
`;

const CategoryButton = styled.button`
  font-weight: ${(props) => (props.$selected ? "bold" : "normal")};
  color: ${(props) => (props.$selected ? "#e06e31" : "#000000")};
  margin: 10px;
  border: none;
  background: none;
  cursor: pointer;
`;

const CATEGORIES = [
  { label: "전체", value: "" },
  { label: "스포츠", value: "sports" },
  { label: "연애", value: "entertainment" },
  { label: "경제", value: "business" },
];

const NewsCategory = ({ selected, onSelect }) => {
  return (
    <CategoryContainer>
        {CATEGORIES.map((category) => (
        <CategoryButton key={category.value} onClick={() => onSelect(category.value)} $selected={selected === category.value}>
            {category.label}
        </CategoryButton>
      ))}
    </CategoryContainer>
  );
};

export default NewsCategory;
