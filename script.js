// NEBULATOOLS - Convert Beyond Reality
// COMPLETE FIXED & ENHANCED - Premium Futuristic UI with Strict Validation

// ===== GLOBAL STATE MANAGER =====
const AppState = (function() {
    let currentSection = 'home';
    let previousSection = null;
    let currentTool = null;
    let uploadedFile = null;
    let activeModal = null;
    let isMobileMenuOpen = false;
    let isLoggedIn = false;
    let isLoading = false;
    let currentCategory = 'all';
    
    return {
        getCurrentSection: () => currentSection,
        getCurrentTool: () => currentTool,
        getUploadedFile: () => uploadedFile,
        isLoggedIn: () => isLoggedIn,
        getCurrentCategory: () => currentCategory,
        
        setCurrentSection: function(section) {
            previousSection = currentSection;
            currentSection = section;
            this.updateUI();
            
            // Scroll to top of section
            setTimeout(() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }, 100);
        },
        
        setCurrentTool: function(toolId) {
            currentTool = toolId;
            this.updateUI();
        },
        
        setUploadedFile: function(file) {
            uploadedFile = file;
            this.updateUI();
        },
        
        setLoggedIn: function(status) {
            isLoggedIn = status;
            this.updateUI();
        },
        
        setActiveModal: function(modalName) {
            activeModal = modalName;
            this.updateUI();
        },
        
        setMobileMenuOpen: function(status) {
            isMobileMenuOpen = status;
            this.updateUI();
        },
        
        setIsLoading: function(status) {
            isLoading = status;
            this.updateUI();
        },
        
        setCurrentCategory: function(category) {
            currentCategory = category;
            this.updateUI();
        },
        
        updateUI: function() {
            // Update section visibility
            document.querySelectorAll('.section').forEach(section => {
                section.classList.remove('active');
            });
            
            const activeSection = document.getElementById(`${currentSection}-section`);
            if (activeSection) {
                activeSection.classList.add('active');
            }
            
            // Update mobile menu state
            const mobileMenuBtn = document.getElementById('mobile-menu-btn');
            const mobileNav = document.getElementById('mobile-nav');
            
            if (isMobileMenuOpen) {
                mobileMenuBtn?.classList.add('active');
                mobileNav?.classList.add('active');
                document.body.style.overflow = 'hidden';
            } else {
                mobileMenuBtn?.classList.remove('active');
                mobileNav?.classList.remove('active');
                document.body.style.overflow = '';
            }
            
            // Update desktop nav active state
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('data-section') === currentSection) {
                    link.classList.add('active');
                }
            });
            
            // Update mobile nav active state
            document.querySelectorAll('.mobile-nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('data-section') === currentSection) {
                    link.classList.add('active');
                }
            });
            
            // Update login button text
            const desktopLoginBtn = document.getElementById('desktop-login-btn');
            const mobileLoginBtn = document.getElementById('mobile-login-btn');
            
            if (isLoggedIn) {
                desktopLoginBtn && (desktopLoginBtn.textContent = 'Account');
                mobileLoginBtn && (mobileLoginBtn.textContent = 'Account');
            } else {
                desktopLoginBtn && (desktopLoginBtn.textContent = 'Login');
                mobileLoginBtn && (mobileLoginBtn.textContent = 'Login');
            }
            
            // Update modal visibility
            document.querySelectorAll('.modal').forEach(modal => {
                modal.classList.remove('active');
            });
            
            if (activeModal) {
                const modal = document.getElementById(`${activeModal}-modal`);
                if (modal) {
                    modal.classList.add('active');
                    document.body.style.overflow = 'hidden';
                }
            } else {
                document.body.style.overflow = '';
            }
            
            // Update loading overlay
            const loadingOverlay = document.getElementById('loading-overlay');
            if (isLoading) {
                loadingOverlay?.classList.add('active');
            } else {
                loadingOverlay?.classList.remove('active');
            }
            
            // Update state indicator
            const stateManager = document.getElementById('state-manager');
            if (stateManager) {
                stateManager.setAttribute('data-state', currentSection);
            }
        }
    };
})();

// ===== TOOLS DATA WITH STRICT VALIDATION =====
const ToolsData = {
    categories: {
        pdf: [
            { 
                id: 'pdf-to-jpg', 
                name: 'PDF to JPG', 
                icon: 'fas fa-file-pdf', 
                desc: 'Convert PDF pages to JPG images',
                supported: ['.pdf'],
                accept: '.pdf',
                category: 'pdf'
            },
            { 
                id: 'jpg-to-pdf', 
                name: 'JPG to PDF', 
                icon: 'fas fa-image', 
                desc: 'Convert images to PDF documents',
                supported: ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp'],
                accept: '.jpg,.jpeg,.png,.gif,.bmp,.webp',
                category: 'pdf'
            },
            { 
                id: 'pdf-to-word', 
                name: 'PDF to Word', 
                icon: 'fas fa-file-word', 
                desc: 'Extract text from PDF to editable Word document',
                supported: ['.pdf'],
                accept: '.pdf',
                category: 'pdf'
            },
            { 
                id: 'word-to-pdf', 
                name: 'Word to PDF', 
                icon: 'fas fa-file-alt', 
                desc: 'Convert Word documents to PDF format',
                supported: ['.doc', '.docx'],
                accept: '.doc,.docx',
                category: 'pdf'
            },
            { 
                id: 'merge-pdf', 
                name: 'Merge PDF', 
                icon: 'fas fa-copy', 
                desc: 'Combine multiple PDF files into one',
                supported: ['.pdf'],
                accept: '.pdf',
                multiple: true,
                category: 'pdf'
            },
            { 
                id: 'split-pdf', 
                name: 'Split PDF', 
                icon: 'fas fa-cut', 
                desc: 'Split PDF into separate pages or ranges',
                supported: ['.pdf'],
                accept: '.pdf',
                category: 'pdf'
            },
            { 
                id: 'compress-pdf', 
                name: 'Compress PDF', 
                icon: 'fas fa-compress-alt', 
                desc: 'Reduce PDF file size while maintaining quality',
                supported: ['.pdf'],
                accept: '.pdf',
                category: 'pdf'
            }
        ],
        image: [
            { 
                id: 'image-converter', 
                name: 'Image Converter', 
                icon: 'fas fa-file-image', 
                desc: 'Convert images between formats',
                supported: ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp', '.tiff'],
                accept: '.jpg,.jpeg,.png,.gif,.bmp,.webp,.tiff',
                category: 'image'
            },
            { 
                id: 'image-resize', 
                name: 'Resize Image', 
                icon: 'fas fa-expand-alt', 
                desc: 'Resize images to specific dimensions',
                supported: ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp'],
                accept: '.jpg,.jpeg,.png,.gif,.bmp,.webp',
                category: 'image'
            },
            { 
                id: 'image-compress', 
                name: 'Compress Image', 
                icon: 'fas fa-file-archive', 
                desc: 'Reduce image file size while maintaining quality',
                supported: ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp'],
                accept: '.jpg,.jpeg,.png,.gif,.bmp,.webp',
                category: 'image'
            }
        ],
        media: [
            { 
                id: 'video-converter', 
                name: 'Video Converter', 
                icon: 'fas fa-video', 
                desc: 'Convert video files between formats',
                supported: ['.mp4', '.avi', '.mov', '.mkv', '.wmv', '.flv', '.webm'],
                accept: '.mp4,.avi,.mov,.mkv,.wmv,.flv,.webm',
                category: 'media'
            },
            { 
                id: 'video-to-audio', 
                name: 'Video to Audio', 
                icon: 'fas fa-music', 
                desc: 'Extract audio from video files',
                supported: ['.mp4', '.avi', '.mov', '.mkv', '.wmv'],
                accept: '.mp4,.avi,.mov,.mkv,.wmv',
                category: 'media'
            }
        ],
        document: [
            { 
                id: 'pdf-to-excel', 
                name: 'PDF to Excel', 
                icon: 'fas fa-file-excel', 
                desc: 'Extract tables from PDF to Excel format',
                supported: ['.pdf'],
                accept: '.pdf',
                category: 'document'
            },
            { 
                id: 'excel-to-pdf', 
                name: 'Excel to PDF', 
                icon: 'fas fa-table', 
                desc: 'Convert Excel spreadsheets to PDF',
                supported: ['.xls', '.xlsx'],
                accept: '.xls,.xlsx',
                category: 'document'
            },
            { 
                id: 'ppt-to-pdf', 
                name: 'PowerPoint to PDF', 
                icon: 'fas fa-file-powerpoint', 
                desc: 'Convert PowerPoint presentations to PDF',
                supported: ['.ppt', '.pptx'],
                accept: '.ppt,.pptx',
                category: 'document'
            }
        ]
    },
    
    getAllTools: function() {
        return Object.values(this.categories).flat();
    },
    
    getToolById: function(id) {
        for (const category of Object.values(this.categories)) {
            const tool = category.find(t => t.id === id);
            if (tool) return tool;
        }
        return null;
    },
    
    getToolsByCategory: function(category) {
        return this.categories[category] || [];
    },
    
    validateFileForTool: function(toolId, file) {
        const tool = this.getToolById(toolId);
        if (!tool) return { valid: false, error: 'Invalid tool selected' };
        
        // Check file size (100MB max)
        const maxSize = 100 * 1024 * 1024;
        if (file.size > maxSize) {
            return { valid: false, error: 'File size exceeds 100MB limit' };
        }
        
        // Get file extension
        const fileName = file.name.toLowerCase();
        const fileExt = fileName.includes('.') ? '.' + fileName.split('.').pop() : '';
        
        // Check if extension is supported
        if (tool.supported.some(ext => fileName.endsWith(ext))) {
            return { valid: true };
        } else {
            return { 
                valid: false, 
                error: `Unsupported file type. Supported formats: ${tool.supported.join(', ')}` 
            };
        }
    }
};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    // Prevent horizontal scroll
    preventHorizontalScroll();
    
    // Initialize app
    initApp();
    
    // Setup all event listeners
    setupEventListeners();
    
    // Load tools into the tools section
    loadTools();
    
    // Setup file upload handling
    setupFileUpload();
    
    // Setup form validation
    setupFormValidation();
});

// ===== APP INITIALIZATION =====
function initApp() {
    // Set initial state
    AppState.updateUI();
    
    // Prevent default touch behaviors
    preventDefaultTouchBehaviors();
}

// ===== EVENT LISTENERS SETUP =====
function setupEventListeners() {
    // Navigation
    document.addEventListener('click', handleNavigation);
    
    // Mobile menu
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileCloseBtn = document.getElementById('mobile-close-btn');
    const mobileNav = document.getElementById('mobile-nav');
    
    mobileMenuBtn?.addEventListener('click', toggleMobileMenu);
    mobileCloseBtn?.addEventListener('click', closeMobileMenu);
    
    // Close mobile menu when clicking outside
    mobileNav?.addEventListener('click', function(e) {
        if (e.target === this) {
            closeMobileMenu();
        }
    });
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
    
    // Desktop Tools dropdown - hover behavior only
    const navTools = document.querySelector('.nav-tools');
    const toolsDropdown = document.querySelector('.tools-dropdown');
    
    if (navTools && toolsDropdown) {
        // Show on hover
        navTools.addEventListener('mouseenter', function() {
            if (window.innerWidth >= 992) {
                toolsDropdown.style.opacity = '1';
                toolsDropdown.style.visibility = 'visible';
                toolsDropdown.style.transform = 'translateY(0)';
                toolsDropdown.style.pointerEvents = 'auto';
            }
        });
        
        // Hide when mouse leaves
        navTools.addEventListener('mouseleave', function(e) {
            if (window.innerWidth >= 992) {
                // Check if mouse is leaving the entire nav-tools area
                if (!navTools.contains(e.relatedTarget)) {
                    toolsDropdown.style.opacity = '0';
                    toolsDropdown.style.visibility = 'hidden';
                    toolsDropdown.style.transform = 'translateY(10px)';
                    toolsDropdown.style.pointerEvents = 'none';
                }
            }
        });
        
        // Also hide dropdown when leaving dropdown itself
        toolsDropdown.addEventListener('mouseleave', function(e) {
            if (window.innerWidth >= 992) {
                if (!navTools.contains(e.relatedTarget)) {
                    toolsDropdown.style.opacity = '0';
                    toolsDropdown.style.visibility = 'hidden';
                    toolsDropdown.style.transform = 'translateY(10px)';
                    toolsDropdown.style.pointerEvents = 'none';
                }
            }
        });
    }
    
    // Back buttons
    document.querySelectorAll('.back-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section') || 'home';
            AppState.setCurrentSection(section);
        });
    });
    
    // Modal handling
    setupModalHandling();
    
    // Tool category tabs
    document.querySelectorAll('.category-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            AppState.setCurrentCategory(category);
            filterToolsByCategory(category);
            
            // Update active tab with animation
            document.querySelectorAll('.category-tab').forEach(t => {
                t.classList.remove('active');
            });
            this.classList.add('active');
        });
    });
    
    // Home floating categories
    document.querySelectorAll('.floating-element[data-category]').forEach(element => {
        element.addEventListener('click', function(e) {
            e.preventDefault();
            const category = this.getAttribute('data-category');
            
            // Navigate to tools section with category filter
            AppState.setCurrentSection('tools');
            AppState.setCurrentCategory(category);
            
            // Update active tab
            document.querySelectorAll('.category-tab').forEach(tab => {
                tab.classList.remove('active');
                if (tab.getAttribute('data-category') === category) {
                    tab.classList.add('active');
                }
            });
            
            // Filter tools
            filterToolsByCategory(category);
        });
    });
    
    // Conversion button
    const convertBtn = document.getElementById('convert-btn');
    convertBtn?.addEventListener('click', handleConversion);
    
    // Clear button
    const clearBtn = document.getElementById('clear-btn');
    clearBtn?.addEventListener('click', clearUploadedFile);
    
    // Window resize handling
    let resizeTimeout;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(checkMobileView, 200);
    });
    
    // Prevent form submission
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmit(this.id);
        });
    });
    
    // Legal tabs
    document.querySelectorAll('.legal-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            const legalType = this.getAttribute('data-legal');
            switchLegalTab(legalType);
        });
    });
    
    // Footer legal links
    document.querySelectorAll('.footer-link.legal-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const type = this.getAttribute('data-type');
            openLegalModal(type);
        });
    });
    
    // Modal legal links
    document.querySelectorAll('.legal-link').forEach(link => {
        if (!link.closest('.footer')) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const type = this.getAttribute('data-type') || 'privacy';
                openLegalModal(type);
            });
        }
    });
    
    // Send another message button
    const sendAnotherBtn = document.getElementById('send-another-btn');
    sendAnotherBtn?.addEventListener('click', function() {
        const formSuccess = document.getElementById('form-success');
        const contactForm = document.getElementById('contact-form');
        
        if (formSuccess && contactForm) {
            formSuccess.classList.remove('active');
            contactForm.reset();
            
            // Clear error messages
            document.querySelectorAll('.error-message').forEach(el => {
                el.textContent = '';
            });
        }
    });
}

// ===== NAVIGATION HANDLING =====
function handleNavigation(e) {
    // Handle section navigation
    const sectionLink = e.target.closest('[data-section]');
    if (sectionLink) {
        e.preventDefault();
        e.stopPropagation();
        
        const section = sectionLink.getAttribute('data-section');
        
        if (section !== AppState.getCurrentSection()) {
            AppState.setCurrentSection(section);
        }
        
        // Close mobile menu if open
        if (AppState.isMobileMenuOpen) {
            closeMobileMenu();
        }
    }
    
    // Handle tool selection from dropdown or cards
    const toolLink = e.target.closest('[data-tool]');
    if (toolLink) {
        e.preventDefault();
        e.stopPropagation();
        
        const toolId = toolLink.getAttribute('data-tool');
        openToolWorkspace(toolId);
        
        // Close mobile menu if open
        if (AppState.isMobileMenuOpen) {
            closeMobileMenu();
        }
        
        // Close dropdown on desktop
        if (window.innerWidth >= 992) {
            const toolsDropdown = document.querySelector('.tools-dropdown');
            if (toolsDropdown) {
                toolsDropdown.style.opacity = '0';
                toolsDropdown.style.visibility = 'hidden';
                toolsDropdown.style.transform = 'translateY(10px)';
                toolsDropdown.style.pointerEvents = 'none';
            }
        }
    }
    
    // Handle login button
    if (e.target.closest('#desktop-login-btn') || e.target.closest('#mobile-login-btn')) {
        e.preventDefault();
        openModal('login');
        
        // Close mobile menu if open
        if (AppState.isMobileMenuOpen) {
            closeMobileMenu();
        }
    }
}

// ===== MOBILE MENU FUNCTIONS =====
function toggleMobileMenu() {
    AppState.setMobileMenuOpen(!AppState.isMobileMenuOpen);
}

function closeMobileMenu() {
    AppState.setMobileMenuOpen(false);
}

// ===== MODAL HANDLING =====
function setupModalHandling() {
    // Login modal
    const loginCloseBtn = document.getElementById('login-close-btn');
    const loginOverlay = document.getElementById('login-overlay');
    const signupLink = document.getElementById('signup-link');
    
    loginCloseBtn?.addEventListener('click', () => closeModal());
    loginOverlay?.addEventListener('click', () => closeModal());
    signupLink?.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openModal('signup');
    });
    
    // Signup modal
    const signupCloseBtn = document.getElementById('signup-close-btn');
    const signupOverlay = document.getElementById('signup-overlay');
    const loginModalLink = document.getElementById('login-modal-link');
    
    signupCloseBtn?.addEventListener('click', () => closeModal());
    signupOverlay?.addEventListener('click', () => closeModal());
    loginModalLink?.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openModal('login');
    });
    
    // Legal modal
    const legalCloseBtn = document.getElementById('legal-close-btn');
    const legalOverlay = document.getElementById('legal-overlay');
    
    legalCloseBtn?.addEventListener('click', () => closeModal());
    legalOverlay?.addEventListener('click', () => closeModal());
    
    // Password toggle buttons
    setupPasswordToggle('login-password-toggle', 'login-password');
    setupPasswordToggle('signup-password-toggle', 'signup-password');
    setupPasswordToggle('signup-confirm-toggle', 'signup-confirm-password');
    
    // Close modals with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && AppState.activeModal) {
            closeModal();
        }
    });
    
    // Prevent modal from closing when clicking inside
    document.querySelectorAll('.modal-container').forEach(container => {
        container.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    });
}

function openModal(modalName) {
    AppState.setActiveModal(modalName);
}

function closeModal() {
    AppState.setActiveModal(null);
}

function openLegalModal(type) {
    AppState.setActiveModal('legal');
    setTimeout(() => {
        switchLegalTab(type);
    }, 100);
}

function switchLegalTab(tabName) {
    // Update tabs
    document.querySelectorAll('.legal-tab').forEach(tab => {
        tab.classList.remove('active');
        if (tab.getAttribute('data-legal') === tabName) {
            tab.classList.add('active');
        }
    });
    
    // Update content
    document.querySelectorAll('.legal-content').forEach(content => {
        content.classList.remove('active');
        if (content.id === `${tabName}-content`) {
            content.classList.add('active');
        }
    });
    
    // Update title
    const legalTitle = document.getElementById('legal-title');
    if (legalTitle) {
        switch(tabName) {
            case 'privacy':
                legalTitle.textContent = 'Privacy Policy';
                break;
            case 'terms':
                legalTitle.textContent = 'Terms & Conditions';
                break;
            case 'cookies':
                legalTitle.textContent = 'Cookie Policy';
                break;
        }
    }
}

function setupPasswordToggle(toggleId, inputId) {
    const toggleBtn = document.getElementById(toggleId);
    const passwordInput = document.getElementById(inputId);
    
    if (toggleBtn && passwordInput) {
        toggleBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            // Toggle eye icon
            const icon = this.querySelector('i');
            if (type === 'text') {
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    }
}

// ===== TOOLS FUNCTIONS =====
function loadTools() {
    const toolsGrid = document.querySelector('.all-tools-grid');
    if (!toolsGrid) return;
    
    const allTools = ToolsData.getAllTools();
    
    toolsGrid.innerHTML = allTools.map(tool => `
        <div class="tool-card" data-tool="${tool.id}">
            <div class="card-icon"><i class="${tool.icon}"></i></div>
            <h3 class="card-title">${tool.name}</h3>
            <p class="card-desc">${tool.desc}</p>
            <div class="supported-formats">${tool.supported.join(' ')}</div>
            <div class="card-glow"></div>
        </div>
    `).join('');
}

function filterToolsByCategory(category) {
    const toolsGrid = document.querySelector('.all-tools-grid');
    if (!toolsGrid) return;
    
    let tools;
    
    if (category === 'all') {
        tools = ToolsData.getAllTools();
    } else {
        tools = ToolsData.getToolsByCategory(category);
    }
    
    // Fade out current tools
    toolsGrid.style.opacity = '0';
    
    setTimeout(() => {
        toolsGrid.innerHTML = tools.map(tool => `
            <div class="tool-card" data-tool="${tool.id}">
                <div class="card-icon"><i class="${tool.icon}"></i></div>
                <h3 class="card-title">${tool.name}</h3>
                <p class="card-desc">${tool.desc}</p>
                <div class="supported-formats">${tool.supported.join(' ')}</div>
                <div class="card-glow"></div>
            </div>
        `).join('');
        
        // Fade in new tools
        toolsGrid.style.opacity = '1';
    }, 300);
}

function openToolWorkspace(toolId) {
    const tool = ToolsData.getToolById(toolId);
    if (!tool) return;
    
    // Update state
    AppState.setCurrentSection('workspace');
    AppState.setCurrentTool(toolId);
    
    // Update workspace title
    const workspaceTitle = document.getElementById('workspace-title');
    if (workspaceTitle) {
        workspaceTitle.textContent = tool.name;
    }
    
    // Update file input accept attribute
    const fileInput = document.getElementById('file-input');
    if (fileInput) {
        fileInput.accept = tool.accept;
        if (tool.multiple) {
            fileInput.setAttribute('multiple', '');
        } else {
            fileInput.removeAttribute('multiple');
        }
    }
    
    // Update upload requirements
    const uploadRequirements = document.getElementById('upload-requirements');
    if (uploadRequirements) {
        uploadRequirements.innerHTML = `
            <p><i class="fas fa-info-circle"></i> Max file size: 100MB</p>
            <p><i class="fas fa-info-circle"></i> Supported formats: ${tool.supported.join(', ')}</p>
        `;
    }
    
    // Clear any previous file
    clearUploadedFile();
    
    // Update conversion options based on tool
    updateConversionOptions(toolId);
}

function updateConversionOptions(toolId) {
    const optionsContainer = document.querySelector('.options-container');
    if (!optionsContainer) return;
    
    let options = [];
    let additionalHTML = '';
    
    switch(toolId) {
        // PDF Tools
        case 'pdf-to-jpg':
            options = [
                { value: 'high-quality', label: 'High Quality', icon: 'fas fa-star' },
                { value: 'medium-quality', label: 'Medium Quality', icon: 'fas fa-balance-scale' },
                { value: 'optimized-size', label: 'Optimized Size', icon: 'fas fa-compress-alt' }
            ];
            break;
        case 'jpg-to-pdf':
            options = [
                { value: 'single-page', label: 'Single Image per PDF', icon: 'fas fa-file' },
                { value: 'multiple-pages', label: 'Multiple Images in one PDF', icon: 'fas fa-copy' }
            ];
            break;
        case 'merge-pdf':
            options = [
                { value: 'upload-order', label: 'Merge in Upload Order', icon: 'fas fa-sort-numeric-down' }
            ];
            break;
        case 'split-pdf':
            options = [
                { value: 'split-all', label: 'Split all pages', icon: 'fas fa-cut' },
                { value: 'split-range', label: 'Split pages into one PDF', icon: 'fas fa-file-pdf' }
            ];
            break;
        case 'compress-pdf':
            options = [
                { value: 'high-compression', label: 'High Compression', icon: 'fas fa-file-archive' },
                { value: 'medium-compression', label: 'Medium Compression', icon: 'fas fa-balance-scale' },
                { value: 'low-compression', label: 'Low Compression', icon: 'fas fa-file' }
            ];
            additionalHTML = `
                <div class="compression-info">
                    <p><i class="fas fa-info-circle"></i> Higher compression reduces file size more but may affect quality.</p>
                </div>
            `;
            break;
        case 'pdf-to-word':
            options = [
                { value: 'preserve-layout', label: 'Preserve Layout', icon: 'fas fa-columns' },
                { value: 'extract-text', label: 'Extract Text Only', icon: 'fas fa-font' }
            ];
            break;
        case 'word-to-pdf':
            options = [
                { value: 'standard', label: 'Standard Conversion', icon: 'fas fa-file-pdf' }
            ];
            break;
        
        // Image Tools
        case 'image-converter':
            options = [
                { value: 'jpg', label: 'Convert to JPG', icon: 'fas fa-file-image' },
                { value: 'png', label: 'Convert to PNG', icon: 'fas fa-file-image' },
                { value: 'webp', label: 'Convert to WEBP', icon: 'fas fa-file-image' },
                { value: 'bmp', label: 'Convert to BMP', icon: 'fas fa-file-image' }
            ];
            break;
        case 'image-resize':
            options = [
                { value: 'custom-size', label: 'Custom Size', icon: 'fas fa-expand-alt' }
            ];
            additionalHTML = `
                <div class="resize-inputs">
                    <div class="resize-input-group">
                        <label>Width (px)</label>
                        <input type="number" class="resize-input" id="resize-width" placeholder="Auto">
                    </div>
                    <div class="resize-input-group">
                        <label>Height (px)</label>
                        <input type="number" class="resize-input" id="resize-height" placeholder="Auto">
                    </div>
                    <div class="resize-placeholder">
                        <p><i class="fas fa-info-circle"></i> Enter width and height in pixels. Leave one empty for proportional resize.</p>
                    </div>
                </div>
            `;
            break;
        case 'image-compress':
            options = [
                { value: 'high-compression', label: 'High Compression', icon: 'fas fa-file-archive' },
                { value: 'medium-compression', label: 'Medium Compression', icon: 'fas fa-balance-scale' },
                { value: 'low-compression', label: 'Low Compression', icon: 'fas fa-file' }
            ];
            break;
        
        // Video Tools
        case 'video-converter':
            options = [
                { value: 'mp4', label: 'Convert to MP4', icon: 'fas fa-video' },
                { value: 'avi', label: 'Convert to AVI', icon: 'fas fa-film' },
                { value: 'mov', label: 'Convert to MOV', icon: 'fas fa-play-circle' }
            ];
            break;
        case 'video-to-audio':
            options = [
                { value: 'mp3', label: 'Extract as MP3', icon: 'fas fa-music' },
                { value: 'wav', label: 'Extract as WAV', icon: 'fas fa-wave-square' }
            ];
            break;
        
        default:
            options = [
                { value: 'standard', label: 'Standard Conversion', icon: 'fas fa-cog' }
            ];
    }
    
    // Clear container with fade out
    optionsContainer.style.opacity = '0';
    setTimeout(() => {
        optionsContainer.innerHTML = options.map((option, index) => `
            <div class="option-item ${index === 0 ? 'active' : ''}" data-value="${option.value}">
                <div class="option-icon"><i class="${option.icon}"></i></div>
                <div class="option-label">${option.label}</div>
            </div>
        `).join('') + additionalHTML;
        
        // Set first option as active by default
        const firstOption = optionsContainer.querySelector('.option-item');
        if (firstOption) {
            firstOption.classList.add('active');
        }
        
        // Add click handlers to options
        optionsContainer.querySelectorAll('.option-item').forEach(item => {
            item.addEventListener('click', function() {
                // Remove active class from all options
                optionsContainer.querySelectorAll('.option-item').forEach(opt => {
                    opt.classList.remove('active');
                });
                // Add active class to clicked option with animation
                this.classList.add('active');
            });
        });
        
        // Fade in
        optionsContainer.style.opacity = '1';
    }, 200);
}

// ===== FILE UPLOAD HANDLING =====
function setupFileUpload() {
    const uploadArea = document.getElementById('upload-area');
    const fileInput = document.getElementById('file-input');
    
    if (!uploadArea || !fileInput) return;
    
    // Click to upload
    uploadArea.addEventListener('click', function(e) {
        if (!e.target.classList.contains('file-input')) {
            fileInput.click();
        }
    });
    
    // File input change
    fileInput.addEventListener('change', function(e) {
        if (this.files && this.files[0]) {
            handleFileUpload(this.files[0]);
        }
    });
    
    // Drag and drop
    uploadArea.addEventListener('dragover', function(e) {
        e.preventDefault();
        e.stopPropagation();
        this.classList.add('dragover');
    });
    
    uploadArea.addEventListener('dragleave', function(e) {
        e.preventDefault();
        e.stopPropagation();
        this.classList.remove('dragover');
    });
    
    uploadArea.addEventListener('drop', function(e) {
        e.preventDefault();
        e.stopPropagation();
        this.classList.remove('dragover');
        
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFileUpload(e.dataTransfer.files[0]);
        }
    });
}

function handleFileUpload(file) {
    const currentTool = AppState.getCurrentTool();
    
    if (!currentTool) {
        showError('Please select a tool first.');
        return;
    }
    
    // Validate file for current tool
    const validation = ToolsData.validateFileForTool(currentTool, file);
    
    if (!validation.valid) {
        showError(validation.error);
        return;
    }
    
    // Store file in state
    AppState.setUploadedFile(file);
    
    // Update UI
    updateFilePreview(file);
    
    // Enable convert button
    const convertBtn = document.getElementById('convert-btn');
    if (convertBtn) {
        convertBtn.disabled = false;
    }
}

function updateFilePreview(file) {
    const filePreview = document.getElementById('file-preview');
    const uploadArea = document.getElementById('upload-area');
    
    if (!filePreview || !uploadArea) return;
    
    // Hide upload area
    uploadArea.style.display = 'none';
    
    // Create preview
    const fileType = file.type.split('/')[0];
    let icon = 'fas fa-file';
    
    if (fileType === 'image') icon = 'fas fa-file-image';
    else if (fileType === 'video') icon = 'fas fa-file-video';
    else if (file.type.includes('pdf')) icon = 'fas fa-file-pdf';
    else if (file.type.includes('word')) icon = 'fas fa-file-word';
    else if (file.type.includes('excel')) icon = 'fas fa-file-excel';
    else if (file.type.includes('powerpoint')) icon = 'fas fa-file-powerpoint';
    
    const fileSize = formatFileSize(file.size);
    
    filePreview.innerHTML = `
        <div class="file-preview-header">
            <div class="file-info">
                <div class="file-icon">
                    <i class="${icon}"></i>
                </div>
                <div class="file-details">
                    <h4>${file.name}</h4>
                    <p>${fileSize} • ${file.type || 'Unknown type'}</p>
                </div>
            </div>
            <button class="file-remove" id="remove-file-btn">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    filePreview.classList.add('active');
    
    // Add event listener to remove button
    const removeBtn = document.getElementById('remove-file-btn');
    if (removeBtn) {
        removeBtn.addEventListener('click', clearUploadedFile);
    }
}

function clearUploadedFile() {
    const filePreview = document.getElementById('file-preview');
    const uploadArea = document.getElementById('upload-area');
    const fileInput = document.getElementById('file-input');
    const convertBtn = document.getElementById('convert-btn');
    const resultArea = document.getElementById('conversion-result');
    
    // Clear state
    AppState.setUploadedFile(null);
    
    // Reset UI
    if (uploadArea) {
        uploadArea.style.display = '';
    }
    
    if (filePreview) {
        filePreview.classList.remove('active');
        filePreview.innerHTML = '';
    }
    
    if (fileInput) {
        fileInput.value = '';
    }
    
    if (convertBtn) {
        convertBtn.disabled = true;
    }
    
    if (resultArea) {
        resultArea.classList.remove('active');
        resultArea.innerHTML = '';
    }
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// ===== CONVERSION HANDLING =====
function handleConversion() {
    const currentTool = AppState.getCurrentTool();
    const uploadedFile = AppState.getUploadedFile();
    
    if (!currentTool || !uploadedFile) {
        showError('Please upload a valid file first.');
        return;
    }
    
    // Validate file again before conversion
    const validation = ToolsData.validateFileForTool(currentTool, uploadedFile);
    if (!validation.valid) {
        showError(validation.error);
        return;
    }
    
    // Get selected option
    const selectedOption = document.querySelector('.option-item.active');
    if (!selectedOption) {
        showError('Please select a conversion option.');
        return;
    }
    
    const optionValue = selectedOption.getAttribute('data-value');
    
    // Validate resize inputs if needed
    if (currentTool === 'image-resize') {
        const width = document.getElementById('resize-width')?.value;
        const height = document.getElementById('resize-height')?.value;
        
        if ((!width || width <= 0) && (!height || height <= 0)) {
            showError('Please enter at least one dimension for resizing.');
            return;
        }
        
        if (width && (width <= 0 || width > 10000)) {
            showError('Width must be between 1 and 10000 pixels.');
            return;
        }
        
        if (height && (height <= 0 || height > 10000)) {
            showError('Height must be between 1 and 10000 pixels.');
            return;
        }
    }
    
    // Show loading
    AppState.setIsLoading(true);
    
    // Simulate conversion process
    setTimeout(() => {
        // Hide loading
        AppState.setIsLoading(false);
        
        // Show success message
        showConversionResult(currentTool);
    }, 2000);
}

function showConversionResult(toolId) {
    const resultArea = document.getElementById('conversion-result');
    const tool = ToolsData.getToolById(toolId);
    
    if (!resultArea || !tool) return;
    
    resultArea.innerHTML = `
        <div class="result-success">
            <div class="success-icon">
                <i class="fas fa-check-circle"></i>
            </div>
            <h3>Conversion Complete!</h3>
            <p>Your ${tool.name} has been processed successfully.</p>
            <p>The converted file is ready for download.</p>
            
            <div class="result-actions">
                <button class="btn-primary" id="download-btn">
                    <span>Download File</span>
                    <i class="fas fa-download"></i>
                </button>
                <button class="btn-secondary" id="convert-another-btn">
                    <span>Convert Another</span>
                    <i class="fas fa-redo"></i>
                </button>
            </div>
        </div>
    `;
    
    resultArea.classList.add('active');
    
    // Add event listeners to buttons
    const downloadBtn = document.getElementById('download-btn');
    const convertAnotherBtn = document.getElementById('convert-another-btn');
    
    downloadBtn?.addEventListener('click', function() {
        showSuccess('File download started. In production, this would trigger actual file download.');
    });
    
    convertAnotherBtn?.addEventListener('click', function() {
        clearUploadedFile();
        resultArea.classList.remove('active');
    });
    
    // Scroll to result
    setTimeout(() => {
        resultArea.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
}

// ===== FORM VALIDATION & HANDLING =====
function setupFormValidation() {
    // Contact form validation
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        const nameInput = document.getElementById('contact-name');
        const emailInput = document.getElementById('contact-email');
        const messageInput = document.getElementById('contact-message');
        
        nameInput?.addEventListener('blur', () => validateField(nameInput, 'name'));
        emailInput?.addEventListener('blur', () => validateField(emailInput, 'email'));
        messageInput?.addEventListener('blur', () => validateField(messageInput, 'message'));
    }
    
    // Login form validation
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        const loginEmail = document.getElementById('login-email');
        const loginPassword = document.getElementById('login-password');
        
        loginEmail?.addEventListener('blur', () => validateField(loginEmail, 'email'));
        loginPassword?.addEventListener('blur', () => validateField(loginPassword, 'password'));
    }
    
    // Signup form validation
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        const signupName = document.getElementById('signup-name');
        const signupEmail = document.getElementById('signup-email');
        const signupPassword = document.getElementById('signup-password');
        const signupConfirm = document.getElementById('signup-confirm-password');
        
        signupName?.addEventListener('blur', () => validateField(signupName, 'name'));
        signupEmail?.addEventListener('blur', () => validateField(signupEmail, 'email'));
        signupPassword?.addEventListener('blur', () => validateField(signupPassword, 'password'));
        signupConfirm?.addEventListener('blur', () => validateConfirmPassword());
    }
}

function validateField(field, type) {
    const value = field.value.trim();
    const errorId = `${field.id}-error`;
    const errorElement = document.getElementById(errorId);
    
    if (!errorElement) return true;
    
    let isValid = true;
    let errorMessage = '';
    
    switch(type) {
        case 'name':
            if (value.length < 2) {
                isValid = false;
                errorMessage = 'Name must be at least 2 characters';
            }
            break;
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
            break;
        case 'password':
            if (value.length < 6) {
                isValid = false;
                errorMessage = 'Password must be at least 6 characters';
            }
            break;
        case 'message':
            if (value.length < 10) {
                isValid = false;
                errorMessage = 'Message must be at least 10 characters';
            }
            break;
    }
    
    if (isValid) {
        errorElement.textContent = '';
        field.classList.remove('error');
    } else {
        errorElement.textContent = errorMessage;
        field.classList.add('error');
    }
    
    return isValid;
}

function validateConfirmPassword() {
    const password = document.getElementById('signup-password');
    const confirm = document.getElementById('signup-confirm-password');
    const errorElement = document.getElementById('signup-confirm-error');
    
    if (!password || !confirm || !errorElement) return true;
    
    if (password.value !== confirm.value) {
        errorElement.textContent = 'Passwords do not match';
        confirm.classList.add('error');
        return false;
    } else {
        errorElement.textContent = '';
        confirm.classList.remove('error');
        return true;
    }
}

function handleFormSubmit(formId) {
    let isValid = true;
    
    if (formId === 'contact-form') {
        const name = document.getElementById('contact-name');
        const email = document.getElementById('contact-email');
        const message = document.getElementById('contact-message');
        
        isValid = validateField(name, 'name') && 
                  validateField(email, 'email') && 
                  validateField(message, 'message');
        
        if (isValid) {
            // Show success message
            const formSuccess = document.getElementById('form-success');
            const contactForm = document.getElementById('contact-form');
            
            if (formSuccess && contactForm) {
                contactForm.reset();
                formSuccess.classList.add('active');
                
                // Scroll to success message
                setTimeout(() => {
                    formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }, 100);
            }
        }
    } 
    else if (formId === 'login-form') {
        const email = document.getElementById('login-email');
        const password = document.getElementById('login-password');
        
        isValid = validateField(email, 'email') && validateField(password, 'password');
        
        if (isValid) {
            // Simulate login
            AppState.setLoggedIn(true);
            closeModal();
            showSuccess('Login successful!');
        }
    }
    else if (formId === 'signup-form') {
        const name = document.getElementById('signup-name');
        const email = document.getElementById('signup-email');
        const password = document.getElementById('signup-password');
        
        isValid = validateField(name, 'name') && 
                  validateField(email, 'email') && 
                  validateField(password, 'password') &&
                  validateConfirmPassword();
        
        if (isValid) {
            // Simulate signup
            AppState.setLoggedIn(true);
            closeModal();
            showSuccess('Account created successfully!');
        }
    }
    
    return false;
}

// ===== UTILITY FUNCTIONS =====
function showError(message) {
    // Remove existing error toast
    const existingToast = document.querySelector('.error-toast');
    if (existingToast) {
        existingToast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (existingToast.parentNode) {
                existingToast.parentNode.removeChild(existingToast);
            }
        }, 300);
    }
    
    // Create error toast
    const toast = document.createElement('div');
    toast.className = 'error-toast';
    toast.innerHTML = `
        <div class="toast-content">
            <i class="fas fa-exclamation-circle"></i>
            <span>${message}</span>
            <button class="toast-close"><i class="fas fa-times"></i></button>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    // Add close button functionality
    const closeBtn = toast.querySelector('.toast-close');
    closeBtn.addEventListener('click', () => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (toast.parentNode) {
            toast.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        }
    }, 5000);
}

function showSuccess(message) {
    // Create success toast
    const toast = document.createElement('div');
    toast.className = 'success-toast';
    toast.innerHTML = `
        <div class="toast-content">
            <i class="fas fa-check-circle"></i>
            <span>${message}</span>
            <button class="toast-close"><i class="fas fa-times"></i></button>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    // Add close button functionality
    const closeBtn = toast.querySelector('.toast-close');
    closeBtn.addEventListener('click', () => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    });
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (toast.parentNode) {
            toast.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        }
    }, 3000);
}

function checkMobileView() {
    // Hide desktop dropdown on mobile
    if (window.innerWidth < 992) {
        const toolsDropdown = document.querySelector('.tools-dropdown');
        if (toolsDropdown) {
            toolsDropdown.style.opacity = '0';
            toolsDropdown.style.visibility = 'hidden';
            toolsDropdown.style.transform = 'translateY(10px)';
            toolsDropdown.style.pointerEvents = 'none';
        }
    }
}

function preventHorizontalScroll() {
    // Prevent horizontal scroll on all elements
    document.body.style.overflowX = 'hidden';
    document.documentElement.style.overflowX = 'hidden';
    
    // Listen for touch events to prevent horizontal drag
    document.addEventListener('touchmove', function(e) {
        if (e.touches.length > 1) return;
        
        const touch = e.touches[0];
        const element = document.elementFromPoint(touch.clientX, touch.clientY);
        
        // Allow horizontal scroll only on specific elements
        const allowScroll = element?.closest('.category-tabs') || 
                           element?.closest('.legal-tabs');
        
        if (!allowScroll) {
            e.preventDefault();
        }
    }, { passive: false });
}

function preventDefaultTouchBehaviors() {
    // Prevent pull-to-refresh on mobile
    document.body.style.overscrollBehavior = 'none';
}

// ===== GLOBAL ERROR HANDLING =====
window.addEventListener('error', function(e) {
    console.error('Global error caught:', e.error);
    
    // Don't show error toast for trivial errors
    const trivialErrors = ['ResizeObserver', 'requestAnimationFrame', 'IntersectionObserver'];
    if (!trivialErrors.some(error => e.error?.message?.includes(error))) {
        showError('An unexpected error occurred. Please refresh the page.');
    }
    
    return false;
});

// ===== INITIALIZE ON LOAD =====
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}