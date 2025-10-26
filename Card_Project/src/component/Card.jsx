import React from "react";
import { Bookmark } from "lucide-react";
import downloadingImage from "./download.png"; // ✅ same folder
import "./App.css"; // ✅ same folder

function Card(props) {
   
  return (
    <div className="card">
      <div className="top">
       <img src={props.b}></img>
        <button className="btn">
          Save <Bookmark size={16} />
        </button>
      </div>

      <div className="center">
        <h4 style={{color:'black'}}>
         {props.company} <span style={{color:'red',fontSize:'12px'}}>• {props.date}</span>
        </h4>
        <h3>Senior UI/UX Designer</h3>
        <div className="job-tags">
          <h4>{props.t}</h4>
          <h4>{props.po}</h4>
        </div>
      </div>

      <div className="bottom">
        <div className="salary-location">
          <h3>{props.S}</h3>
          <p>{props.l}</p>
        </div>
        <button className="apply-btn">Apply Now</button>
      </div>
    </div>
  );
}

export default Card;
