// app/career/[id]/page.tsx

import { notFound } from 'next/navigation';
import JobsPage from '@/components/UIComponent/Jobs/jobsPage';
import { JOBS } from '@/utils/constant/route';

async function getJobsByCategory(categoryId: string) {
  try {
    console.log("🔍 Fetching jobs for category:", categoryId);
    
    // ✅ Fetch all jobs from API
    const response = await fetch(JOBS.GET_ALL, {
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    console.log("📡 Response status:", response.status);

    if (!response.ok) {
      console.error("❌ Failed to fetch jobs");
      return [];
    }

    const result = await response.json();
    console.log("✅ API Response:", result);
    
    if (result.status === 'success' && Array.isArray(result.data)) {
      // ✅ Filter jobs by category/department
      const normalizedCategory = categoryId.toLowerCase().replace(/-/g, ' ');
      
      const filteredJobs = result.data.filter((job: any) => {
        const jobDept = (job.department || '').toLowerCase();
        const jobCategory = (job.category || '').toLowerCase();
        
        return (
          jobDept.includes(normalizedCategory) || 
          jobCategory.includes(normalizedCategory) ||
          normalizedCategory.includes(jobDept) ||
          normalizedCategory.includes(jobCategory)
        );
      });
      
      console.log(`✅ Found ${filteredJobs.length} jobs for category: ${categoryId}`);
      return filteredJobs;
    }
    
    console.warn("⚠️ No data in response or data is not an array");
    return [];
  } catch (error) {
    console.error('❌ Error fetching jobs:', error);
    return [];
  }
}

export default async function CareerCategoryRoute({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const { id } = await params;
  
  console.log("🚀 CareerCategoryRoute rendering for category:", id);
  
  const jobsData = await getJobsByCategory(id);
  
  return <JobsPage data={jobsData} />;
}

// ✅ Optional: Generate static params for known categories
export async function generateStaticParams() {
  return [
    { id: 'ui-ux' },
    { id: 'development' },
    { id: 'design' },
    { id: 'marketing' },
    { id: 'sales' },
    { id: 'engineering' },
  ];
}

// ✅ Optional: Add metadata
export async function generateMetadata({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const { id } = await params;
  const formattedCategory = id.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  
  return {
    title: `${formattedCategory} Jobs | Escale Solutions`,
    description: `Explore ${formattedCategory} job opportunities at Escale Solutions.`,
  };
}
