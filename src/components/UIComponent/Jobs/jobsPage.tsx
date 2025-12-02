// components/UIComponent/Jobs/jobsPage.tsx
'use client';

import { useState, useMemo, useCallback } from 'react';
import JobsFilterSidebar from '@/components/UIComponent/Jobs/JobsFilterSidebar';
import JobCard from '@/components/UIComponent/Jobs/JobCard';

interface JobPosition {
  _id: string;
  title: string;
  description: string;
  department?: string; 
  category?: string; 
  location: string; 
  employmentType: string;
  workMode: string;
  status: string;
  seoInfo: {
    slug: string;
  };
}

interface FilterOptions {
  department: string | null;
  searchQuery: string;
}

interface JobsPageProps {
  data?: JobPosition[];
}

export default function JobsPage({ data }: JobsPageProps) {
  if (!data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading job positions...</p>
        </div>
      </div>
    );
  }

  return <JobsPageContent positions={data} />;
}

function JobsPageContent({ positions }: { positions: JobPosition[] }) {
  const [filters, setFilters] = useState<FilterOptions>({
    department: null,
    searchQuery: ''
  });

  // ✅ Extract unique departments/categories dynamically
  const departments = useMemo(() => {
    const uniqueDepts = Array.from(
      new Set(
        positions
          .filter(job => job.status === 'open') // ✅ Only show open jobs
          .map(job => job.department || job.category || 'Other') // ✅ Use department or category
      )
    ).sort();
    
    return uniqueDepts;
  }, [positions]);

  // ✅ Filter jobs by department/category and search
  const filteredJobs = useMemo(() => {
    return positions.filter(job => {
      // ✅ Only show open jobs
      if (job.status !== 'open') return false;

      const jobDept = job.department || job.category || 'Other';
      
      const matchesDepartment = !filters.department || 
        jobDept.toLowerCase() === filters.department.toLowerCase();

      const matchesSearch = !filters.searchQuery || 
        job.title.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
        job.description?.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
        jobDept.toLowerCase().includes(filters.searchQuery.toLowerCase());

      return matchesDepartment && matchesSearch;
    });
  }, [positions, filters]);

  // ✅ Count jobs per department
  const departmentCounts = useMemo(() => {
    return departments.map(dept => ({
      name: dept,
      count: positions.filter(job => 
        job.status === 'open' && (job.department === dept || job.category === dept)
      ).length
    }));
  }, [positions, departments]);

  const totalActiveJobs = useMemo(() => {
    return positions.filter(job => job.status === 'open').length;
  }, [positions]);

  const handleFilterChange = useCallback((newFilters: FilterOptions) => {
    setFilters(newFilters);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pt-20 md:pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 md:py-12">
        
        {/* Page Header */}
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-4">
            We have {totalActiveJobs} open position{totalActiveJobs !== 1 ? 's' : ''} now!
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 md:gap-10 lg:gap-12">
          
          {/* Sidebar */}
          <div className="md:col-span-1 lg:col-span-1">
            <div className="md:sticky md:top-24">
              <JobsFilterSidebar
                departments={departments}
                departmentCounts={departmentCounts}
                totalJobs={totalActiveJobs}
                filters={filters}
                onFilterChange={handleFilterChange}
              />
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-2 lg:col-span-3">
            
            {/* Results Count */}
            <div className="mb-6">
              <p className="text-lg font-medium text-gray-900">
                {filteredJobs.length} position{filteredJobs.length !== 1 ? 's' : ''} found
              </p>
              {filters.searchQuery && (
                <p className="text-sm text-gray-600">
                  Showing results for "{filters.searchQuery}"
                </p>
              )}
            </div>

            {/* Job Listings */}
            <div className="space-y-6">
              {filteredJobs.length > 0 ? (
                filteredJobs.map((job) => (
                  <JobCard key={job._id} job={job} />
                ))
              ) : (
                <div className="text-center py-12">
                  <div className="max-w-md mx-auto">
                    <div className="mb-4">
                      <svg className="mx-auto w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      No positions found
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Try browsing all positions or contact us directly.
                    </p>
                    <button
                      onClick={() => handleFilterChange({
                        department: null,
                        searchQuery: ''
                      })}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Show All Positions
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
