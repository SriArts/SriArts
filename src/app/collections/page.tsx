import type { Metadata } from "next";
import CollectionBands from "@/components/CollectionBands";

export const metadata: Metadata = {
  title: "Collections",
  description: "Sacred Forms, Crafted Spaces, Heritage Expressions and Contemporary Canvas Art by SriArts.",
};

export default function CollectionsPage() {
  return (
    <>
      <div className="container">
        <header className="page-head rv" style={{ marginBottom: 0, borderBottom: 0 }}>
          <span className="eyebrow">Collections</span>
          <h1>
            Three ways to <em className="accent">begin</em>
          </h1>
        </header>
      </div>
      <CollectionBands />
    </>
  );
}
