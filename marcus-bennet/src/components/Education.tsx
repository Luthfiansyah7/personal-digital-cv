import { useLanguage } from '../i18n/Language'
import { education } from '../data/education';
export default function Education() {
    const tr = useLanguage().tr;
    return <div className="education-list">{tr(education.map(item => <article key={item.institution} className="border-t border-stroke py-6"><div className="flex flex-wrap justify-between gap-2"><h4 className="text-base font-medium">{tr(item.institution)}</h4><p className="text-xs text-muted">{tr(item.period)}</p></div><p className="mt-2 text-sm leading-relaxed text-text-primary/85">{tr(item.degree)}</p>{tr(item.department && <p className="mt-1 text-sm text-muted">{tr(item.department)}</p>)}<p className="mt-3 text-xs leading-relaxed text-muted">{tr(item.location)}{tr(" \u00B7 ")}{tr(item.result)}</p></article>))}</div>;
}
