"use client";

import React, { useCallback, useState } from "react";
import { scaleOrdinal } from "d3-scale";
import { schemeCategory10 } from "d3-scale-chromatic";

import dynamic from "next/dynamic";

const WordCloud = dynamic(() => import("react-d3-cloud"), {
  ssr: false,
});

const originalData = [
  { text: "Hey", value: 1000 },
  { text: "lol", value: 20000 },
  { text: "first impression", value: 800 },
  { text: "very cool", value: 1000000 },
  { text: "duck", value: 10000 },
];

const WordCloudReaserch = () => {
  const [selected, setSelected] = useState(null);
  const [data, setData] = useState(originalData);
  //   const fontSize = useCallback((word) => Math.log2(word.value) * 5, []);

  const rotate = useCallback((word) => {
    // Return fixed set of angles, based on word text char codes
    const charSum = word.text
      .split("")
      .reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
    const angles = [0, 45, 90, -45, -90];
    return angles[charSum % angles.length];
  }, []);

  // Update the colors based on the Selection
  const fill = useCallback(
    (word, i) =>
      selected === null || selected === word.text
        ? scaleOrdinal(schemeCategory10)(i)
        : "#cccccc",
    [selected]
  );

  // 1) when user click on the it should be colored and others will be greyed out
  // 2) Again clicking on the same word reset to initial state
  // 3) If any word selected then disable other word clicks action
  const onWordClick = useCallback(
    (word, event) => {
      if (selected === null) {
        setSelected(event.text);
      } else if (selected === event.text) {
        setSelected(null);
      }
    },
    [selected]
  );

  //   const onWordMouseOver = useCallback((word) => {
  //     console.log(`onWordMouseOver: ${word}`);
  //   }, []);
  //   const onWordMouseOut = useCallback((word) => {
  //     console.log(`onWordMouseOut: ${word}`);
  //   }, []);

  return (
    <div
      style={{
        marginTop: "50px",
        height: "500px",
        width: "400px",
        border: "2px solid blue",
        marginLeft: "50px",
      }}
    >
      WordCloudReaserch
      <div>
        <WordCloud
          data={data}
          width={500}
          height={500}
          font="Times"
          fontStyle="italic"
          fontWeight="bold"
          //   fontSize={fontSize}
          //   spiral="archimedean"
          spiral="rectangular"
          rotate={rotate}
          padding={5}
          random={Math.random}
          fill={fill}
          onWordClick={onWordClick}
          //   onWordMouseOver={onWordMouseOver}
          //   onWordMouseOut={onWordMouseOut}
        />
      </div>
    </div>
  );
};

export default WordCloudReaserch;
