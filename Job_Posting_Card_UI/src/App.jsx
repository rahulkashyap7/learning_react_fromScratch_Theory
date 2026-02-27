import Card from './components/Card'

const App = () => {

  const jobOpenings = [
    {
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQN1HgAOQZBf48TI55AvzbnfV0IFrCCrX6ldg&s",
      companyName: "Google",
      datePosted: "5 days ago",
      post: "Software Engineer",
      tag: "Full Time",
      tag2: "Junior Level",
      payPerHourUSD: 45,
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHWXIPNdXbKSE0eC4wiiIMmO7aTUjuws_4hw&s",
      companyName: "Apple",
      datePosted: "2 weeks ago",
      post: "iOS Developer",
      tag: "Full Time",
      tag2: "Senior Level",
      payPerHourUSD: 60,
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://i.pinimg.com/736x/95/d9/53/95d9534fab30d2a09cab60a9b2d65ec3.jpg",
      companyName: "Meta",
      datePosted: "10 days ago",
      post: "Frontend Engineer (React)",
      tag: "Full Time",
      tag2: "Mid Level",
      payPerHourUSD: 50,
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://static.vecteezy.com/system/resources/previews/014/018/561/non_2x/amazon-logo-on-transparent-background-free-vector.jpg",
      companyName: "Amazon",
      datePosted: "3 days ago",
      post: "Cloud Support Engineer",
      tag: "Full Time",
      tag2: "Junior Level",
      payPerHourUSD: 40,
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456",
      companyName: "Netflix",
      datePosted: "1 week ago",
      post: "Backend Engineer (Node.js)",
      tag: "Full Time",
      tag2: "Senior Level",
      payPerHourUSD: 70,
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDiQXGMUd-boRykgZmJXW-MG1JD2x8GHwIyw&s",
      companyName: "Microsoft",
      datePosted: "4 weeks ago",
      post: "Full Stack Developer",
      tag: "Full Time",
      tag2: "Mid Level",
      payPerHourUSD: 55,
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrwQfjxYHgFGWPe6kpIwq3xWtlcSrBgjqfbA&s",
      companyName: "Adobe",
      datePosted: "6 days ago",
      post: "UI/UX Engineer",
      tag: "Part Time",
      tag2: "Senior Level",
      payPerHourUSD: 48,
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Salesforce.com_logo.svg/1280px-Salesforce.com_logo.svg.png",
      companyName: "Salesforce",
      datePosted: "8 weeks ago",
      post: "DevOps Engineer",
      tag: "Full Time",
      tag2: "Senior Level",
      payPerHourUSD: 65,
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzV4cXMhZAMJHftWja1KkJv8RFT_KOkZj_Uw&s",
      companyName: "Oracle",
      datePosted: "12 days ago",
      post: "Database Engineer",
      tag: "Full Time",
      tag2: "Mid Level",
      payPerHourUSD: 52,
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Tesla_logo.png/500px-Tesla_logo.png",
      companyName: "Tesla",
      datePosted: "3 weeks ago",
      post: "Embedded Systems Engineer",
      tag: "Full Time",
      tag2: "Senior Level",
      payPerHourUSD: 75,
      location: "Mumbai, India"
    }
  ];

  return (
    <div className="parent">
      {jobOpenings.map(function (elem) {
        return <Card company={elem.companyName} logo={elem.brandLogo} datePosted={elem.datePosted} post={elem.post} tag1={elem.tag} tag2={elem.tag2} pay={elem.payPerHourUSD} location={elem.location} />
      })}
    </div>
  )
}

export default App