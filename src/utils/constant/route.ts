// utils/constant/route.ts
export const BASE_URL = "https://backend.escalesolutions.com/api";

export const SERVICE = `${BASE_URL}/service`;
export const PORTFOLIO = {
  GET_ALL: `${BASE_URL}/portfolio/getAll`,
  GET_BY_SLUG: `${BASE_URL}/portfolio/getBySlug`
};
export const BLOG = {
  GET_ALL: `${BASE_URL}/blogs/getAll`,
  GET_BY_SLUG: `${BASE_URL}/blogs/getBySlug`
};
export const JOBS = {
  GET_ALL: `${BASE_URL}/jobs/getAll`,
  GET_BY_SLUG: `${BASE_URL}/jobs/getBySlug`
};
export const CONTACT = `${BASE_URL}/contacts/create`;
export const JOB_APPLICATION = `${BASE_URL}/jobApplications/create`;
export const FAQ = `${BASE_URL}/faq`;
export const TERMS_OF_SERVICE = `${BASE_URL}/termsOfService`;
export const PRIVACY_POLICY = `${BASE_URL}/privacyPolicy`;
export const TECHNOLOGIES = `${BASE_URL}/technologies`;
export const WORK = `${BASE_URL}/work`;
