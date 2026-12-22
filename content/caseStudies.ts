import type { CaseStudy } from "./types";

/** Case studies at `/projects/{slug}`. Slugs match project ids in `projects.ts`. */
export const caseStudies: CaseStudy[] = [
  {
    slug: "padelpy",
    title: "PaDELPy",
    summary:
      "A Python wrapper for PaDEL-Descriptor, downloaded from PyPI more than 50,000 times a month.",
    lastModified: "2026-12-21",
    facts: [
      { label: "My role", value: "Creator and maintainer" },
      { label: "Timeline", value: "2019 – Present" },
      { label: "Stack", value: "Python, Java, pytest, GitHub Actions" },
      { label: "License", value: "MIT" },
    ],
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "PaDEL-Descriptor calculates molecular descriptors and fingerprints, numerical representations of molecules that are used to train predictive models in chemistry. It is a Java command-line tool, so using it from Python means managing a separate process along with its input and output files.",
        ],
      },
      {
        heading: "What I built",
        paragraphs: [
          "PaDELPy wraps PaDEL-Descriptor in four Python functions. A user supplies a SMILES string, MDL MolFile, or SDF file, and descriptor or fingerprint values are returned as Python dictionaries. PaDEL-Descriptor is bundled with the package, and no additional Python packages are required; installation requires only pip and a Java runtime.",
        ],
        code: `from padelpy import from_smiles

# descriptors for propane and butane
descriptors = from_smiles(["CCC", "CCCC"])`,
      },
      {
        heading: "Making it reliable",
        paragraphs: [
          "Much of the work since the first release has gone into handling an external program that does not always behave predictably, often in response to issues and fixes submitted by users:",
        ],
        bullets: [
          "Some compounds caused PaDEL-Descriptor to hang, so calls accept a timeout and are attempted up to three times.",
          "Some compounds returned no values, so the number of results is checked against the number of inputs and an error is raised if they differ.",
          "Parallel runs could use the same temporary file, so each call now works in its own temporary directory.",
          "Results could be returned in a different order than the inputs, so input order is now retained by default.",
        ],
      },
      {
        heading: "Modernizing without breaking users",
        paragraphs: [
          "In July 2026, I modernized the package while leaving its public functions unchanged, as existing workflows depend on them. The test suite grew from four integration tests to more than 40 tests, including checks that calculated values still match the bundled version of PaDEL-Descriptor. The release also added automated testing on Python 3.10 through 3.13, a 90% test coverage requirement, and a documentation site.",
        ],
      },
      {
        heading: "Where it stands",
        paragraphs: [
          "PaDELPy has more than 50,000 PyPI downloads a month, more than 200 GitHub stars, and merged contributions from seven other developers. It also calculates the molecular descriptors for ECNet, my open-source package for fuel property prediction.",
        ],
      },
    ],
    links: [
      { label: "GitHub", href: "https://github.com/ecrl/padelpy" },
      { label: "Documentation", href: "https://padelpy.readthedocs.io/" },
      { label: "PyPI", href: "https://pypi.org/project/padelpy/" },
    ],
  },
];

/** Site path for a project's case study, if it has one. */
export function caseStudyPath(projectId: string): string | undefined {
  return caseStudies.some((c) => c.slug === projectId)
    ? `/projects/${projectId}`
    : undefined;
}
