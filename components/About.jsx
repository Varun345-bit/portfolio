'use client';
import { useEffect } from 'react';

const ITEMS = [
  [
    "Aug – Dec 2026",
    "Data Annotation & Operations Intern",
    "Berg Technologies",
    "Label and validate datasets for machine learning."
  ],
  [
    "Jan – Apr 2025",
    "MERN Stack Intern",
    "Excellence Technology, Mohali",
    "Built a MERN web app from planning to deployment."
  ],
  [
    "Jun – Jul 2024",
    "MERN Stack Trainee",
    "Livewire, Jammu",
    "REST APIs, CRUD operations and user authentication."
  ],
  [
    "Jun – Jul 2023",
    "Web Development Intern",
    "Nucleon, IIT Jammu",
    "Responsive pages with HTML, CSS and JavaScript."
  ],
  [
    "2021 – 2025",
    "B.Tech in Computer Engineering",
    "University of Jammu",
    "Where it started."
  ]
];

export default function About() {
  useEffect(() => {
const items=document.querySelectorAll('.timeline li');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('wait');io.unobserve(e.target)}}));
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)items.forEach(li=>{li.classList.add('wait');io.observe(li)});
    return () => io.disconnect();
  }, []);
  return (
    <section id="about">
      <h2>My journey</h2>
      <ol className="timeline">
        {ITEMS.map(([date, role, place, text]) => (
          <li key={role}><span>{date}</span><h3>{role}</h3><strong>{place}</strong><p>{text}</p></li>
        ))}
      </ol>
    </section>
  );
}
