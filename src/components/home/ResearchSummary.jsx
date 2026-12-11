import React from "react";
import { Jumbotron } from "./migration";

// Inline citation like [4, 8, 10]; each number jumps to that entry in the
// publication list below.
const Cite = ({ nums }) => (
  <span style={{ whiteSpace: "nowrap" }}>
    {" ["}
    {nums.map((n, i) => (
      <React.Fragment key={n}>
        {i > 0 && ", "}
        <a href={`#pub-${n}`} style={{ textDecoration: "none" }}>
          {n}
        </a>
      </React.Fragment>
    ))}
    {"]"}
  </span>
);

const ResearchSummary = () => (
  <Jumbotron
    id="research"
    className="m-0"
    style={{ backgroundColor: "white" }}
  >
    <h2 className="display-4 pb-3 text-center">Research Summary</h2>
    <h4 className="pb-3 text-center">Physics of memory and language</h4>
    <div className="row justify-content-center">
      <div className="col-md-8">
        <p className="lead text-justify">
          My current research is driven by a central question: How do
          intelligent systems organize, compress, and communicate information
          to support high-level functions such as memory and language? I
          pursue this question by combining analytical theory, computational
          modeling, and empirical data analysis to uncover the principles
          governing information processing in both{" "}
          <b>brains and machines</b>. Drawing on tools from statistical
          physics, machine learning, and information theory, this line of work
          bridges multiple levels of analysis, from synaptic and circuit
          dynamics
          <Cite nums={[8, 10]} /> to language models
          <Cite nums={[12, 14]} /> and human behavior
          <Cite nums={[11]} />, with the goal of developing principled,
          interpretable, and biologically grounded theories of intelligence.
        </p>
      </div>
    </div>
  </Jumbotron>
);

export default ResearchSummary;
