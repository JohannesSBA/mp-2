import Dogs from "./components/Dogs.tsx";
import styled from "styled-components";
import { useEffect, useState } from "react";
import type { Dog } from "./interaces/Dogs.ts";

const ParentDiv = styled.div`
  width: 100vw;
  height: 100vh;
  border: 5px darkgoldenrod solid;
`;

export default function App() {
  // useState Hook to store Data.
  const [data, setData] = useState<Dog[]>([]);

  // useEffect Hook for error handling and re-rendering.
  useEffect(() => {
    async function fetchData(): Promise<void> {
      const rawData = await fetch("https://dogapi.dog/api/v2/breeds/");
      const { data }: { data: Dog[] } = await rawData.json();
      setData(data);
    }
    fetchData()
      .then(() => console.log("Data fetched successfully"))
      .catch((e: Error) => console.log("There was the error: " + e));
  }, [data.length]);

  return (
    <ParentDiv>
      <Dogs data={data} />
    </ParentDiv>
  );
}
