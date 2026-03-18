import "./App.css";
import { useState } from "react";

function App() {

  const [filter, setFilter] = useState("All");

  const projects = [
    {
      title: "AI-Powered Traffic & Conversion Prediction Tool",
      category: "AI & Machine Learning",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80",
      description: "An AI-enabled system that analyzes traffic metrics, applies regression models, and forecasts user conversion behavior to support smarter digital decision-making.",
      link: "https://websitetrafficprediction-gniaputvpj5nrgwpp23xio.streamlit.app/"
    },
    {
      title: "Advanced Deepfake Image Identification Tool",
      category: "AI & Machine Learning",
      image: "https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?w=600&q=80",
      description: "Automated document extraction and classification for enterprise workflows."
    },
     {
      title: "Smart Language Translation Tool",
      category: "AI & Machine Learning",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80",
      description: "ML-based predictive system reducing equipment downtime."
    },
    {
      title: "Data Science Job Salaries – Insights & Analytics Dashboard",
      category: "Data Analytics",
      image: "https://www.kdnuggets.com/wp-content/uploads/Screenshot-2024-12-18-at-12.38.13.png",
      description: "Using advanced coding and visualization techniques, this project analyzes 37,000+ salary records to highlight salary differences by role, experience level, company size, and employment type.",
      link: "https://datasciencejobsalariesanalysis-fyxptxm8gnktwajw6x2yvq.streamlit.app/"
    },
    {
      title: "Python-Based Stock Performance Analysis of Major Banks",
      category: "Data Analytics",
      image: "https://miro.medium.com/v2/resize:fit:1400/1*STfrFPzQm7EyiMV_GcXLwQ.png",
      description: "An end-to-end financial analytics project analyzing top bank stocks and presenting key KPIs: average price growth, sharpest market drop, yearly performance metrics, and return-on-investment benchmarks.",
      link: "https://pyrunai.com/images/Stock_analysis_hw.pdf"
    },
    {
      title: "Supply Chain Delay & Optimization Analytics",
      category: "Data Analytics",
      image: "https://media.licdn.com/dms/image/v2/D4D12AQG5yASTjZ0obg/article-cover_image-shrink_720_1280/B4DZX8ME7uGkAI-/0/1743692779877?e=2147483647&v=beta&t=tJQEEkT-FZOW-jdr1UZH53o_aiNvrrVr8wLDlOOomUE",
      description: "An intelligence system designed to improve supply chain efficiency by analyzing delivery timelines, route dependencies, and vendor reliability. Key KPIs like average delay time, on-time delivery rate, vendor success ratio, and logistics bottleneck frequency are evaluated to uncover hidden inefficiencies.",
       link: null,
    },
    {
      title: "Dynamic Business Website Powered by React Frontend & Node Backend",
      category: "Web/App Development",
      image: "https://dfxbrma6dkuks.cloudfront.net/images/99999998308243420000_6c3618b8-d7fa-4314-8087-db93219cdc8f.jpg",
      description: "This website is a modern, fully responsive company platform built using React for the frontend and Node.js for the backend. It showcases our IT and data analytics services with a clean UI, fast performance, and smooth navigation.",
      link: "https://www.pyrunai.com"
    },
    {
      title: "E-commerce Mobile App",
      category: "Web/App Development",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80",
      description: "Cross-platform mobile app with AI-powered product recommendations.",
      link: null,
    },
    {
      title: "ADA Compliance Platform",
      category: "Web/App Development",
      image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=600&q=80",
      description: "Website accessibility compliance tool ensuring WCAG standards.",
      link: "https://www.pyrunai.com"
    },
     {
      title: "Applicant Tracking System Performance Dashboard",
      category: "Power BI Solutions",
      image: "https://www.slideteam.net/media/catalog/product/cache/1280x720/c/a/candidate_applicant_tracking_system_kpi_dashboard_adopting_digital_transformation_dt_ss_slide01.jpg",
      description: "A powerful recruitment analytics dashboard that provides complete visibility into the hiring process. It tracks application volume, candidate quality, recruiter output, and overall hiring efficiency.",
      link: "https://app.powerbi.com/view?r=eyJrIjoiMDYwZTQyMTEtMWIzMS00NDY2LWFjMGMtZTFjNmVmZDc1YzI2IiwidCI6ImMyMTRjYThkLTA0NWUtNGFlNy1hM2M2LWQ0YzUwMDQ2NzkxMyJ9"
    },
     {
      title: "USA Real-Estate Market Analytics Dashboard",
      category: "Power BI Solutions",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyTfq_mq7NGmkjPPbtDix_zR-V4mVsp8UUZw&s",
      description: "A visually rich dashboard designed to support real-estate investment decisions. It highlights pricing trends, market hotspots, inventory distribution, and investment-worthy regions across the USA.",
      link: "https://app.powerbi.com/view?r=eyJrIjoiOGE1MTIxMzYtZTQ1Ni00MjkwLWIwOWItYTBiNjYyY2IwMGM4IiwidCI6ImMyMTRjYThkLTA0NWUtNGFlNy1hM2M2LWQ0YzUwMDQ2NzkxMyJ9&pageName=9da571941c89c6b47031"
    },
     {
      title: "Customer Segmentation & Spend Analysis (Credit Cards)",
      category: "Power BI Solutions",
      image: "https://media.licdn.com/dms/image/v2/C4E12AQEHoqoV9xEi3w/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1632550527222?e=2147483647&v=beta&t=Evfc7zaBwH67S-t15SR1usi5bXGHurtVFUwQdsJySJw",
      description: "A powerful analytics dashboard that uncovers how customers use their credit cards, revealing patterns in spending behavior, delinquency risk, credit utilization, and customer profitability.",
      link: "https://app.powerbi.com/view?r=eyJrIjoiOTVhYjMxYTAtYTE3My00NDkyLWIyYjYtMDY3Mjg4ZDdkZWRlIiwidCI6ImMyMTRjYThkLTA0NWUtNGFlNy1hM2M2LWQ0YzUwMDQ2NzkxMyJ9&embedImagePlaceholder=true"
    },
    
  ];

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <div className="portfolio-page">

     <div className="header">

  <h1 className="title">PyrunAI Portfolio</h1>

  <div className="filter-buttons">
    <button onClick={() => setFilter("All")}>All</button>
    <button onClick={() => setFilter("AI & Machine Learning")}>AI & ML</button>
    <button onClick={() => setFilter("Data Analytics")}>Analytics</button>
    <button onClick={() => setFilter("Web/App Development")}>Development</button>
    <button onClick={() => setFilter("Power BI Solutions")}>Business Intelligence</button>
  </div>

</div>

<h1 className="projects">Projects</h1>

      <div className="portfolio-grid">

        {filteredProjects.map((project, index) => (
          <div className="card" key={index}>

            <img src={project.image} alt="project" />

            
<h3>{project.title}</h3>

<p>{project.description}</p>

<button
  onClick={() => {
    if (project.link) {
      window.open(project.link, "_blank");
    }
  }}
>
  View Project
</button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default App;