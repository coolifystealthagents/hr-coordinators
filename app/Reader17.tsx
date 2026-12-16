"use client";
import {usePathname} from "next/navigation";
import Script from "next/script";
export default function Reader17(){
 const path=(usePathname()||"").replace(/\/$/,"");
 return ["/services/employee-onboarding-support", "/services/employee-records", "/services/employee-offboarding-coordination", "/services/policy-acknowledgments", "/services/training-administration", "/services/people-operations-reporting", "/services/leave-request-coordination", "/services/interview-scheduling"].includes(path)?<><link rel="stylesheet" href="/service-media/guide17.css"/><Script src="/service-media/reader17.js" strategy="afterInteractive" /></>:null;
}
