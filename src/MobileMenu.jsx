import React,{useEffect,useRef} from 'react';
import {createPortal} from 'react-dom';
import {X,ArrowUpLeft} from 'lucide-react';
export const navigationLinks=[['خانه','/'],['محصولات','/shop'],['دسته‌بندی‌ها','/shop#collections'],['پیشنهاد ویژه','/#offer'],['داستان ما','/#story'],['ارتباط با ما','/#contact']];
export function MobileMenu({onClose}){
 const panel=useRef(null);
 useEffect(()=>{const previous=document.activeElement;panel.current.querySelector('button').focus();function onKey(e){if(e.key==='Escape'){e.preventDefault();onClose()}if(e.key==='Tab'){const nodes=[...panel.current.querySelectorAll('button,a[href]')],first=nodes[0],last=nodes.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}}const media=matchMedia('(min-width:1101px)');const resize=()=>{if(media.matches)onClose()};media.addEventListener('change',resize);document.addEventListener('keydown',onKey);return()=>{media.removeEventListener('change',resize);document.removeEventListener('keydown',onKey);previous?.focus()}},[onClose]);
 return createPortal(<div className="mobile-menu-layer" onClick={onClose}><section ref={panel} id="mobile-menu-panel" className="mobile-menu-panel" role="dialog" aria-modal="true" aria-labelledby="mobile-menu-title" onClick={e=>e.stopPropagation()}><div className="mobile-menu-heading"><span id="mobile-menu-title">بوشهر شاپ</span><button className="mobile-menu-close" aria-label="بستن منو" onClick={onClose}><X size={20}/></button></div><nav aria-label="منوی موبایل">{navigationLinks.map(([label,href])=><a href={href} key={href} onClick={onClose}>{label}<ArrowUpLeft size={17}/></a>)}</nav></section></div>,document.body)
}
