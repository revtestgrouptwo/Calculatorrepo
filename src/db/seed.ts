import { db } from "./index";
import { profiles } from "./schema";

const profileSeed = [
  {
    name: "Ananya Joseph",
    age: 29,
    city: "Bengaluru",
    state: "Karnataka",
    denomination: "CSI",
    churchInvolvement: "Worship team & young adults",
    faithPractice: "Prayer, Scripture, and Sunday worship",
    education: "MBA, Christ University",
    profession: "Product manager",
    marriageTimeline: "Within 1–2 years",
    about:
      "I value a faith that is lived with joy, humility, and a willingness to serve. Sundays usually find me at church, over coffee with friends, or planning my next trip home to Kerala.",
    imageUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85",
    verified: true,
  },
  {
    name: "Joel Mathew",
    age: 31,
    city: "Kochi",
    state: "Kerala",
    denomination: "Marthoma",
    churchInvolvement: "Choir & community outreach",
    faithPractice: "Daily devotion and family worship",
    education: "B.Tech, NIT Calicut",
    profession: "Software architect",
    marriageTimeline: "Ready when it feels right",
    about:
      "Steady, curious, and close to my family. I am happiest when building something useful, cooking for people I love, or taking a long walk by the water.",
    imageUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85",
    verified: true,
  },
  {
    name: "Maria D'Souza",
    age: 28,
    city: "Mumbai",
    state: "Maharashtra",
    denomination: "Catholic",
    churchInvolvement: "Parish choir & teaching",
    faithPractice: "Mass, reflection, and service",
    education: "MA, St. Xavier's College",
    profession: "School counsellor",
    marriageTimeline: "Within 1–2 years",
    about:
      "Warm conversations, meaningful work, and a home filled with welcome matter to me. I am looking for a partnership rooted in faith, kindness, and shared responsibility.",
    imageUrl:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=85",
    verified: true,
  },
  {
    name: "David George",
    age: 30,
    city: "Hyderabad",
    state: "Telangana",
    denomination: "Pentecostal",
    churchInvolvement: "Youth mentor & worship",
    faithPractice: "Prayer, Bible study, and fellowship",
    education: "B.Des, Woxsen University",
    profession: "Design lead",
    marriageTimeline: "Within 1–2 years",
    about:
      "I am a thoughtful extrovert who believes a good marriage is built in the everyday details. Looking for someone who enjoys honest conversation and a little adventure.",
    imageUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85",
    verified: true,
  },
  {
    name: "Ruth Thomas",
    age: 27,
    city: "Chennai",
    state: "Tamil Nadu",
    denomination: "CSI",
    churchInvolvement: "Children's ministry",
    faithPractice: "Sunday worship and reflective prayer",
    education: "MBBS, Madras Medical College",
    profession: "Resident doctor",
    marriageTimeline: "Open to conversations",
    about:
      "My work keeps me close to people, and my faith keeps me grounded. I love filter coffee, old hymns, and making time for the people who matter.",
    imageUrl:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=85",
    verified: true,
  },
  {
    name: "Samuel Paul",
    age: 33,
    city: "Delhi",
    state: "Delhi",
    denomination: "Baptist",
    churchInvolvement: "Small group leader",
    faithPractice: "Scripture, worship, and service",
    education: "CA, ICAI",
    profession: "Finance controller",
    marriageTimeline: "Within 1–2 years",
    about:
      "Calm by nature, deeply invested in family, and always up for a good book. I hope to build a home where faith and laughter have equal room.",
    imageUrl:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=85",
    verified: true,
  },
];

for (const profile of profileSeed) {
  db.insert(profiles).values(profile).onConflictDoNothing().run();
}

console.log(`Seeded ${profileSeed.length} profiles.`);
