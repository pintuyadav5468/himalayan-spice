import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

// Scroll animation hook
const useScrollAnimation = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return isVisible;
};

// Loading animation hook
const usePageTransition = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 300);
    return () => clearTimeout(timer);
  }, []);

  return isLoading;
};

// Router implementation
const Router = ({ children }) => {
  const [currentPath, setCurrentPath] = useState(
    window.location.hash.slice(1) || "/"
  );

  React.useEffect(() => {
    const handleHashChange = () => {
      setCurrentPath(window.location.hash.slice(1) || "/");
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return React.Children.map(children, (child) =>
    React.cloneElement(child, { currentPath, setCurrentPath })
  );
};

// Navigation Component with enhanced mobile UX
const Navbar = ({ currentPath }) => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { path: "/", label: "Home" },
    { path: "/menu", label: "Menu" },
    { path: "/about", label: "About" },
    { path: "/contact", label: "Contact" },
  ];

  // Enhanced hover/active styles
  const getLinkStyle = (path) => ({
    ...styles.navLink,
    ...(currentPath === path ? styles.navLinkActive : {}),
  });

  const getMobileLinkStyle = (path) => ({
    ...styles.mobileLink,
    ...(currentPath === path
      ? {
          backgroundColor: "#A0522D",
          fontWeight: "bold",
          paddingLeft: "clamp(1.5rem, 6vw, 2.5rem)",
        }
      : {}),
  });

  return (
    <header style={styles.header}>
      <nav style={styles.nav} role="navigation" aria-label="Main navigation">
        <div style={styles.logo}>Himalayan Spice</div>

        {/* Desktop Navigation */}
        <ul style={styles.navLinks}>
          {links.map((link) => (
            <li key={link.path}>
              <a
                href={`#${link.path}`}
                style={getLinkStyle(link.path)}
                onMouseEnter={(e) => {
                  if (currentPath !== link.path) {
                    e.target.style.backgroundColor = "rgba(255,255,255,0.1)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (currentPath !== link.path) {
                    e.target.style.backgroundColor = "transparent";
                  }
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Hamburger */}
        <button
          style={styles.hamburger}
          onClick={() => setIsOpen(!isOpen)}
          onMouseEnter={(e) =>
            (e.target.style.backgroundColor = "rgba(255,255,255,0.1)")
          }
          onMouseLeave={(e) => (e.target.style.backgroundColor = "transparent")}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu with improved animation */}
      <div
        style={{
          ...styles.mobileMenu,
          ...(isOpen ? styles.mobileMenuOpen : {}),
        }}
      >
        {links.map((link) => (
          <a
            key={link.path}
            href={`#${link.path}`}
            style={getMobileLinkStyle(link.path)}
            onClick={() => setIsOpen(false)}
            onMouseEnter={(e) => {
              if (currentPath !== link.path) {
                e.target.style.backgroundColor = "rgba(255,255,255,0.1)";
              }
            }}
            onMouseLeave={(e) => {
              if (currentPath !== link.path) {
                e.target.style.backgroundColor = "transparent";
              }
            }}
          >
            {link.label}
          </a>
        ))}
      </div>
    </header>
  );
};

// Footer Component
const Footer = () => (
  <footer style={styles.footer}>
    <p>&copy; 2026 Himalayan Spice. All rights reserved.</p>
    <p>123 Mountain View Road, Kathmandu | (555) 123-4567</p>
  </footer>
);

// Layout Component
const Layout = ({ children, currentPath }) => (
  <>
    <Navbar currentPath={currentPath} />
    <main style={styles.main}>{children}</main>
    <Footer />
  </>
);

// Home Page with dynamic animations
const Home = () => {
  const isVisible = useScrollAnimation();

  return (
    <div style={styles.page}>
      <section style={styles.hero}>
        <div
          style={{
            ...styles.heroContent,
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.8s ease-out",
          }}
        >
          <h1 style={styles.heroTitle}>Himalayan Spice</h1>
          <p style={styles.heroTagline}>Authentic Nepalese & Indian Cuisine</p>
          <a
            href="#/menu"
            style={styles.heroButton}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "#CD853F";
              e.target.style.transform = "translateY(-2px) scale(1.05)";
              e.target.style.boxShadow = "0 8px 20px rgba(210, 105, 30, 0.6)";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "#D2691E";
              e.target.style.transform = "translateY(0) scale(1)";
              e.target.style.boxShadow = "0 4px 12px rgba(210, 105, 30, 0.4)";
            }}
          >
            View Menu →
          </a>
        </div>
      </section>

      <section
        style={{
          ...styles.section,
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(20px)",
          transition: "all 0.8s ease-out 0.2s",
        }}
      >
        <h2 style={styles.sectionTitle}>Welcome to Himalayan Spice</h2>
        <p style={styles.text}>
          Experience the rich flavors of the Himalayas in the heart of the city.
          Our chefs bring authentic recipes passed down through generations,
          using traditional spices and cooking methods to create unforgettable
          dishes.
        </p>
      </section>

      <section
        style={{
          ...styles.featuresSection,
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(30px)",
          transition: "all 0.8s ease-out 0.4s",
        }}
      >
        <div
          style={styles.feature}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-8px) rotate(-2deg)";
            e.currentTarget.style.boxShadow = "0 12px 28px rgba(0,0,0,0.18)";
            e.currentTarget.style.borderColor = "#D2691E";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0) rotate(0deg)";
            e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.08)";
            e.currentTarget.style.borderColor = "#e0e0e0";
          }}
        >
          <h3 style={styles.featureTitle}>🍛 Authentic Flavors</h3>
          <p
            style={{
              fontSize: "clamp(0.95rem, 2.5vw, 1.05rem)",
              color: "#555",
            }}
          >
            Traditional recipes from Nepal and Northern India
          </p>
        </div>
        <div
          style={styles.feature}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-8px) scale(1.05)";
            e.currentTarget.style.boxShadow = "0 12px 28px rgba(0,0,0,0.18)";
            e.currentTarget.style.borderColor = "#D2691E";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0) scale(1)";
            e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.08)";
            e.currentTarget.style.borderColor = "#e0e0e0";
          }}
        >
          <h3 style={styles.featureTitle}>🌿 Fresh Ingredients</h3>
          <p
            style={{
              fontSize: "clamp(0.95rem, 2.5vw, 1.05rem)",
              color: "#555",
            }}
          >
            Locally sourced produce and imported spices
          </p>
        </div>
        <div
          style={styles.feature}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-8px) rotate(2deg)";
            e.currentTarget.style.boxShadow = "0 12px 28px rgba(0,0,0,0.18)";
            e.currentTarget.style.borderColor = "#D2691E";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0) rotate(0deg)";
            e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.08)";
            e.currentTarget.style.borderColor = "#e0e0e0";
          }}
        >
          <h3 style={styles.featureTitle}>👨‍🍳 Expert Chefs</h3>
          <p
            style={{
              fontSize: "clamp(0.95rem, 2.5vw, 1.05rem)",
              color: "#555",
            }}
          >
            Decades of culinary expertise
          </p>
        </div>
      </section>
    </div>
  );
};

// Menu Page with staggered animations
const MenuPage = () => {
  const isVisible = useScrollAnimation();

  const menuItems = [
    {
      category: "Appetizers",
      items: [
        {
          name: "Vegetable Samosas",
          price: "$6.99",
          desc: "Crispy pastries filled with spiced potatoes and peas",
        },
        {
          name: "Chicken Momo",
          price: "$8.99",
          desc: "Steamed dumplings with savory chicken filling",
        },
        {
          name: "Paneer Tikka",
          price: "$9.99",
          desc: "Grilled cottage cheese with aromatic spices",
        },
      ],
    },
    {
      category: "Main Courses",
      items: [
        {
          name: "Chicken Tikka Masala",
          price: "$14.99",
          desc: "Tender chicken in creamy tomato sauce",
        },
        {
          name: "Dal Bhat",
          price: "$12.99",
          desc: "Traditional lentil soup with rice and vegetables",
        },
        {
          name: "Lamb Vindaloo",
          price: "$16.99",
          desc: "Spicy lamb curry with potatoes",
        },
        {
          name: "Vegetable Korma",
          price: "$11.99",
          desc: "Mixed vegetables in mild cashew sauce",
        },
      ],
    },
    {
      category: "Desserts",
      items: [
        {
          name: "Gulab Jamun",
          price: "$5.99",
          desc: "Sweet milk dumplings in rose syrup",
        },
        {
          name: "Kheer",
          price: "$4.99",
          desc: "Traditional rice pudding with cardamom",
        },
      ],
    },
  ];

  return (
    <div style={styles.page}>
      <h1
        style={{
          ...styles.pageTitle,
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(-20px)",
          transition: "all 0.6s ease-out",
        }}
      >
        Our Menu
      </h1>
      {menuItems.map((section, sectionIndex) => (
        <section
          key={section.category}
          style={{
            ...styles.menuSection,
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
            transition: `all 0.6s ease-out ${0.2 + sectionIndex * 0.15}s`,
          }}
        >
          <h2 style={styles.menuCategory}>{section.category}</h2>
          <div style={styles.menuGrid}>
            {section.items.map((item, itemIndex) => (
              <div
                key={item.name}
                style={{
                  ...styles.menuItem,
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? "scale(1)" : "scale(0.9)",
                  transition: `all 0.5s ease-out ${
                    0.4 + sectionIndex * 0.15 + itemIndex * 0.1
                  }s`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform =
                    "translateY(-5px) scale(1.02)";
                  e.currentTarget.style.boxShadow =
                    "0 8px 24px rgba(139, 69, 19, 0.2)";
                  e.currentTarget.style.borderColor = "#D2691E";
                  e.currentTarget.style.backgroundColor = "#fff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0) scale(1)";
                  e.currentTarget.style.boxShadow =
                    "0 2px 6px rgba(0,0,0,0.06)";
                  e.currentTarget.style.borderColor = "#e0e0e0";
                  e.currentTarget.style.backgroundColor = "#f9f9f9";
                }}
              >
                <div style={styles.menuItemHeader}>
                  <h3 style={styles.menuItemName}>{item.name}</h3>
                  <span style={styles.menuItemPrice}>{item.price}</span>
                </div>
                <p style={styles.menuItemDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

// About Page with enhanced visual elements
const About = () => (
  <div style={styles.page}>
    <h1 style={styles.pageTitle}>About Us</h1>

    <section style={styles.section}>
      <div
        style={{
          ...styles.aboutCard,
          marginBottom: "clamp(2rem, 4vw, 3rem)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-5px)";
          e.currentTarget.style.boxShadow = "0 12px 24px rgba(0,0,0,0.15)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)";
        }}
      >
        <h2 style={styles.sectionTitle}>Our Story</h2>
        <p style={styles.text}>
          Himalayan Spice was founded in 2015 by Chef Raj Kumar, who brought his
          family's centuries-old recipes from the foothills of the Himalayas to
          share with food lovers around the world. Our mission is to provide an
          authentic dining experience that transports you to the mountains of
          Nepal.
        </p>
      </div>
    </section>

    <section style={styles.section}>
      <div
        style={styles.aboutCard}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-5px)";
          e.currentTarget.style.boxShadow = "0 12px 24px rgba(0,0,0,0.15)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)";
        }}
      >
        <h2 style={styles.sectionTitle}>Our Philosophy</h2>
        <p style={styles.text}>
          We believe in using only the finest ingredients, traditional cooking
          methods, and time-honored recipes. Every dish is prepared with care
          and attention to detail, ensuring that each bite is a celebration of
          Himalayan culture and cuisine.
        </p>
      </div>
    </section>

    <section style={styles.section}>
      <div
        style={{
          ...styles.hoursCard,
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
          gap: "clamp(1.5rem, 3vw, 2rem)",
          marginTop: "clamp(2rem, 4vw, 3rem)",
        }}
      >
        <div
          style={styles.infoCard}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
            e.currentTarget.style.boxShadow =
              "0 8px 20px rgba(139, 69, 19, 0.2)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)";
          }}
        >
          <h3
            style={{
              ...styles.sectionTitle,
              fontSize: "clamp(1.3rem, 4vw, 1.6rem)",
              marginBottom: "1rem",
            }}
          >
            📍 Location
          </h3>
          <p style={styles.text}>
            123 Mountain View Road
            <br />
            Kathmandu, Nepal
            <br />
            <a
              href="tel:5551234567"
              style={{
                color: "#D2691E",
                textDecoration: "none",
                fontWeight: "600",
              }}
            >
              📞 (555) 123-4567
            </a>
          </p>
        </div>

        <div
          style={styles.infoCard}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
            e.currentTarget.style.boxShadow =
              "0 8px 20px rgba(139, 69, 19, 0.2)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)";
          }}
        >
          <h3
            style={{
              ...styles.sectionTitle,
              fontSize: "clamp(1.3rem, 4vw, 1.6rem)",
              marginBottom: "1rem",
            }}
          >
            🕐 Hours
          </h3>
          <p style={styles.text}>
            <strong>Mon - Thu:</strong> 11:00 AM - 9:00 PM
            <br />
            <strong>Fri - Sat:</strong> 11:00 AM - 10:00 PM
            <br />
            <strong>Sunday:</strong> 12:00 PM - 8:00 PM
          </p>
        </div>
      </div>
    </section>

    <section
      style={{
        ...styles.section,
        textAlign: "center",
        marginTop: "clamp(3rem, 6vw, 4rem)",
      }}
    >
      <a
        href="#/contact"
        style={styles.ctaButton}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = "#CD853F";
          e.target.style.transform = "translateY(-3px)";
          e.target.style.boxShadow = "0 8px 20px rgba(210, 105, 30, 0.4)";
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = "#D2691E";
          e.target.style.transform = "translateY(0)";
          e.target.style.boxShadow = "0 4px 12px rgba(210, 105, 30, 0.3)";
        }}
      >
        Reserve a Table
      </a>
    </section>
  </div>
);

// Contact Page with enhanced animations
const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const isVisible = useScrollAnimation();

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      setErrors({});
      setTimeout(() => setSubmitted(false), 5000);
    } else {
      setErrors(newErrors);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const getInputStyle = (fieldName) => ({
    ...styles.input,
    ...(errors[fieldName] ? styles.inputError : {}),
    ...(focusedField === fieldName
      ? {
          borderColor: "#8B4513",
          boxShadow: "0 0 0 4px rgba(139, 69, 19, 0.1)",
          outline: "none",
          transform: "scale(1.01)",
        }
      : {}),
  });

  return (
    <div style={styles.page}>
      <h1
        style={{
          ...styles.pageTitle,
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(-20px)",
          transition: "all 0.6s ease-out",
        }}
      >
        Contact Us
      </h1>

      {submitted && (
        <div
          style={{
            ...styles.successMessage,
            animation: "slideIn 0.5s ease-out",
          }}
        >
          ✓ Thank you for your message! We'll get back to you within 24 hours.
        </div>
      )}

      <div style={styles.contactContainer}>
        <div
          style={{
            ...styles.contactInfo,
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateX(0)" : "translateX(-30px)",
            transition: "all 0.6s ease-out 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-5px)";
            e.currentTarget.style.boxShadow =
              "0 8px 20px rgba(139, 69, 19, 0.15)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)";
          }}
        >
          <h2 style={styles.sectionTitle}>Get in Touch</h2>
          <p style={styles.text}>
            <strong style={{ fontSize: "clamp(1rem, 2.5vw, 1.1rem)" }}>
              📍 Address:
            </strong>
            <br />
            123 Mountain View Road
            <br />
            Kathmandu, Nepal
            <br />
            <br />
            <strong style={{ fontSize: "clamp(1rem, 2.5vw, 1.1rem)" }}>
              📞 Phone:
            </strong>
            <br />
            <a
              href="tel:5551234567"
              style={{
                color: "#D2691E",
                textDecoration: "none",
                fontWeight: "600",
              }}
            >
              (555) 123-4567
            </a>
            <br />
            <br />
            <strong style={{ fontSize: "clamp(1rem, 2.5vw, 1.1rem)" }}>
              ✉️ Email:
            </strong>
            <br />
            <a
              href="mailto:info@himalayanspice.com"
              style={{
                color: "#D2691E",
                textDecoration: "none",
                fontWeight: "600",
              }}
            >
              info@himalayanspice.com
            </a>
          </p>
        </div>

        <div
          style={{
            ...styles.formContainer,
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateX(0)" : "translateX(30px)",
            transition: "all 0.6s ease-out 0.3s",
          }}
        >
          <h2 style={styles.sectionTitle}>Send us a Message</h2>
          <form onSubmit={handleSubmit}>
            <div style={styles.formGroup}>
              <label htmlFor="name" style={styles.label}>
                Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                onFocus={() => setFocusedField("name")}
                onBlur={() => setFocusedField(null)}
                style={getInputStyle("name")}
                aria-required="true"
                placeholder="Your full name"
              />
              {errors.name && (
                <span style={styles.errorText}>⚠ {errors.name}</span>
              )}
            </div>

            <div style={styles.formGroup}>
              <label htmlFor="email" style={styles.label}>
                Email *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onFocus={() => setFocusedField("email")}
                onBlur={() => setFocusedField(null)}
                style={getInputStyle("email")}
                aria-required="true"
                placeholder="your.email@example.com"
              />
              {errors.email && (
                <span style={styles.errorText}>⚠ {errors.email}</span>
              )}
            </div>

            <div style={styles.formGroup}>
              <label htmlFor="phone" style={styles.label}>
                Phone (Optional)
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                onFocus={() => setFocusedField("phone")}
                onBlur={() => setFocusedField(null)}
                style={getInputStyle("phone")}
                placeholder="(555) 123-4567"
              />
            </div>

            <div style={styles.formGroup}>
              <label htmlFor="subject" style={styles.label}>
                Subject *
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                onFocus={() => setFocusedField("subject")}
                onBlur={() => setFocusedField(null)}
                style={getInputStyle("subject")}
                aria-required="true"
                placeholder="What is your message about?"
              />
              {errors.subject && (
                <span style={styles.errorText}>⚠ {errors.subject}</span>
              )}
            </div>

            <div style={styles.formGroup}>
              <label htmlFor="message" style={styles.label}>
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                onFocus={() => setFocusedField("message")}
                onBlur={() => setFocusedField(null)}
                rows="5"
                style={{ ...getInputStyle("message"), ...styles.textarea }}
                aria-required="true"
                placeholder="Tell us how we can help you..."
              />
              {errors.message && (
                <span style={styles.errorText}>⚠ {errors.message}</span>
              )}
            </div>

            <button
              type="submit"
              style={styles.submitButton}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = "#A0522D";
                e.target.style.transform = "translateY(-3px) scale(1.02)";
                e.target.style.boxShadow = "0 8px 20px rgba(139, 69, 19, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = "#8B4513";
                e.target.style.transform = "translateY(0) scale(1)";
                e.target.style.boxShadow = "0 4px 12px rgba(139, 69, 19, 0.3)";
              }}
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

// Main App Component with routing
const App = () => {
  return (
    <Router>
      <Routes />
    </Router>
  );
};

const Routes = ({ currentPath }) => {
  const renderPage = () => {
    switch (currentPath) {
      case "/menu":
        return <MenuPage />;
      case "/about":
        return <About />;
      case "/contact":
        return <Contact />;
      default:
        return <Home />;
    }
  };

  return <Layout currentPath={currentPath}>{renderPage()}</Layout>;
};

// Styles object with responsive breakpoints
const styles = {
  header: {
    backgroundColor: "#8B4513",
    color: "white",
    padding: "0 clamp(1rem, 5vw, 2rem)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
  },
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    maxWidth: "1400px",
    margin: "0 auto",
    padding: "1rem 0",
    minHeight: "60px",
  },
  logo: {
    fontSize: "clamp(1.2rem, 4vw, 1.8rem)",
    fontWeight: "bold",
    letterSpacing: "0.5px",
  },
  navLinks: {
    display: "flex",
    listStyle: "none",
    gap: "clamp(1rem, 3vw, 2rem)",
    margin: 0,
    padding: 0,
  },
  navLink: {
    color: "white",
    textDecoration: "none",
    padding: "0.5rem 1rem",
    borderRadius: "6px",
    transition: "all 0.3s ease",
    fontSize: "clamp(0.9rem, 2vw, 1rem)",
    whiteSpace: "nowrap",
  },
  navLinkActive: {
    backgroundColor: "#A0522D",
    fontWeight: "bold",
    transform: "scale(1.05)",
  },
  hamburger: {
    display: "none",
    background: "none",
    border: "2px solid white",
    borderRadius: "6px",
    color: "white",
    cursor: "pointer",
    padding: "0.5rem",
    transition: "all 0.3s ease",
  },
  mobileMenu: {
    display: "none",
    flexDirection: "column",
    backgroundColor: "#8B4513",
    maxHeight: 0,
    overflow: "hidden",
    transition: "max-height 0.4s ease-in-out",
    boxShadow: "inset 0 2px 4px rgba(0,0,0,0.1)",
  },
  mobileMenuOpen: {
    maxHeight: "400px",
    paddingBottom: "1rem",
  },
  mobileLink: {
    color: "white",
    textDecoration: "none",
    padding: "1rem clamp(1rem, 5vw, 2rem)",
    borderBottom: "1px solid rgba(255,255,255,0.1)",
    transition: "all 0.3s ease",
    fontSize: "1.1rem",
  },
  main: {
    minHeight: "calc(100vh - 200px)",
    width: "100%",
  },
  footer: {
    backgroundColor: "#333",
    color: "white",
    textAlign: "center",
    padding: "clamp(1.5rem, 4vw, 2.5rem)",
    marginTop: "clamp(2rem, 5vw, 4rem)",
    fontSize: "clamp(0.85rem, 2vw, 1rem)",
    lineHeight: "1.8",
  },
  page: {
    maxWidth: "1400px",
    margin: "0 auto",
    padding: "clamp(1.5rem, 4vw, 3rem) clamp(1rem, 5vw, 2rem)",
  },
  hero: {
    backgroundImage:
      "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200)",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "scroll",
    color: "white",
    textAlign: "center",
    padding: "clamp(4rem, 12vw, 10rem) clamp(1rem, 5vw, 2rem)",
    borderRadius: "12px",
    marginBottom: "clamp(2rem, 5vw, 3rem)",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
  },
  heroContent: {
    maxWidth: "700px",
    margin: "0 auto",
    animation: "fadeIn 1s ease-in",
  },
  heroTitle: {
    fontSize: "clamp(2rem, 8vw, 4rem)",
    marginBottom: "1rem",
    textShadow: "2px 2px 8px rgba(0,0,0,0.7)",
    fontWeight: "700",
    letterSpacing: "1px",
  },
  heroTagline: {
    fontSize: "clamp(1rem, 4vw, 1.8rem)",
    marginBottom: "2rem",
    opacity: 0.95,
  },
  heroButton: {
    display: "inline-block",
    backgroundColor: "#D2691E",
    color: "white",
    padding: "clamp(0.8rem, 3vw, 1.2rem) clamp(1.5rem, 5vw, 2.5rem)",
    textDecoration: "none",
    borderRadius: "8px",
    fontSize: "clamp(1rem, 3vw, 1.2rem)",
    transition: "all 0.3s ease",
    fontWeight: "600",
    boxShadow: "0 4px 12px rgba(210, 105, 30, 0.4)",
    border: "2px solid transparent",
  },
  section: {
    marginBottom: "clamp(2rem, 5vw, 3rem)",
    padding: "clamp(1rem, 3vw, 1.5rem)",
  },
  sectionTitle: {
    fontSize: "clamp(1.5rem, 5vw, 2.2rem)",
    color: "#8B4513",
    marginBottom: "clamp(0.8rem, 2vw, 1.2rem)",
    fontWeight: "700",
  },
  text: {
    lineHeight: "1.8",
    color: "#333",
    fontSize: "clamp(0.95rem, 2.5vw, 1.1rem)",
    maxWidth: "800px",
  },
  featuresSection: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
    gap: "clamp(1.5rem, 4vw, 2.5rem)",
    marginTop: "clamp(2rem, 5vw, 3rem)",
  },
  feature: {
    textAlign: "center",
    padding: "clamp(1.5rem, 4vw, 2.5rem)",
    backgroundColor: "#f5f5f5",
    borderRadius: "12px",
    transition: "all 0.3s ease",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    border: "1px solid #e0e0e0",
  },
  featureTitle: {
    fontSize: "clamp(1.2rem, 4vw, 1.6rem)",
    marginBottom: "1rem",
    color: "#8B4513",
    fontWeight: "600",
  },
  pageTitle: {
    fontSize: "clamp(2rem, 6vw, 3rem)",
    color: "#8B4513",
    marginBottom: "clamp(1.5rem, 4vw, 2.5rem)",
    textAlign: "center",
    fontWeight: "700",
  },
  menuSection: {
    marginBottom: "clamp(2.5rem, 5vw, 4rem)",
  },
  menuCategory: {
    fontSize: "clamp(1.4rem, 4vw, 2rem)",
    color: "#8B4513",
    marginBottom: "clamp(1rem, 3vw, 1.5rem)",
    borderBottom: "3px solid #D2691E",
    paddingBottom: "0.5rem",
    fontWeight: "700",
  },
  menuGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))",
    gap: "clamp(1rem, 3vw, 2rem)",
  },
  menuItem: {
    padding: "clamp(1.2rem, 3vw, 1.8rem)",
    backgroundColor: "#f9f9f9",
    borderRadius: "10px",
    border: "1px solid #e0e0e0",
    transition: "all 0.3s ease",
    boxShadow: "0 2px 6px rgba(0,0,0,0.06)",
  },
  menuItemHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: "0.7rem",
    gap: "1rem",
    flexWrap: "wrap",
  },
  menuItemName: {
    fontSize: "clamp(1.1rem, 3vw, 1.3rem)",
    color: "#333",
    margin: 0,
    fontWeight: "600",
  },
  menuItemPrice: {
    fontSize: "clamp(1rem, 3vw, 1.2rem)",
    color: "#D2691E",
    fontWeight: "bold",
    whiteSpace: "nowrap",
  },
  menuItemDesc: {
    color: "#666",
    fontSize: "clamp(0.9rem, 2.5vw, 1rem)",
    lineHeight: "1.6",
  },
  contactContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 350px), 1fr))",
    gap: "clamp(2rem, 5vw, 3rem)",
    marginTop: "2rem",
  },
  contactInfo: {
    padding: "clamp(1.5rem, 4vw, 2.5rem)",
    backgroundColor: "#f5f5f5",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    border: "1px solid #e0e0e0",
  },
  formContainer: {
    padding: "clamp(1.5rem, 4vw, 2.5rem)",
    backgroundColor: "#f9f9f9",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    border: "1px solid #e0e0e0",
  },
  formGroup: {
    marginBottom: "clamp(1.2rem, 3vw, 1.8rem)",
  },
  label: {
    display: "block",
    marginBottom: "0.6rem",
    color: "#333",
    fontWeight: "600",
    fontSize: "clamp(0.95rem, 2.5vw, 1.05rem)",
  },
  input: {
    width: "100%",
    padding: "clamp(0.7rem, 2vw, 0.9rem)",
    border: "2px solid #ddd",
    borderRadius: "8px",
    fontSize: "clamp(0.95rem, 2.5vw, 1rem)",
    boxSizing: "border-box",
    transition: "all 0.3s ease",
    backgroundColor: "white",
  },
  textarea: {
    resize: "vertical",
    fontFamily: "inherit",
    minHeight: "120px",
  },
  inputError: {
    borderColor: "#dc3545",
    backgroundColor: "#fff5f5",
  },
  errorText: {
    color: "#dc3545",
    fontSize: "clamp(0.8rem, 2vw, 0.9rem)",
    marginTop: "0.4rem",
    display: "block",
    fontWeight: "500",
  },
  submitButton: {
    backgroundColor: "#8B4513",
    color: "white",
    padding: "clamp(0.9rem, 3vw, 1.2rem) clamp(1.5rem, 4vw, 2rem)",
    border: "none",
    borderRadius: "8px",
    fontSize: "clamp(1rem, 2.5vw, 1.1rem)",
    cursor: "pointer",
    width: "100%",
    transition: "all 0.3s ease",
    fontWeight: "600",
    boxShadow: "0 4px 12px rgba(139, 69, 19, 0.3)",
  },
  successMessage: {
    backgroundColor: "#d4edda",
    color: "#155724",
    padding: "clamp(1rem, 3vw, 1.5rem)",
    borderRadius: "8px",
    marginBottom: "2rem",
    border: "2px solid #c3e6cb",
    fontSize: "clamp(0.95rem, 2.5vw, 1.05rem)",
    fontWeight: "500",
    textAlign: "center",
  },
  aboutCard: {
    padding: "clamp(1.5rem, 4vw, 2.5rem)",
    backgroundColor: "#f9f9f9",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    border: "1px solid #e0e0e0",
    transition: "all 0.3s ease",
  },
  hoursCard: {
    padding: "clamp(1rem, 3vw, 1.5rem)",
  },
  infoCard: {
    padding: "clamp(1.5rem, 4vw, 2rem)",
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    border: "2px solid #e0e0e0",
    transition: "all 0.3s ease",
    textAlign: "center",
  },
  ctaButton: {
    display: "inline-block",
    backgroundColor: "#D2691E",
    color: "white",
    padding: "clamp(1rem, 3vw, 1.3rem) clamp(2rem, 5vw, 3rem)",
    textDecoration: "none",
    borderRadius: "8px",
    fontSize: "clamp(1rem, 3vw, 1.2rem)",
    transition: "all 0.3s ease",
    fontWeight: "600",
    boxShadow: "0 4px 12px rgba(210, 105, 30, 0.3)",
    border: "2px solid transparent",
  },
};

// Media query styles - responsive breakpoints
if (window.innerWidth <= 768) {
  Object.assign(styles, {
    navLinks: { display: "none" },
    hamburger: { display: "block" },
    mobileMenu: { display: "flex" },
    heroTitle: { fontSize: "clamp(2rem, 8vw, 3rem)" },
    heroTagline: { fontSize: "clamp(1rem, 4vw, 1.5rem)" },
    hero: {
      ...styles.hero,
      padding: "clamp(3rem, 10vw, 6rem) clamp(1rem, 5vw, 2rem)",
      backgroundAttachment: "scroll", // Better mobile performance
    },
  });
}

// Add smooth scroll behavior
if (typeof document !== "undefined") {
  document.documentElement.style.scrollBehavior = "smooth";
}

export default App;


