import React, { useEffect, useState } from "react";
import './Github.css';

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";


const Github = () => { 

  console.log("Github Component Running");

    const [data, setData] = useState(null)
    const [value, setValue] = useState(null)

    useEffect(()=>{
      
      async function handleGithubData(){

        try {

          const response = await fetch(`${API_URL}/api/github/profile`);

          if(!response.ok){
            throw new Error(`http error ${response.status}`)
          }

          const value = await response.json();

          console.log(value)

          console.log("Full API Data:", value);

          console.log("Profile Data:", value.profileData);

          console.log("Public Repos:", value.profileData?.public_repos);

          setData(value)
          
        } catch (error) {
          console.log("issue in fetching data from profile");
          console.log("Active error : ", error);
        }

      }

      handleGithubData();


    },[])

    useEffect(()=>{

      async function handleRepoFunction() {
        
        try {
          
          const response = await fetch(`${API_URL}/api/github/repos`)

          if(!response.ok){
            throw new Error(`http error ${response.status}`)
          }

          const value = await response.json();

          setValue(value)

        } catch (error) {
          console.log("Somthing went wrong");
          console.log("ACTIVE ERROR : ", error);
        }

      }

      handleRepoFunction();

    },[])

  return (
  <div className="github">

{/* 
    <div className="github-stats">

      <div className="stat-card">
        <p>Public Repos</p>
        <h3>{data?.profileData?.public_repos ?? 0}</h3>
      </div>

      <div className="stat-card">
        <p>Total Commits</p>
        <h3>0</h3>
      </div>

      <div className="stat-card">
        <p>Languages</p>
        <h3>0</h3>
      </div>

    </div> */}

    <div className="github-repos">

      <h3>Some Public Repositories.....</h3>

      {value?.repos?.map((repo) => (

        <div key={repo.name} className="repo-card">

          <h4>{repo.name}</h4>

        </div>

      ))}

    </div>

  </div>
);
};

export default Github;