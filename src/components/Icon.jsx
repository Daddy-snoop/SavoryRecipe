import React from 'react'
const paths={
  heart:<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>,
  search:<><circle cx="10.7" cy="10.7" r="6.8"/><path d="m16 16 5 5"/></>,
  arrow:<><path d="M4 12h15m-6-6 6 6-6 6"/></>,
  close:<path d="m6 6 12 12M18 6 6 18"/>,
  book:<><path d="M12 5c-2.5-2-6-2.5-10-1v15c4-1.5 7.5-1 10 1 2.5-2 6-2.5 10-1V4c-4-1.5-7.5-1-10 1Z"/><path d="M12 5v15"/></>,
  bowl:<><path d="M3 13h18a9 9 0 0 1-18 0ZM2 10h20M7 2c-2 3 2 3 0 6m5-6c-2 3 2 3 0 6m5-6c-2 3 2 3 0 6"/></>,
  play:<><circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4Z"/></>,
  filter:<><path d="M4 6h16M7 12h10m-7 6h4"/><circle cx="8" cy="6" r="1.5" fill="currentColor"/><circle cx="15" cy="12" r="1.5" fill="currentColor"/></>
};
export default function Icon({name,size=20,filled=false}){return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={filled?'currentColor':'none'} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>}
