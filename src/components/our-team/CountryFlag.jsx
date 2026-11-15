import React from "react";
import {
  BR, CA, ET, FR, GB, HK, HR, ID, IE, MM, MY, NL, PH, PL, PS, RU, SG, TW, TZ, ZA,
} from "country-flag-icons/react/3x2";

// Flags are SVG on purpose: Windows renders flag emoji as two-letter codes.
const flags = {
  Brazil: BR,
  Canada: CA,
  Croatia: HR,
  Ethiopia: ET,
  France: FR,
  "Hong Kong": HK,
  Indonesia: ID,
  Ireland: IE,
  Malaysia: MY,
  Myanmar: MM,
  Netherlands: NL,
  Palestine: PS,
  Philippines: PH,
  Poland: PL,
  Russia: RU,
  Singapore: SG,
  "South Africa": ZA,
  Taiwan: TW,
  Tanzania: TZ,
  UK: GB,
};

const CountryFlag = ({ country, className }) => {
  const Flag = flags[country];
  if (!Flag) return null;
  return <Flag className={className} aria-hidden="true" focusable="false" />;
};

export default CountryFlag;
