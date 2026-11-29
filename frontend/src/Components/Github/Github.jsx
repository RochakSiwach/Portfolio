import React, { useEffect, useState } from "react";
import './Github.css';


const Github = () => { 

  console.log("Github Component Running");

    const [data, setData] = useState(null)
    const [value, setValue] = useState(null)

    useEffect(()=>{
      
      async function handleGithubData(){

        try {

          const response = await fetch("http://localhost:3000/api/github/profile");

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
          
          const response = await fetch("http://localhost:3000/api/github/repos")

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
    <div>
      <div className="github">
          <p>Repo : {data?.profileData?.public_repos}</p>
          <p>created_at : {data?.profileData?.created_at}</p>

          <p>Pushed_AT : {value?.pushed_at}</p>

      </div>
    </div>
  );
};

export default Github;
