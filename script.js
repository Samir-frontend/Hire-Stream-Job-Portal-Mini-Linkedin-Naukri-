const jobs = [
  {
    id: 1,
    title: "Senior Frontend Developer",
    company: "TechCorp",
    location: "Remote",
    type: "Full Time",
    category: "Technology",
    salary: "$120k - $150k",
    posted: "2 days ago",
    logo: "fa-code",
    description: "We are looking for a skilled React developer to lead our frontend team."
  },
  {
    id: 2,
    title: "Digital Marketing Specialist",
    company: "Growthly",
    location: "New York, NY",
    type: "Full Time",
    category: "Marketing",
    salary: "$80k - $100k",
    posted: "1 day ago",
    logo: "fa-bullhorn",
    description: "Join our marketing team to drive growth through SEO, SEM, and social media campaigns."
  },
  {
    id: 3,
    title: "UX/UI Designer",
    company: "Creative Studio",
    location: "London, UK",
    type: "Contract",
    category: "Design",
    salary: "$60/hr",
    posted: "5 hours ago",
    logo: "fa-palette",
    description: "Create stunning user experiences for international clients."
  },
  {
    id: 4,
    title: "Backend Engineer (Node.js)",
    company: "DataSystems",
    location: "Remote",
    type: "Full Time",
    category: "Technology",
    salary: "$130k - $160k",
    posted: "3 days ago",
    logo: "fa-server",
    description: "Scale backend infrastructure using Node.js and AWS."
  },
  {
    id: 5,
    title: "Financial Analyst",
    company: "Global Finance",
    location: "Chicago, IL",
    type: "Full Time",
    category: "Finance",
    salary: "$90k - $115k",
    posted: "1 week ago",
    logo: "fa-chart-line",
    description: "Analyze market trends and provide financial insights."
  },
  {
    id: 6,
    title: "Product Manager",
    company: "Innovate AI",
    location: "San Francisco, CA",
    type: "Full Time",
    category: "Technology",
    salary: "$140k - $180k",
    posted: "4 days ago",
    logo: "fa-lightbulb",
    description: "Lead the development of our next-gen AI products."
  }
];

const companies = [
  { name: "Google", logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg", jobs: 150 },
  { name: "Microsoft", logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg", jobs: 85 },
  { name: "Amazon", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg", jobs: 210 },
  { name: "Meta", logo: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg", jobs: 45 }
];

let isLoggedIn = localStorage.getItem("hirestream_logged_in") === "true";
let currentUser = JSON.parse(localStorage.getItem("hirestream_user")) || null;
let currentCategoryFilter = "all";
let editingJobId = null;
let applications = JSON.parse(localStorage.getItem("hirestream_applications")) || [];

const sections = document.querySelectorAll(".page-section");
const navLinks = document.querySelectorAll(".nav-links a");
const loginModal = document.getElementById("loginModal");
const signupModal = document.getElementById("signupModal");
const jobModal = document.getElementById("jobModal");
const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");
const userMiniProfile = document.getElementById("userMiniProfile");
const profileDropdown = document.getElementById("profileDropdown");
const jobDetailsContent = document.getElementById("jobDetailsContent");
const jobsCount = document.getElementById("jobsCount");
const jobSearchInput = document.getElementById("jobSearch");
const locationSearchInput = document.getElementById("locationSearch");
const expFilter = document.getElementById("expFilter");
const salaryRange = document.getElementById("salaryRange");
const salaryValue = document.getElementById("salaryValue");
const sortJobs = document.getElementById("sortJobs");
const jobPostForm = document.getElementById("jobPostForm");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const logoutBtn = document.getElementById("logoutBtn");
const featuredJobsList = document.getElementById("featuredJobsList");
const allJobsList = document.getElementById("allJobsList");
const companiesList = document.getElementById("companiesList");
const userName = document.getElementById("userName");
const userHeadline = document.getElementById("userHeadline");
const userBio = document.getElementById("userBio");
const profileImg = document.getElementById("profileImg");
const uploadImg = document.getElementById("uploadImg");
const resumeInput = document.getElementById("resumeInput");
const resumeName = document.getElementById("resumeName");
const toSignup = document.getElementById("toSignup");
const toLogin = document.getElementById("toLogin");
const mobileMenuToggle = document.getElementById("mobileMenuToggle");
const navLinksWrap = document.getElementById("navLinks");
const searchJobsBtn = document.getElementById("searchJobsBtn");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");

function escapeHtml(str) {
  return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}

function showSection(sectionId) {
  sections.forEach(section => section.classList.toggle("active", section.id === sectionId));
  navLinks.forEach(link => {
    const onclick = link.getAttribute("onclick") || "";
    link.classList.toggle("active", onclick.includes(`'${sectionId}'`) || onclick.includes(`"${sectionId}"`));
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
  navLinksWrap?.classList.remove("active");
}

function renderJobs(jobList, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (!jobList.length) {
    container.innerHTML = `<div class="empty-state">Not Available</div>`;
    return;
  }

  container.innerHTML = jobList.map(job => `
    <div class="job-card">
      <div class="job-info">
        <div class="company-logo"><i class="fas ${job.logo}"></i></div>
        <div class="job-details">
          <span class="company-name">${escapeHtml(job.company)}</span>
          <h3>${escapeHtml(job.title)}</h3>
          <div class="job-meta">
            <span><i class="fas fa-location-dot"></i> ${escapeHtml(job.location)}</span>
            <span><i class="fas fa-money-bill"></i> ${escapeHtml(job.salary)}</span>
            <span><i class="fas fa-clock"></i> ${escapeHtml(job.posted)}</span>
          </div>
          <div class="job-tags">
            <span class="tag tag-full-time">${escapeHtml(job.type)}</span>
            <span class="tag tag-remote">${escapeHtml(job.category)}</span>
          </div>
        </div>
      </div>
      <div class="job-actions">
        <button class="btn btn-outline btn-sm" type="button" onclick="viewJobDetails(${job.id})">View Details</button>
        <button class="btn btn-primary btn-sm" type="button" onclick="applyForJob(${job.id})">Apply Now</button>
        <button class="btn btn-outline btn-sm" type="button" onclick="editJob(${job.id})">Edit</button>
        <button class="btn btn-outline btn-sm" type="button" onclick="deleteJob(${job.id})">Delete</button>
      </div>
    </div>
  `).join("");
}

function renderCompanies() {
  companiesList.innerHTML = companies.map(company => `
    <div class="company-card">
      <img src="${company.logo}" alt="${escapeHtml(company.name)}"
           onerror="this.onerror=null;this.src='https://via.placeholder.com/90?text=${encodeURIComponent(company.name)}'">
      <h3>${escapeHtml(company.name)}</h3>
      <p>${company.jobs} Open Positions</p>
      <button class="btn btn-text" type="button" onclick="showSection('jobs'); filterByCompany('${escapeHtml(company.name)}')">View Jobs</button>
    </div>
  `).join("");
}

function getFilteredJobs() {
  const query = (jobSearchInput?.value || "").trim().toLowerCase();
  const location = (locationSearchInput?.value || "").trim().toLowerCase();
  const exp = (expFilter?.value || "all").toLowerCase();
  const salaryLimit = Number(salaryRange?.value || 200);
  const sortValue = sortJobs?.value || "Newest First";
  let list = [...jobs];

  if (query) {
    list = list.filter(job =>
      job.title.toLowerCase().includes(query) ||
      job.company.toLowerCase().includes(query) ||
      job.category.toLowerCase().includes(query) ||
      job.description.toLowerCase().includes(query)
    );
  }

  if (location) {
    list = list.filter(job => job.location.toLowerCase().includes(location));
  }

  if (currentCategoryFilter !== "all") {
    list = list.filter(job => job.category.toLowerCase() === currentCategoryFilter.toLowerCase());
  }

  if (exp !== "all") {
    list = list.filter(job => {
      const title = job.title.toLowerCase();
      if (exp === "entry") return title.includes("junior") || title.includes("associate") || title.includes("intern");
      if (exp === "mid") return title.includes("developer") || title.includes("designer") || title.includes("engineer") || title.includes("specialist");
      if (exp === "senior") return title.includes("senior") || title.includes("lead") || title.includes("manager");
      return true;
    });
  }

  if (salaryLimit < 200) {
    list = list.filter(job => {
      const m = String(job.salary).match(/(\d+)/g);
      if (!m) return true;
      return Number(m[m.length - 1]) <= salaryLimit;
    });
  }

  if (sortValue === "Salary: High to Low") {
    list.sort((a, b) => {
      const getMax = s => {
        const m = String(s).match(/(\d+)/g);
        return m ? Number(m[m.length - 1]) : 0;
      };
      return getMax(b.salary) - getMax(a.salary);
    });
  } else if (sortValue === "Relevant") {
    list.sort((a, b) => a.title.localeCompare(b.title));
  } else {
    list.sort((a, b) => b.id - a.id);
  }

  return list;
}

function updateJobsView() {
  const list = getFilteredJobs();
  renderJobs(list, "allJobsList");
  jobsCount.innerText = `Showing ${list.length} jobs`;
}

function handleSearch() {
  currentCategoryFilter = "all";
  updateJobsView();
  showSection("jobs");
  if (!getFilteredJobs().length) {
    document.getElementById("allJobsList").innerHTML = `<div class="empty-state">Not Available</div>`;
  }
}

function viewJobDetails(id) {
  const job = jobs.find(j => j.id === id);
  if (!job) return;

  jobDetailsContent.innerHTML = `
    <div class="job-header-modal">
      <div class="flex-between">
        <div class="company-info-modal">
          <span class="company-name">${escapeHtml(job.company)}</span>
          <h2>${escapeHtml(job.title)}</h2>
        </div>
        <div class="job-tags">
          <span class="tag tag-full-time">${escapeHtml(job.type)}</span>
          <span class="tag tag-remote">${escapeHtml(job.location)}</span>
        </div>
      </div>
    </div>
    <hr>
    <div class="job-body-modal">
      <h3>Description</h3>
      <p>${escapeHtml(job.description)}</p>
      <br>
      <h3>Requirements</h3>
      <ul>
        <li>Bachelor's degree in related field</li>
        <li>Proven experience in ${escapeHtml(job.category)}</li>
        <li>Excellent communication skills</li>
      </ul>
    </div>
    <div class="job-footer-modal">
      <button class="btn btn-primary full-width" type="button" onclick="applyForJob(${job.id})">Apply for this Position</button>
    </div>
  `;
  jobModal.classList.add("active");
}

function applyForJob(id) {
  const job = jobs.find(j => j.id === id);
  if (!job) return;

  if (!isLoggedIn || !currentUser) {
    alert("Please login first to apply for jobs!");
    loginModal.classList.add("active");
    return;
  }

  const exists = applications.some(a => a.jobId === job.id && a.email === currentUser.email);
  if (exists) {
    alert("You already applied for this job.");
    return;
  }

  applications.push({
    jobId: job.id,
    title: job.title,
    company: job.company,
    email: currentUser.email,
    date: new Date().toLocaleDateString()
  });

  localStorage.setItem("hirestream_applications", JSON.stringify(applications));
  document.getElementById("applicationsList").innerHTML = applications.length
    ? applications.map(app => `
      <div class="empty-state" style="text-align:left;margin-bottom:12px;">
        <strong>${escapeHtml(app.title)}</strong><br>
        ${escapeHtml(app.company)}<br>
        Applied on ${escapeHtml(app.date)}
      </div>
    `).join("")
    : `<div class="empty-state">No applications yet.</div>`;

  alert(`Successfully applied for ${job.title} at ${job.company}!`);
  showSection("applications");
}

function filterByCategory(category) {
  currentCategoryFilter = category;
  showSection("jobs");
  updateJobsView();
}

function filterByCompany(companyName) {
  currentCategoryFilter = "all";
  const list = jobs.filter(job => job.company.toLowerCase().includes(companyName.toLowerCase()));
  renderJobs(list, "allJobsList");
  jobsCount.innerText = `Showing ${list.length} jobs from ${companyName}`;
  if (!list.length) document.getElementById("allJobsList").innerHTML = `<div class="empty-state">Not Available</div>`;
}

function resetFilters() {
  jobSearchInput.value = "";
  locationSearchInput.value = "";
  expFilter.value = "all";
  salaryRange.value = "200";
  salaryValue.innerText = "$200k+";
  sortJobs.value = "Newest First";
  currentCategoryFilter = "all";
  updateJobsView();
}

function editJob(id) {
  const job = jobs.find(j => j.id === id);
  if (!job) return;
  editingJobId = id;
  document.getElementById("jobTitle").value = job.title;
  document.getElementById("companyName").value = job.company;
  document.getElementById("jobLocation").value = job.location;
  document.getElementById("jobType").value = job.type;
  document.getElementById("jobCategory").value = job.category;
  document.getElementById("jobSalary").value = job.salary;
  document.getElementById("jobDescription").value = job.description;
  showSection("post-job");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteJob(id) {
  const idx = jobs.findIndex(j => j.id === id);
  if (idx === -1) return;
  if (!confirm("Delete this job post?")) return;
  jobs.splice(idx, 1);
  renderJobs(jobs.slice(0, 3), "featuredJobsList");
  updateJobsView();
  renderCompanies();
}

function toggleDropdown() {
  profileDropdown.classList.toggle("active");
}

function updateUIForLoggedInUser(user) {
  loginBtn.classList.add("hidden");
  signupBtn.classList.add("hidden");
  userMiniProfile.classList.remove("hidden");
  userName.innerText = user.name || "Welcome User";
  userHeadline.innerText = user.role === "employee" ? "Employee Portal Access" : "Candidate Portal Access";
  userBio.innerText = `Welcome ${user.name}, manage your profile, jobs, and applications from here.`;
  currentUser = user;
  isLoggedIn = true;
  localStorage.setItem("hirestream_logged_in", "true");
  localStorage.setItem("hirestream_user", JSON.stringify(user));
}

function logout() {
  isLoggedIn = false;
  currentUser = null;
  localStorage.removeItem("hirestream_logged_in");
  localStorage.removeItem("hirestream_user");
  loginBtn.classList.remove("hidden");
  signupBtn.classList.remove("hidden");
  userMiniProfile.classList.add("hidden");
  showSection("home");
}

function editBio() {
  const updated = prompt("Edit your bio:", userBio.innerText);
  if (updated !== null && updated.trim()) userBio.innerText = updated.trim();
}

window.showSection = showSection;
window.handleSearch = handleSearch;
window.viewJobDetails = viewJobDetails;
window.applyForJob = applyForJob;
window.filterByCategory = filterByCategory;
window.toggleDropdown = toggleDropdown;
window.editBio = editBio;
window.editJob = editJob;
window.deleteJob = deleteJob;
window.filterByCompany = filterByCompany;

loginBtn.addEventListener("click", () => loginModal.classList.add("active"));
signupBtn.addEventListener("click", () => signupModal.classList.add("active"));
searchJobsBtn.addEventListener("click", handleSearch);
resetFiltersBtn.addEventListener("click", resetFilters);

mobileMenuToggle.addEventListener("click", () => {
  navLinksWrap.classList.toggle("active");
});

document.querySelectorAll(".close-modal").forEach(close => {
  close.addEventListener("click", () => {
    loginModal.classList.remove("active");
    signupModal.classList.remove("active");
    jobModal.classList.remove("active");
  });
});

window.addEventListener("click", e => {
  if (e.target === loginModal) loginModal.classList.remove("active");
  if (e.target === signupModal) signupModal.classList.remove("active");
  if (e.target === jobModal) jobModal.classList.remove("active");
  if (!e.target.matches(".avatar") && profileDropdown.classList.contains("active")) {
    profileDropdown.classList.remove("active");
  }
});

loginForm.addEventListener("submit", e => {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value.trim();
  const stored = JSON.parse(localStorage.getItem(`hirestream_user_${email}`));

  if (!stored) {
    alert("No account found with this email. Please sign up first.");
    return;
  }

  if (stored.password !== password) {
    alert("Wrong password.");
    return;
  }

  updateUIForLoggedInUser(stored);
  loginModal.classList.remove("active");
  alert("Logged in successfully!");
});

signupForm.addEventListener("submit", e => {
  e.preventDefault();
  const role = document.querySelector(".tab-btn.active")?.dataset.tab || "candidate";
  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim().toLowerCase();
  const password = document.getElementById("signupPassword").value.trim();

  if (!name || !email || !password) {
    alert("Please fill all fields.");
    return;
  }

  const exists = localStorage.getItem(`hirestream_user_${email}`);
  if (exists) {
    alert("This email is already registered. Please login instead.");
    return;
  }

  const user = { name, email, password, role };
  localStorage.setItem(`hirestream_user_${email}`, JSON.stringify(user));
  updateUIForLoggedInUser(user);
  signupModal.classList.remove("active");
  alert("Account created successfully!");
});

logoutBtn.addEventListener("click", e => {
  e.preventDefault();
  logout();
});

toSignup.addEventListener("click", e => {
  e.preventDefault();
  loginModal.classList.remove("active");
  signupModal.classList.add("active");
});

toLogin.addEventListener("click", e => {
  e.preventDefault();
  signupModal.classList.remove("active");
  loginModal.classList.add("active");
});

document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
  });
});

jobPostForm.addEventListener("submit", e => {
  e.preventDefault();
  const title = document.getElementById("jobTitle").value.trim();
  const company = document.getElementById("companyName").value.trim();
  const location = document.getElementById("jobLocation").value.trim();
  const type = document.getElementById("jobType").value;
  const category = document.getElementById("jobCategory").value;
  const salary = document.getElementById("jobSalary").value.trim();
  const description = document.getElementById("jobDescription").value.trim();

  const newJob = {
    id: editingJobId || Date.now(),
    title,
    company,
    location,
    type,
    category,
    salary: salary || "Not specified",
    posted: editingJobId ? "Updated just now" : "Just now",
    logo: "fa-briefcase",
    description
  };

  if (editingJobId) {
    const idx = jobs.findIndex(j => j.id === editingJobId);
    if (idx !== -1) jobs[idx] = newJob;
    editingJobId = null;
    alert("Job updated successfully!");
  } else {
    jobs.unshift(newJob);
    alert("Job posted successfully!");
  }

  jobPostForm.reset();
  salaryValue.innerText = "$200k+";
  currentCategoryFilter = "all";
  renderJobs(jobs.slice(0, 3), "featuredJobsList");
  updateJobsView();
  renderCompanies();
  showSection("jobs");
});

uploadImg.addEventListener("change", e => {
  const file = e.target.files?.[0];
  if (!file) return;
  profileImg.src = URL.createObjectURL(file);
});

resumeInput.addEventListener("change", e => {
  const file = e.target.files?.[0];
  if (!file) return;
  resumeName.innerText = file.name;
});

expFilter.addEventListener("change", updateJobsView);
sortJobs.addEventListener("change", updateJobsView);
jobSearchInput.addEventListener("input", updateJobsView);
locationSearchInput.addEventListener("input", updateJobsView);
salaryRange.addEventListener("input", e => {
  salaryValue.innerText = `$${e.target.value}k+`;
  updateJobsView();
});

searchJobsBtn.addEventListener("click", () => {
  currentCategoryFilter = "all";
  updateJobsView();
  showSection("jobs");
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    loginModal.classList.remove("active");
    signupModal.classList.remove("active");
    jobModal.classList.remove("active");
    profileDropdown.classList.remove("active");
    navLinksWrap.classList.remove("active");
  }
});

window.addEventListener("load", () => {
  renderJobs(jobs.slice(0, 3), "featuredJobsList");
  updateJobsView();
  renderCompanies();

  if (salaryRange && salaryValue) salaryValue.innerText = `$${salaryRange.value}k+`;

  if (isLoggedIn && currentUser) {
    loginBtn.classList.add("hidden");
    signupBtn.classList.add("hidden");
    userMiniProfile.classList.remove("hidden");
    userName.innerText = currentUser.name;
    userHeadline.innerText = currentUser.role === "employee" ? "Employee Portal Access" : "Candidate Portal Access";
    userBio.innerText = `Welcome ${currentUser.name}, manage your profile, jobs, and applications from here.`;
  }

  document.getElementById("applicationsList").innerHTML = applications.length
    ? applications.map(app => `
      <div class="empty-state" style="text-align:left;margin-bottom:12px;">
        <strong>${escapeHtml(app.title)}</strong><br>
        ${escapeHtml(app.company)}<br>
        Applied on ${escapeHtml(app.date)}
      </div>
    `).join("")
    : `<div class="empty-state">No applications yet.</div>`;

  showSection("home");
});

