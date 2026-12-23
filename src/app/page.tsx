import { Preloader } from "@/components/ui/Preloader";
import { FilmGrain } from "@/components/ui/FilmGrain";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Navbar } from "@/components/ui/Navbar";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { ChapterRail } from "@/components/ui/ChapterRail";
import { BuySheet } from "@/components/ui/BuySheet";
import { StickyMobileBuyBar } from "@/components/ui/StickyMobileBuyBar";
import { SmoothScrollShell } from "@/components/SmoothScrollShell";
import { HeroDoor } from "@/components/sections/HeroDoor";
import { ScrapbookShowcase } from "@/components/sections/ScrapbookShowcase";
import { StoryBlueprint } from "@/components/sections/StoryBlueprint";
import { StoryCamp } from "@/components/sections/StoryCamp";
import { StoryRockArt } from "@/components/sections/StoryRockArt";
import { ThreeAmKnock } from "@/components/sections/ThreeAmKnock";
import { StoryChat } from "@/components/sections/StoryChat";
import { CharacterGallery } from "@/components/sections/CharacterGallery";
import { HandbookStack } from "@/components/sections/HandbookStack";
import { NotebookPrompt } from "@/components/sections/NotebookPrompt";
import { SampleReader } from "@/components/sections/SampleReader";
import { Paperback3D } from "@/components/sections/Paperback3D";
import { VeerPlaylist } from "@/components/sections/VeerPlaylist";
import { AboutAuthor } from "@/components/sections/AboutAuthor";
import { FinalDoorCTA } from "@/components/sections/FinalDoorCTA";

export default function HomePage() {
  return (
    <SmoothScrollShell>
      <Preloader />
      <FilmGrain />
      <CustomCursor />
      <ScrollProgress />
      <ChapterRail />
      <Navbar />
      <BuySheet />
      <StickyMobileBuyBar />

      <main id="main-content" className="relative w-full overflow-x-clip">
        <HeroDoor />
        <ScrapbookShowcase />
        <StoryBlueprint />
        <StoryCamp />
        <StoryRockArt />
        <ThreeAmKnock />
        <StoryChat />
        <CharacterGallery />
        <HandbookStack />
        <NotebookPrompt />
        <SampleReader />
        <Paperback3D />
        <VeerPlaylist />
        {/* ReaderReviews remains in codebase and will render once real reviews are supplied */}
        <AboutAuthor />
      </main>

      <FinalDoorCTA />
    </SmoothScrollShell>
  );
}
