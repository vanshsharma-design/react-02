import React from 'react'
  import User from './components/User.jsx';
import Card from './components/card.jsx';
const App = () => {
   const jobOpenings = [
  {
    brandLogo: "https://logo.clearbit.com/google.com",
    companyName: "Google",
    datePosted: "5 days ago",
    postTag: "Full-time",
    tag2: "Senior Level",
    pay: "$85/hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/meta.com",
    companyName: "Meta",
    datePosted: "2 weeks ago",
    postTag: "Full-time",
    tag2: "Junior Level",
    pay: "$60/hour",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/amazon.com",
    companyName: "Amazon",
    datePosted: "10 days ago",
    postTag: "Part-time",
    tag2: "Senior Level",
    pay: "$55/hour",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/apple.com",
    companyName: "Apple",
    datePosted: "3 weeks ago",
    postTag: "Full-time",
    tag2: "Senior Level",
    pay: "$90/hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/netflix.com",
    companyName: "Netflix",
    datePosted: "1 week ago",
    postTag: "Part-time",
    tag2: "Junior Level",
    pay: "$65/hour",
    location: "Pune, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/microsoft.com",
    companyName: "Microsoft",
    datePosted: "4 days ago",
    postTag: "Full-time",
    tag2: "Senior Level",
    pay: "$80/hour",
    location: "Noida, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/tesla.com",
    companyName: "Tesla",
    datePosted: "2 weeks ago",
    postTag: "Full-time",
    tag2: "Junior Level",
    pay: "$70/hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/openai.com",
    companyName: "OpenAI",
    datePosted: "5 weeks ago",
    postTag: "Full-time",
    tag2: "Senior Level",
    pay: "$100/hour",
    location: "Remote, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/nvidia.com",
    companyName: "NVIDIA",
    datePosted: "10 weeks ago",
    postTag: "Part-time",
    tag2: "Junior Level",
    pay: "$75/hour",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/adobe.com",
    companyName: "Adobe",
    datePosted: "6 days ago",
    postTag: "Full-time",
    tag2: "Senior Level",
    pay: "$85/hour",
    location: "Gurgaon, India"
  }
];

  return (
   <div class = 'parent'> 
      { jobOpenings.map(function(elem , idx ){
        return <div key = {idx} > <Card  company = {elem.companyName} post= {elem.postTag} tag2={elem.tag2} brandLogo={elem.brandLogo}  /></div>
      })}
    
   </div>
  )
}

export default App
 