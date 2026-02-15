import React from 'react'
import Card from './components/Card'


const App = () => {


const jobOpenings = [
  {
    brandLogo: "https://cdn.pixabay.com/photo/2015/12/11/11/43/google-1088004_1280.png",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 42,
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://tse3.mm.bing.net/th/id/OIP.3it2aYi15bnxjE3n1pakWAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    companyName: "Apple",
    datePosted: "2 weeks ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 48,
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://tse2.mm.bing.net/th/id/OIP.OrYaE0qk9sFazlghjXhIoAHaHk?rs=1&pid=ImgDetMain&o=7&rm=3",
    companyName: "Amazon",
    datePosted: "10 days ago",
    post: "Software Development Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 40,
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://tse2.mm.bing.net/th/id/OIP.YPXDR-Giwda93WAPlOk8EAHaGi?rs=1&pid=ImgDetMain&o=7&rm=3https://logo.clearbit.com/microsoft.com",
    companyName: "Microsoft",
    datePosted: "1 week ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 55,
    location: "Noida, India"
  },
  {
    brandLogo: "https://vignette2.wikia.nocookie.net/logopedia/images/b/b2/NetflixIcon2016.jpg/revision/latest/scale-to-width-down/2000?cb=20160620223003",
    companyName: "Netflix",
    datePosted: "3 weeks ago",
    post: "React Developer",
    tag1: "Contract",
    tag2: "Senior Level",
    pay: 65,
    location: "Remote, India"
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/previews/004/263/114/original/meta-logo-meta-by-facebook-icon-editorial-logo-for-social-media-free-vector.jpg",
    companyName: "Meta (Facebook)",
    datePosted: "6 days ago",
    post: "UI Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 50,
    location: "Gurgaon, India"
  },
  {
    brandLogo: "https://tse1.explicit.bing.net/th/id/OIP.j56gzk49LS4_fMWubGYKCAHaGu?rs=1&pid=ImgDetMain&o=7&rm=3",
    companyName: "Adobe",
    datePosted: "4 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 45,
    location: "Noida, India"
  },
  {
    brandLogo: "https://tse3.mm.bing.net/th/id/OIP.NF9pXP4AlXPqSgrCBRhnsQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    companyName: "Uber",
    datePosted: "12 days ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 52,
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://tse2.mm.bing.net/th/id/OIP.WwDvKVy6R0Z4cX_YcM1T2AHaH-?rs=1&pid=ImgDetMain&o=7&rm=3",
    companyName: "Airbnb",
    datePosted: "8 days ago",
    post: "Web Engineer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: 38,
    location: "Remote, India"
  },
  {
    brandLogo: "https://th.bing.com/th/id/R.9978629ce428e500fe4805af8531c399?rik=901q0FgBPKoBJw&riu=http%3a%2f%2f4.bp.blogspot.com%2f-gss0AkZdLsE%2fVEfGUtBst3I%2fAAAAAAAAF6w%2flZsT578rtgQ%2fs1600%2fLogo%252BNvidia.png&ehk=BwKUO45jh9PeA8fPn6UkKH3XTb8nxk%2f4tKPTI5D9qco%3d&risl=&pid=ImgRaw&r=0",
    companyName: "NVIDIA",
    datePosted: "5 weeks ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 60,
    location: "Pune, India"
  }
];

  return (
    <div className='parent'>

      {jobOpenings.map(function(elem, idx){
        return <div key={idx}>
          <Card company={elem.companyName} post = {elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} brandLogo={elem.brandLogo} datePosted={elem.datePosted} location={elem.location}/>
        </div>
      })}
      

    </div>
  )
}

export default App;

