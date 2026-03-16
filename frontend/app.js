
// ===== NovaForge Preview Guard =====
const IS_PREVIEW = window.location.protocol === "about:";
if (IS_PREVIEW) {
  console.warn("Preview mode active: backend calls disabled");
}

// Use a simple global variable to simulate login state
        let isLoggedIn = false;
        const appContent = document.getElementById('app-content');
        const mainNav = document.getElementById('main-nav');
        const hamburgerMenu = document.getElementById('hamburger-menu');
        const accountLink = document.getElementById('account-link');

        // Simulate Font Awesome for social icons, since external resources are restricted
        // In a real project, you would link to Font Awesome CDN or host SVGs
        function injectDummyIcons() {
            const style = document.createElement('style');
            style.textContent = `
                .fab::before { font-family: sans-serif; font-weight: bold; }
                .fab.fa-linkedin::before { content: "in"; padding: 0 2px; }
                .fab.fa-twitter-square::before { content: "t"; padding: 0 2px; }
                .fab.fa-facebook-square::before { content: "f"; padding: 0 2px; }
            `;
            document.head.appendChild(style);
        }
        injectDummyIcons();


        function closeMobileMenu() {
            if (mainNav.classList.contains('open')) {
                mainNav.classList.remove('open');
            }
        }

        // --- Page Content Render Functions ---
        function renderLandingPage() {
            appContent.innerHTML = `
                <section class="hero">
                    <div class="container">
                        <h1>Unlock Intuitive Experiences with UX Genius</h1>
                        <p>We empower designers and businesses to create products that users love, driving engagement and growth through cutting-edge UX solutions.</p>
                        <a href="#" class="btn" onclick="showSignupPrompt(); return false;">Get Started Today</a>
                    </div>
                </section>

                <section class="features">
                    <div class="container text-center">
                        <h2>Why Choose UX Genius?</h2>
                        <div class="features-grid">
                            <div class="feature-item">
                                <i>🚀</i>
                                <h3>Data-Driven Insights</h3>
                                <p>Leverage analytics and user research to make informed design decisions.</p>
                            </div>
                            <div class="feature-item">
                                <i>✨</i>
                                <h3>Seamless Workflows</h3>
                                <p>Streamline your design process from ideation to implementation with our tools.</p>
                            </div>
                            <div class="feature-item">
                                <i>💡</i>
                                <h3>User-Centered Design</h3>
                                <p>Put your users first with methodologies proven to enhance satisfaction.</p>
                            </div>
                            <div class="feature-item">
                                <i>🤝</i>
                                <h3>Collaborative Platform</h3>
                                <p>Work together effortlessly with your team and stakeholders.</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section class="testimonials">
                    <div class="container text-center">
                        <h2>What Our Clients Say</h2>
                        <div class="testimonial-grid">
                            <div class="testimonial-card">
                                <p>"UX Genius transformed our product! The insights were invaluable, and the support was exceptional."</p>
                                <div class="author">- Jane Doe, CEO of InnovateTech</div>
                            </div>
                            <div class="testimonial-card">
                                <p>"Our conversion rates soared after implementing the changes suggested by UX Genius. Highly recommend!"</p>
                                <div class="author">- John Smith, Product Manager at Global Solutions</div>
                            </div>
                            <div class="testimonial-card">
                                <p>"Finally, a platform that truly understands user experience. It's a game-changer for our design team."</p>
                                <div class="author">- Emily White, Lead UX Designer at Creative Co.</div>
                            </div>
                        </div>
                    </div>
                </section>

                <section class="trust-badges">
                    <div class="container">
                        <h3>Trusted by Industry Leaders</h3>
                        <div class="badge-list">
                            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 50'%3E%3Crect width='100' height='50' fill='%23ccc'/%3E%3Ctext x='50' y='25' font-size='12' fill='%23000' text-anchor='middle' dominant-baseline='middle'%3EPartner Logo 1%3C/text%3E%3C/svg%3E" alt="Partner Logo 1">
                            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 50'%3E%3Crect width='100' height='50' fill='%23ccc'/%3E%3Ctext x='50' y='25' font-size='12' fill='%23000' text-anchor='middle' dominant-baseline='middle'%3EPartner Logo 2%3C/text%3E%3C/svg%3E" alt="Partner Logo 2">
                            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 50'%3E%3Crect width='100' height='50' fill='%23ccc'/%3E%3Ctext x='50' y='25' font-size='12' fill='%23000' text-anchor='middle' dominant-baseline='middle'%3EPartner Logo 3%3C/text%3E%3C/svg%3E" alt="Partner Logo 3">
                            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 50'%3E%3Crect width='100' height='50' fill='%23ccc'/%3E%3Ctext x='50' y='25' font-size='12' fill='%23000' text-anchor='middle' dominant-baseline='middle'%3EPartner Logo 4%3C/text%3E%3C/svg%3E" alt="Partner Logo 4">
                        </div>
                    </div>
                </section>
            `;
            closeMobileMenu();
        }

        function renderFeaturesPricingPage() {
            appContent.innerHTML = `
                <section class="features">
                    <div class="container text-center">
                        <h2>Powerful Features for Every UX Challenge</h2>
                        <div class="features-grid">
                            <div class="feature-item">
                                <i>🔍</i>
                                <h3>User Research Tools</h3>
                                <p>Conduct surveys, interviews, and usability tests with ease.</p>
                            </div>
                            <div class="feature-item">
                                <i>📊</i>
                                <h3>Analytics Integration</h3>
                                <p>Connect your data sources for deep insights into user behavior.</p>
                            </div>
                            <div class="feature-item">
                                <i>🎨</i>
                                <h3>Prototyping & Wireframing</h3>
                                <p>Build interactive prototypes quickly to validate ideas.</p>
                            </div>
                            <div class="feature-item">
                                <i>🧪</i>
                                <h3>A/B Testing</h3>
                                <p>Optimize your designs with robust A/B testing capabilities.</p>
                            </div>
                            <div class="feature-item">
                                <i>💬</i>
                                <h3>Feedback Management</h3>
                                <p>Collect, organize, and act on user feedback efficiently.</p>
                            </div>
                            <div class="feature-item">
                                <i>☁️</i>
                                <h3>Cloud Collaboration</h3>
                                <p>Share projects and collaborate in real-time from anywhere.</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section class="pricing">
                    <div class="container text-center">
                        <h2>Simple & Transparent Pricing</h2>
                        <p>Choose the plan that best fits your design needs and team size.</p>
                        <div class="pricing-grid">
                            <div class="pricing-card">
                                <h3>Starter</h3>
                                <div class="price">$29</div>
                                <div class="price-duration">per month</div>
                                <ul>
                                    <li>Basic User Research</li>
                                    <li>5 Project Slots</li>
                                    <li>Standard Analytics</li>
                                    <li>Email Support</li>
                                    <li>Community Access</li>
                                </ul>
                                <a href="#" class="btn btn-outline" onclick="showSignupPrompt('Starter'); return false;">Get Started</a>
                            </div>
                            <div class="pricing-card featured">
                                <h3>Pro</h3>
                                <div class="price">$79</div>
                                <div class="price-duration">per month</div>
                                <ul>
                                    <li>Advanced User Research</li>
                                    <li>Unlimited Projects</li>
                                    <li>Deep Analytics & A/B Testing</li>
                                    <li>Priority Email & Chat Support</li>
                                    <li>Team Collaboration</li>
                                    <li>Custom Branding</li>
                                </ul>
                                <a href="#" class="btn" onclick="showSignupPrompt('Pro'); return false;">Choose Pro</a>
                            </div>
                            <div class="pricing-card">
                                <h3>Enterprise</h3>
                                <div class="price">Custom</div>
                                <div class="price-duration">tailored for large teams</div>
                                <ul>
                                    <li>All Pro Features</li>
                                    <li>Dedicated Account Manager</li>
                                    <li>On-Premise Deployment Option</li>
                                    <li>24/7 Phone & Slack Support</li>
                                    <li>Advanced Security & Compliance</li>
                                    <li>API Access</li>
                                </ul>
                                <a href="#" class="btn btn-outline" onclick="navigate('faq-contact'); return false;">Contact Sales</a>
                            </div>
                        </div>
                    </div>
                </section>
            `;
            closeMobileMenu();
        }

        function renderFaqContactPage() {
            appContent.innerHTML = `
                <section class="faq">
                    <div class="container">
                        <h2 class="text-center">Frequently Asked Questions</h2>
                        <div class="faq-list">
                            <div class="faq-item">
                                <div class="faq-question" tabindex="0" role="button" aria-expanded="false">
                                    <span>What is UX Genius?</span>
                                    <span class="icon">▼</span>
                                </div>
                                <div class="faq-answer">
                                    <p>UX Genius is a comprehensive platform designed for UX designers and product teams to streamline their design processes, conduct user research, analyze data, and collaborate effectively to build user-centered products.</p>
                                </div>
                            </div>
                            <div class="faq-item">
                                <div class="faq-question" tabindex="0" role="button" aria-expanded="false">
                                    <span>Do you offer a free trial?</span>
                                    <span class="icon">▼</span>
                                </div>
                                <div class="faq-answer">
                                    <p>Yes, we offer a 14-day free trial for our Pro plan. No credit card required to start!</p>
                                </div>
                            </div>
                            <div class="faq-item">
                                <div class="faq-question" tabindex="0" role="button" aria-expanded="false">
                                    <span>Is my data secure with UX Genius?</span>
                                    <span class="icon">▼</span>
                                </div>
                                <div class="faq-answer">
                                    <p>Absolutely. We prioritize your data security with industry-standard encryption, regular backups, and compliance with GDPR and other privacy regulations.</p>
                                </div>
                            </div>
                            <div class="faq-item">
                                <div class="faq-question" tabindex="0" role="button" aria-expanded="false">
                                    <span>How do I get support?</span>
                                    <span class="icon">▼</span>
                                </div>
                                <div class="faq-answer">
                                    <p>You can reach our support team via email or live chat during business hours. Enterprise plans include dedicated support and 24/7 phone assistance.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section class="contact">
                    <div class="container">
                        <h2 class="text-center">Contact Us</h2>
                        <p class="text-center">Have a question that's not answered? Reach out to our team!</p>
                        <form class="contact-form" id="contact-form">
                            <div class="form-group">
                                <label for="name">Name</label>
                                <input type="text" id="name" name="name" required>
                            </div>
                            <div class="form-group">
                                <label for="email">Email</label>
                                <input type="email" id="email" name="email" required>
                            </div>
                            <div class="form-group">
                                <label for="message">Message</label>
                                <textarea id="message" name="message" required></textarea>
                            </div>
                            <button type="submit" class="btn">Send Message</button>
                        </form>
                    </div>
                </section>
            `;

            // Add event listeners for FAQ toggles
            document.querySelectorAll('.faq-item').forEach(item => {
                const question = item.querySelector('.faq-question');
                question.addEventListener('click', () => {
                    item.classList.toggle('active');
                    question.setAttribute('aria-expanded', item.classList.contains('active'));
                });
                question.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        item.classList.toggle('active');
                        question.setAttribute('aria-expanded', item.classList.contains('active'));
                    }
                });
            });

            // Add event listener for contact form submission
            document.getElementById('contact-form').addEventListener('submit', function(event) {
                event.preventDefault(); // Prevent actual form submission
                const formData = new FormData(this);
                const data = Object.fromEntries(formData.entries());
                console.log('Contact form submitted:', data);
                alert('Thank you for your message! We will get back to you shortly.');
                this.reset(); // Clear the form
            });
            closeMobileMenu();
        }

        function renderAccountPage() {
            if (!isLoggedIn) {
                appContent.innerHTML = `<section class="account-page container text-center"><h2>Access Denied</h2><p>Please log in to view your account.</p><a href="#" class="btn" onclick="showLoginPrompt(); return false;">Log In</a></section>`;
                return;
            }

            appContent.innerHTML = `
                <section class="account-page">
                    <div class="container">
                        <h2>My Account Dashboard</h2>

                        <div class="account-details">
                            <h3>Profile Information</h3>
                            <p><strong>Name:</strong> John Doe</p>
                            <p><strong>Email:</strong> john.doe@example.com</p>
                            <p><strong>Plan:</strong> Pro (Active)</p>
                            <div class="account-actions">
                                <a href="#" class="btn btn-outline" onclick="alert('Feature Coming Soon: Edit Profile'); return false;">Edit Profile</a>
                                <a href="#" class="btn btn-outline" onclick="alert('Feature Coming Soon: Manage Subscription'); return false;">Manage Subscription</a>
                            </div>
                        </div>

                        <div class="account-settings">
                            <h3>Settings</h3>
                            <p><strong>Notification Preferences:</strong> Enabled</p>
                            <p><strong>Theme:</strong> Light</p>
                            <div class="account-actions">
                                <a href="#" class="btn btn-outline" onclick="alert('Feature Coming Soon: Update Settings'); return false;">Update Settings</a>
                                <a href="#" class="btn btn-outline" onclick="alert('Feature Coming Soon: Change Password'); return false;">Change Password</a>
                            </div>
                        </div>

                        <div class="account-support">
                            <h3>Support & Help</h3>
                            <p>Need assistance? Our team is here to help.</p>
                            <div class="account-actions">
                                <a href="#" class="btn" onclick="navigate('faq-contact'); return false;">Visit FAQ & Contact</a>
                                <a href="#" class="btn btn-outline" onclick="alert('Feature Coming Soon: Submit Ticket'); return false;">Submit a Support Ticket</a>
                            </div>
                        </div>
                        <div class="text-center">
                            <button class="btn btn-outline" onclick="logout(); return false;">Log Out</button>
                        </div>
                    </div>
                </section>
            `;
            closeMobileMenu();
        }

        // --- Core Navigation and Authentication Simulation ---
        function navigate(page) {
            // Update active state in nav
            document.querySelectorAll('.nav-list a').forEach(link => {
                link.classList.remove('active');
            });
            const activeLink = document.querySelector(`.nav-list a[onclick*="navigate('${page}')"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            } else if (page === 'account' && isLoggedIn) {
                 // Special handling for account link if isLoggedIn is true and it's not a direct match
                document.getElementById('account-link').classList.add('active');
            }


            switch (page) {
                case 'landing':
                    renderLandingPage();
                    break;
                case 'features-pricing':
                    renderFeaturesPricingPage();
                    break;
                case 'faq-contact':
                    renderFaqContactPage();
                    break;
                case 'account':
                    renderAccountPage();
                    break;
                default:
                    renderLandingPage(); // Fallback to landing page
            }
            window.scrollTo(0, 0); // Scroll to top on page navigation
        }

        function showLoginPrompt() {
            const confirmed = confirm('To access your account, please log in. (Simulated)');
            if (confirmed) {
                isLoggedIn = true;
                updateAccountLink();
                navigate('account');
                alert('You are now "logged in"!');
            }
        }

        function showSignupPrompt(plan = '') {
            const confirmed = confirm(`Sign up for UX Genius ${plan ? '(' + plan + ' plan)' : ''}! (Simulated)`);
            if (confirmed) {
                isLoggedIn = true;
                updateAccountLink();
                navigate('account'); // After signup, typically go to account/onboarding
                alert('Welcome to UX Genius! You are now "logged in" and ready to onboard.');
            }
        }

        function logout() {
            const confirmed = confirm('Are you sure you want to log out?');
            if (confirmed) {
                isLoggedIn = false;
                updateAccountLink();
                navigate('landing');
                alert('You have been "logged out".');
            }
        }

        function updateAccountLink() {
            if (isLoggedIn) {
                accountLink.textContent = 'My Account';
            } else {
                accountLink.textContent = 'My Account'; // Still 'My Account' but clicking prompts login
            }
        }

        // --- Event Listeners and Initial Load ---
        document.addEventListener('DOMContentLoaded', () => {
            // Initial page load
            navigate('landing');
            updateAccountLink(); // Ensure link text is correct on load

            // Hamburger menu toggle
            hamburgerMenu.addEventListener('click', () => {
                mainNav.classList.toggle('open');
            });

            // Close mobile menu when a nav link is clicked
            mainNav.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', closeMobileMenu);
            });
        });