// PRELOAD IMAGES
function preloader() {
  const imagesList = [
    "./img/img-1.jpg",
    "./img/img-2.jpg",
    "./img/img-3.jpg"
  ];

  const images = [];

  for (let i = 0; i < imagesList.length; i++) {
    images[i] = new Image();
    images[i].src = imagesList[i];
  }

  console.log(`Preloaded images:
    ${images[0].src}
    ${images[1].src}
    ${images[2].src}`);
}

window.addEventListener("load", preloader);

// BUTTONS
const buttons = document.querySelectorAll(".button-group button");

// RESOURCE OBJECT
const solutions = {
  solar: {
    headingContent: "Community Solar Subscription",
    bodyText: "Community solar programs let households benefit from renewable energy without installing rooftop panels on their own homes. Residents subscribe to a shared solar project and receive credit on their electricity bills, which makes the shift to clean power more accessible for renters, apartment residents, and families with moderate budgets.",
    extraText: "This model is especially useful for people who do not own their property or cannot afford a private solar system upfront. By sharing access to one larger clean-energy source, communities can reduce costs, widen participation, and make sustainable choices feel more realistic for everyday households.",
    highlightText: "Best suited for renters, shared housing, and families with limited upfront capital.",
    imgUrl: "./img/img-1.jpg",
    imgAlt: "Rows of community solar panels serving local households"
  },
  billing: {
    headingContent: "On-Bill Financing",
    bodyText: "On-bill financing allows households to adopt energy-efficient upgrades or renewable technologies without paying the full cost in advance. Instead of facing a large upfront expense, users repay the improvement gradually through their monthly utility bills, which feels far more manageable for average-income families.",
    extraText: "This approach can support practical upgrades such as heat pumps, insulation improvements, efficient water heaters, or solar-related systems. Because the cost is spread over time, people can start lowering energy use sooner while reducing the financial stress that often prevents greener choices.",
    highlightText: "A practical option for households that need predictable monthly payments rather than high initial costs.",
    imgUrl: "./img/img-2.jpg",
    imgAlt: "A household reviewing utility costs and clean energy payment options"
  },
  storage: {
    headingContent: "Shared Battery & Co-op Storage",
    bodyText: "Shared battery systems allow multiple homes or an entire neighborhood to store renewable energy together instead of requiring each household to purchase an expensive private setup. This cooperative model can improve energy reliability, reduce waste during peak production times, and make storage technology more financially realistic.",
    extraText: "In the long term, community-based storage can strengthen local energy resilience and help residents make better use of solar or other renewable sources already connected to the grid. By dividing the cost across many users, the benefits of backup power and smarter energy use become easier to access.",
    highlightText: "Useful for communities that want stronger energy resilience without placing the full burden on each household.",
    imgUrl: "./img/img-3.jpg",
    imgAlt: "A local energy storage system supporting neighborhood clean power use"
  }
};

// CONTENT CONTAINER
const contentArea = document.querySelector("#content-area");

// HANDLE BUTTON CLICK
function handleSelection(event) {
  for (let i = 0; i < buttons.length; i++) {
    if (buttons[i].hasAttribute("id")) {
      buttons[i].removeAttribute("id");
    }
  }

  event.target.setAttribute("id", "active-button");

  const selectedKey = event.target.dataset.key;
  const selectedItem = solutions[selectedKey];

  contentArea.innerHTML = `
    <h1>${selectedItem.headingContent}</h1>
    <img src="${selectedItem.imgUrl}" alt="${selectedItem.imgAlt}">
    <p>${selectedItem.bodyText}</p>
    <p>${selectedItem.extraText}</p>
    <p class="content-highlight">${selectedItem.highlightText}</p>
  `;
}

// REGISTER BUTTON EVENTS
for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", handleSelection);
}