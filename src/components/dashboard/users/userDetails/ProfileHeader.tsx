import clsx from "clsx";
import React from "react";
import images from "../../../../assets/images";

type ProfileHeaderProps = {
  name: string;
  userId: string;
  avatarUrl?: string;

  accountBalance: string;
  bankName: string;
  accountNumber: string;

  tier: number;
  maxTier?: number;


  className?: string;
};

export function ProfileHeader({ name, userId, avatarUrl, accountBalance, accountNumber, bankName, tier, maxTier, className = "" }: ProfileHeaderProps) {
  
    const infoWrapper = clsx("space-y-s3 px-s2 sm:px-s4 py-s2 lg:py-s4");
    const headerStyle = clsx('text-xl sm:text-2xl text-secondary font-medium block capitalize');
    const dividerStyle = clsx("w-s025 bg-border rounded-sm h-s20")

    return (
    <div className={`flex flex-wrap items-top md:items-center gap-s4 ${className}`}>

        <div className="flex items-center sm:gap-s4 md:contents">

        <img
          src={avatarUrl || images.UserAvatarPlaceholder}
          alt={name}
          className="w-s20 h-s20 sm:w-s24 sm:h-s24  rounded-full object-cover object-center"
          />

        
          {/* NAME */}
          <div className={infoWrapper}>
              <h3 className={headerStyle}>
                  {name}
              </h3>
              <small className="block text-xs sm:text-sm medium-emphasis-text">{userId}</small>
          </div>
        </div>
          <span className={`${dividerStyle} hidden xl:block`} />
          <div className=" w-full flex flex-wrap md:flex-nowrap items-center xl:contents">
            {/* ACCOUNT TIER */}
            <div  className={infoWrapper}>
                <p className="text-xs sm:text-sm high-emphasis-text capitalize">User's Tier</p>
                <div className="flex gap-s1">
                  {Array.from({ length: maxTier ?? 3 }).map((_, i) => {
                    const filled = i < tier;
                    return (
                      <span key={i} className="text-custom-yellow-foreground text-sm sm:text-base">
                        {filled ? "★" : "☆"}
                      </span>
                    );
                  })}
                </div>
            </div>
            <span className={`${dividerStyle} hidden sm:block`} />
            {/* ACCOUNT DETAILS */}
            <div className={infoWrapper}>
                <h3 className={headerStyle}>
                    {accountBalance}
                </h3>
                <small className="block text-xxs sm:text-xs text-secondary">
                    <span>{accountNumber}/</span>
                    <span>{bankName}</span>
                </small>
            </div>
          </div>
    </div>
  );
}
