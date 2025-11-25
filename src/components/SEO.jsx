import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SEO = ({ 
  title = "Lv Clicks - Best Wedding, Pre-Wedding & Baby Photographer in Gujarat | Vadodara, Mahisagar, Panchmahal",
  description = "Professional wedding photographer in Vadodara, Mahisagar, and Panchmahal, Gujarat. Expert pre-wedding and baby photography services. Book your session today!",
  keywords = "photographer Gujarat, wedding photographer Vadodara, wedding photographer Baroda, photographer Mahisagar, photographer Panchmahal, pre-wedding photographer Gujarat, baby photographer Vadodara, best photographer Gujarat",
  image = "/images/lv2-removebg-preview.png",
  type = "website",
  url = ""
}) => {
  const location = useLocation();
  const siteUrl = typeof window !== 'undefined' ? window.location.origin : '';
  const fullUrl = url || `${siteUrl}${location.pathname}`;

  useEffect(() => {
    // Update document title
    document.title = title;

    // Update or create meta tags
    const updateMetaTag = (name, content, isProperty = false) => {
      const attribute = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attribute}="${name}"]`);
      
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      
      element.setAttribute('content', content);
    };

    // Basic meta tags
    updateMetaTag('description', description);
    updateMetaTag('keywords', keywords);
    updateMetaTag('author', 'Lv Clicks Photography');
    updateMetaTag('robots', 'index, follow');
    updateMetaTag('googlebot', 'index, follow');
    updateMetaTag('language', 'English');
    updateMetaTag('revisit-after', '7 days');
    updateMetaTag('distribution', 'global');
    updateMetaTag('rating', 'general');

    // Location-specific meta tags
    updateMetaTag('geo.region', 'IN-GJ');
    updateMetaTag('geo.placename', 'Gujarat, India');
    updateMetaTag('geo.position', '22.2587;71.1924');
    updateMetaTag('ICBM', '22.2587, 71.1924');

    // Open Graph tags
    updateMetaTag('og:title', title, true);
    updateMetaTag('og:description', description, true);
    updateMetaTag('og:image', `${siteUrl}${image}`, true);
    updateMetaTag('og:url', fullUrl, true);
    updateMetaTag('og:type', type, true);
    updateMetaTag('og:site_name', 'Lv Clicks Photography', true);
    updateMetaTag('og:locale', 'en_IN', true);
    updateMetaTag('og:locale:alternate', 'gu_IN', true);

    // Twitter Card tags (Enhanced)
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', title);
    updateMetaTag('twitter:description', description);
    updateMetaTag('twitter:image', `${siteUrl}${image}`);
    updateMetaTag('twitter:site', '@lvclicks');
    updateMetaTag('twitter:creator', '@lvclicks');
    updateMetaTag('twitter:domain', siteUrl.replace(/^https?:\/\//, ''));

    // Additional Open Graph tags
    updateMetaTag('og:image:width', '1200', true);
    updateMetaTag('og:image:height', '630', true);
    updateMetaTag('og:image:alt', title, true);
    updateMetaTag('og:updated_time', new Date().toISOString(), true);

    // Article meta tags (if applicable)
    if (type === 'article') {
      updateMetaTag('article:published_time', new Date().toISOString(), true);
      updateMetaTag('article:author', 'Lv Clicks Photography', true);
      updateMetaTag('article:section', 'Photography', true);
    }

    // Mobile optimization
    updateMetaTag('mobile-web-app-capable', 'yes');
    updateMetaTag('apple-mobile-web-app-capable', 'yes');
    updateMetaTag('apple-mobile-web-app-status-bar-style', 'black-translucent');
    updateMetaTag('apple-mobile-web-app-title', 'Lv Clicks');
    
    // Additional SEO meta tags
    updateMetaTag('format-detection', 'telephone=yes');
    updateMetaTag('HandheldFriendly', 'true');
    updateMetaTag('MobileOptimized', '320');

    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', fullUrl);

    // Enhanced Structured Data (JSON-LD) - Multiple Schemas
    const structuredDataArray = [];

    // 1. Organization Schema
    const organizationSchema = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Lv Clicks Photography",
      "url": siteUrl,
      "logo": `${siteUrl}${image}`,
      "image": `${siteUrl}${image}`,
      "description": description,
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "IN",
        "addressRegion": "Gujarat",
        "addressLocality": "Vadodara",
        "postalCode": "390001"
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+91-XXXXXXXXXX",
        "contactType": "Customer Service",
        "email": "info@lvclicks.com",
        "areaServed": ["IN"],
        "availableLanguage": ["en", "gu"]
      },
      "sameAs": [
        "https://www.instagram.com/yourprofile",
        "https://www.facebook.com/yourprofile"
      ]
    };
    structuredDataArray.push(organizationSchema);

    // 2. LocalBusiness Schema (Enhanced)
    const localBusinessSchema = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": `${siteUrl}#business`,
      "name": "Lv Clicks Photography",
      "image": `${siteUrl}${image}`,
      "description": description,
      "url": siteUrl,
      "telephone": "+91-XXXXXXXXXX",
      "email": "info@lvclicks.com",
      "priceRange": "$$",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Vadodara",
        "addressLocality": "Vadodara",
        "addressRegion": "Gujarat",
        "postalCode": "390001",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "22.2587",
        "longitude": "71.1924"
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          "opens": "09:00",
          "closes": "19:00"
        }
      ],
      "areaServed": [
        {
          "@type": "City",
          "name": "Vadodara"
        },
        {
          "@type": "City",
          "name": "Baroda"
        },
        {
          "@type": "City",
          "name": "Mahisagar"
        },
        {
          "@type": "City",
          "name": "Panchmahal"
        },
        {
          "@type": "State",
          "name": "Gujarat"
        }
      ],
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "150",
        "bestRating": "5",
        "worstRating": "1"
      }
    };
    structuredDataArray.push(localBusinessSchema);

    // 3. PhotographyService Schema
    const photographyServiceSchema = {
      "@context": "https://schema.org",
      "@type": "PhotographyService",
      "name": "Lv Clicks Photography",
      "description": description,
      "provider": {
        "@type": "LocalBusiness",
        "@id": `${siteUrl}#business`
      },
      "serviceType": [
        "Wedding Photography",
        "Pre-Wedding Photography",
        "Baby Photography",
        "Family Photography",
        "Event Photography",
        "Portrait Photography"
      ],
      "areaServed": [
        {
          "@type": "City",
          "name": "Vadodara"
        },
        {
          "@type": "City",
          "name": "Baroda"
        },
        {
          "@type": "City",
          "name": "Mahisagar"
        },
        {
          "@type": "City",
          "name": "Panchmahal"
        },
        {
          "@type": "State",
          "name": "Gujarat"
        }
      ]
    };
    structuredDataArray.push(photographyServiceSchema);

    // 4. WebSite Schema with SearchAction
    const websiteSchema = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "Lv Clicks Photography",
      "url": siteUrl,
      "description": description,
      "publisher": {
        "@type": "Organization",
        "name": "Lv Clicks Photography",
        "logo": {
          "@type": "ImageObject",
          "url": `${siteUrl}${image}`
        }
      },
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": `${siteUrl}/gallery?search={search_term_string}`
        },
        "query-input": "required name=search_term_string"
      }
    };
    structuredDataArray.push(websiteSchema);

    // 5. BreadcrumbList Schema (if not home page)
    if (location.pathname !== '/') {
      const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": siteUrl
          }
        ]
      };
      
      const pathParts = location.pathname.split('/').filter(Boolean);
      pathParts.forEach((part, index) => {
        const position = index + 2;
        const name = part.charAt(0).toUpperCase() + part.slice(1).replace(/-/g, ' ');
        breadcrumbSchema.itemListElement.push({
          "@type": "ListItem",
          "position": position,
          "name": name,
          "item": `${siteUrl}/${pathParts.slice(0, index + 1).join('/')}`
        });
      });
      
      structuredDataArray.push(breadcrumbSchema);
    }

    // Remove existing structured data scripts
    const existingScripts = document.querySelectorAll('script[type="application/ld+json"]');
    existingScripts.forEach(script => script.remove());

    // Add all structured data schemas
    structuredDataArray.forEach((schema, index) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = `structured-data-${index}`;
      script.text = JSON.stringify(schema);
      document.head.appendChild(script);
    });

  }, [title, description, keywords, image, type, url, fullUrl, siteUrl, location.pathname]);

  return null;
};

export default SEO;

