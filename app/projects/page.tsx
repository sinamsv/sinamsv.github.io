import { projects } from "../../lib/content";
import { Entries } from "../entries";

export const metadata = { title: "Projects | Sina" };

export default function ProjectsPage() {
  return (
    <section>
      <h1>Projects</h1>
      <Entries items={projects} />
    </section>
  );
}
