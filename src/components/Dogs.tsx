import styled from "styled-components";
import type { Dog } from "../interaces/Dogs.ts";

const AllDogsDiv = styled.div`
  display: flex;
  flex-flow: row wrap;
  justify-content: space-evenly;
  background-color: greenyellow;
`;

const ParentDiv = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin: auto;
  padding: 2%;
`;

const Title = styled.h1`
  text-align: center;
  font-size: 2em;
  font-weight: bold;
  color: darkred;
`;

const SingleDogDiv = styled.div<{ life: number }>`
  display: flex;
  flex-direction: column;
  justify-content: center;
  max-width: 30%;
  padding: 2%;
  margin: 1%;
  background-color: ${(props) => (props.life > 10 ? "darkorange" : "black")};
  color: ${(props) => (props.life > 10 ? "white" : "black")};
  border: 3px darkred solid;
  font:
    italic small-caps bold calc(2px + 1vw) Papyrus,
    fantasy;
  text-align: center;
`;

export default function Dogs(props: { data: Dog[] }) {
  return (
    <ParentDiv>
      <Title>Dogs</Title>
      <AllDogsDiv>
        {props.data.map((dog: Dog) => (
          <SingleDogDiv key={dog.id} life={dog.attributes.life.max}>
            <h1>{dog.attributes.name}</h1>
            <p>{dog.attributes.description}</p>
            <p>
              Life: {dog.attributes.life.min} - {dog.attributes.life.max}
            </p>
            <p>
              Male Weight: {dog.attributes.male_weight.max} -{" "}
              {dog.attributes.male_weight.min}
            </p>
            <p>
              Female Weight: {dog.attributes.female_weight.max} -{" "}
              {dog.attributes.female_weight.min}
            </p>
            <p>
              Hypoallergenic: {dog.attributes.hypoallergenic ? "Yes" : "No"}
            </p>
          </SingleDogDiv>
        ))}
      </AllDogsDiv>
    </ParentDiv>
  );
}
