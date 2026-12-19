export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
export const APP_NAME = import.meta.env.VITE_APP_NAME || 'Arkline CMS';

export const TOKEN_KEY = 'arkline_token';
export const USER_KEY = 'arkline_user';

export const PAGE_SIZE = 10;

export const PUBLICATION_STATUS = {
  DRAFT: 'draft',
  PUBLISHED: 'published',
  ARCHIVED: 'archived',
};

export const USER_ROLES = {
  ADMIN: 'admin',
  EDITOR: 'editor',
  AUTHOR: 'author',
};

export const ROUTES = {
  LOGIN: '/login',
  DASHBOARD: '/',
  PUBLICATIONS: '/publications',
  CREATE_PUBLICATION: '/publications/new',
  CATEGORIES: '/categories',
  MEDIA: '/media',
  USERS: '/users',
  SETTINGS: '/settings',
  WEBSITE: '/website',
  WEBSITE_HEADER: '/website/header',
  WEBSITE_HOME: '/website/home',
  WEBSITE_ABOUT: '/website/about',
  WEBSITE_CONTACT: '/website/contact',
  WEBSITE_FOOTER: '/website/footer',
  WEBSITE_ARTICLES: '/website/articles',
};
