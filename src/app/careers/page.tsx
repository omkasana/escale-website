// app/jobs/page.tsx
import Banner from '@/components/UIComponent/Banner';
import JobsPage from '@/components/UIComponent/Jobs/jobsPage';
import { JOBS } from '@/utils/constant/route';
import { careerBanner } from '@/utils/dummy/banner/careerBanner';
import { contactBanner } from '@/utils/dummy/banner/contactUsBanner';

async function getJobsData() {
  console.log("🔍 Attempting to fetch jobs from:", JOBS.GET_ALL);

  try {
    const response = await fetch(JOBS.GET_ALL, {
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    console.log("📡 Response status:", response.status);

    if (!response.ok) {
      console.error("❌ Response not OK:", response.statusText);
      throw new Error('Failed to fetch jobs');
    }

    const result = await response.json();
    console.log("✅ API Response:", result);

    if (result.status === 'success' && result.data) {
      console.log("✅ Jobs count:", result.data.length);
      return result.data;
    }

    console.warn("⚠️ No data in response");
    return null;
  } catch (error) {
    console.error('❌ Error fetching jobs:', error);
    return null;
  }
}

export default async function JobsRoute() {
  console.log("🚀 JobsRoute rendering...");
  const jobsData = await getJobsData();
  console.log("📊 Jobs data received:", jobsData?.length || 0);

  return <>
  <Banner banners={careerBanner} bottomTab={false} height="half" />
    <JobsPage data={jobsData} />
    </>;
}
