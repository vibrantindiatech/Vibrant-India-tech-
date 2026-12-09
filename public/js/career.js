// Wire the existing Careers application modal used by the hero and job listings.
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('jobApplyModal');
  const form = document.getElementById('jobApplyForm');
  if (!modal || !form) return;
  const close = () => modal.classList.remove('active');
  document.getElementById('closeJobApplyModalBtn')?.addEventListener('click', close);
  modal.addEventListener('click', event => { if (event.target === modal) close(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') close(); });
  const status = document.createElement('p');
  status.className = 'career-application-status';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  form.append(status);
  let pending = false;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (pending || !form.reportValidity()) return;
    const file = document.getElementById('jobCvFile').files[0];
    if (!file) return;
    const button = form.querySelector('[type="submit"]');
    const original = button.innerHTML;
    pending = true;
    button.disabled = true;
    button.textContent = 'Submitting...';
    form.setAttribute('aria-busy', 'true');
    status.textContent = 'Sending your application...';
    status.dataset.state = 'pending';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const cvDataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      const payload = {
        jobTitle: document.getElementById('jobTitleSpan').textContent,
        name: document.getElementById('applicantName').value.trim(),
        email: document.getElementById('applicantEmail').value.trim(),
        phone: document.getElementById('applicantPhone').value.trim(),
        experience: document.getElementById('applicantExp').value.trim(),
        portfolio: document.getElementById('applicantPortfolio').value.trim(),
        cvFileName: file.name, cvDataUrl
      };
      const base = location.protocol === 'file:' ? 'http://localhost:5000' : VITT_API_BASE;
      const response = await fetch(base + '/api/careers/apply', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload), signal: controller.signal
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error('Application was not accepted');
      status.dataset.state = 'success';
      status.textContent = 'Thank you! Your application and resume have been received.';
      form.reset();
    } catch (error) {
      status.dataset.state = 'error';
      status.textContent = 'Your application could not be sent. Please try again. Your details are still here.';
    } finally {
      clearTimeout(timeout);
      pending = false;
      button.disabled = false;
      button.innerHTML = original;
      form.removeAttribute('aria-busy');
    }
  });
});
