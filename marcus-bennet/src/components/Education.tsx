import { education } from '../data/education'
export default function Education() {
  return <div className="education-list">{education.map(item => <article key={item.institution} className="border-t border-stroke py-6"><div className="flex flex-wrap justify-between gap-2"><h4 className="text-base font-medium">{item.institution}</h4><p className="text-xs text-muted">{item.period}</p></div><p className="mt-2 text-sm leading-relaxed text-text-primary/85">{item.degree}</p>{item.department && <p className="mt-1 text-sm text-muted">{item.department}</p>}<p className="mt-3 text-xs leading-relaxed text-muted">{item.location} · {item.result}</p></article>)}</div>
}
