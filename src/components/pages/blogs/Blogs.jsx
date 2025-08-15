import React, { useState, useEffect } from 'react';
import './Blogs.css';

function Blogs() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filteredBlogs, setFilteredBlogs] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const blogsPerPage = 6;

  // Sample blog data
  const blogPosts = [
    {
      id: 1,
      title: "Annual Science Fair 2025: Students Showcase Innovation",
      excerpt: "Our students presented groundbreaking projects at this year's science fair, demonstrating creativity and scientific thinking.",
      content: "The Annual Science Fair 2025 was a remarkable display of student innovation and scientific curiosity. Over 150 students participated, presenting projects ranging from renewable energy solutions to AI applications in education.",
      author: "Dr. Rajesh Sharma",
      date: "2025-07-12",
      category: "events",
      image: "science-fair",
      readTime: "5 min read",
      tags: ["science", "innovation", "students", "fair"]
    },
    {
      id: 2,
      title: "New Digital Learning Platform Enhances Student Experience",
      excerpt: "We're excited to introduce our new state-of-the-art digital learning platform that revolutionizes how students access education.",
      content: "Our new digital learning platform provides interactive lessons, real-time feedback, and personalized learning paths for each student.",
      author: "Mrs. Priya Patel",
      date: "2025-07-10",
      category: "technology",
      image: "digital-platform",
      readTime: "4 min read",
      tags: ["technology", "education", "digital", "learning"]
    },
    {
      id: 3,
      title: "Outstanding Academic Results: Class of 2025",
      excerpt: "We're proud to announce that our Class of 2025 has achieved exceptional results in board examinations.",
      content: "The Class of 2025 has set new records with 98% pass rate and 45 students scoring above 95%. This achievement reflects our commitment to academic excellence.",
      author: "Mr. Arun Kumar",
      date: "2025-07-08",
      category: "academics",
      image: "academic-results",
      readTime: "3 min read",
      tags: ["academics", "results", "achievement", "students"]
    },
    {
      id: 4,
      title: "Sports Day 2025: Celebrating Athletic Excellence",
      excerpt: "Our annual sports day showcased the athletic talents of our students across various sports disciplines.",
      content: "Sports Day 2025 was filled with excitement, competition, and sportsmanship. Students competed in track and field, swimming, basketball, and many other sports.",
      author: "Coach Vikram Singh",
      date: "2025-07-05",
      category: "sports",
      image: "sports-day",
      readTime: "6 min read",
      tags: ["sports", "athletics", "competition", "students"]
    },
    {
      id: 5,
      title: "Community Service Initiative: Making a Difference",
      excerpt: "Our students participated in various community service projects, demonstrating their commitment to social responsibility.",
      content: "This month, our students engaged in environmental cleanup drives, teaching underprivileged children, and supporting local charities.",
      author: "Ms. Anjali Verma",
      date: "2025-07-03",
      category: "community",
      image: "community-service",
      readTime: "4 min read",
      tags: ["community", "service", "social", "responsibility"]
    },
    {
      id: 6,
      title: "International Exchange Program: Global Learning Opportunities",
      excerpt: "We're launching an international exchange program to provide our students with global learning experiences.",
      content: "Our new international exchange program partners with schools in 5 countries, offering students the opportunity to experience different cultures and educational systems.",
      author: "Dr. Rajesh Sharma",
      date: "2025-07-01",
      category: "international",
      image: "exchange-program",
      readTime: "5 min read",
      tags: ["international", "exchange", "global", "opportunity"]
    },
    {
      id: 7,
      title: "Art Exhibition: Creativity in Full Display",
      excerpt: "Student artwork is currently on display in our gallery, showcasing incredible talent and creativity.",
      content: "The annual art exhibition features paintings, sculptures, digital art, and mixed media works created by students across all grade levels.",
      author: "Mrs. Kavya Sharma",
      date: "2025-06-28",
      category: "arts",
      image: "art-exhibition",
      readTime: "3 min read",
      tags: ["art", "creativity", "exhibition", "talent"]
    },
    {
      id: 8,
      title: "Teacher Training Workshop: Enhancing Educational Excellence",
      excerpt: "Our faculty participated in a comprehensive training workshop to enhance teaching methodologies and student engagement.",
      content: "The three-day workshop covered modern teaching techniques, technology integration, and student psychology to improve educational outcomes.",
      author: "Mrs. Priya Patel",
      date: "2025-06-25",
      category: "faculty",
      image: "teacher-training",
      readTime: "4 min read",
      tags: ["faculty", "training", "education", "development"]
    }
  ];

  const categories = [
    { id: 'all', name: 'All Posts', count: blogPosts.length },
    { id: 'events', name: 'Events', count: blogPosts.filter(blog => blog.category === 'events').length },
    { id: 'academics', name: 'Academics', count: blogPosts.filter(blog => blog.category === 'academics').length },
    { id: 'sports', name: 'Sports', count: blogPosts.filter(blog => blog.category === 'sports').length },
    { id: 'technology', name: 'Technology', count: blogPosts.filter(blog => blog.category === 'technology').length },
    { id: 'community', name: 'Community', count: blogPosts.filter(blog => blog.category === 'community').length },
    { id: 'arts', name: 'Arts', count: blogPosts.filter(blog => blog.category === 'arts').length }
  ];

  // Filter blogs based on search and category
  useEffect(() => {
    let filtered = blogPosts;

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(blog => blog.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(blog =>
        blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        blog.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
        blog.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    setFilteredBlogs(filtered);
    setCurrentPage(1);
  }, [searchTerm, selectedCategory]);

  // Pagination
  const indexOfLastBlog = currentPage * blogsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;
  const currentBlogs = filteredBlogs.slice(indexOfFirstBlog, indexOfLastBlog);
  const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage);

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const getCategoryIcon = (category) => {
    const icons = {
      events: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
          <line x1="16" y1="2" x2="16" y2="6"/>
          <line x1="8" y1="2" x2="8" y2="6"/>
          <line x1="3" y1="10" x2="21" y2="10"/>
        </svg>
      ),
      academics: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
        </svg>
      ),
      sports: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="12" cy="12" r="10"/>
          <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"/>
        </svg>
      ),
      technology: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
          <line x1="8" y1="21" x2="16" y2="21"/>
          <line x1="12" y1="17" x2="12" y2="21"/>
        </svg>
      ),
      community: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
      ),
      arts: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      )
    };
    return icons[category] || icons.events;
  };

  return (
    <div className="blogs-page">
      {/* Hero Section */}
      <section className="blogs-hero">
        <div className="hero-content">
          <div className="container">
            <h1>School News & Blogs</h1>
            <p>Stay updated with the latest news, events, and stories from Sai Baba High School</p>
            <div className="hero-breadcrumb">
              <span>Home</span>
              <span className="separator">→</span>
              <span>Blogs</span>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="filter-section">
        <div className="container">
          <div className="filter-controls">
            {/* Search Bar */}
            <div className="search-container">
              <div className="search-box">
                <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <circle cx="11" cy="11" r="8"/>
                  <path d="m21 21-4.35-4.35"/>
                </svg>
                <input
                  type="text"
                  placeholder="Search articles, events, or topics..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                {searchTerm && (
                  <button 
                    className="clear-search"
                    onClick={() => setSearchTerm('')}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <line x1="18" y1="6" x2="6" y2="18"/>
                      <line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                  </button>
                )}
              </div>
            </div>

            {/* Category Filter */}
            <div className="category-filter">
              {categories.map(category => (
                <button
                  key={category.id}
                  className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category.id)}
                >
                  <span className="category-icon">
                    {getCategoryIcon(category.id)}
                  </span>
                  <span className="category-name">{category.name}</span>
                  <span className="category-count">({category.count})</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Section */}
      <section className="blogs-content">
        <div className="container">
          {/* Results Info */}
          <div className="results-info">
            <p>
              Showing {indexOfFirstBlog + 1}-{Math.min(indexOfLastBlog, filteredBlogs.length)} of {filteredBlogs.length} articles
              {searchTerm && <span> for "<strong>{searchTerm}</strong>"</span>}
              {selectedCategory !== 'all' && <span> in <strong>{categories.find(cat => cat.id === selectedCategory)?.name}</strong></span>}
            </p>
          </div>

          {/* Blog Grid */}
          {filteredBlogs.length > 0 ? (
            <>
              <div className="blogs-grid">
                {currentBlogs.map(blog => (
                  <article key={blog.id} className="blog-card">
                    <div className="blog-image">
                      <div className="image-placeholder">
                        <span>{blog.image}</span>
                      </div>
                      <div className="blog-category">
                        <span className={`category-badge ${blog.category}`}>
                          {getCategoryIcon(blog.category)}
                          {blog.category}
                        </span>
                      </div>
                    </div>
                    
                    <div className="blog-content">
                      <div className="blog-meta">
                        <span className="blog-author">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                            <circle cx="12" cy="7" r="4"/>
                          </svg>
                          {blog.author}
                        </span>
                        <span className="blog-date">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <circle cx="12" cy="12" r="10"/>
                            <polyline points="12,6 12,12 16,14"/>
                          </svg>
                          {formatDate(blog.date)}
                        </span>
                        <span className="read-time">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
                            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
                          </svg>
                          {blog.readTime}
                        </span>
                      </div>
                      
                      <h3 className="blog-title">{blog.title}</h3>
                      <p className="blog-excerpt">{blog.excerpt}</p>
                      
                      <div className="blog-tags">
                        {blog.tags.slice(0, 3).map(tag => (
                          <span key={tag} className="tag">#{tag}</span>
                        ))}
                        {blog.tags.length > 3 && (
                          <span className="tag-more">+{blog.tags.length - 3} more</span>
                        )}
                      </div>
                      
                      <button className="read-more-btn">
                        Read Full Article
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <line x1="5" y1="12" x2="19" y2="12"/>
                          <polyline points="12,5 19,12 12,19"/>
                        </svg>
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="pagination">
                  <button
                    className="pagination-btn prev"
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <polyline points="15,18 9,12 15,6"/>
                    </svg>
                    Previous
                  </button>
                  
                  <div className="pagination-numbers">
                    {[...Array(totalPages)].map((_, index) => {
                      const pageNumber = index + 1;
                      if (
                        pageNumber === 1 ||
                        pageNumber === totalPages ||
                        (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
                      ) {
                        return (
                          <button
                            key={pageNumber}
                            className={`pagination-number ${currentPage === pageNumber ? 'active' : ''}`}
                            onClick={() => setCurrentPage(pageNumber)}
                          >
                            {pageNumber}
                          </button>
                        );
                      } else if (
                        pageNumber === currentPage - 2 ||
                        pageNumber === currentPage + 2
                      ) {
                        return <span key={pageNumber} className="pagination-ellipsis">...</span>;
                      }
                      return null;
                    })}
                  </div>
                  
                  <button
                    className="pagination-btn next"
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                  >
                    Next
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <polyline points="9,18 15,12 9,6"/>
                    </svg>
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="no-results">
              <div className="no-results-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <circle cx="11" cy="11" r="8"/>
                  <path d="m21 21-4.35-4.35"/>
                </svg>
              </div>
              <h3>No articles found</h3>
              <p>
                {searchTerm 
                  ? `No articles match your search "${searchTerm}". Try different keywords or browse all categories.`
                  : 'No articles found in this category. Please try a different filter.'
                }
              </p>
              <button 
                className="reset-filters-btn"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('all');
                }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="container">
          <div className="newsletter-content">
            <div className="newsletter-text">
              <h2>Stay Updated with Our Latest News</h2>
              <p>Subscribe to our newsletter to receive the latest updates about school events, academic achievements, and important announcements directly in your inbox.</p>
            </div>
            <div className="newsletter-form">
              <div className="form-group">
                <input type="email" placeholder="Enter your email address" />
                <button className="subscribe-btn">
                  Subscribe
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <line x1="22" y1="2" x2="11" y2="13"/>
                    <polygon points="22,2 15,22 11,13 2,9 22,2"/>
                  </svg>
                </button>
              </div>
              <p className="newsletter-disclaimer">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Blogs;