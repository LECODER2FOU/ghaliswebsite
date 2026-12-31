/* Everything you will change often lives here. */
window.SITE = {

  /* Four photos. Put the files in photos/ and write their path in src,
     for example { src: "photos/1.jpg", alt: "Ghali in Casablanca" }.
     Portrait pictures work best. An empty src shows a placeholder. */
  photos: [
    { src: "", alt: "" },
    { src: "", alt: "" },
    { src: "", alt: "" },
    { src: "", alt: "" }
  ],

  /* Each project becomes a stamp, in this order. An empty {} shows a
     "Coming soon" stamp. image is optional: without it, the stamp keeps
     the illustration of its place in the list.
     { title: "Name", text: "One sentence.", tags: "Python, PyTorch",
       link: "https://github.com/...", image: "projects/name.jpg" } */
  projects: [
    {},
    {
      title: "InsolentNet",
      text: "My own neural network library, backpropagation included. 97.7% test accuracy on MNIST.",
      tags: "Python, NumPy",
      link: "https://github.com/LECODER2FOU/InsolentNet"
    },
    {},
    {}
  ],

  links: [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/ghalitahri" },
    { name: "GitHub", url: "https://github.com/LECODER2FOU" }
  ]
};
