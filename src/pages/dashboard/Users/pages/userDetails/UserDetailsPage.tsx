import { Outlet, useParams } from "react-router-dom";
import BackButton from "../../../../../components/dashboard/ui/BackButton";
import PageTitle from "../../../../../components/dashboard/ui/PageTitle";
import { ProfileHeader } from "../../../../../components/dashboard/users/userDetails/ProfileHeader";
import { Button } from "../../../../../components/ui/Button";
import PageContentWrapper from "../../../../../components/ui/PageContentWrapper";
import { Tabs } from "../../../../../components/ui/Tabs";
import { UserDetailsPageTabs } from "../../../../../constants/UserDetailsPageTabs";
import useUserDataServices from "../../../../../services/hooks/useUserStatus";
import PageLoaderBars from "../../../../../components/pageLoader/PageLoaderBars";
import clsx from "clsx";


export default function UserDetailsPage() {
  const { id } = useParams<{ id: string }>(); // get userId from route
  const { data: user, isLoading, error } = useUserDataServices(id || "");

  const loaderStyle = clsx("bg-background rounded shadow-sm flex items-center justify-center w-full p-s6 h-full medium-emphasis-text text-sm sm:text-base");

  if (isLoading) return (
    <div className={loaderStyle}>
      <PageLoaderBars />
    </div>
  )
  if (error) return (
    <div className={loaderStyle}>
      <p>Error: {error.message}</p>
    </div>
  )
  if (error) return (
    <div className={loaderStyle}>
      <p>User not found</p>
    </div>
  )

  return (
    <div className="w-full min-h-fit h-full pb-s6 space-y-s6">
      <div className="space-y-s4">
        <BackButton to="/users" label="back to users" />
        <div className="flex items-center flex-wrap gap-s4 justify-between">
          <PageTitle title="User Details" />
          <div className="flex flex-wrap items-center w-full sm:w-fit min-w-fit gap-s4">
            <Button
              rounded
              variant="outline"
              color="danger"
              className="text-custom-red text-nowrap flex-1 sm:w-fit border-custom-red"
            >
              blacklist user
            </Button>
            <Button
              rounded
              variant="outline"
              color="success"
              className="text-custom-green text-nowrap flex-1 sm:w-fit border-custom-green"
            >
              Activate user
            </Button>
          </div>
        </div>
      </div>

      <PageContentWrapper className="pb-s0">
        <ProfileHeader
          name={user.data?.fullName}
          userId={user.data?.userId}
          accountBalance={user.data?.accountBalance}
          avatarUrl={user.data?.profilePicture}
          bankName={user.data?.bank}
          accountNumber={user.data?.accountNumber}
          tier={user.data?.tier}
        />
        <Tabs tabs={UserDetailsPageTabs} />
      </PageContentWrapper>

      <PageContentWrapper>
        <Outlet />
      </PageContentWrapper>
    </div>
  );
}
