import {LabelHero} from "@components/sections/label/hero";
import {HowToJoin} from "@components/sections/label/how-to-join";
import {LabelArtists} from "@components/sections/label/artists";

export default function LablePage() {
  return (
    <main className="w-full">
      <LabelHero/>
      <HowToJoin/>
      <LabelArtists/>
    </main>
  );
}
