import { Link } from 'react-router'
import CourseHeader from '../components/CourseHeader'
import { chapters, exercises } from '../course/catalog'
import { completedDocuments } from '../course/progress'
import { snippets, templates } from '../course/resources'
export default function Home() {
  const completed = completedDocuments()
  const count = chapters.filter(c => completed.includes('lessons/' + c.file + '.md')).length
  const challengeCount = [...exercises.keys()].filter(id => completed.includes('practice/' + id + '.md')).length
  return <><CourseHeader /><main className="template-library"><section className="template-hero home-hero"><div className="ascii-grove" aria-hidden="true"><pre>{`       .      *             .
             .:+:.
      *    .:++*++:.      +
          .:*++@++*:.          .
    .    ::+*@++@++*::     *
          ':+*+|+*:'
      .     '::|:'       .
               ||
        .._.._/  \\_.._..`}</pre></div><h1>Write better.<br />Build with Markdown.</h1><p>Learn the syntax, practice real writing tasks, build your GitHub profile and take reusable documents straight into your work.</p><div className="template-actions"><Link className="action-link primary-link" to="/learn">Start learning</Link><Link className="action-link" to="/arena">Open playground</Link></div><div className="home-stats"><strong>{chapters.length} lessons</strong><strong>{exercises.size} challenges</strong><strong>{snippets.length} snippets</strong><strong>{templates.length} templates</strong></div></section><h2>Your learning path</h2><p>{count} of {chapters.length} lessons complete · saved on this device</p><progress aria-label="Lesson progress" value={count} max={chapters.length} /><div className="template-grid">{chapters.map((c,i) => <article className="template-card" key={c.path}><small>STEP {i+1} {completed.includes('lessons/' + c.file + '.md') ? '· COMPLETE' : ''}</small><h2>{c.title}</h2><Link to={c.path}>Open lesson →</Link></article>)}</div><h2>Build and explore</h2><div className="template-grid">{[['Profile studio','/profile','Create a personal GitHub README.'],['Templates','/templates','Start from a complete document.'],['Snippets','/snippets','Copy syntax and practical examples.'],['Compatibility','/compatibility','Choose the right syntax for your platform.'],['Media downloads','/assets','Download original practice assets.'],['Challenges','/challenges',challengeCount + ' completed. Practice with worked solutions.']].map(([title,path,description]) => <article className="template-card" key={path}><h2>{title}</h2><p>{description}</p><Link to={path}>Explore →</Link></article>)}</div></main></>
}
