// All figures researched 2026-11-27 from official releases; see Sources page.
export const HEADLINE = [
  { label: "Population, end of 2025", value: "1,404.89 million", note: "Down 3.39 million in a year", source: "NBS Statistical Communiqué 2025" },
  { label: "GDP, 2024 (final verified)", value: "¥134.81 trillion", note: "+5.0% on the year before", source: "NBS final verification, Dec 2025" },
  { label: "Urbanisation, end of 2025", value: "67.89%", note: "Share living in urban areas", source: "NBS Statistical Communiqué 2025" },
  { label: "Land area", value: "≈ 9.6 million km²", note: "Third-largest country by area", source: "Central Government country profile" },
  { label: "Births in 2025", value: "7.92 million", note: "Deaths: 11.31 million", source: "NBS Statistical Communiqué 2025" },
  { label: "Province-level divisions", value: "31 mainland", note: "Plus Hong Kong and Macao SARs", source: "NBS Seventh Census, 2020" },
];
export const POP_YEARS = [
  { year: 2021, pop: 1412.60, births: 10.62, deaths: 10.14, urban: 64.72 },
  { year: 2022, pop: 1411.75, births: 9.56, deaths: 10.41, urban: 65.22 },
  { year: 2023, pop: 1409.67, births: 9.02, deaths: 11.10, urban: 66.16 },
  { year: 2024, pop: 1408.28, births: 9.54, deaths: 10.93, urban: 67.00 },
  { year: 2025, pop: 1404.89, births: 7.92, deaths: 11.31, urban: 67.89 },
];
export const GDP_YEARS = [
  { year: 2020, gdp: 103.49, growth: 2.2 },
  { year: 2021, gdp: 117.38, growth: 8.4 },
  { year: 2022, gdp: 123.40, growth: 3.0 },
  { year: 2023, gdp: 129.43, growth: 5.4 },
  { year: 2024, gdp: 134.81, growth: 5.0 },
  { year: 2025, gdp: 140.19, growth: 5.0 },
];
// Seventh National Population Census, 1 Nov 2020, permanent residents.
export const PROVINCES = [
  { name: "Guangdong", capital: "Guangzhou", region: "South", pop: 126012510, share: 8.93 },
  { name: "Shandong", capital: "Jinan", region: "East", pop: 101527453, share: 7.19 },
  { name: "Henan", capital: "Zhengzhou", region: "Central", pop: 99365519, share: 7.04 },
  { name: "Jiangsu", capital: "Nanjing", region: "East", pop: 84748016, share: 6.00 },
  { name: "Hebei", capital: "Shijiazhuang", region: "North", pop: 74610235, share: 5.28 },
  { name: "Hunan", capital: "Changsha", region: "Central", pop: 66444864, share: 4.71 },
  { name: "Zhejiang", capital: "Hangzhou", region: "East", pop: 64567588, share: 4.57 },
  { name: "Anhui", capital: "Hefei", region: "East", pop: 61027171, share: 4.32 },
  { name: "Hubei", capital: "Wuhan", region: "Central", pop: 57752557, share: 4.09 },
  { name: "Guangxi", capital: "Nanning", region: "South", pop: 50126804, share: 3.55 },
  { name: "Jiangxi", capital: "Nanchang", region: "East", pop: 45188635, share: 3.20 },
  { name: "Fujian", capital: "Fuzhou", region: "East", pop: 41540086, share: 2.94 },
  { name: "Guizhou", capital: "Guiyang", region: "Southwest", pop: 38562148, share: 2.73 },
  { name: "Shanxi", capital: "Taiyuan", region: "North", pop: 34915616, share: 2.47 },
  { name: "Chongqing", capital: "Chongqing", region: "Southwest", pop: 32054159, share: 2.27 },
  { name: "Heilongjiang", capital: "Harbin", region: "Northeast", pop: 31850088, share: 2.26 },
  { name: "Gansu", capital: "Lanzhou", region: "Northwest", pop: 25019831, share: 1.77 },
  { name: "Beijing", capital: "Beijing", region: "North", pop: 21893095, share: 1.55 },
  { name: "Tianjin", capital: "Tianjin", region: "North", pop: 13866009, share: 0.98 },
  { name: "Hainan", capital: "Haikou", region: "South", pop: 10081232, share: 0.71 },
  { name: "Qinghai", capital: "Xining", region: "Northwest", pop: 5923957, share: 0.42 },
];
export const SOURCES = [
  { title: "Population 2021–2025, births, deaths, urbanisation", body: "National Bureau of Statistics of China, Statistical Communiqués on National Economic and Social Development (2021–2025 editions). Year-end mainland population: 1,412.60m (2021) falling to 1,404.89m (2025).", url: "https://www.stats.gov.cn/english/PressRelease/202502/t20250228_1958822.html" },
  { title: "GDP 2024, final verified", body: "NBS Announcement on the Final Verification of GDP in 2024 (26 Dec 2025): ¥134.8066 trillion at current prices, +5.0% at constant prices.", url: "https://www.stats.gov.cn/english/PressRelease//202512/t20251230_1962210.html" },
  { title: "GDP series 2020–2025 (trillion yuan)", body: "Nominal GDP in millions of yuan, IMF International Financial Statistics via FRED (Federal Reserve Bank of St. Louis): 2024 ¥134,806,620m; 2025 ¥140,187,920m.", url: "https://alfred.stlouisfed.org/series?seid=NGDPXDCCNA" },
  { title: "Provincial populations", body: "NBS, Communiqué of the Seventh National Population Census (No. 3), 11 May 2021: permanent residents at 00:00 on 1 Nov 2020. Mainland total 1,411,778,724.", url: "https://www.stats.gov.cn/english/PressRelease/202105/t20210510_1817188.html" },
  { title: "Land area and divisions", body: "Central People's Government country profile: land area about 9.6 million km²; 31 province-level divisions on the mainland plus the Hong Kong and Macao Special Administrative Regions.", url: "https://www.edb.gov.hk/attachment/en/curriculum-development/kla/pshe/national-geography/national-geography-resource-portal/Info_Sheet_10-territory-eng.pdf" },
  { title: "Urbanisation 2024 cross-check", body: "State Council Information Office, 2025: urbanisation of the permanent-resident population rose from 53.1% in 2012 to 67% in 2024.", url: "http://english.scio.gov.cn/chinavoices/2025-07/18/content_117984381.html" },
];
export function fmtPop(n) { return (n / 1e6).toFixed(1) + "m"; }
export function fmtFull(n) { return n.toLocaleString("en-US"); }
