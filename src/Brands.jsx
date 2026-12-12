import React from 'react';
import {ArrowUpLeft} from 'lucide-react';
export const brands=[
 {id:'philips',name:'Philips',fa:'فیلیپس',logo:'philips.svg'},
 {id:'ninja',name:'Ninja',fa:'نینجا',logo:'ninja.svg'},
 {id:'tefal',name:'Tefal',fa:'تفال',logo:'tefal.png'},
 {id:'nutricook',name:'Nutricook',fa:'نوتریکوک',logo:'nutricook.png'},
 {id:'maier',name:'Maier',fa:'مایر'},
 {id:'enzo',name:'Enzo',fa:'انزو'},
 {id:'kenwood',name:'Kenwood',fa:'کنوود',logo:'kenwood.svg'},
 {id:'nova',name:'Nova',fa:'نوا'},
 {id:'limon',name:'Limon',fa:'لیمون'},
 {id:'braun',name:'Braun',fa:'براون',logo:'braun.svg'}
];
export function Brands(){return <section className="section brands-section" id="brands" aria-labelledby="brands-title"><div className="section-title"><div><span className="eyebrow">از نام‌های آشنا، با سلیقهٔ شما</span><h2 id="brands-title">دنیای برندها</h2></div></div><div className="brands-grid">{brands.map(b=><a href={'/brands/'+b.id} key={b.id} className={'brand-card brand-'+b.id} aria-label={'محصولات '+b.name}><div className="brand-mark" dir="ltr">{b.logo?<img src={'/assets/brands/'+b.logo} alt={b.name} loading="eager"/>:<span className="brand-wordmark">{b.name}</span>}</div></a>)}</div></section>}
