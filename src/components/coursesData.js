// src/data/coursesData.js

// Computer Science Images
import htmlImg from "../assets/html-css.jpg";
import jsImg from "../assets/javascript.jpg";
import reactImg from "../assets/react.jpg";
import nodeImg from "../assets/node.jpg";
import dsaImg from "../assets/dsa.jpg";

// Business Images
import analyticsImg from "../assets/analytics.jpg";
import financeImg from "../assets/finance.jpg";
import marketingImg from "../assets/marketing.jpg";
import entrepreneurImg from "../assets/entrepreneur.jpg";
import leadershipImg from "../assets/leadership.jpg";

// AI & ML Images
import pythonImg from "../assets/python.jpg";
import mlImg from "../assets/ml.jpg";
import deepImg from "../assets/deep-learning.jpg";
import nlpImg from "../assets/nlp.jpg";
import cvImg from "../assets/cv.jpg";

// Design Images
import uiImg from "../assets/ui.jpg";
import uxImg from "../assets/ux.jpg";
import photoshopImg from "../assets/photoshop.jpg";
import illustratorImg from "../assets/illustrator.jpg";
import figmaImg from "../assets/figma.jpg";

// Language Images
import englishImg from "../assets/english.jpg";
import businessEnglishImg from "../assets/business-english.jpg";
import frenchImg from "../assets/french.jpg";
import spanishImg from "../assets/spanish.jpg";
import germanImg from "../assets/german.jpg";

// Marketing Images
import seoImg from "../assets/seo.jpg";
import socialImg from "../assets/social.jpg";
import contentImg from "../assets/content.jpg";
import emailImg from "../assets/email.jpg";
import googleAdsImg from "../assets/googleads.jpg";

export const coursesData = {
  "computer-science": [
    { title: "HTML & CSS", desc: "Learn the basics of web development.", img: htmlImg, price: "₹499", duration: "15 days", extra: "Certificate + Hands-on experience" },
    { title: "JavaScript Basics", desc: "Interactive websites using JS.", img: jsImg, price: "₹699", duration: "20 days", extra: "Certificate + Hands-on experience" },
    { title: "React JS", desc: "Build modern frontend apps.", img: reactImg, price: "₹999", duration: "25 days", extra: "Certificate + Hands-on experience" },
    { title: "Node JS", desc: "Backend development with Node.", img: nodeImg, price: "₹899", duration: "22 days", extra: "Certificate + Hands-on experience" },
    { title: "Data Structures", desc: "Understand DSA concepts.", img: dsaImg, price: "₹599", duration: "18 days", extra: "Certificate + Hands-on experience" },
  ],

  "business": [
    { title: "Business Analytics", desc: "Make data-driven decisions.", img: analyticsImg, price: "₹599", duration: "15 days", extra: "Certificate + Hands-on experience" },
    { title: "Finance 101", desc: "Basics of corporate finance.", img: financeImg, price: "₹699", duration: "18 days", extra: "Certificate + Hands-on experience" },
    { title: "Marketing Fundamentals", desc: "Understand marketing mix.", img: marketingImg, price: "₹799", duration: "20 days", extra: "Certificate + Hands-on experience" },
    { title: "Entrepreneurship", desc: "Start your own venture.", img: entrepreneurImg, price: "₹899", duration: "22 days", extra: "Certificate + Hands-on experience" },
    { title: "Leadership Skills", desc: "Lead teams effectively.", img: leadershipImg, price: "₹699", duration: "18 days", extra: "Certificate + Hands-on experience" },
  ],

  "ai-ml": [
    { title: "Python for AI", desc: "Python essentials for AI.", img: pythonImg, price: "₹699", duration: "15 days", extra: "Certificate + Hands-on experience" },
    { title: "Machine Learning Basics", desc: "Supervised & unsupervised learning.", img: mlImg, price: "₹799", duration: "20 days", extra: "Certificate + Hands-on experience" },
    { title: "Deep Learning", desc: "Neural networks and models.", img: deepImg, price: "₹899", duration: "25 days", extra: "Certificate + Hands-on experience" },
    { title: "NLP", desc: "Natural language processing fundamentals.", img: nlpImg, price: "₹799", duration: "20 days", extra: "Certificate + Hands-on experience" },
    { title: "Computer Vision", desc: "Image recognition projects.", img: cvImg, price: "₹899", duration: "22 days", extra: "Certificate + Hands-on experience" },
  ],

  "design": [
    { title: "UI Design", desc: "User interface fundamentals.", img: uiImg, price: "₹699", duration: "15 days", extra: "Certificate + Hands-on experience" },
    { title: "UX Principles", desc: "User experience essentials.", img: uxImg, price: "₹699", duration: "15 days", extra: "Certificate + Hands-on experience" },
    { title: "Adobe Photoshop", desc: "Image editing and design.", img: photoshopImg, price: "₹799", duration: "20 days", extra: "Certificate + Hands-on experience" },
    { title: "Adobe Illustrator", desc: "Vector graphics design.", img: illustratorImg, price: "₹799", duration: "20 days", extra: "Certificate + Hands-on experience" },
    { title: "Figma Basics", desc: "Design collaborative interfaces.", img: figmaImg, price: "₹699", duration: "18 days", extra: "Certificate + Hands-on experience" },
  ],

  "language": [
    { title: "English Grammar", desc: "Basics of English.", img: englishImg, price: "₹399", duration: "10 days", extra: "Certificate + Hands-on experience" },
    { title: "Business English", desc: "Professional communication.", img: businessEnglishImg, price: "₹499", duration: "12 days", extra: "Certificate + Hands-on experience" },
    { title: "French Language", desc: "Beginner to intermediate.", img: frenchImg, price: "₹599", duration: "15 days", extra: "Certificate + Hands-on experience" },
    { title: "Spanish Language", desc: "Learn conversational Spanish.", img: spanishImg, price: "₹599", duration: "15 days", extra: "Certificate + Hands-on experience" },
    { title: "German Language", desc: "Basics of German.", img: germanImg, price: "₹599", duration: "15 days", extra: "Certificate + Hands-on experience" },
  ],

  "marketing": [
    { title: "SEO Basics", desc: "Optimize websites for search engines.", img: seoImg, price: "₹599", duration: "15 days", extra: "Certificate + Hands-on experience" },
    { title: "Social Media Marketing", desc: "Grow audience online.", img: socialImg, price: "₹699", duration: "18 days", extra: "Certificate + Hands-on experience" },
    { title: "Content Marketing", desc: "Engaging content creation.", img: contentImg, price: "₹699", duration: "18 days", extra: "Certificate + Hands-on experience" },
    { title: "Email Marketing", desc: "Effective email campaigns.", img: emailImg, price: "₹599", duration: "15 days", extra: "Certificate + Hands-on experience" },
    { title: "Google Ads", desc: "Paid search campaigns.", img: googleAdsImg, price: "₹699", duration: "18 days", extra: "Certificate + Hands-on experience" },
  ],
};
