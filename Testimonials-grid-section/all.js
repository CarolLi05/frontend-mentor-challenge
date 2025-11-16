import { Cards } from "./constant.js";

const cardContainer = document.querySelector("#card-container");

const imgBorderColor = (theme) => {
  if (theme === "purple") {
    return "purple";
  }

  if (theme === "dark-blue") {
    return "border-purple-500"
  }
}

Cards.forEach((card) => {
  const cardWrapper = document.createElement("div");
  cardWrapper.classList.add("card", `${card.theme}`);
  cardWrapper.setAttribute("data-id", `card-${card.name}`);

  cardWrapper.innerHTML = `
    <div class="flex flex-col gap-4">
      <div class="flex">
        <div class="
          card-img
          flex justify-center items-center
          ${card.theme}
        ">      
          <img
            alt="${card.name}"
            src="${card.imageUrl}"
          >
        </div>
        <div class="flex flex-col">
          <p class="
            text-preset-2
            ${card.theme === "white" ? "text-grey-500" : "text-white"}
            mb-1
          ">
            ${card.name}
          </p>
          <p class="
            text-preset-4
            ${card.theme === "white" ? "text-grey-400" : "text-white"}
          ">
            ${card.description}
          </p>
        </div>
      </div>
      <div class="
        flex flex-col gap-4
        ${card.theme === "white" ? "text-grey-500" : "text-white"}
      ">
        <p class="text-preset-1">${card.title}</p>
        <p class="text-preset-3">${card.content}</p>
      </div>
    </div>
  `;
  cardContainer.appendChild(cardWrapper);
});