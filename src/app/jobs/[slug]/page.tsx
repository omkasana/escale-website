// app/jobs/[slug]/page.tsx
import { notFound } from 'next/navigation';
import JobDetailPage from '@/components/UIComponent/Jobs/JobDetailPage';
import { JOBS } from '@/utils/constant/route';

async function getJobDetail(slug: string) {
  try {
    console.log("🔍 Fetching job with slug:", slug);
    
    const response = await fetch(`${JOBS.GET_BY_SLUG}/${slug}`, {
      cache: 'no-store',
    });

    console.log("📡 Response status:", response.status);

    if (!response.ok) {
      return null;
    }

    const result = await response.json();
    console.log("✅ Job data received");
    
    if (result.status === 'success' && result.data) {
      return result.data;
    }
    
    return null;
  } catch (error) {
    console.error('❌ Error fetching job detail:', error);
    return null;
  }
}

// ✅ FIXED: Await params before accessing
export default async function JobDetailRoute({ 
  params 
}: { 
  params: Promise<{ slug: string }> // ✅ Changed to Promise
}) {
  const { slug } = await params; // ✅ Await params first
  const jobData = await getJobDetail(slug);
  
  if (!jobData) {
    notFound();
  }
  
  return <JobDetailPage data={jobData} />;
}

// ✅ Generate static params for all jobs
export async function generateStaticParams() {
  try {
    const response = await fetch(JOBS.GET_ALL, { cache: 'no-store' });
    const result = await response.json();
    
    if (result.status === 'success' && result.data) {
      return result.data.map((job: any) => ({
        slug: job.seoInfo.slug,
      }));
    }
    
    return [];
  } catch (error) {
    console.error('Error generating static params:', error);
    return [];
  }
}
