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
  <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">

      {/* ===== PAGE HEADER ===== */}
      <div className="text-center mb-14">
        <div className="flex justify-center mb-5">
          <div className="h-[3px] w-16 bg-accent rounded-full" />
        </div>

        <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-primary-800 leading-tight">
          {totalActiveJobs} Open Position{totalActiveJobs !== 1 ? "s" : ""}
        </h1>

        <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-base md:text-lg">
          Explore opportunities to grow your career and build impactful digital solutions with our team.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">

        {/* ===== SIDEBAR ===== */}
        <aside className="lg:col-span-1">
          <div className="lg:sticky lg:top-28 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <JobsFilterSidebar
              departments={departments}
              departmentCounts={departmentCounts}
              totalJobs={totalActiveJobs}
              filters={filters}
              onFilterChange={handleFilterChange}
            />
          </div>
        </aside>

        {/* ===== JOB LISTINGS ===== */}
        <main className="lg:col-span-3">

          {/* Results */}
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <p className="text-gray-800 font-medium">
              {filteredJobs.length} result{filteredJobs.length !== 1 ? "s" : ""} found
            </p>

            {filters.searchQuery && (
              <p className="text-sm text-gray-500">
                Showing results for "<span className="font-medium">{filters.searchQuery}</span>"
              </p>
            )}
          </div>

          {/* Jobs */}
          <div className="space-y-8">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <JobCard key={job._id} job={job} />
              ))
            ) : (
              <div className="text-center py-20 bg-white border border-gray-200 rounded-2xl shadow-sm">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  No positions found
                </h3>
                <p className="text-gray-500 mb-6">
                  Try adjusting your filters or browse all open roles.
                </p>

                <button
                  onClick={() =>
                    handleFilterChange({
                      department: null,
                      searchQuery: "",
                    })
                  }
                  className="px-6 py-3 bg-accent text-black rounded-xl font-medium hover:opacity-90 transition"
                >
                  Show All Positions
                </button>
              </div>
            )}
          </div>

        </main>
      </div>
    </div>
  </div>
);
}
