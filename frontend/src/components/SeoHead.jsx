import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://foodshare-drab-mu.vercel.app';

const DEFAULT_META = {
  title: 'FoodShare – Surplus Food Rescue Platform | Connect Donors with Verified NGOs',
  description:
    'FoodShare connects surplus food donors with FSSAI-verified NGOs for safe, atomic pickup, food-safety verification, and tracked community distribution.',
  noIndex: false,
};

const ROUTE_META = {
  '/': DEFAULT_META,
  '/login': {
    title: 'Sign In | FoodShare – Surplus Food Rescue Platform',
    description:
      'Sign in to your FoodShare donor, NGO, or administrator account to post surplus food listings or manage community pickups.',
    noIndex: false,
  },
  '/register': {
    title: 'Register as a Food Donor or NGO | FoodShare',
    description:
      'Create a free FoodShare account as a restaurant, caterer, household donor, or NGO to rescue surplus food safely in your city.',
    noIndex: false,
  },
  '/profile': {
    title: 'Account Profile | FoodShare',
    description: 'Manage your FoodShare profile, pickup address, and organization details.',
    noIndex: true,
  },
  '/donor': {
    title: 'Donor Dashboard | FoodShare',
    description: 'Track your surplus food donations and pickup statuses on FoodShare.',
    noIndex: true,
  },
  '/donor/create': {
    title: 'Post Surplus Food | FoodShare',
    description: 'Create a surplus food listing with expiry time and food-safety checklist.',
    noIndex: true,
  },
  '/ngo': {
    title: 'Browse Available Surplus Food | FoodShare',
    description: 'Browse nearby surplus food listings sorted by urgency for verified NGO pickup.',
    noIndex: true,
  },
  '/ngo/deliveries': {
    title: 'NGO Pickups & Deliveries | FoodShare',
    description: 'Manage accepted food rescues from pickup to community distribution.',
    noIndex: true,
  },
  '/admin': {
    title: 'Admin Overview | FoodShare',
    description: 'Platform administration overview for FoodShare.',
    noIndex: true,
  },
  '/admin/ngos': {
    title: 'Verify NGOs | FoodShare Admin',
    description: 'Review and verify pending NGO registrations on FoodShare.',
    noIndex: true,
  },
  '/admin/users': {
    title: 'Manage Users | FoodShare Admin',
    description: 'Manage FoodShare donor, NGO, and administrator accounts.',
    noIndex: true,
  },
  '/admin/donations': {
    title: 'All Donations | FoodShare Admin',
    description: 'Monitor all surplus food listings and rescue statuses across FoodShare.',
    noIndex: true,
  },
};

function setMetaTag(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonicalLink(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Synchronizes document title, meta description, canonical link, robots tag,
 * and Open Graph / Twitter tags whenever the active route changes.
 */
export default function SeoHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const meta = ROUTE_META[normalizedPath] || { ...DEFAULT_META, noIndex: true };
    const canonicalUrl = `${SITE_URL}${normalizedPath}`;
    const robotsContent = meta.noIndex
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

    document.title = meta.title;
    setMetaTag('name', 'description', meta.description);
    setMetaTag('name', 'robots', robotsContent);
    setCanonicalLink(canonicalUrl);

    setMetaTag('property', 'og:title', meta.title);
    setMetaTag('property', 'og:description', meta.description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('name', 'twitter:title', meta.title);
    setMetaTag('name', 'twitter:description', meta.description);
  }, [pathname]);

  return null;
}
