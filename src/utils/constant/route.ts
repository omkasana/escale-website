// utils/constant/route.ts
// export const BASE_URL = "https://backend.escalesolutions.com";
export const BASE_URL = "http://localhost:5010/api"

export const NAVBAR = {
  GET: `${BASE_URL}/navigation/getActive`
}
export const SERVICE = {
  SERVICE_BY_ID: `${BASE_URL}/service`
}

export const PORTFOLIO = {
  GET_ALL: `${BASE_URL}/api/portfolio/getAll`,
  GET_BY_SLUG: `${BASE_URL}/api/portfolio/getBySlug`
};
export const BLOG = {
  GET_ALL: `${BASE_URL}/api/blogs/getAll`,
  GET_BY_SLUG: `${BASE_URL}/api/blogs/getBySlug`
};
export const JOBS = {
  GET_ALL: `${BASE_URL}/api/jobs/getAll`,
  GET_BY_SLUG: `${BASE_URL}/api/jobs/getBySlug`
};
export const CONTACT = `${BASE_URL}/api/contacts/create`;
export const JOB_APPLICATION = `${BASE_URL}/api/jobApplications/create`;
export const FAQ = `${BASE_URL}/faq`;
export const TERMS_OF_SERVICE = `${BASE_URL}/api/termsOfService`;
export const PRIVACY_POLICY = `${BASE_URL}/api/privacyPolicy`;
export const TECHNOLOGIES = `${BASE_URL}/api/technologies`;
export const WORK = `${BASE_URL}/api/work`;
