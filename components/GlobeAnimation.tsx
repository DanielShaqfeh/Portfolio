"use client";

import type { CSSProperties } from "react";

const KT8 = "0;0.082;0.164;0.245;0.327;0.409;0.491;0.573;0.655;0.736;0.818;1";
const KT9 = "0;0.091;0.182;0.273;0.364;0.455;0.545;0.636;0.727;0.818;1";
const DUR = "5.5s";

type BeamProps = {
  id: string;
  color: string;
  d: string;
  keyTimes: string;
  opacity: string;
  cx: string;
  cy: string;
  r: string;
};

function Beam({ id, color, d, keyTimes, opacity, cx, cy, r }: BeamProps) {
  const gid = `${id}-gradient`;
  return (
    <g style={{ "--color": color } as CSSProperties}>
      <path
        d={d}
        fill="none"
        stroke={`url(#${gid})`}
        strokeLinecap="round"
        strokeWidth={2}
        vectorEffect="non-scaling-stroke"
      >
        <animate
          attributeName="opacity"
          dur={DUR}
          keyTimes={keyTimes}
          repeatCount="indefinite"
          values={opacity}
        />
      </path>
      <defs>
        <radialGradient
          cx="100"
          cy="100"
          gradientUnits="userSpaceOnUse"
          id={gid}
          r="0"
        >
          <stop offset="0" style={{ stopColor: "var(--color)" }} />
          <stop offset="0.4" style={{ stopColor: "var(--color)" }} />
          <stop
            offset="1"
            style={{ stopColor: "var(--color)", stopOpacity: 0 }}
          />
          <animate attributeName="cx" dur={DUR} keyTimes={keyTimes} repeatCount="indefinite" values={cx} />
          <animate attributeName="cy" dur={DUR} keyTimes={keyTimes} repeatCount="indefinite" values={cy} />
          <animate attributeName="r" dur={DUR} keyTimes={keyTimes} repeatCount="indefinite" values={r} />
        </radialGradient>
      </defs>
    </g>
  );
}

const meridians = [
  "M 400 800 A -400 400 0 0 0 400 0",
  "M 400 800 A -266.667 400 0 0 0 400 0",
  "M 400 800 A -133.333 400 0 0 0 400 0",
  "M 400 800 A 0 400 0 0 0 400 0",
  "M 400 0 A 133.333 400 0 0 0 400 800",
  "M 400 0 A 266.667 400 0 0 0 400 800",
  "M 400 0 A 400 400 0 0 0 400 800",
];

const parallels = [
  "M178.892,66.667 h442.217",
  "M101.858,133.333 h596.285",
  "M53.59,200 h692.82",
  "M22.876,266.667 h754.247",
  "M5.595,333.333 h788.811",
  "M0,400 h800",
];

export default function GlobeAnimation({ className }: { className?: string }) {
  return (
    <div className={`relative w-full overflow-hidden ${className ?? ""}`}>
      <svg
        aria-hidden="true"
        viewBox="-1 -151 802 602"
        preserveAspectRatio="xMidYMid slice"
        width="100%"
        height="100%"
        style={
          {
            "--line-color-1": "#e04a4a",
            "--line-color-2": "#c4a27a",
            "--line-color-3": "#efe7da",
          } as CSSProperties
        }
      >
        <defs>
          <clipPath id="half-globe-clip">
            <rect x="-1" y="-151" width="802" height="551" />
          </clipPath>
        </defs>

        <g clipPath="url(#half-globe-clip)">
          {[...meridians, ...parallels].map((d) => (
            <path
              key={d}
              d={d}
              fill="none"
              stroke="#8a8170"
              strokeWidth={1}
              opacity={0.8}
              vectorEffect="non-scaling-stroke"
            />
          ))}

          <Beam id="b1" color="var(--line-color-1)" keyTimes={KT9}
            d="M794.405,333.333 h-131.468M662.937,333.333 h-131.468M531.468,333.333 h-131.468M400,333.333 h-131.468M 268.532 333.333 A -133.333 400 0 0 0 266.667 400M266.667,400 h-133.333M133.333,400 h-133.333"
            opacity="0;1;1;1;1;1;1;1;1;0;0"
            cx="794.405;794.405;662.937;531.468;400;268.532;266.667;133.333;0;0;0"
            cy="333.333;333.333;333.333;333.333;333.333;333.333;400;400;400;400;0"
            r="0;100;100;100;100;100;100;100;100;0;0" />

          <Beam id="b2" color="var(--line-color-2)" keyTimes={KT8}
            d="M698.142,133.333 h-99.381M598.762,133.333 h-99.381M 499.381 133.333 A 133.333 400 0 0 0 473.703 66.667M473.703,66.667 h-73.703M400,66.667 h-73.703M326.297,66.667 h-73.703M 252.594 66.667 A -266.667 400 0 0 0 201.238 133.333M201.238,133.333 h-99.381"
            opacity="0;1;1;1;1;1;1;1;1;1;0;0"
            cx="698.142;698.142;598.762;499.381;473.703;400;326.297;252.594;201.238;101.858;101.858;0"
            cy="133.333;133.333;133.333;133.333;66.667;66.667;66.667;66.667;133.333;133.333;133.333;0"
            r="0;50;50;50;50;50;50;50;50;50;0;0" />

          <Beam id="b3" color="var(--line-color-1)" keyTimes={KT9}
            d="M621.108,66.667 h-73.703M547.406,66.667 h-73.703M473.703,66.667 h-73.703M 400 133.333 A 0 400 0 0 0 400 66.667M400,133.333 h-99.381M300.619,133.333 h-99.381M201.238,133.333 h-99.381"
            opacity="0;1;1;1;1;1;1;1;1;0;0"
            cx="621.108;621.108;547.406;473.703;400;400;300.619;201.238;101.858;101.858;0"
            cy="66.667;66.667;66.667;66.667;66.667;133.333;133.333;133.333;133.333;133.333;0"
            r="0;66.667;66.667;66.667;66.667;66.667;66.667;66.667;66.667;0;0" />

          <Beam id="b4" color="var(--line-color-3)" keyTimes={KT8}
            d="M746.41,200 h-115.47M630.94,200 h-115.47M 525.708 266.667 A 133.333 400 0 0 0 515.47 200M 531.468 333.333 A 133.333 400 0 0 0 525.708 266.667M531.468,333.333 h-131.468M400,333.333 h-131.468M268.532,333.333 h-131.468M137.063,333.333 h-131.468"
            opacity="0;1;1;1;1;1;1;1;1;1;0;0"
            cx="746.41;746.41;630.94;515.47;525.708;531.468;400;268.532;137.063;5.595;5.595;0"
            cy="200;200;200;200;266.667;333.333;333.333;333.333;333.333;333.333;333.333;0"
            r="0;100;100;100;100;100;100;100;100;100;0;0" />

          <Beam id="b5" color="var(--line-color-2)" keyTimes={KT8}
            d="M698.142,133.333 h-99.381M598.762,133.333 h-99.381M499.381,133.333 h-99.381M 400 200 A 0 400 0 0 0 400 133.333M 400 266.667 A 0 400 0 0 0 400 200M400,266.667 h-125.708M274.292,266.667 h-125.708M148.584,266.667 h-125.708"
            opacity="0;1;1;1;1;1;1;1;1;1;0;0"
            cx="698.142;698.142;598.762;499.381;400;400;400;274.292;148.584;22.876;22.876;0"
            cy="133.333;133.333;133.333;133.333;133.333;200;266.667;266.667;266.667;266.667;266.667;0"
            r="0;66.667;66.667;66.667;66.667;66.667;66.667;66.667;66.667;66.667;0;0" />

          <Beam id="b6" color="var(--line-color-3)" keyTimes={KT9}
            d="M777.124,266.667 h-125.708M651.416,266.667 h-125.708M 525.708 266.667 A 133.333 400 0 0 0 515.47 200M515.47,200 h-115.47M400,200 h-115.47M284.53,200 h-115.47M169.06,200 h-115.47"
            opacity="0;1;1;1;1;1;1;1;1;0;0"
            cx="777.124;777.124;651.416;525.708;515.47;400;284.53;169.06;53.59;53.59;0"
            cy="266.667;266.667;266.667;266.667;200;200;200;200;200;200;0"
            r="0;50;50;50;50;50;50;50;50;0;0" />
        </g>
      </svg>
    </div>
  );
}
