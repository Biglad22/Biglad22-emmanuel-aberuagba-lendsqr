import React from "react";
import { useQueryClient } from "@tanstack/react-query";
import GroupedInformation from "../../../../../../components/dashboard/users/userDetails/GroupedInformation";
import type { UserResponse } from "../../../../../../types/userDataType";
import { useParams } from "react-router-dom";
import PageLoaderBars from "../../../../../../components/pageLoader/PageLoaderBars";
import clsx from "clsx";

export default function GeneralInformation() {
    const { id: userId } = useParams<{ id: string }>();
    const queryClient = useQueryClient();

  // Get cached user data
  const user = queryClient.getQueryData<UserResponse>(["user-details", userId]);
    const loaderStyle = clsx("bg-background rounded shadow-sm flex items-center justify-center w-full p-s6 h-full medium-emphasis-text text-sm sm:text-base");
    
    console.log(user);
    
    if (!user) return (
        <div className={loaderStyle}>
          <PageLoaderBars />
        </div>
    )
  const sections = [
    {
      header: "User Info",
      data: [
        { title: "Name", value: user?.data?.fullName },
        { title: "Email", value: user?.data?.personalInformation.email },
        { title: "Phone", value: user?.data?.personalInformation.phoneNumber },
        { title: "Gender", value: user?.data?.personalInformation.gender },
        { title: "Marital Status", value: user?.data?.personalInformation.maritalStatus },
        { title: "Children", value: user?.data?.personalInformation.children },
        { title: "Residence", value: user?.data?.personalInformation.residenceType },
      ],
    },
    {
      header: "Education & Employment",
      data: [
        { title: "Level of Education", value: user?.data?.educationAndEmployment.levelOfEducation },
        { title: "Employment Status", value: user?.data?.educationAndEmployment.employmentStatus },
        { title: "Sector", value: user?.data?.educationAndEmployment.sectorOfEmployment },
        { title: "Duration of Employment", value: user?.data?.educationAndEmployment.durationOfEmployment },
        { title: "Office Email", value: user?.data?.educationAndEmployment.officeEmail },
        { title: "Monthly Income", value: user?.data?.educationAndEmployment.monthlyIncome },
        { title: "Loan Repayment", value: user?.data?.educationAndEmployment.loanRepayment },
      ],
    },
    {
      header: "Socials",
      data: [
        { title: "Twitter", value: user?.data?.socials.twitter },
        { title: "Facebook", value: user?.data?.socials.facebook },
        { title: "Instagram", value: user?.data?.socials.instagram },
      ],
    },
    {
      header: "Guarantors",
      data: user?.data?.guarantors.map((g) => ({
        title: `${g.fullName} (${g.relationship})`,
        value: g.phoneNumber,
      })),
    },
    {
      header: "Account",
      data: [
        { title: "Bank", value: user?.data?.bank },
        { title: "Account Number", value: user?.data?.accountNumber },
        { title: "Balance", value: user?.data?.accountBalance },
        { title: "Tier", value: user?.data?.tier.toString() },
      ],
    },
  ];

  return (
    <div className="space-y-s6 xl:space-y-s10">
      {sections.map((props, idx) => (
        <React.Fragment key={idx}>
          <GroupedInformation {...props} />
          {idx < sections.length - 1 && <hr className="border-border" />}
        </React.Fragment>
      ))}
    </div>
  );
}
