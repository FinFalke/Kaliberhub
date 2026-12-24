import CREDITS from '../data/blog-photos.json';
import { ARTICLES } from '../lib/blog.js';
import { LANGS } from '../lib/i18n.js';
import { useSite } from '../lib/site.js';
import { Legal, Shell } from './Shell.jsx';

const swissDate = (date) => date.split('-').reverse().map(Number).join('.');
/** A text of the blog in the page's language; words that are the same in all languages are written once. */
const useWords = () => {
  const { t } = useSite();
  return (texts) => (Array.isArray(texts) ? texts[LANGS.indexOf(t.lang)] : texts);
};

/** Turns [words](model:id) into links. */
function Rich({ text }) {
  const { links } = useSite();
  const to = { model: links.model, range: (id) => links.place('range', id), page: links.page, article: links.article };
  return text.split(/(\[[^\]]+\]\([a-z]+:[^)]+\))/).map((part) => {
    const [, words, kind, id] = part.match(/^\[([^\]]+)\]\(([a-z]+):([^)]+)\)$/) ?? [];
    return words ? <a href={to[kind](id)}>{words}</a> : part;
  });
}

const Photos = ({ ids, small }) => {
  const { links } = useSite();
  return <span class="pic">{ids.map((id) => <img src={links.asset(`fotos/${id}${small ? '-klein' : ''}.webp`)} alt="" />)}</span>;
};

/** The list of articles, or one `article`. */
export function Blog({ article }) {
  const { t, links } = useSite();
  const words = useWords();
  if (!article) {
    return (
      <Shell>
        <main class="wrap searchpage blog">
          <h1>{t('blogTitle')}</h1>
          <p class="lead">{t('blogLead')}</p>
          <div class="posts">{ARTICLES.map((a) => <a href={links.article(a.id)}><Photos ids={a.photos} small /><span class="body"><small>{swissDate(a.date)}</small><b>{words(a.title)}</b><span>{words(a.teaser)}</span></span></a>)}</div>
        </main>
      </Shell>
    );
  }
  const others = ARTICLES.filter((a) => a !== article).slice(0, 3);
  return (
    <Shell>
      <main class="wrap text blog">
        <nav class="crumbs" aria-label={t('path')}><a href={links.page('home')}>{t('home')}</a><i>/</i><a href={links.page('blog')}>{t('navBlog')}</a></nav>
        <article>
          <h1>{words(article.title)}</h1>
          <p class="quiet">{swissDate(article.date)}</p>
          <p class="lead">{words(article.teaser)}</p>
          <Photos ids={article.photos} />
          {article.body.map((block) => {
            if (block.h) return <h2>{words(block.h)}</h2>;
            if (block.list) return <ul>{block.list.map((item) => <li><Rich text={words(item)} /></li>)}</ul>;
            if (block.table) {
              const [head, ...rows] = block.table;
              return <div class="scroll"><table><thead><tr>{head.map((c) => <th scope="col">{words(c)}</th>)}</tr></thead><tbody>{rows.map(([first, ...cells]) => <tr><th scope="row">{words(first)}</th>{cells.map((c) => <td>{words(c)}</td>)}</tr>)}</tbody></table></div>;
            }
            return <p><Rich text={words(block)} /></p>;
          })}
        </article>
        <section><h2>{t('blogMore')}</h2><ul>{others.map((a) => <li><a href={links.article(a.id)}>{words(a.title)}</a></li>)}</ul></section>
        <Legal>
          <p>{t('source')}: {article.sources.map(([name, url], i) => <>{i > 0 && ', '}<a href={url}>{name}</a></>)}. {t('asOf')} {swissDate(article.date)}.</p>
          <p>{t('blogPhotos')}: {article.photos.map((id, i) => { const c = CREDITS[id]; return <>{i > 0 && ', '}<a href={c.source}>{c.author}</a> (<a href={c.licenceUrl}>{c.licence}</a>)</>; })}.</p>
        </Legal>
      </main>
    </Shell>
  );
}
