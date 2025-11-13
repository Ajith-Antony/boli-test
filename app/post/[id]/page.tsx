import { BlogWrapper } from "@/app/components/main/main";
import Link from "next/link";

async function getData(id:number) {
  const res = await fetch(`https://dummyjson.com/posts/${id}`)
  // The return value is *not* serialized.
  // You can return Date, Map, Set, etc.

  if (!res.ok) {
    // This will activate the closest `error.js` Error Boundary
    throw new Error('Failed to fetch data')
  }

  return res.json()
}

export default async function SingleBlog({ params }: { params: { id: number } }) {
  const {id} = await params;
  const data = await getData(id)
  if (!id) {
    return <div>Error: Post ID not found in params.</div>;
  }

  return <main>
  <Link href={"/"} style={{margin:'16px',fontWeight: 600}}>Go Back</Link>
  <BlogWrapper>
  <h1 style={{textAlign:'center'}}>{data.title}</h1>
  <h2>Author: {data.userId}</h2>
  <div>{data.body}</div>
  <pre>Tags : {JSON.stringify(data.tags)}</pre>
  <pre>Reactions : {JSON.stringify(data.reactions)}</pre>
  <pre>Views : {JSON.stringify(data.views)}</pre>
</BlogWrapper>
    </main>
}