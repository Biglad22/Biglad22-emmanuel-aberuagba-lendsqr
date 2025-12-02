import React, { useState } from "react";

import PageTitle from "../../../../components/dashboard/ui/PageTitle";
import UsersTable from "../../../../components/dashboard/users/usersTable/UsersTable";
import UsersStatsCard from "../../../../components/dashboard/users/usersStatsCard/UsersStatsCard";
import useUsersServices, { type UsersFilters } from "../../../../services/hooks/useUsersServices";
import { usersPageAnalyticsTheme } from "../../../../constants/usersPageAnalyticsTheme";
import PageLoaderBars from "../../../../components/pageLoader/PageLoaderBars";
import Pagination from "../../../../components/ui/Paginator";

export default function UsersPage() {
  // filters and pagination live here so FilterForm can update them and the hook refetches
  const [filters, setFilters] = useState<UsersFilters | undefined>(undefined);
  const [page, setPage] = useState<number>(1);
  const per_page = 10;

  const { analytics, usersData } = useUsersServices({ filters, page, per_page });

  return (
    <div className="w-full h-full pb-s6 space-y-s6 ">
      <PageTitle title="users" />
      <div className="flex flex-wrap gap-s5">
        {analytics.isLoading || analytics.isFetching || analytics.isPending ? (
          <div className="bg-background flex items-center justify-center w-full p-s6 h-s50">
            <PageLoaderBars />
          </div>
        ) : (
          analytics?.data?.map((props, idx) => (
            <UsersStatsCard
              className="flex-1 min-w-s55"
              {...props}
              {...usersPageAnalyticsTheme[idx]}
              theme={usersPageAnalyticsTheme[idx].theme as any}
              key={idx}
            />
          ))
        )}
      </div>

      {usersData.isLoading || usersData.isFetching || usersData.isPending ? (
        <div className="bg-surface rounded shadow-sm flex items-center justify-center w-full p-s6 min-h-seven-tenth">
          <PageLoaderBars />
        </div>
      ) : (
        <UsersTable
          users={usersData?.data?.data || []}
          currentFilters={filters}
          page={page}
          setPage={setPage}
          onApplyFilters={(f) => {
            setFilters(f);
            setPage(1); // reset to first page when filters change
          }}
        />
      )}
      <Pagination page={page} setPage={setPage} totalPages={usersData.data?.total_pages || 1} />
    </div>
  );
}