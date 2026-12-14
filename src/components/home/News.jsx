import React, { useState, useEffect } from "react";
import Container from "react-bootstrap/Container";
import { Jumbotron } from "./migration";  // Assuming migration is in the same directory, adjust if necessary
import Row from "react-bootstrap/Row";
import NewsCard from "./NewsCard";  // Adjust the path if you store NewsCard in a different directory

const dummyNews = {
  title: null,
  description: null,
  link: null,
  date: null,
};

const newsArray = [
  {
    title: "(Latest) New preprint with Junang Li",
    description: (
      <>
        Our new preprint&nbsp;
        <em>“Semantic Irreversibility: How Language Models Learn the Arrow of Time from Syntax to Reasoning”</em>&nbsp;uses ideas from non-equilibrium statistical mechanics to introduce a scale-resolved probe of how LLMs acquire linguistic order, from local syntax to global reasoning. Check out the paper&apos;s webpage at&nbsp;
        <a
          href="https://irreversibility.ai/"
          target="_blank"
          rel="noopener noreferrer"
        >
          irreversibility.ai
        </a>
        !
      </>
    ),
    link: "https://arxiv.org/abs/2612.05007",
    date: "2026-12-03"
  },
  {
    title: "New preprint",
    description: (
      <>
        Our new preprint&nbsp;
        <em>“Semantic Chunking and the Entropy of Natural Language”</em>&nbsp;ties the information rate of natural language to how meaning is organized in a text! &nbsp;
      </>
    ),
    link: "https://arxiv.org/abs/2602.13194",
    tweet: "https://x.com/nicoleyh11/status/2029227026826121407",
    date: "2026-02-25"
  },
  {
    title: "Highlights of the Year 2025 by APS Physics!",
    description: (
      <>
        Our <em>PRL</em> paper&nbsp;
        <em>“Random Tree Model of Meaningful Memory”</em>&nbsp;is chosen as one
        of the ten highlights of the year by APS <em>Physics Magazine</em>!
        Check out the article{" "}
        <em>
          <a
            href="https://physics.aps.org/articles/v18/117"
            target="_blank"
            rel="noopener noreferrer"
          >
            “How we remember stories”
          </a>
        </em>{" "}
        in the <em>Physics</em> magazine, and the{" "}
        <a
          href="https://www.ias.edu/ideas/ias-scholars-discover-universal-law-memory"
          target="_blank"
          rel="noopener noreferrer"
        >
          IAS press release
        </a>
        .
      </>
    ),
    link: "https://physics.aps.org/articles/v18/191",
    tweet: "https://x.com/PhysicsMagazine/status/2001286126762393655",
    instagram: "https://www.instagram.com/p/DLAXCjYxTqv/",
    date: "2025-12-24"
  },
  {
    title: "See you at Cosyne 2025!",
    description: "I’ll be in Montreal from March 27 to April 2, 2025 for Cosyne 2025 (Computational and Systems Neuroscience). Please drop by my posters at 1-089, 2-029, and 3-046!",
    tweet: "https://x.com/WeishunZhong/status/1905063980197896195",
    date: "2025-03-26"
},
  {
    title: "Elife paper with video illustrations",
    description: "Check out the tweet and instagram posts below for video illustrations of my paper 'Synaptic Theory of Chunking in Working Memory'.",
    link: "https://elifesciences.org/reviewed-preprints/109538",
    tweet: "https://x.com/WeishunZhong/status/1827237443386397145",
    instagram: "https://www.instagram.com/p/C_0j_SgR7MN/",
    date: "2026-01-09"
  },
  {
    title: "Preprint on Quantum Neural Networks",
    description: "Check out my preprint on quantum neural networks as quantum information decoders! I also had the pleasure of presenting this work during a zoom seminar hosted by OSU and Harvard — many thanks to Kaifeng for the kind invitation. Watch the talk below!",
    link: "https://arxiv.org/abs/2401.06300",
    tweet: "https://x.com/WeishunZhong/status/1746974293500551486",
    videoUrl: "/QNN_talk.mp4",
    date: "2025-01-28"
  },
  {
    title: "Paper published",
    description: "My work on many-body localized hidden generative models has been published in Physical Review Research. Check it out!",
    link: "https://journals.aps.org/prresearch/abstract/10.1103/PhysRevResearch.6.043041",
    tweet: "https://x.com/WeishunZhong/status/1848535500392460561",
    date: "2024-10-21"
  }, 
  {
    title: "New Journey",
    description: "I just started my postdoc at the IAS, and am excited to be featured in IAS social media!",
    link: "https://www.ias.edu/ideas/qa-weishun-zhong",
    tweet: "https://x.com/the_IAS/status/1706685697044676633",
    date: "2023-09-27"
  }, 
  {
    title: "Thesis",
    description: "My PhD thesis is on arXiv now. Check it out!",
    link: "https://arxiv.org/abs/2308.01538",
    tweet: "https://x.com/nicoleyh11/status/1688924015975702529",
    date: "2023-08-03"
  },  
  {
    title: "Graduation",
    description: "Passed my defense and got my PhD! Check out the tweet below and a picture taken after my defense.",
    tweet: "https://x.com/FakhriLab/status/1664025114294272003",
    date: "2023-06-02",
    present: "/images/defense.png"
  }
];

const NewsSection = ({ heading }) => {
  const [newsItems, setNewsItems] = useState([]);

  useEffect(() => {
    // Set the news directly. If you have an API or some other mechanism in the future, fetch the news here.
    // Newest first, regardless of the order entries are written in above.
    setNewsItems(
      [...newsArray].sort((a, b) => new Date(b.date) - new Date(a.date))
    );
  }, []);

  return (
    <Jumbotron fluid id="news" className="bg-light m-0">
      <Container className="">
        <h2 className="display-4 pb-5 text-center">{heading}</h2>
        <Row>
          {newsItems.length
            ? newsItems.map((news, index) => (
                <NewsCard
                  key={`news-card-${index}`}
                  id={`news-card-${index}`}
                  value={news}
                />
              ))
            : new Array(10).fill(dummyNews).map((news, index) => (
                <NewsCard
                  key={`dummy-${index}`}
                  id={`dummy-${index}`}
                  value={news}
                />
              ))}
        </Row>
      </Container>
    </Jumbotron>
  );
};

export default NewsSection;

