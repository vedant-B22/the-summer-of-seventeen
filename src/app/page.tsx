import { Preloader } from "@/components/ui/Preloader";
import { FilmGrain } from "@/components/ui/FilmGrain";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Navbar } from "@/components/ui/Navbar";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { SmoothScrollShell } from "@/components/SmoothScrollShell";
import { HeroDoor } from "@/components/sections/HeroDoor";
import { ScrapbookShowcase } from "@/components/sections/ScrapbookShowcase";
import { StoryBeats } from "@/components/sections/StoryBeats";
import { ThreeAmKnock } from "@/components/sections/ThreeAmKnock";
import { CharacterGallery } from "@/components/sections/CharacterGallery";
import { HandbookStack } from "@/components/sections/HandbookStack";
import { SampleReader } from "@/components/sections/SampleReader";
import { Paperback3D } from "@/components/sections/Paperback3D";
import { VeerPlaylist } from "@/components/sections/VeerPlaylist";
import { ReaderReviews } from "@/components/sections/ReaderReviews";
import { AboutAuthor } from "@/components/sections/AboutAuthor";
import { FinalDoorCTA } from "@/components/sections/FinalDoorCTA";

export default function HomePage() {
  return (
    <SmoothScrollShell>
      <Preloader />
      <FilmGrain />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />

      <main id="main-content" className="relative w-full overflow-x-clip">
        <HeroDoor />
        <ScrapbookShowcase />
        <StoryBeats />
        <ThreeAmKnock />
        <CharacterGallery />
        <HandbookStack />
        <SampleReader />
        <Paperback3D />
        <VeerPlaylist />
        <ReaderReviews />
        <AboutAuthor />
      </main>

      <FinalDoorCTA />
    </SmoothScrollShell>
  );
}
