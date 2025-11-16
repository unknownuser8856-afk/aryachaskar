// SkillShare Platform - Main Application

const app = {
  // State Management (using in-memory variables)
  currentUser: null,
  currentView: 'dashboard',
  currentCourse: null,
  selectedFile: null,
  users: [],
  videos: [],
  courses: [],
  enrollments: [],
  transactions: [],
  activities: [],

  // Initialize App
  init() {
    console.log('SkillShare Platform Initialized');
    this.initializeMockData();
  },

  // Initialize Mock Data
  initializeMockData() {
    // Create some sample courses
    this.courses = [
      {
        id: 1,
        title: 'Complete Web Development Bootcamp',
        description: 'Learn HTML, CSS, JavaScript, React, and Node.js from scratch',
        instructor: 'John Doe',
        instructorId: 2,
        category: 'Programming',
        price: 150,
        videos: [
          { id: 1, title: 'Introduction to Web Development', duration: '5:00' },
          { id: 2, title: 'HTML Fundamentals', duration: '5:00' },
          { id: 3, title: 'CSS Styling Basics', duration: '5:00' }
        ]
      },
      {
        id: 2,
        title: 'UI/UX Design Masterclass',
        description: 'Master the principles of user interface and experience design',
        instructor: 'Jane Smith',
        instructorId: 3,
        category: 'Design',
        price: 120,
        videos: [
          { id: 4, title: 'Design Thinking Fundamentals', duration: '5:00' },
          { id: 5, title: 'Wireframing Techniques', duration: '5:00' }
        ]
      },
      {
        id: 3,
        title: 'Digital Marketing Strategies',
        description: 'Learn modern digital marketing techniques and strategies',
        instructor: 'Mike Johnson',
        instructorId: 4,
        category: 'Business',
        price: 80,
        videos: [
          { id: 6, title: 'SEO Basics', duration: '5:00' },
          { id: 7, title: 'Social Media Marketing', duration: '5:00' }
        ]
      },
      {
        id: 4,
        title: 'Guitar for Beginners',
        description: 'Start your musical journey with guitar fundamentals',
        instructor: 'Sarah Williams',
        instructorId: 5,
        category: 'Music',
        price: 60,
        videos: [
          { id: 8, title: 'Guitar Anatomy', duration: '5:00' },
          { id: 9, title: 'First Chords', duration: '5:00' }
        ]
      },
      {
        id: 5,
        title: 'Photography Essentials',
        description: 'Learn the art and science of photography',
        instructor: 'David Brown',
        instructorId: 6,
        category: 'Photography',
        price: 100,
        videos: [
          { id: 10, title: 'Camera Settings', duration: '5:00' },
          { id: 11, title: 'Composition Rules', duration: '5:00' }
        ]
      },
      {
        id: 6,
        title: 'Yoga for Wellness',
        description: 'Improve your physical and mental health through yoga',
        instructor: 'Emma Davis',
        instructorId: 7,
        category: 'Fitness',
        price: 50,
        videos: [
          { id: 12, title: 'Basic Poses', duration: '5:00' },
          { id: 13, title: 'Breathing Techniques', duration: '5:00' }
        ]
      }
    ];
  },

  // Authentication
  login() {
    console.log('Simulating Replit Auth login...');
    // Simulate authentication delay
    setTimeout(() => {
      this.currentUser = {
        id: 1,
        name: 'Demo User',
        email: 'demo@skillshare.com',
        initials: 'DU',
        credits: 50,
        videosUploaded: 0,
        coursesTeaching: 0,
        coursesEnrolled: 0,
        bio: 'Passionate learner and educator'
      };
      
      // Initialize user data
      this.videos = [];
      this.enrollments = [];
      this.transactions = [
        {
          id: 1,
          type: 'Welcome Bonus',
          amount: 50,
          description: 'Welcome to SkillShare!',
          timestamp: new Date().toISOString()
        }
      ];
      this.activities = [
        {
          id: 1,
          action: 'Account Created',
          description: 'Welcome to SkillShare Platform',
          timestamp: new Date().toISOString()
        }
      ];
      
      this.showMainApp();
      this.updateUserInterface();
      this.navigate('dashboard');
    }, 500);
  },

  logout() {
    this.currentUser = null;
    this.currentView = 'dashboard';
    document.getElementById('auth-page').classList.add('active');
    document.getElementById('main-app').classList.remove('active');
  },

  showMainApp() {
    document.getElementById('auth-page').classList.remove('active');
    document.getElementById('main-app').classList.add('active');
  },

  // Navigation
  navigate(view) {
    this.currentView = view;
    
    // Hide all views
    const views = document.querySelectorAll('.view');
    views.forEach(v => v.classList.remove('active'));
    
    // Show selected view
    const viewId = view + '-view';
    const viewElement = document.getElementById(viewId);
    if (viewElement) {
      viewElement.classList.add('active');
    }
    
    // Load view-specific content
    switch(view) {
      case 'dashboard':
        this.loadDashboard();
        break;
      case 'browse':
        this.loadBrowseCourses();
        break;
      case 'my-courses':
        this.loadMyCourses();
        break;
      case 'my-teaching':
        this.loadMyTeaching();
        break;
      case 'upload':
        this.resetUploadForm();
        break;
      case 'create-course':
        this.loadCreateCourse();
        break;
      case 'transactions':
        this.loadTransactions();
        break;
      case 'profile':
        this.loadProfile();
        break;
    }
    
    // Close user menu if open
    const dropdown = document.getElementById('user-dropdown');
    if (dropdown) {
      dropdown.classList.remove('active');
    }
  },

  // Update UI with user data
  updateUserInterface() {
    if (!this.currentUser) return;
    
    // Update navigation
    document.getElementById('nav-credits').textContent = this.currentUser.credits;
    document.getElementById('user-initials').textContent = this.currentUser.initials;
    document.getElementById('dropdown-username').textContent = this.currentUser.name;
    document.getElementById('dropdown-email').textContent = this.currentUser.email;
  },

  toggleUserMenu() {
    const dropdown = document.getElementById('user-dropdown');
    dropdown.classList.toggle('active');
  },

  // Dashboard
  loadDashboard() {
    // Update stats
    document.getElementById('stat-credits').textContent = this.currentUser.credits;
    document.getElementById('stat-videos').textContent = this.videos.length;
    document.getElementById('stat-teaching').textContent = this.courses.filter(c => c.instructorId === this.currentUser.id).length;
    document.getElementById('stat-enrolled').textContent = this.enrollments.length;
    
    // Load activity
    const activityList = document.getElementById('activity-list');
    if (this.activities.length === 0) {
      activityList.innerHTML = `
        <div class="empty-state">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="var(--color-text-secondary)" stroke-width="2"/>
            <path d="M12 8V12" stroke="var(--color-text-secondary)" stroke-width="2" stroke-linecap="round"/>
            <circle cx="12" cy="16" r="1" fill="var(--color-text-secondary)"/>
          </svg>
          <p>No recent activity</p>
        </div>
      `;
    } else {
      activityList.innerHTML = this.activities.slice(0, 5).map(activity => `
        <div class="activity-item">
          <div class="activity-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="var(--color-primary)" stroke-width="2"/>
              <path d="M12 6V12L16 14" stroke="var(--color-primary)" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="activity-content">
            <strong>${activity.action}</strong>
            <span class="activity-time">${this.formatTimeAgo(activity.timestamp)}</span>
          </div>
        </div>
      `).join('');
    }
  },

  // Video Upload
  handleFileSelect(event) {
    const file = event.target.files[0];
    if (file) {
      const validTypes = ['video/mp4', 'video/webm'];
      if (!validTypes.includes(file.type)) {
        alert('Please select a valid video file (.mp4 or .webm)');
        return;
      }
      
      this.selectedFile = file;
      document.getElementById('file-upload-area').style.display = 'none';
      document.getElementById('file-selected').style.display = 'flex';
      document.getElementById('file-name').textContent = file.name;
    }
  },

  removeFile() {
    this.selectedFile = null;
    document.getElementById('video-file').value = '';
    document.getElementById('file-upload-area').style.display = 'flex';
    document.getElementById('file-selected').style.display = 'none';
  },

  handleVideoUpload(event) {
    event.preventDefault();
    
    if (!this.selectedFile) {
      alert('Please select a video file');
      return;
    }
    
    const title = document.getElementById('video-title').value;
    const description = document.getElementById('video-description').value;
    
    // Show progress
    document.getElementById('upload-progress').style.display = 'block';
    document.getElementById('upload-btn').disabled = true;
    
    // Simulate upload progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      document.getElementById('progress-fill').style.width = progress + '%';
      document.getElementById('progress-text').textContent = `Uploading... ${progress}%`;
      
      if (progress >= 100) {
        clearInterval(interval);
        this.completeVideoUpload(title, description);
      }
    }, 200);
  },

  completeVideoUpload(title, description) {
    // Add video to user's videos
    const video = {
      id: this.videos.length + 1,
      title,
      description,
      fileName: this.selectedFile.name,
      uploadedAt: new Date().toISOString(),
      userId: this.currentUser.id
    };
    this.videos.push(video);
    
    // Award 10 credits
    this.currentUser.credits += 10;
    
    // Add transaction
    this.transactions.push({
      id: this.transactions.length + 1,
      type: 'Video Upload',
      amount: 10,
      description: `Earned from uploading "${title}"`,
      timestamp: new Date().toISOString()
    });
    
    // Add activity
    this.activities.unshift({
      id: this.activities.length + 1,
      action: 'Video Uploaded',
      description: `Uploaded "${title}" and earned 10 credits`,
      timestamp: new Date().toISOString()
    });
    
    this.updateUserInterface();
    this.resetUploadForm();
    
    // Show success modal
    this.showModal(
      'Video Uploaded Successfully!',
      `You earned 10 credits! Your new balance is ${this.currentUser.credits} credits.`
    );
  },

  resetUploadForm() {
    document.getElementById('upload-form').reset();
    this.removeFile();
    document.getElementById('upload-progress').style.display = 'none';
    document.getElementById('upload-btn').disabled = false;
    document.getElementById('progress-fill').style.width = '0%';
  },

  // Browse Courses
  loadBrowseCourses() {
    this.filterCourses();
  },

  filterCourses() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const category = document.getElementById('category-filter').value;
    const priceRange = document.getElementById('price-filter').value;
    
    let filtered = this.courses.filter(course => {
      // Search filter
      const matchesSearch = course.title.toLowerCase().includes(searchTerm) ||
                           course.description.toLowerCase().includes(searchTerm) ||
                           course.instructor.toLowerCase().includes(searchTerm);
      
      // Category filter
      const matchesCategory = !category || course.category === category;
      
      // Price filter
      let matchesPrice = true;
      if (priceRange) {
        if (priceRange === '0-50') matchesPrice = course.price <= 50;
        else if (priceRange === '51-100') matchesPrice = course.price >= 51 && course.price <= 100;
        else if (priceRange === '101-200') matchesPrice = course.price >= 101 && course.price <= 200;
        else if (priceRange === '201+') matchesPrice = course.price > 200;
      }
      
      return matchesSearch && matchesCategory && matchesPrice;
    });
    
    this.renderCourses(filtered, 'courses-grid');
  },

  renderCourses(courses, containerId) {
    const container = document.getElementById(containerId);
    
    if (courses.length === 0) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="var(--color-text-secondary)" stroke-width="2"/>
            <path d="M12 8V12" stroke="var(--color-text-secondary)" stroke-width="2" stroke-linecap="round"/>
            <circle cx="12" cy="16" r="1" fill="var(--color-text-secondary)"/>
          </svg>
          <p>No courses found</p>
        </div>
      `;
      return;
    }
    
    container.innerHTML = courses.map(course => `
      <div class="course-card" onclick="app.viewCourseDetail(${course.id})">
        <div class="course-thumbnail">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
            <rect x="2" y="6" width="20" height="12" rx="2" stroke="var(--color-primary)" stroke-width="2"/>
            <path d="M10 9L14 12L10 15V9Z" fill="var(--color-primary)"/>
          </svg>
          <div class="video-count">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <rect x="2" y="6" width="20" height="12" rx="2" stroke="currentColor" stroke-width="2"/>
              <path d="M10 9L14 12L10 15V9Z" fill="currentColor"/>
            </svg>
            ${course.videos.length} videos
          </div>
        </div>
        <div class="course-content">
          <span class="course-category">${course.category}</span>
          <h3 class="course-title">${course.title}</h3>
          <div class="course-instructor">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="2"/>
              <path d="M4 20C4 16 7.58 12.8 12 12.8C16.42 12.8 20 16 20 20" stroke="currentColor" stroke-width="2"/>
            </svg>
            ${course.instructor}
          </div>
          <div class="course-footer">
            <div class="course-price">${course.price} <span>credits</span></div>
          </div>
        </div>
      </div>
    `).join('');
  },

  // Course Detail
  viewCourseDetail(courseId) {
    this.currentCourse = this.courses.find(c => c.id === courseId);
    if (!this.currentCourse) return;
    
    const isEnrolled = this.enrollments.some(e => e.courseId === courseId);
    const hasEnoughCredits = this.currentUser.credits >= this.currentCourse.price;
    
    const container = document.getElementById('course-detail-container');
    container.innerHTML = `
      <div class="course-detail-header">
        <button class="btn btn--secondary" onclick="app.navigate('browse')" style="margin-bottom: 16px;">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style="margin-right: 8px;">
            <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
          Back to Browse
        </button>
        
        <span class="course-category">${this.currentCourse.category}</span>
        <h1>${this.currentCourse.title}</h1>
        <p style="color: var(--color-text-secondary); margin: 16px 0;">${this.currentCourse.description}</p>
        
        <div class="course-detail-meta">
          <div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" style="vertical-align: middle; margin-right: 8px;">
              <circle cx="12" cy="8" r="4" stroke="var(--color-text-secondary)" stroke-width="2"/>
              <path d="M4 20C4 16 7.58 12.8 12 12.8C16.42 12.8 20 16 20 20" stroke="var(--color-text-secondary)" stroke-width="2"/>
            </svg>
            <span style="color: var(--color-text-secondary);">Instructor: <strong style="color: var(--color-text);">${this.currentCourse.instructor}</strong></span>
          </div>
          <div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" style="vertical-align: middle; margin-right: 8px;">
              <rect x="2" y="6" width="20" height="12" rx="2" stroke="var(--color-text-secondary)" stroke-width="2"/>
              <path d="M10 9L14 12L10 15V9Z" fill="var(--color-text-secondary)"/>
            </svg>
            <span style="color: var(--color-text-secondary);">${this.currentCourse.videos.length} Videos</span>
          </div>
          <div>
            <span style="font-size: 24px; font-weight: bold; color: var(--color-primary);">${this.currentCourse.price} credits</span>
          </div>
        </div>
        
        ${isEnrolled ? `
          <div class="status" style="display: inline-flex; margin-top: 16px;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style="margin-right: 8px;">
              <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
              <path d="M9 12L11 14L15 10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
            Enrolled
          </div>
        ` : `
          <button class="btn btn--primary btn--lg" onclick="app.enrollInCourse(${courseId})" 
                  ${!hasEnoughCredits ? 'disabled' : ''} style="margin-top: 16px;">
            ${hasEnoughCredits ? 'Enroll Now' : `Need ${this.currentCourse.price - this.currentUser.credits} more credits`}
          </button>
        `}
      </div>
      
      <div class="course-detail-body">
        <div class="video-player">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none">
            <rect x="2" y="6" width="20" height="12" rx="2" stroke="var(--color-text-secondary)" stroke-width="2"/>
            <path d="M10 9L14 12L10 15V9Z" fill="var(--color-text-secondary)"/>
          </svg>
        </div>
        
        <div class="course-videos-list">
          <h3>Course Content</h3>
          ${this.currentCourse.videos.map((video, index) => `
            <div class="video-list-item">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="var(--color-primary)" stroke-width="2"/>
                <path d="M10 8L16 12L10 16V8Z" fill="var(--color-primary)"/>
              </svg>
              <div style="flex: 1;">
                <strong>${index + 1}. ${video.title}</strong>
                <div style="color: var(--color-text-secondary); font-size: 12px;">${video.duration}</div>
              </div>
              ${isEnrolled ? '' : `
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <rect x="5" y="11" width="14" height="10" rx="2" stroke="var(--color-text-secondary)" stroke-width="2"/>
                  <path d="M8 11V7C8 4.79 9.79 3 12 3C14.21 3 16 4.79 16 7V11" stroke="var(--color-text-secondary)" stroke-width="2"/>
                </svg>
              `}
            </div>
          `).join('')}
        </div>
      </div>
    `;
    
    this.navigate('course-detail');
  },

  enrollInCourse(courseId) {
    const course = this.courses.find(c => c.id === courseId);
    if (!course) return;
    
    if (this.currentUser.credits < course.price) {
      alert('Insufficient credits');
      return;
    }
    
    // Deduct credits
    this.currentUser.credits -= course.price;
    
    // Add enrollment
    this.enrollments.push({
      id: this.enrollments.length + 1,
      courseId: course.id,
      enrolledAt: new Date().toISOString()
    });
    
    // Add transaction
    this.transactions.push({
      id: this.transactions.length + 1,
      type: 'Course Enrollment',
      amount: -course.price,
      description: `Enrolled in "${course.title}"`,
      timestamp: new Date().toISOString()
    });
    
    // Add activity
    this.activities.unshift({
      id: this.activities.length + 1,
      action: 'Course Enrolled',
      description: `Enrolled in "${course.title}"`,
      timestamp: new Date().toISOString()
    });
    
    this.updateUserInterface();
    
    // Show success and reload course detail
    this.showModal(
      'Successfully Enrolled!',
      `You are now enrolled in "${course.title}". Start learning now!`
    );
    
    // Reload course detail to show enrolled state
    setTimeout(() => {
      this.viewCourseDetail(courseId);
    }, 100);
  },

  // My Courses
  loadMyCourses() {
    const enrolledCourseIds = this.enrollments.map(e => e.courseId);
    const enrolledCourses = this.courses.filter(c => enrolledCourseIds.includes(c.id));
    this.renderCourses(enrolledCourses, 'my-courses-grid');
  },

  // My Teaching
  loadMyTeaching() {
    const teachingCourses = this.courses.filter(c => c.instructorId === this.currentUser.id);
    this.renderCourses(teachingCourses, 'my-teaching-grid');
  },

  // Create Course
  loadCreateCourse() {
    const videoSelection = document.getElementById('video-selection');
    
    if (this.videos.length === 0) {
      videoSelection.innerHTML = `
        <div class="empty-state">
          <p>You haven't uploaded any videos yet.</p>
          <button class="btn btn--primary" onclick="app.navigate('upload')" style="margin-top: 16px;">
            Upload Your First Video
          </button>
        </div>
      `;
    } else {
      videoSelection.innerHTML = this.videos.map(video => `
        <label class="video-checkbox">
          <input type="checkbox" name="course-videos" value="${video.id}">
          <span>${video.title}</span>
        </label>
      `).join('');
    }
  },

  handleCourseCreation(event) {
    event.preventDefault();
    
    const title = document.getElementById('course-title').value;
    const description = document.getElementById('course-description').value;
    const category = document.getElementById('course-category').value;
    const price = parseInt(document.getElementById('course-price').value);
    
    const selectedVideos = Array.from(document.querySelectorAll('input[name="course-videos"]:checked'))
      .map(checkbox => {
        const videoId = parseInt(checkbox.value);
        return this.videos.find(v => v.id === videoId);
      });
    
    if (selectedVideos.length === 0) {
      alert('Please select at least one video for the course');
      return;
    }
    
    // Create course
    const course = {
      id: this.courses.length + 1,
      title,
      description,
      category,
      price,
      instructor: this.currentUser.name,
      instructorId: this.currentUser.id,
      videos: selectedVideos.map(v => ({
        id: v.id,
        title: v.title,
        duration: '5:00'
      }))
    };
    
    this.courses.push(course);
    
    // Add activity
    this.activities.unshift({
      id: this.activities.length + 1,
      action: 'Course Created',
      description: `Created "${title}" with ${selectedVideos.length} videos`,
      timestamp: new Date().toISOString()
    });
    
    this.showModal(
      'Course Created Successfully!',
      `"${title}" is now available for students to enroll.`
    );
    
    document.getElementById('create-course-form').reset();
    setTimeout(() => this.navigate('my-teaching'), 1500);
  },

  // Transactions
  loadTransactions() {
    const transactionList = document.getElementById('transaction-list');
    
    if (this.transactions.length === 0) {
      transactionList.innerHTML = `
        <div class="empty-state">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="var(--color-text-secondary)" stroke-width="2"/>
          </svg>
          <p>No transactions yet</p>
        </div>
      `;
    } else {
      transactionList.innerHTML = this.transactions.map(transaction => `
        <div class="transaction-item">
          <div class="transaction-info">
            <strong>${transaction.type}</strong>
            <span>${transaction.description}</span>
            <span>${this.formatTimeAgo(transaction.timestamp)}</span>
          </div>
          <div class="transaction-amount ${transaction.amount > 0 ? 'positive' : 'negative'}">
            ${transaction.amount > 0 ? '+' : ''}${transaction.amount}
          </div>
        </div>
      `).join('');
    }
  },

  // Profile
  loadProfile() {
    document.getElementById('profile-name').value = this.currentUser.name;
    document.getElementById('profile-email').value = this.currentUser.email;
    document.getElementById('profile-bio').value = this.currentUser.bio || '';
  },

  handleProfileUpdate(event) {
    event.preventDefault();
    
    this.currentUser.name = document.getElementById('profile-name').value;
    this.currentUser.bio = document.getElementById('profile-bio').value;
    
    this.updateUserInterface();
    
    this.showModal(
      'Profile Updated',
      'Your profile has been updated successfully.'
    );
  },

  // Modal
  showModal(title, message) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-message').textContent = message;
    document.getElementById('success-modal').classList.add('active');
  },

  closeModal() {
    document.getElementById('success-modal').classList.remove('active');
  },

  // Utility Functions
  formatTimeAgo(timestamp) {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInSeconds = Math.floor((now - time) / 1000);
    
    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    return `${Math.floor(diffInSeconds / 86400)} days ago`;
  }
};

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => app.init());
} else {
  app.init();
}

// Close dropdown when clicking outside
document.addEventListener('click', (event) => {
  const userMenu = document.querySelector('.user-menu');
  const dropdown = document.getElementById('user-dropdown');
  if (userMenu && dropdown && !userMenu.contains(event.target)) {
    dropdown.classList.remove('active');
  }
});