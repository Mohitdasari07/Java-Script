const restaurants = [
  {
    name: "Spice Garden",
    famous_food: "Butter Chicken",
    rating: 4.5,
    distance_km: 2.3,
    price_for_two: 800,
    alcohol_available: true,
    type: "Non-Veg",
  },
  {
    name: "Saravana Bhavan",
    famous_food: "Masala Dosa",
    rating: 4.2,
    distance_km: 1.5,
    price_for_two: 500,
    alcohol_available: false,
    type: "Veg",
  },
  {
    name: "Biryani Blues",
    famous_food: "Hyderabadi Biryani",
    rating: 4.4,
    distance_km: 3.1,
    price_for_two: 700,
    alcohol_available: false,
    type: "Non-Veg",
  },
  {
    name: "Punjab Grill",
    famous_food: "Dal Makhani",
    rating: 4.6,
    distance_km: 4.0,
    price_for_two: 1200,
    alcohol_available: true,
    type: "Veg & Non-Veg",
  },
  {
    name: "Udupi Palace",
    famous_food: "Idli Sambar",
    rating: 4.1,
    distance_km: 0.9,
    price_for_two: 400,
    alcohol_available: false,
    type: "Veg",
  },
  {
    name: "Tandoori Nights",
    famous_food: "Tandoori Chicken",
    rating: 4.3,
    distance_km: 2.8,
    price_for_two: 900,
    alcohol_available: true,
    type: "Non-Veg",
  },
  {
    name: "Annapurna Bhojanalaya",
    famous_food: "Rajasthani Thali",
    rating: 4.0,
    distance_km: 1.2,
    price_for_two: 600,
    alcohol_available: false,
    type: "Veg",
  },
  {
    name: "BBQ Nation",
    famous_food: "Grilled Kebabs",
    rating: 4.6,
    distance_km: 5.5,
    price_for_two: 1500,
    alcohol_available: true,
    type: "Veg & Non-Veg",
  },
  {
    name: "Kailash Parbat",
    famous_food: "Chole Bhature",
    rating: 4.1,
    distance_km: 1.8,
    price_for_two: 550,
    alcohol_available: false,
    type: "Veg",
  },
  {
    name: "Mainland China",
    famous_food: "Chilli Paneer",
    rating: 4.3,
    distance_km: 3.6,
    price_for_two: 1300,
    alcohol_available: true,
    type: "Veg & Non-Veg",
  },
  {
    name: "Paradise",
    famous_food: "Chicken Biryani",
    rating: 4.4,
    distance_km: 4.2,
    price_for_two: 750,
    alcohol_available: false,
    type: "Non-Veg",
  },
  {
    name: "Haldiram's",
    famous_food: "Raj Kachori",
    rating: 4.0,
    distance_km: 2.0,
    price_for_two: 450,
    alcohol_available: false,
    type: "Veg",
  },
  {
    name: "The Yellow Chilli",
    famous_food: "Shaam Savera",
    rating: 4.2,
    distance_km: 3.9,
    price_for_two: 1100,
    alcohol_available: true,
    type: "Veg & Non-Veg",
  },
  {
    name: "Cafe Madras",
    famous_food: "Filter Coffee",
    rating: 4.5,
    distance_km: 1.0,
    price_for_two: 350,
    alcohol_available: false,
    type: "Veg",
  },
  {
    name: "Karim's",
    famous_food: "Mutton Korma",
    rating: 4.3,
    distance_km: 2.6,
    price_for_two: 650,
    alcohol_available: false,
    type: "Non-Veg",
  },
  {
    name: "Barbeque Factory",
    famous_food: "Live Grill Starters",
    rating: 4.4,
    distance_km: 6.0,
    price_for_two: 1400,
    alcohol_available: true,
    type: "Veg & Non-Veg",
  },
  {
    name: "Sagar Ratna",
    famous_food: "Paper Dosa",
    rating: 4.1,
    distance_km: 1.7,
    price_for_two: 500,
    alcohol_available: false,
    type: "Veg",
  },
  {
    name: "Oh! Calcutta",
    famous_food: "Fish Curry",
    rating: 4.5,
    distance_km: 3.3,
    price_for_two: 1000,
    alcohol_available: true,
    type: "Non-Veg",
  },
  {
    name: "Pind Balluchi",
    famous_food: "Stuffed Paratha",
    rating: 4.2,
    distance_km: 2.9,
    price_for_two: 850,
    alcohol_available: true,
    type: "Veg & Non-Veg",
  },
  {
    name: "KFC India",
    famous_food: "Fried Chicken",
    rating: 4.0,
    distance_km: 1.4,
    price_for_two: 600,
    alcohol_available: false,
    type: "Non-Veg",
  },
  {
    name: "Natural Ice Cream",
    famous_food: "Tender Coconut Ice Cream",
    rating: 4.6,
    distance_km: 0.8,
    price_for_two: 300,
    alcohol_available: false,
    type: "Veg",
  },
  {
    name: "Social",
    famous_food: "Butter Chicken Biryani",
    rating: 4.3,
    distance_km: 3.5,
    price_for_two: 1200,
    alcohol_available: true,
    type: "Veg & Non-Veg",
  },
  {
    name: "Chaitanya",
    famous_food: "Seafood Thali",
    rating: 4.4,
    distance_km: 2.2,
    price_for_two: 900,
    alcohol_available: false,
    type: "Non-Veg",
  },
  {
    name: "Govinda's",
    famous_food: "Satvik Thali",
    rating: 4.1,
    distance_km: 1.1,
    price_for_two: 450,
    alcohol_available: false,
    type: "Veg",
  },
];
let links = [
  "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSyNpm3TdDwCNLPcvUu87I8Vh-6Bg7ZB8B6LSgztuxZVAeVx5tWivK-Zla6gvF9",
  "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTBCwhGA-QUYQYQ7OVmIummGNeqciyk1EzxDzZO4EEKXAVnlIcmBLwTGWmKwGp6",
  "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcSXOGzzF7Upz3coSABgLm7hleejPvZZx-UzNy9W48_xjOdP79qV2uIbefD5g95E",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTd-w4jcy8Ov5XTufzf6X7Qi9ZrTTZGf88NCgMDgJv2MplunGAoeUBpFtB34IPh",
  "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRNTCT4rzdy7hIh75MsZgV6CI_pSpU3_dLLivkplBiIVqgsh4rC5UmkDTxGQij0",
  "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcS7EkuVZQxy71DkBhWhQ3M4vN0YrH1I4Ks8gUE7g7uNMJ90CUg69iA3XOqPgKRa",
  "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcSQub0omhqUlaMBijSAye33H82oVSfSb3qYuFD9kO5KIpUGEvV0hxnTfxfR6mzj",
  "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRxJKVfbxw5nhAlY-RT1UFAS_BydbhBaElmEzk10L2JuujKFWCOFAZ5vJMkuiK2",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAnepF6MgDI6OWKBGeffjSdp8SQUAQTrL-PYpfmiGNQWr4PU9UzNp7xiZnPpci",
  "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRMztrNJxEa7EC2XX2Rov9ovO_A9qFkapLbCq49LbILc3wVlUjrtdnJQl04MrS5",
  "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcSPZQBXTxpRgRsWk5MUxKZm4dvBRCys-Wn-ZjLXSwksUJmr5ksaPgK22W-VtPAY",
  "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcR9Ybvbnb4iYXnSQ2orsKPhzDO3v8wFzsba--lgmWPRt71rN5l8VXbVIwbda3wv",
  "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQBM9ZWoqoxdvY3TkuJFjX7h2A3-hz5zjYBpBjdPyL4Tjczb1CB_z5hZgqmcitb",
  "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTzRQ7gm94EUHBOk6iMmRA0SthxbD1F33cCAOvLCzXFMTr9nffOur-LSTf0JZRS",
  "https://media.gettyimages.com/id/518495009/photo/laughing-friends-in-restaurant-eating-dessert.jpg?s=612x612&w=0&k=20&c=rbh6NeA2JGHVeq_2li3_DrXn_OCX8bRsNlWXvBKRt58=",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvivq3edpnxFtIq15SnjZ3wy_q_f7mXVsHwBo9VmM8CtgrsA8SchDwcVO7f8DA",
  "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQTlUlMxN1vxTf_QZSTwRIaNQBfMT0c7FR3cFVtAXqX5UpNdtoQXGvBU1sxMwC6",
  "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcT88xd-GOI4dXIGiz_lwpScVlJ89fcVaiO17O0B_pTftYhZK2vsEt4_XQ9txZ4F",
  "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcSYznBeOUmCYnQL5Goq_jCNCneblNBZL4_hLpPzHw-c2IqNEf-axfjKIHtuHmum",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtWmtjSwkmWHQNpOFF2ReP2dvgxhFkM6iGJXTWxJ9clvyyntUzeKY7zuBuKQre",
  "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQ37-2fxo3bIexhDc-ovEvwhlXJff0YmtbfjWnAYeQd40LJzM1r5Khytf5JGnDe",
  "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSg91mu4JcyPwpVlQzwSAoL477z0WFhzeDpS10b4H4ARULvg6CFlGmIFezvJQaZ",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVx19T0u37NARjvIOHU_sgwD7Li48BJuysoj0NraBqkf9mR1uR9DZ8m5e9ooSu",
  "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRZSTdBedcmGO8a2meRgSAgkY00D4PfgW5dX-97YHfpwXnDF7-huNGe5eCGbJYP",
];



function createCard(data, links) {
  let root = document.querySelector(".cards");
  data.forEach((e, index) => {
    // card
    let card = document.createElement("div");
    card.classList.add("card");

    // image
    let img = document.createElement("img");
    img.src = links[index];
    img.alt = e.name;

    // content
    let card_content = document.createElement("div");
    card_content.classList.add("card_content");

    // header
    let header_card = document.createElement("div");
    header_card.classList.add("header_card");

    let restaurant_name = document.createElement("h3");
    restaurant_name.innerText = e.name;

    let rating = document.createElement("span");
    rating.innerText = `⭐ ${e.rating}`;

    header_card.append(restaurant_name, rating);

    // middle
    let middle_card = document.createElement("div");
    middle_card.classList.add("middle_card");

    let famous_food = document.createElement("h4");
    famous_food.innerText = e.famous_food;

    let price = document.createElement("span");
    price.innerText = `₹${e.price_for_two}`;

    middle_card.append(famous_food, price);

    // lower
    let lower_card = document.createElement("div");
    lower_card.classList.add("lower_card");

    let food_type = document.createElement("h4");
    food_type.innerText = e.type;

    let distance = document.createElement("span");
    distance.innerText = `${e.distance_km} km`;

    lower_card.append(food_type, distance);

    // assemble card
    card_content.append(header_card, middle_card, lower_card);
    card.append(img, card_content);
    root.appendChild(card);
  });
}

createCard(restaurants,links);
const filterCard = document.getElementById("filterCard");

document.getElementById("filterToggle").addEventListener("click", () => {
  filterCard.style.display =
    filterCard.style.display === "block" ? "none" : "block";
});



document.querySelector("#rating").addEventListener("click", () => {
  document.querySelector(".cards").innerHTML = "";
  let result = restaurants.filter((r) => r.rating >= 4.5);
  createCard(result, links);
});

document.querySelector("#alcohol").addEventListener("click", () => {
  document.querySelector(".cards").innerHTML = "";
  let result = restaurants.filter((r) => r.alcohol_available == true);
  createCard(result, links);
});

const filterForm = document.getElementById("filterForm");
const clearBtn = document.getElementById("clearFilter");

// APPLY FILTER
filterForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const selected = document.querySelector(
    'input[name="filter"]:checked'
  );

  if (!selected) return;

  let value = selected.value;
  let result = [...restaurants];

  if (value === "price") {
    result.sort((a, b) => a.price_for_two - b.price_for_two);
  }

  if (value === "distance") {
    result.sort((a, b) => a.distance_km - b.distance_km);
  }

  if (value === "veg") {
    result = restaurants.filter((r) => r.type === "Veg");
  }

  if (value === "nonveg") {
    result = restaurants.filter((r) => r.type === "Non-Veg");
  }

  if (value === "both") {
    result = restaurants.filter(
      (r) => r.type === "Veg & Non-Veg"
    );
  }

  document.querySelector(".cards").innerHTML = "";
  createCard(result, links);

  filterCard.style.display = "none";
});

// CLEAR FILTER
clearBtn.addEventListener("click", () => {
  document.querySelector(".cards").innerHTML = "";
  createCard(restaurants, links);

  document
    .querySelectorAll('input[name="filter"]')
    .forEach((r) => (r.checked = false));

  filterCard.style.display = "none";
});

