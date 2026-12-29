import { writing } from "../../lib/content";
import { Entries } from "../entries";

export const metadata = { title: "Writing | Sina" };

export default function WritingPage() {
  return (
    <section>
      <h1>Writing</h1>
      <Entries items={writing} />
    </section>
  );
}
