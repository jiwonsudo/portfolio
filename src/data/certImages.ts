import drone4 from '../assets/certs/drone-4.webp';
import googleAdsSearch from '../assets/certs/google-ads-search.webp';
import mutsa from '../assets/certs/mutsa.webp';
import sopt from '../assets/certs/sopt.webp';
import sqld from '../assets/certs/sqld.webp';
import toeic from '../assets/certs/toeic.webp';

export type Cert = { src: string; name: string };

/** 수료증/증명서 — About 페이지에 노출. 추가하려면 이미지를 import하고 배열에 추가. */
export const certs: Cert[] = [
  { src: mutsa, name: '멋쟁이사자처럼 대학 11기 수료증' },
  { src: sopt, name: "Let's SOPT 38기 수료증" },
  { src: googleAdsSearch, name: 'Google Ads Search Certification (2026)' },
  { src: toeic, name: 'TOEIC 905 성적 확인 (2023.02.05)' },
  { src: sqld, name: 'SQLD 국가공인 SQL 개발자 자격증 (2026.12.04)' },
  {
    src: drone4,
    name: '무인동력비행장치 4종(무인멀티콥터) 교육이수증명서 (2026.01.27)',
  },
];
