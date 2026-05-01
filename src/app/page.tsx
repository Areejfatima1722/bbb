"use client";
import { useState } from "react";

export default function Page(){
  const [page,setPage]=useState("home");

  const img={
    home:"/images/home.jpg",
    posts:"https://images.unsplash.com/photo-1499750310107-5fef28a66643",
    single:"https://images.unsplash.com/photo-1515378791036-0648a3ef77b2",
    about:"https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    contact:"https://images.unsplash.com/photo-1517245386807-bb43f82c33c4"
  };

  const Header=()=>(
    <nav className="flex justify-between p-4 bg-pink-500 text-white">
      <h1>Blog</h1>
      <div className="flex gap-6">
        {["home","posts","single","about","contact"].map(p=>(
          <button key={p} onClick={()=>setPage(p)}>{p}</button>
        ))}
      </div>
    </nav>
  );

  const Card=({title,img}:any)=>(
    <div className="bg-white rounded shadow p-4 hover:scale-105 transition">
      <img src={img} className="h-40 w-full object-cover mb-2"/>
      <h3>{title}</h3>
    </div>
  );

  return(
    <div className="min-h-screen flex flex-col bg-pink-100">
      <Header />

      <div className="flex-1 p-6">
        {page==="home" && (
          <div className="h-[50vh] bg-cover rounded flex items-center justify-center text-white"
            style={{backgroundImage:`url(${img.home})`}}>
            <h1>My Blog</h1>
          </div>
        )}

        {page==="posts" && (
          <div className="grid md:grid-cols-2 gap-4">
            <Card title="Post 1" img={img.posts}/>
            <Card title="Post 2" img={img.posts}/>
          </div>
        )}

        {page==="single" && <Card title="Single Post" img={img.single}/>}
        {page==="about" && <Card title="About Blog" img={img.about}/>}
        {page==="contact" && <Card title="Contact" img={img.contact}/>}
      </div>

      <footer className="text-center p-4 bg-pink-500 text-white mt-auto">© 2026</footer>
    </div>
  );
}