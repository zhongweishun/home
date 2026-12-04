import React from "react";
import { Jumbotron } from "./migration";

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
          to support high-level intelligence, such as memory and language? I
          pursue this question by
          combining analytical theory, computational modeling, and empirical
          data analysis to uncover the principles governing information
          processing in both <b>brains and machines</b>. This line of work
          bridges multiple levels of analysis, from synaptic and circuit
          dynamics to language models and human behavior, working toward a
          principled route of interpretable and biologically grounded theories
          of intelligence.
        </p>
      </div>
    </div>
  </Jumbotron>
);

export default ResearchSummary;
