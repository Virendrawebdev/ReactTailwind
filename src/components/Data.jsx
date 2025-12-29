const cricketProfiles = [
  {
    name: "Virat Kohli",
    profile: "virat.jpg",
    title: "Indian Cricket Team Batsman",
    description: "Virat Kohli is known for his aggressive batting style and consistency.",
    like: 125000,
    dislike: 1200,
    share: 5400,
    backgroundProfile: "virat-bg.jpg",
    follow: true
  },
  {
    name: "MS Dhoni",
    profile: "dhoni.jpg",
    title: "Former Indian Captain & Wicket Keeper",
    description: "MS Dhoni is famous for his calm leadership and finishing skills.",
    like: 210000,
    dislike: 900,
    share: 8200,
    backgroundProfile: "dhoni-bg.jpg",
    follow: false
  },
  {
    name: "Rohit Sharma",
    profile: "rohit.jpg",
    title: "Indian Cricket Team Opener",
    description: "Rohit Sharma is known as the Hitman for his explosive batting.",
    like: 175000,
    dislike: 1500,
    share: 6100,
    backgroundProfile: "rohit-bg.jpg",
    follow: true
  },
  {
    name: "Sachin Tendulkar",
    profile: "sachin.jpg",
    title: "Legendary Indian Cricketer",
    description: "Sachin Tendulkar is called the God of Cricket.",
    like: 300000,
    dislike: 500,
    share: 15000,
    backgroundProfile: "sachin-bg.jpg",
    follow: true
  }
];

const Data = (props) => {
    cricketProfiles.map(function(e){
return (
    <div >
     {console.log(e.name)}
     <h1 className="font-bold">bjndssm g</h1>
    </div>
    
  )
    })
  
}

export default Data
