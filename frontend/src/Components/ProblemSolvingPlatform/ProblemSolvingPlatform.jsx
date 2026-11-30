import React, { useEffect, useState } from "react";
import "./ProblemSolvingPlatform.css";
import { SiLeetcode} from "react-icons/si";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const ProblemSolving = () => {
  const [data, setData] = useState(null);
  const [value, setValue] = useState(null);

  useEffect(() => {
    async function handleLeetCodeProfile() {
      try {
        const response = await fetch(
          `${API_URL}/api/leetcode/leetCode-profile`,
        );

        if (!response.ok) {
          throw new Error(`https error ${response.status}`);
        }

        const data = await response.json();

        console.log(data);

        setData(data);
      } catch (error) {
        console.log("Something went wrong");
        console.log("Active error : ", error);
      }
    }

    handleLeetCodeProfile();
  }, []);

  useEffect(() => {
    async function handleLeetCodeProblem() {
      try {
        const response = await fetch(
          `${API_URL}/api/leetcode/leetCode-profile/solved`,
        );

        if (!response.ok) {
          throw new Error(`https error ${response.status}`);
        }

const value = await response.json();

        setValue(value);
      } catch (error) {
        console.log("Something went wrong");
        console.log("Active error : ", error);
      }
    }

    handleLeetCodeProblem();
  }, []);

  

return (

  <div className="problemSolving">
    <div className="leetcodeCard">

      <div className="leetcodeHeader">
         <SiLeetcode size={30}/>
        {/* <span className="leetcodeStatus">LeetCode</span> */}
      </div>

      <div className="leetcodeDetails">

        <div className="leetcodeRow">
          <span className="statLabel">Problems Solved</span>
          <h3>{value?.solved?.total ?? 0}</h3>
        </div>

        <div className="leetcodeRow">
          <span className="statLabel">Total Submissions</span>
          <h3>
            {value?.submissions?.total?.[0]?.submissions ?? 0}
          </h3>
        </div>

      </div>

    </div>

    <div className="line"></div>

    <div className="problemFooter">
      <span>Code. Learn. Repeat.</span>
    </div>

  </div>
);

};

export default ProblemSolving;