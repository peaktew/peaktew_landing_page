import React from "react";
import {
  BE, BR, CA, ET, FR, GB, HK, HR, ID, IE, MM, MY, NG, NL, PH, PL, PS, RU, SG, TR, TW, TZ, US, ZA,
} from "country-flag-icons/react/3x2";

// Flags are SVG on purpose: Windows renders flag emoji as two-letter codes.
const flagsByCountryCode = {
  BE,
  BR,
  CA,
  ET,
  FR,
  GB,
  HK,
  HR,
  ID,
  IE,
  MM,
  MY,
  NG,
  NL,
  PH,
  PL,
  PS,
  RU,
  SG,
  TR,
  TW,
  TZ,
  US,
  ZA,
};

const CountryFlag = ({ countryCode, className }) => {
  const Flag = flagsByCountryCode[countryCode];
  if (!Flag) return null;
  return <Flag className={className} aria-hidden="true" focusable="false" />;
};

export default CountryFlag;
