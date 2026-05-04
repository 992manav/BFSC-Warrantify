import React from "react";
import classes from "./Logo.module.css";

const Logo = () => {
  return (
    <>
      <div className={classes.logo_container}>
        <svg
          width="300"
          height="300"
          viewBox="0 0 4000 2253"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 0 L500 0 L1500 2253 L1000 2253 Z"
            fill="url(#paint0_linear_538_8801)"
          />
          <path
            d="M1000 2253 L1500 2253 L2250 1000 L1750 1000 Z"
            fill="url(#paint1_linear_538_8801)"
          />
          <path
            d="M1750 1000 L2250 1000 L3000 2253 L2500 2253 Z"
            fill="url(#paint2_linear_538_8801)"
          />
          <path
            d="M2500 2253 L3000 2253 L4000 0 L3500 0 Z"
            fill="url(#paint3_linear_538_8801)"
          />
          <defs>
            <linearGradient
              id="paint0_linear_538_8801"
              x1="1872.6"
              y1="167.143"
              x2="1879.79"
              y2="2253"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#001f3f" />
              <stop offset="1" stopColor="#00D1FF" />
            </linearGradient>
            <linearGradient
              id="paint1_linear_538_8801"
              x1="1872.6"
              y1="167.143"
              x2="1879.79"
              y2="2253"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#001f3f" />
              <stop offset="1" stopColor="#00D1FF" />
            </linearGradient>
            <linearGradient
              id="paint2_linear_538_8801"
              x1="1872.6"
              y1="167.143"
              x2="1879.79"
              y2="2253"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#001f3f" />
              <stop offset="1" stopColor="#00D1FF" />
            </linearGradient>
            <linearGradient
              id="paint3_linear_538_8801"
              x1="1872.6"
              y1="167.143"
              x2="1879.79"
              y2="2253"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#001f3f" />
              <stop offset="1" stopColor="#00D1FF" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </>
  );
};

export default Logo;
