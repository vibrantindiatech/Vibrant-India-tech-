const express = require('express');
const cors = require('cors');
const path = require('path');
const { 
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
} = require('./data/store');

const app = express();
const PORT = process.env.PORT || 5000;
const publicDir = path.join(__dirname, 'public');

// Enable CORS and JSON body parsing (50mb limit for CMS image uploads)
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Serve static frontend files (HTML/CSS/JS/images)
app.use(express.static(publicDir));

// ==========================================
// ADMIN AUTHENTICATION
// ==========================================
const ADMIN_USER = 'admin';
const ADMIN_PASS = process.env.ADMIN_PASSWORD;

app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body;

  if (ADMIN_PASS && username === ADMIN_USER && password === ADMIN_PASS) {
    const token = `VITT-SESSION-${Date.now()}-ADMIN-AUTH`;
    console.log(`[ADMIN API] Successful login by ${username}`);
    return res.json({
      success: true,
      message: 'Admin login successful',
      token,
      user: { username: 'admin', role: 'Administrator' }
    });
  }

  console.log(`[ADMIN API] Failed login attempt for username: ${username}`);
  return res.status(401).json({
    success: false,
    message: 'Invalid Admin Username or Password.'
  });
});

// Admin CMS Site Settings Endpoints
app.get('/api/site-settings', (req, res) => {
  const settings = readSettings();
  res.json({ success: true, settings });
});

app.post('/api/admin/site-settings', (req, res) => {
  const settings = req.body;
  const saved = writeSettings(settings);
  if (saved) {
    console.log(`[ADMIN CMS] Site Settings Updated:`, settings);
    res.json({ success: true, message: '⚡ Site Settings & CMS content updated live across the website!' });
  } else {
    res.status(500).json({ success: false, message: 'Failed to update site settings.' });
  }
});

// Admin Lead Status Update Endpoint
app.patch('/api/admin/inquiry-status/:id', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const updated = updateInquiryStatus(id, status);
  if (updated) {
    res.json({ success: true, message: `Status for ${id} updated to ${status}`, data: updated });
  } else {
    res.status(404).json({ success: false, message: 'Inquiry not found' });
  }
});

// Admin Delete Endpoints
app.delete('/api/admin/inquiry/:id', (req, res) => {
  const { id } = req.params;
  const deleted = deleteInquiry(id);
  if (deleted) {
    res.json({ success: true, message: `Inquiry ${id} deleted successfully.` });
  } else {
    res.status(404).json({ success: false, message: 'Inquiry not found.' });
  }
});

app.delete('/api/admin/application/:id', (req, res) => {
  const { id } = req.params;
  const deleted = deleteApplication(id);
  if (deleted) {
    res.json({ success: true, message: `Application ${id} deleted successfully.` });
  } else {
    res.status(404).json({ success: false, message: 'Application not found.' });
  }
});

app.delete('/api/admin/quote/:id', (req, res) => {
  const { id } = req.params;
  const deleted = deleteQuote(id);
  if (deleted) {
    res.json({ success: true, message: `Quote ${id} deleted successfully.` });
  } else {
    res.status(404).json({ success: false, message: 'Quote not found.' });
  }
});

// ==========================================
// REST API ENDPOINTS
// ==========================================

// Health check API
app.get('/api/health', (req, res) => {
  const inquiries = readData('inquiries.json');
  const applications = readData('applications.json');
  const quotes = readData('quotes.json');

  res.json({
    status: 'OK',
    service: 'Vibrant India Tech API Server',
    timestamp: new Date().toISOString(),
    stats: {
      totalInquiries: inquiries.length,
      totalApplications: applications.length,
      totalQuotes: quotes.length
    }
  });
});

// Contact Form Submission API
app.post('/api/contact', (req, res) => {
  const { name, email, phone, service, message } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: 'Name and email address are required fields.'
    });
  }

  const record = saveInquiry({
    type: 'Contact Form',
    name,
    email,
    phone: phone || 'N/A',
    service: service || 'General Inquiry',
    message: message || ''
  });

  console.log(`[API] New Contact Inquiry saved: ${record.id} (${name} - ${email})`);

  res.status(201).json({
    success: true,
    message: '⚡ Thank you! Your inquiry has been received. Our team will contact you within 2 hours.',
    data: record
  });
});

// Consultation Strategy Call API
app.post('/api/consultation', (req, res) => {
  const { name, email, phone, subject } = req.body;

  if (!name || !email || !phone) {
    return res.status(400).json({
      success: false,
      message: 'Name, email, and phone number are required for strategy call bookings.'
    });
  }

  const record = saveInquiry({
    type: 'Strategy Call Consultation',
    name,
    email,
    phone,
    subject: subject || 'General Consultation'
  });

  console.log(`[API] New Strategy Call Booked: ${record.id} (${name} - ${phone})`);

  res.status(201).json({
    success: true,
    message: '⚡ Thank you! Your consultation request has been submitted. Our strategy team will reach out within 2 hours.',
    data: record
  });
});

// Cost Estimator Proposal API
app.post('/api/quote', (req, res) => {
  const { category, scope, addons, totalEstimate } = req.body;

  const record = saveQuote({
    category: category || 'Web Development',
    scope: scope || 'Standard',
    addons: addons || [],
    totalEstimate: totalEstimate || 'Custom Quote'
  });

  console.log(`[API] New Project Quote Saved: ${record.id} (Category: ${category}, Estimate: ${totalEstimate})`);

  res.status(201).json({
    success: true,
    message: '🚀 Your custom project estimate has been recorded. Our team will prepare a detailed proposal document.',
    data: record
  });
});

// Free Technical & SEO Audit Request API
app.post('/api/audit', (req, res) => {
  const { websiteUrl, email, phone } = req.body;

  if (!websiteUrl || !email) {
    return res.status(400).json({
      success: false,
      message: 'Website URL and email address are required.'
    });
  }

  const record = saveInquiry({
    type: 'Free Technical & SEO Audit Request',
    name: 'Audit Lead',
    email,
    phone: phone || 'N/A',
    service: 'SEO & Performance Audit',
    message: `Audit Requested for Domain: ${websiteUrl}`
  });

  console.log(`[API] New Audit Request saved: ${record.id} (${websiteUrl} - ${email})`);

  res.status(201).json({
    success: true,
    message: `⚡ Audit request received for ${websiteUrl}! Our technical lead will email your comprehensive 15-page audit report within 4 hours.`,
    data: record
  });
});

// Careers & Job Application Submission API
app.post('/api/careers/apply', (req, res) => {
  const { jobTitle, name, email, phone, experience, portfolio, cvFileName, cvDataUrl, cvUrl } = req.body;

  if (!name || !email || !phone) {
    return res.status(400).json({
      success: false,
      message: 'Name, email, and phone number are required for job applications.'
    });
  }

  const record = saveApplication({
    jobTitle: jobTitle || 'General Engineering Role',
    name,
    email,
    phone,
    experience: experience || 'Not specified',
    portfolio: portfolio || 'N/A',
    cvFileName: cvFileName || '',
    cvDataUrl: cvDataUrl || '',
    cvUrl: cvUrl || ''
  });

  console.log(`[API] New Job Application & CV Submitted: ${record.id} (${jobTitle} - ${name})`);

  res.status(201).json({
    success: true,
    message: `🎉 Application & CV for ${record.jobTitle} submitted successfully! Our HR team will review your resume and contact you within 24 hours.`,
    data: record
  });
});

// Admin GET Endpoints
app.get('/api/inquiries', (req, res) => {
  res.json({ success: true, data: readData('inquiries.json') });
});

app.get('/api/applications', (req, res) => {
  res.json({ success: true, data: readData('applications.json') });
});

app.get('/api/quotes', (req, res) => {
  res.json({ success: true, data: readData('quotes.json') });
});

// Route for /admin.html
app.get('/admin', (req, res) => {
  res.sendFile(path.join(publicDir, 'admin.html'));
});

// Fallback route: serve index.html for non-API GET requests
app.get('*', (req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'));
});

// Start Server
app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`🚀 Vibrant India Tech API Server running on port ${PORT}`);
  console.log(`🌐 Website URL: http://localhost:${PORT}`);
  console.log(`🔑 Admin Dashboard: http://localhost:${PORT}/admin.html`);
  console.log(`⚡ Health Check: http://localhost:${PORT}/api/health`);
  console.log(`====================================================`);
});
