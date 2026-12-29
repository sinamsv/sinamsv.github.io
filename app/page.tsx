import { projects } from "../lib/content";
import { Entries } from "./entries";

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>Sina<span className="cursor" aria-hidden="true" /></h1>
        <p>I’m a self-taught developer working toward AI security, building with Rust, Python and cryptography.</p>
      </section>
      <section>
        <h2>Projects</h2>
        <Entries items={projects} />
      </section>
    </>
  );
}
