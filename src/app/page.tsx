import Introduction from "./components/Introduction/Introduction";
import About from "./components/About/About";
import BlogsList from "./components/Blogs/Blogs";
import { fetchLabels } from "./actions/fetchLabels";
import { fetchConfigs } from "./actions/fetchConfigs";
import Projects from "./components/Projects";
import { projects } from "@/lib/projects";

export default async function Home() {
  const labels = await fetchLabels();
  const configs = await fetchConfigs();

  return (
    <>
      <Introduction labels={labels} configs={configs} />
      <Projects projects={configs.projects ?? projects} />
      <About configs={configs} />
      <BlogsList blogs={configs?.blogs} latestOnly />
    </>
  );
}
