import { useEffect, useState } from "react";
import getRepositories from "portfolio-project";

interface Project {
  name: string;
  description: string | null;
  topics: string[];
  repo_url: string;
  deploy_url: string | null;
  language?: string | null;
  stargazers_count?: number;
  updated_at?: string;
}

interface GithubRepository {
  name: string;
  description: string | null;
  topics: string[];
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  fork: boolean;
  archived: boolean;
}

interface PortfolioProps {
  username: string;
}

function normalizeWebUrl(url: string | null | undefined): string | null {
  if (!url) return null;

  try {
    const parsedUrl = new URL(url.startsWith("http") ? url : `https://${url}`);
    return parsedUrl.protocol === "https:" || parsedUrl.protocol === "http:"
      ? parsedUrl.toString()
      : null;
  } catch {
    return null;
  }
}

export default function Portfolio({ username }: PortfolioProps) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadProjects() {
      setLoading(true);
      setError(null);
      setNotice(null);

      let curatedProjects: Project[] = [];
      let packageUnavailable = false;

      try {
        curatedProjects = await getRepositories(username);
      } catch {
        packageUnavailable = true;
      }

      if (!active) return;

      if (curatedProjects.length > 0) {
        setProjects(
          curatedProjects.map((project) => ({
            ...project,
            deploy_url: normalizeWebUrl(project.deploy_url),
          })),
        );
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`,
          { headers: { Accept: "application/vnd.github+json" } },
        );

        if (!response.ok) {
          throw new Error(`GitHub returned ${response.status}.`);
        }

        const repositories: GithubRepository[] = await response.json();
        const publicProjects = repositories
          .filter((repository) => !repository.fork && !repository.archived)
          .map((repository) => ({
            name: repository.name,
            description: repository.description,
            topics: repository.topics ?? [],
            repo_url: repository.html_url,
            deploy_url: normalizeWebUrl(repository.homepage),
            language: repository.language,
            stargazers_count: repository.stargazers_count,
            updated_at: repository.updated_at,
          }));

        if (!active) return;

        setProjects(publicProjects);
        setNotice(
          packageUnavailable
            ? "The curated project feed was unavailable, so these are loaded directly from GitHub."
            : "Showing my public repositories. Package portfolio-project is used in the displaying of this section",
        );
        setLoading(false);
      } catch (loadError) {
        if (!active) return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "GitHub projects could not be loaded.",
        );
        setLoading(false);
      }
    }

    void loadProjects();

    return () => {
      active = false;
    };
  }, [username, attempt]);

  return (
    <main className="portfolio-page">
      <section className="portfolio-hero" aria-labelledby="portfolio-title">
        <div className="portfolio-hero-copy">
          <p className="portfolio-eyebrow">
            <span className="portfolio-status-dot" aria-hidden="true" />
            "Coding?"
          </p>
          <h1 id="portfolio-title">
            To solve a <em>problem</em> using tech languages
          </h1>
          <p className="portfolio-intro">
            I’m Muojoba — I build thoughtful solutions, playful playgrounds and digital experiences.
          </p>
          <div className="portfolio-hero-actions">
            <a className="portfolio-button" href="#projects">
              Explore my work <span aria-hidden="true">↓</span>
            </a>
            <a
              className="portfolio-text-link"
              href={`https://github.com/${encodeURIComponent(username)}`}
              target="_blank"
              rel="noreferrer"
            >
              GitHub profile <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="portfolio-hero-art" aria-hidden="true">
          <div className="hero-art-orbit hero-art-orbit--one" />
          <div className="hero-art-orbit hero-art-orbit--two" />
          <div className="hero-art-card">
            <span><strong>CURIOUS BY DEFAULT</strong></span>
          </div>
            <span className="hero-art-mark">✳</span>
          </div>
          
      </section>

      <section className="portfolio-work" id="projects" aria-labelledby="work-title">
        <div className="portfolio-section-heading">
          <div>
            <p className="portfolio-eyebrow">A few things I’ve made</p>
            <h2 id="work-title">Selected work<span>.</span></h2>
          </div>
          <a
            className="portfolio-text-link portfolio-all-projects"
            href={`https://github.com/${encodeURIComponent(username)}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
          >
            All repositories <span aria-hidden="true">↗</span>
          </a>
        </div>

        {notice && <p className="portfolio-notice">{notice}</p>}

        {loading ? (
          <p className="portfolio-state" role="status">
            Finding projects on GitHub…
          </p>
        ) : error ? (
          <div className="portfolio-state portfolio-state--error" role="alert">
            <p>Projects couldn’t be loaded. {error}</p>
            <button
              className="portfolio-retry"
              type="button"
              onClick={() => setAttempt((current) => current + 1)}
            >
              Try again
            </button>
          </div>
        ) : projects.length === 0 ? (
          <p className="portfolio-state">
            No public projects to show yet. Check back soon.
          </p>
        ) : (
          <div className="portfolio-project-grid">
            {projects.map((project, index) => (
              <article className="portfolio-project" key={project.repo_url}>
                <a
                  className={`project-art project-art--${index % 4}`}
                  href={project.repo_url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.name} on GitHub`}
                >
                  <span className="project-art-index">
                    PROJECT / {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="project-art-name">{project.name}</span>
                  <span className="project-art-symbol" aria-hidden="true">
                    {index % 4 === 0 ? "✳" : index % 4 === 1 ? "◒" : index % 4 === 2 ? "＋" : "↗"}
                  </span>
                  <span className="project-art-lines" aria-hidden="true" />
                </a>

                <div className="project-details">
                  <div className="project-title-row">
                    <h3>
                      <a href={project.repo_url} target="_blank" rel="noreferrer">
                        {project.name}
                      </a>
                    </h3>
                    {typeof project.stargazers_count === "number" &&
                      project.stargazers_count > 0 && (
                        <span className="project-stars" aria-label={`${project.stargazers_count} stars`}>
                          ★ {project.stargazers_count}
                        </span>
                      )}
                  </div>
                  <p className="project-description">
                    {project.description || "A project built with curiosity and care."}
                  </p>
                  <div className="project-meta">
                    <div className="project-topics" aria-label="Technologies and topics">
                      {project.language && (
                        <span className="project-tag">{project.language}</span>
                      )}
                      {project.topics.slice(0, 2).map((topic) => (
                        <span className="project-tag" key={topic}>
                          {topic}
                        </span>
                      ))}
                    </div>
                    {project.deploy_url && (
                      <a
                        className="project-live-link"
                        href={project.deploy_url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Live site <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="portfolio-contact" aria-labelledby="contact-title">
        <p className="portfolio-eyebrow">Have something in mind?</p>
        <div className="portfolio-contact-row">
          <h2 id="contact-title">Let’s make it <em>real.</em></h2>
          <a className="portfolio-button" href="mailto:me@muojoba.com">
            Get in touch <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </main>
  );
}
