"use client";
import React, { useState } from "react";

const CreateArticle = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleCreateArticle = () => {
    fetch("http://localhost:3001/articles", {
      method: "POST",
      body: JSON.stringify({
        id:  crypto.randomUUID(),
        title: title,
        description: description
         
      }),
    });
  };

  return (
    <div className="flex flex-col rounded bg-slate-200 py-24 px-8 mt-8">
      <label>title</label>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="bg-white"
      />
      <label>description</label>
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="bg-white"
      ></textarea>
      <button className="bg-blue-400 px-4 py-2 rounded" onClick={() => {handleCreateArticle()}}>Submit</button>
    </div>
  );
};
export default CreateArticle;
