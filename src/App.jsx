import Card from "./card"
import {Bookmark} from 'lucide-react'

const App = () => {
  const jobOpenings = [
  {
    brandLogo: "https://cdn2.hubspot.net/hubfs/53/image8-2.jpg",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag: "Full-time",
    tag2: "Junior Level",
    pay: "$120/hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShBu0cnozmDr454aSmHhedZltGVgU8fTfZwA&s",
    companyName: "Microsoft",
    datePosted: "2 days ago",
    post: "Backend Engineer",
    tag: "Full-time",
    tag2: "Senior Level",
    pay: "$150/hour",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkQZwfIF1UdjlMBtjg4fmlfdGU0suXMgG5qA&s",
    companyName: "Amazon",
    datePosted: "1 day ago",
    post: "Cloud Architect",
    tag: "Part-time",
    tag2: "Senior Level",
    pay: "$140/hour",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://images.seeklogo.com/logo-png/32/2/tesla-logo-png_seeklogo-329764.png",
    companyName: "Tesla",
    datePosted: "7 days ago",
    post: "AI Researcher",
    tag: "Full-time",
    tag2: "Junior Level",
    pay: "$130/hour",
    location: "Pune, India"
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/previews/055/210/890/non_2x/meta-logo-square-rounded-meta-logo-meta-logo-free-download-free-png.png",
    companyName: "Meta",
    datePosted: "3 days ago",
    post: "UI/UX Designer",
    tag: "Part-time",
    tag2: "Mid Level",
    pay: "$100/hour",
    location: "Delhi, India"
  },
  {
    brandLogo: "https://1000logos.net/wp-content/uploads/2017/05/Color-NVIDIA-Logo.jpg",
    companyName: "NVIDIA",
    datePosted: "6 days ago",
    post: "Machine Learning Engineer",
    tag: "Full-time",
    tag2: "Senior Level",
    pay: "$160/hour",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://e7.pngegg.com/pngimages/912/682/png-clipart-apple-logo-brand-apple-company-trademark-thumbnail.png",
    companyName: "Apple",
    datePosted: "4 days ago",
    post: "iOS Developer",
    tag: "Full-time",
    tag2: "Mid Level",
    pay: "$135/hour",
    location: "Noida, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQa7aja0wWWohwV3UZsenQQa0mmjeNovFUX9g&s",
    companyName: "OpenAI",
    datePosted: "8 hours ago",
    post: "Prompt Engineer",
    tag: "Contract",
    tag2: "Senior Level",
    pay: "$180/hour",
    location: "Remote"
  }
];

  return (
    <div className="parent">
  {jobOpenings.map(function(elem){
  return <Card company={elem.companyName} post={elem.post} pay={elem.pay} location={elem.location} tag={elem.tag} tag2={elem.tag2} brandLogo={elem.brandLogo}/>
  })}
</div>
  )
}

export default App