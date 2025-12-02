// app/jobs/[slug]/apply/page.tsx
import { notFound } from 'next/navigation';
import JobApplicationPage from '@/components/UIComponent/Jobs/JobApplicationPage';
import { JOBS } from '@/utils/constant/route';

async function getJobDetail(slug: string) {
  try {
    const response = await fetch(`${JOBS.GET_BY_SLUG}/${slug}`, {
      cache: 'no-store',
    });

    if (!response.ok) {
      return null;
    }

    const result = await response.json();
    
    if (result.status === 'success' && result.data) {
      return result.data;
    }
    
    return null;
  } catch (error) {
    console.error('Error fetching job detail:', error);
    return null;
  }
}

// ✅ FIXED: Await params before accessing
export default async function JobApplicationRoute({ 
  params 
}: { 
  params: Promise<{ slug: string }> // ✅ Changed to Promise
}) {
  const { slug } = await params; // ✅ Await params first
  const jobData = await getJobDetail(slug);
  
  if (!jobData) {
    notFound();
  }
  
  return (
    <JobApplicationPage 
      jobTitle={jobData.title} 
      jobId={jobData._id}
      jobSlug={slug} // ✅ Use awaited slug
    />
  );
}
