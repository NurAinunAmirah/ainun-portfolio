
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";

import type { Project } from "../data/projects";
import "../styles/elysian.css";

type Props = {
  project: Project;
};

function ProjectArticle({ project }: Props) {
  return (
    <div className="article-page">
      <header className="article-header">
        <Link to="/#work" className="article-back">
          <ArrowLeft size={16} />
          BACK TO SELECTED WORK
        </Link>

        <Link to="/" className="wordmark">
          AINUN AMIRAH<span>®</span>
        </Link>
      </header>

      <main>
        <article>
          <section className="article-hero">
            <p className="eyebrow">{project.category}</p>

            <h1>{project.name}</h1>

            <p className="article-subtitle">
              {project.subtitle}
            </p>

            <div className="article-meta">
              <span>{project.author}</span>
              <span>{project.date}</span>
              <span>{project.type}</span>
            </div>

            <div className="article-cover">
              <img src={project.cover} alt={project.name} />
            </div>
          </section>

          <div className="article-layout">
            <aside className="article-toc">
              <p className="eyebrow">CONTENTS</p>

              <nav>
                {project.sections.map((section) => (
                  <a key={section.id} href={`#${section.id}`}>
                    {section.label}
                  </a>
                ))}
              </nav>
            </aside>

            <div className="article-content">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeSlug]}
                components={{
                  table({ children }) {
                    return (
                      <div className="article-table-wrap">
                        <table>{children}</table>
                      </div>
                    );
                  },
                  pre({ children }) {
                    return (
                      <div className="article-code">
                        {children}
                      </div>
                    );
                  },
                }}
              >
                {project.article}
              </ReactMarkdown>

              <footer className="article-footer">
                <p className="eyebrow">END OF ARTICLE</p>
                <h2>Thanks for reading.</h2>

                <p>
                  Interested in the engineering behind this project?
                </p>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="article-github"
                  >
                    EXPLORE THE CODE <ArrowUpRight size={16} />
                  </a>
                )}

                <Link to="/#work" className="article-back">
                  <ArrowLeft size={16} />
                  BACK TO SELECTED WORK
                </Link>
              </footer>
            </div>
          </div>
        </article>
      </main>

      <footer className="article-site-footer">
        <Link to="/" className="wordmark">
          AINUN AMIRAH<span>®</span>
        </Link>

        <span>© {new Date().getFullYear()} AINUN AMIRAH</span>
      </footer>
    </div>
  );
}

export default ProjectArticle;
