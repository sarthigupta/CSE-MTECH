import Header from "@/components/cse-mtech/Header";
import Overview from "@/components/cse-mtech/Overview";
import Highlights from "@/components/cse-mtech/Highlights";
import COE from "@/components/cse-mtech/COE";
import Clubs from "@/components/cse-mtech/Clubs";
import Faculty from "@/components/cse-mtech/Faculty";
import Publications from "@/components/cse-mtech/Publications";
import ProgramDetails from "@/components/cse-mtech/ProgramDetails";
import ProgramOutcomes from "@/components/cse-mtech/ProgramOutcomes";
import Infrastructure from "@/components/cse-mtech/Infrastructure";
import Placement from "@/components/cse-mtech/Placement";
import Recruiters from "@/components/cse-mtech/Recruiters";
import Testimonials from "@/components/cse-mtech/Testimonials";

export default function Home() {
  return (
    <main>
      <Header />
      <Overview />
      <Highlights /> 
      <COE />
      <Clubs />
      <Faculty />
      <Publications />
      <ProgramDetails />
      <ProgramOutcomes />
      <Infrastructure />
      <Placement />
      <Recruiters />
      <Testimonials />
    </main>
  );
}