"use client";
import Image from "next/image";
import styles from "./page.module.css";

import WordCloudReaserch from "./components";

export default function Home() {
  return (
    <div>
      <h2>Welcome to VOC Research</h2>
      <WordCloudReaserch />
    </div>
  );
}
