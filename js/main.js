document.querySelector(".ham i").addEventListener("click", function () {
  const menu = document.querySelector(".someun");
  if (menu.classList.contains("h-0")) {
    menu.classList.remove("h-0");
    menu.classList.add("h-auto");
  } else {
    menu.classList.remove("h-auto");
    menu.classList.add("h-0");
  }
});

const albums = [
  {
    img: "./img/20.jpg",
    title: "THE NIGHT WE MEN",
    artist: "2021",
  },
  {
    img: "./img/21.jpg",
    title: "APOCALYPSE",
    artist: "2022",
  },
  {
    img: "./img/22.jpg",
    title: "BACK TO BLOCK",
    artist: "2025",
  },
  {
    img: "./img/23.jpg",
    title: "CORALINE",
    artist: "2024",
  },
  {
    img: "./img/24.jpg",
    title: "UNHOLY",
    artist: "2013",
  },
  {
    img: "./img/25.jpg",
    title: "SOMEWHERE ONLY WE KNOW",
    artist: "2018",
  },
  {
    img: "./img/26.jpg",
    title: "WAVING THROUGH A WINDOW",
    artist: "2020",
  },
  {
    img: "./img/27.jpg",
    title: "MORAL OF THE STORY",
    artist: "2011",
  },
];

const albumGrid = document.getElementById("albumGrid");

function renderAlbums(list) {
  albumGrid.innerHTML = "";
  list.forEach((item) => {
    albumGrid.innerHTML += `
            <div class="bg-white rounded-lg shadow-md overflow-hidden">
              <img src="${item.img}" alt="${item.title}" class="w-full h-64 object-cover" />
              <div class="p-4">
                <h3 class="text-lg font-semibold text-gray-800">${item.title}</h3>
                <p class="text-sm text-gray-500">${item.artist}</p>
              </div>
            </div>
          `;
  });
}

renderAlbums(albums);

document.getElementById("searchBtn").addEventListener("click", () => {
  const input = prompt("Enter artist or album title:").toLowerCase().trim();

  if (!input) return;

  const filtered = albums.filter(
    (album) =>
      album.artist.toLowerCase().includes(input) ||
      album.title.toLowerCase().includes(input)
  );

  renderAlbums(filtered);
});

const products = [
  { img: "./img/30.png", name: "CAJON", price: 5700 },
  { img: "./img/31.png", name: "GUITAR", price: 4200 },
  { img: "./img/32.png", name: "PIANO", price: 6800 },
  { img: "./img/33.png", name: "TOMBAK", price: 3500 },
  { img: "./img/34.png", name: "VIOLIN", price: 4500 },
  { img: "./img/35.png", name: "ELECTRIC GUITAR", price: 3900 },
  { img: "./img/36.png", name: "TAMBOURINE", price: 6200 },
  { img: "./img/37.png", name: "HANG", price: 3600 },
];

let currentList = [...products];
const grid = document.getElementById("recordGrid");

function renderProducts(list) {
  grid.innerHTML = "";
  list.forEach((product) => {
    grid.innerHTML += `
          <div class="bg-white border border-black rounded-md p-4 flex flex-col items-center text-center shadow-sm hover:shadow-md transition">
            <img src="${product.img}" alt="${
      product.name
    }" class="w-40 h-40 object-cover rounded-full shadow-md" />
            <h3 class="mt-4 font-semibold">${product.name}</h3>
            <p class="text-gray-500 text-sm">Expressing inner feelings</p>
            <span class="mt-2 font-bold">${product.price.toLocaleString()} $</span>
          </div>
        `;
  });
}

renderProducts(currentList);

document.getElementById("sortAsc").addEventListener("click", () => {
  currentList.sort((a, b) => a.price - b.price);
  renderProducts(currentList);
});

document.getElementById("sortDesc").addEventListener("click", () => {
  currentList.sort((a, b) => b.price - a.price);
  renderProducts(currentList);
});
