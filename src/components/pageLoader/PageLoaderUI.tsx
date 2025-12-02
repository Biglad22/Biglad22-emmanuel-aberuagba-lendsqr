import React from "react";
import "./PageLoader.scss";
import PageLoaderBars from "./PageLoaderBars";

export default function PageLoaderUI() {
  return (
    <div className="page-loader" aria-hidden="true">
      <div className="page-loader__inner">
        <PageLoaderBars count={4} />
      </div>
    </div>
  );
}