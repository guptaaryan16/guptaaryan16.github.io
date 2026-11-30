export type Paper = {
  year: string;
  title: string;
  authors: string;
  summary: string;
  links: { label: string; href: string }[];
};

export const papers: Paper[] = [
  {
    year: "2023",
    title: "[Re] Double Sampling Randomized Smoothing",
    authors: "Aryan Gupta, Sarthak Gupta, Abhay Kumar, Harsh Dugar",
    summary:
      "A reproducibility study checking the reported robustness certificates, reproducing key experiments, and exploring adversarial training and ablations.",
    links: [
      { label: "Preprint", href: "https://arxiv.org/abs/2306.15221" },
      { label: "Code", href: "https://github.com/guptaaryan16/re_DSRS" },
    ],
  },
];
