import type { Metadata } from "next";

import { BrowseView } from "@/views/browse-view";

export const metadata: Metadata = { title: "Home" };

export default function BrowsePage() {
  return <BrowseView />;
}
