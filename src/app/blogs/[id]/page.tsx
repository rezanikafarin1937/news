import React from "react";
import { IGetArticles } from "../page";
import Container from "@/src/components/Container";

interface BlogPageProps {
params: Promise<{ id: string }>;
}

async function Article({ params }: BlogPageProps) {
  const { id } = await params;
  const result = await fetch(`http://localhost:3001/articles/${id}`);
  const data = await result.json() as IGetArticles;
  console.log("REsult = ", data);
  return (
    <Container>
      <div className="mt-8">
        <h2 className="font-bold text-3xl">{data.title}</h2>
        <p>{data.description}</p>
      </div>
    </Container>
  );
}
export default Article;

