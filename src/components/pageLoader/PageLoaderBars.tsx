import React from "react";
import "./PageLoaderBars.scss";

type Props = {
  count?: number;
  className?: string;
};

export default function PageLoaderBars({ count = 3, className = "" }: Props) {
  return (
    <div className={`pl-bars ${className}`.trim()}>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="pl-bars__bar"
          // staggered delay so bars expand/compress sequentially
          style={{ animationDelay: `${i * 0.12}s` }}
        />
      ))}
    </div>
  );
}