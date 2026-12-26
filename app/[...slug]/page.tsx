import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {allRoutes,routeTitle} from '../routes';
import StudioPage from '../studio-page';
export const dynamicParams=false;
export function generateStaticParams(){return allRoutes.map(path=>({slug:path.split('/')}))}
export async function generateMetadata({params}:{params:Promise<{slug:string[]}>}):Promise<Metadata>{const {slug}=await params;return {title:`${routeTitle(slug.join('/'))} — Echosystm`,description:'Writing, direction and creative production. Explore the Echosystm studio.'}}
export default async function Page({params}:{params:Promise<{slug:string[]}>}){const {slug}=await params;const path=slug.join('/');if(!allRoutes.includes(path))notFound();return <StudioPage path={path}/>}
