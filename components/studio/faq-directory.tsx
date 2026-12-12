"use client";
import { useState } from "react";
import { Search, X } from "lucide-react";
import { Accordion } from "./ui";
import { faqs, services } from "@/lib/studio-content";
const groups = [{ name: "General", items: faqs }, ...services.map(service => ({ name: service.name, items: service.questions }))];

export default function FAQDirectory() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All questions");
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const results = groups.flatMap(group => category === "All questions" || category === group.name ? group.items.filter(item => terms.every(term => `${item.q} ${item.a} ${group.name}`.toLowerCase().includes(term))) : []);
  return <div className="faq-directory">
    <label htmlFor="faq-search">Find an answer</label>
    <div className="faq-search"><Search size={20}/><input id="faq-search" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Try pricing, launch or mobile apps"/>{query && <button type="button" aria-label="Clear search" onClick={()=>setQuery("")}><X size={20}/></button>}</div>
    <div className="faq-categories" role="group" aria-label="Filter questions">{["All questions",...groups.map(group=>group.name)].map(name=><button key={name} type="button" aria-pressed={category===name} onClick={()=>setCategory(name)}>{name}</button>)}</div>
    <p className="faq-result-count" role="status">{results.length} {results.length===1?"answer":"answers"} available</p>
    {results.length ? <Accordion key={category+":"+query} items={results}/> : <div className="faq-empty"><h3>No matching questions.</h3><p>Try a different search or browse all questions.</p><button type="button" className="button button-secondary" onClick={()=>{setQuery("");setCategory("All questions")}}>Show all questions</button></div>}
  </div>;
}
