
import { Link, useParams } from "react-router-dom";
import ProjectArticle from "../components/ProjectArticle";
import { projects } from "../data/projects";

export default function ProjectPage() {
  const { slug } = useParams();

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    return (
      <div className="article-page">
        <main>
          <h1>Project not found</h1>
          <Link to="/">Back to homepage</Link>
        </main>
      </div>
    );
  }

  return <ProjectArticle project={project} />;
}
