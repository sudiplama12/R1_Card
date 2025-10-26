import React from "react";

import Card from "./component/Card";
function App() {
const jobOpenings = [
    {
      id: 1,
      brandLogo: "https://example.com/logos/technepal.png",
      companyName: "TechNepal Pvt. Ltd.",
      postTitle: "Frontend Developer",
      tag: "Full-time",
      location: "Kathmandu, Nepal",
      salary: "Rs. 80K - Rs. 100K/m",
      datePosted: "5 days ago"
    },
    {
      id: 2,
      brandLogo: "https://example.com/logos/nepaldata.png",
      companyName: "Nepal Data Systems",
      postTitle: "Data Analyst",
      tag: "Part-time",
      location: "Pokhara, Nepal",
      salary: "Rs. 40K - 60K/m",
      datePosted: "2 weeks ago"
    },
    {
      id: 3,
      brandLogo: "https://example.com/logos/himalsoft.png",
      companyName: "HimalSoft Technologies",
      postTitle: "UI/UX Designer",
      tag: "Full-time",
      location: "Lalitpur, Nepal",
      salary: "Rs. 90K - 120K/m",
      datePosted: "10 days ago"
    },
    {
      id: 4,
      brandLogo: "https://example.com/logos/everestlabs.png",
      companyName: "Everest Labs",
      postTitle: "Backend Engineer",
      tag: "Full-time",
      location: "Kathmandu, Nepal",
      salary: "Rs. 100K -  150K/m",
      datePosted: "3 weeks ago"
    },
    {
      id: 5,
      brandLogo: "https://example.com/logos/kantipurmedia.png",
      companyName: "Kantipur Media Group",
      postTitle: "Content Writer",
      tag: "Part-time",
      location: "Biratnagar, Nepal",
      salary: "Rs. 35K -  50K/m",
      datePosted: "1 week ago"
    },
    {
      id: 6,
      brandLogo: "https://example.com/logos/cloudnepal.png",
      companyName: "CloudNepal Solutions",
      postTitle: "DevOps Engineer",
      tag: "Full-time",
      location: "Kathmandu, Nepal",
      salary: "Rs. 120K - 160K/m",
      datePosted: "4 days ago"
    },
    {
      id: 7,
      brandLogo: "https://example.com/logos/greenenergy.png",
      companyName: "Green Energy Nepal",
      postTitle: "Project Manager",
      tag: "Full-time",
      location: "Hetauda, Nepal",
      salary: "Rs. 100K -  130K/month",
      datePosted: "6 weeks ago"
    },
    {
      id: 8,
      brandLogo: "https://example.com/logos/digitalhimal.png",
      companyName: "Digital Himalaya",
      postTitle: "Graphic Designer",
      tag: "Part-time",
      location: "Pokhara, Nepal",
      salary: "Rs. 50 - 70/m",
      datePosted: "8 days ago"
    },
    {
      id: 9,
      brandLogo: "https://example.com/logos/nepalfinance.png",
      companyName: "Nepal Finance Corp",
      postTitle: "Accountant",
      tag: "Full-time",
      location: "Butwal, Nepal",
      salary: "Rs.80,000 -100,000/m",
      datePosted: "2 weeks ago"
    },
    {
      id: 10,
      brandLogo: "https://example.com/logos/edunepal.png",
      companyName: "EduNepal Institute",
      postTitle: "IT Instructor",
      tag: "Part-time",
      location: "Dharan, Nepal",
      salary: "Rs.60K-80K/m",
      datePosted: "10 weeks ago"
    }
  ];

console.log(jobOpenings);
  return (
    <div className="parent">
      {jobOpenings.map(function(job,idex){
        return <Card company={job.companyName} post={job.brandLogo} l={job.location} t={job.tag} po={job.postTitle} date={job.datePosted} S={job.salary} b={job.brandLogo}/>

      })}
     
          
      
    </div>
    
  );
}

export default App;
