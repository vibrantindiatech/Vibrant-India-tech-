const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname);

function ensureFileExists(filename, defaultContent = []) {
  const filePath = path.join(DATA_DIR, filename);
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(defaultContent, null, 2), 'utf-8');
  }
  return filePath;
}

function readData(filename) {
  try {
    const filePath = ensureFileExists(filename);
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw || '[]');
  } catch (err) {
    console.error(`Error reading ${filename}:`, err);
    return [];
  }
}

function writeData(filename, data) {
  try {
    const filePath = ensureFileExists(filename);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error(`Error writing ${filename}:`, err);
    return false;
  }
}

function readSettings() {
  try {
    const filePath = path.join(DATA_DIR, 'settings.json');
    if (!fs.existsSync(filePath)) {
      const defaultSettings = {
        bannerActive: true,
        bannerText: "⚡ SPECIAL OFFER: Save 20% on Annual Retainer Digital Engineering Plans! Schedule your free consultation today.",
        contactPhone: "+91 99244 88938",
        contactEmail: "info@vibrantindiatech.com",
        jobPositions: [
          {
            id: "app-dev",
            title: "Mobile App Developer",
            badge: "Mobile Engineering",
            experience: "2+ Years Experience",
            location: "Ahmedabad, Gujarat (Hybrid)",
            type: "Full-Time",
            salary: "₹4.5 LPA - ₹9.0 LPA",
            description: "Build cross-platform iOS & Android mobile applications using React Native, Flutter, and native REST APIs.",
            vacancies: 3,
            techTags: ["React Native", "Flutter", "iOS / Android", "REST API"],
            isOpen: true
          },
          {
            id: "fullstack-dev",
            title: "Full Stack Developer",
            badge: "Full Stack Engineering",
            experience: "3+ Years Experience",
            location: "Ahmedabad, Gujarat (On-Site)",
            type: "Full-Time",
            salary: "₹6.0 LPA - ₹12.0 LPA",
            description: "Architect scalable web platforms, microservices, and databases using React, Next.js, Node.js, and MongoDB.",
            vacancies: 4,
            techTags: ["React.js", "Next.js", "Node.js", "MongoDB"],
            isOpen: true
          },
          {
            id: "frontend-dev",
            title: "Frontend Developer",
            badge: "Frontend Engineering",
            experience: "1-3 Years Experience",
            location: "Ahmedabad, Gujarat (Hybrid)",
            type: "Full-Time",
            salary: "₹3.8 LPA - ₹7.5 LPA",
            description: "Design and engineer high-speed, pixel-perfect user interfaces using modern HTML5, CSS3, JavaScript ES6+, and React.",
            vacancies: 2,
            techTags: ["HTML5 / CSS3", "JavaScript ES6+", "React", "UI/UX Animations"],
            isOpen: true
          },
          {
            id: "qa-engineer",
            title: "QA & Automation Engineer",
            badge: "Quality Assurance",
            experience: "2+ Years Experience",
            location: "Ahmedabad, Gujarat (Hybrid)",
            type: "Full-Time",
            salary: "₹4.0 LPA - ₹7.0 LPA",
            description: "Ensure quality and reliability of web and mobile applications using Selenium, Cypress, Postman, and automated test cases.",
            vacancies: 1,
            techTags: ["Manual Testing", "Automation", "Selenium", "Cypress", "Postman API"],
            isOpen: true
          }
        ],
        teamMembers: [
          {
            id: "sahil-darji",
            name: "Sahil Darji",
            role: "Full Stack Developer",
            badge: "Full Stack Engineer",
            description: "Full Stack Developer specializing in React.js, Next.js, Node.js, and high-scalability web application architecture.",
            techTags: ["React.js", "Next.js", "Node.js", "MongoDB"]
          },
          {
            id: "jay-rana",
            name: "Jay Rana",
            role: "Full Stack Developer",
            badge: "Full Stack Engineer",
            description: "Full Stack Developer expert in API engineering, full-stack JavaScript solutions, database optimization, and cloud services.",
            techTags: ["JavaScript", "Vue.js", "Node.js", "PostgreSQL"]
          }
        ],
        dmProcess: [
          { step: "01", title: "Research & Strategy", desc: "We analyze your brand, target audience, competitors, and market trends to define a clear digital marketing strategy." },
          { step: "02", title: "Content & Creative Design", desc: "Our team creates engaging content, graphics, and ad creatives tailored to your brand to maximize audience engagement." },
          { step: "03", title: "Campaign Execution", desc: "We implement marketing campaigns across SEO, social media, PPC, email, and other channels to drive targeted traffic." },
          { step: "04", title: "Monitoring & Optimization", desc: "Campaigns are tracked, analyzed, and optimized for maximum ROI, engagement, and conversion growth." }
        ],
        dmTools: [
          { title: "Social Media Platforms", desc: "Expertise in Facebook, Instagram, LinkedIn, Twitter, and YouTube campaigns." },
          { title: "SEO & Analytics", desc: "Optimizing websites for search engines, tracking performance with Google Analytics & Search Console." },
          { title: "Email Marketing", desc: "Using platforms like Mailchimp, HubSpot, and Sendinblue to create effective email campaigns." },
          { title: "PPC & Ads Management", desc: "Managing Google Ads, Facebook Ads, and other PPC campaigns to drive traffic efficiently." },
          { title: "Performance Analytics", desc: "Monitoring KPIs, conversion rates, and campaign ROI to continuously optimize digital marketing efforts." },
          { title: "Content Marketing", desc: "Developing blogs, videos, infographics, and social content to boost engagement and SEO rankings." },
          { title: "Responsive Marketing", desc: "Optimizing campaigns for mobile users ensuring reach, visibility, and engagement across all devices." },
          { title: "Automation & CRM Tools", desc: "Using platforms like HubSpot, Zoho, and Salesforce to automate marketing workflows." }
        ],
        clients: [
          { id: "client-1", name: "Naroda Group", logo: "images/naroda_group.png", isActive: true },
          { id: "client-2", name: "Vibrant India Fair", logo: "images/vibrant_india_fair.png", isActive: true },
          { id: "client-3", name: "Dinesh Industries", logo: "images/dinesh_ind.png", isActive: true },
          { id: "client-4", name: "Felix By Sagar", logo: "images/felix.png", isActive: true },
          { id: "client-5", name: "Garuda", logo: "images/garuda.png", isActive: true },
          { id: "client-6", name: "Green Craft", logo: "images/green_craft.png", isActive: true },
          { id: "client-7", name: "Janki Metal", logo: "images/janki_metal.png", isActive: true },
          { id: "client-8", name: "Palak Selection", logo: "images/palak_selection.png", isActive: true },
          { id: "client-9", name: "VIT Trade", logo: "images/vit_trade.png", isActive: true }
        ],
        blogs: [
          {
            id: "blog-1",
            title: "The Future of AI in Business",
            category: "AI & Machine Learning",
            readTime: "5 min read",
            image: "images/blog_ai_business.png",
            excerpt: "How artificial intelligence is transforming operations, decision-making, and customer experience across enterprise verticals.",
            content: "Artificial Intelligence (AI) and Machine Learning (ML) have evolved from futuristic concepts into mission-critical business assets.",
            date: "Aug 01, 2026",
            isPublished: true
          },
          {
            id: "blog-2",
            title: "Why Businesses Are Moving to the Cloud",
            category: "Cloud Computing",
            readTime: "4 min read",
            image: "images/blog_cloud_infrastructure.png",
            excerpt: "Cloud computing drives scalability, flexibility, and cost efficiency across modern cloud-first architectures.",
            content: "Cloud transformation is no longer optional for growing enterprises.",
            date: "Jul 28, 2026",
            isPublished: true
          }
        ]
      };
      fs.writeFileSync(filePath, JSON.stringify(defaultSettings, null, 2), 'utf-8');
      return defaultSettings;
    }
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw || '{}');
  } catch (err) {
    console.error('Error reading settings.json:', err);
    return {};
  }
}

function writeSettings(settings) {
  try {
    const filePath = path.join(DATA_DIR, 'settings.json');
    fs.writeFileSync(filePath, JSON.stringify(settings, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('Error writing settings.json:', err);
    return false;
  }
}

function saveInquiry(inquiry) {
  const list = readData('inquiries.json');
  const record = {
    id: `INQ-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    status: 'New',
    ...inquiry,
    createdAt: new Date().toISOString()
  };
  list.unshift(record);
  writeData('inquiries.json', list);
  return record;
}

function updateInquiryStatus(id, status) {
  const list = readData('inquiries.json');
  const item = list.find(i => i.id === id);
  if (item) {
    item.status = status;
    writeData('inquiries.json', list);
    return item;
  }
  return null;
}

function deleteInquiry(id) {
  const list = readData('inquiries.json');
  const filtered = list.filter(item => item.id !== id);
  writeData('inquiries.json', filtered);
  return filtered.length < list.length;
}

function saveQuote(quote) {
  const list = readData('quotes.json');
  const record = {
    id: `QTE-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    ...quote,
    createdAt: new Date().toISOString()
  };
  list.unshift(record);
  writeData('quotes.json', list);
  return record;
}

function deleteQuote(id) {
  const list = readData('quotes.json');
  const filtered = list.filter(item => item.id !== id);
  writeData('quotes.json', filtered);
  return filtered.length < list.length;
}

function saveApplication(app) {
  const list = readData('applications.json');
  const record = {
    id: `APP-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    status: 'Applied',
    ...app,
    createdAt: new Date().toISOString()
  };
  list.unshift(record);
  writeData('applications.json', list);
  return record;
}

function deleteApplication(id) {
  const list = readData('applications.json');
  const filtered = list.filter(item => item.id !== id);
  writeData('applications.json', filtered);
  return filtered.length < list.length;
}

module.exports = {
  readData,
  readSettings,
  writeSettings,
  saveInquiry,
  updateInquiryStatus,
  deleteInquiry,
  saveQuote,
  deleteQuote,
  saveApplication,
  deleteApplication
};
