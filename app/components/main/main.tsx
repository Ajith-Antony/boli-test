"use client";
import { useGetPostsQuery } from "@/lib/features/quotes/postsApiSlice";
import Link from "next/link";
import { useState } from "react";
import styled from "styled-components";

const options = [20, 40, 60, 100];
const MainWrapper = styled.section`
  padding:16px;
  display:flex;
  flex-wrap:wrap;
  gap:16px;
`
export const BlogWrapper = styled.div`
  padding: 16px;
  background: linen;
  border-radius: 16px;
  margin:10px;
  min-width:45vw;
  flex:1;
  `

export const MainPage = () => {
  const [numberOfPosts, setNumberOfPosts] = useState(20);
  const { data, isError, isLoading, isSuccess } =
    useGetPostsQuery(numberOfPosts);

  if (isError) {
    return (
      <div>
        <h1>There was an error!!!</h1>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div>
        <h1>Loading...</h1>
      </div>
    );
  }

  if (isSuccess) {
    
    return (
      <div >
        <div style={{display:'flex',gap: '16px',alignItems:'center',marginInline:'16px'}}>
        <h3>Select the Quantity of Posts to Fetch:</h3>
        <select
          value={numberOfPosts}
          onChange={(e) => {
            setNumberOfPosts(Number(e.target.value));
          }}
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        </div>
        <MainWrapper>
        {data.posts.map(({userId,id,body,title}) => (
          <BlogWrapper
      >
        <h1>{title}</h1>
        <div>Author : {userId}</div>
        <div>{body.slice(0,30)}...</div>
        <Link href={`/post/${id}`} style={{color:'green',fontWeight:600}}>Read more</Link>
      </BlogWrapper>
        ))}
        </MainWrapper>
      </div>
    );
  }

  return null;
};
