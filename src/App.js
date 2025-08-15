import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useParams } from "react-router-dom";
import "./index.css"; // Tailwind must be set up

const restaurantData = [
  {
    name: "mag street café",
    slug: "mag-street-cafe",
    cuisine: ["bakery", "cafe","continental","pizza","dessert"],
    area: "bandra west",
    dressCode: "too lazy to dress up",
    images: [
      "https://source.unsplash.com/400x300/?indian,food",
    "https://source.unsplash.com/400x300/?spices,india"
  ],
    mapLink: "https://www.google.com/maps?rlz=1C1CHZN_enIN937IN937&gs_lcrp=EgZjaHJvbWUqDQgDEC4YrwEYxwEYgAQyBggAEEUYOTIHCAEQABiABDINCAIQLhivARjHARiABDINCAMQLhivARjHARiABDINCAQQLhivARjHARiABDIJCAUQABgKGIAEMgkIBhAAGAoYgAQyDQgHEC4YrwEYxwEYgAQyBwgIEAAYgAQyBwgJEAAYjwLSAQk1Njg5ajBqMTWoAgiwAgHxBaldkd3PlLmi&um=1&ie=UTF-8&fb=1&gl=in&sa=X&geocode=KW34RkuSyec7MSPmz8pRaKpP&daddr=Construction+House+A,+24th+Road,+16th+Rd,+opp.+Swarna+Rekha+Building,+Mumbai,+Maharashtra+400052",
    zomatoLink: "https://www.zomato.com/mumbai/mag-st-linking-road-bandra-west",
    rating: 4.3,
    openingHours: "8:00 AM – 11:30 PM"
  },
  {
    name: "pomodoro",
    slug: "pomodoro",
    cuisine: ["italian", "pasta"],
    area: "bandra west",
    dressCode: "yes ofc, dress up!!",
    images: [
      "https://source.unsplash.com/400x300/?pasta,restaurant",
      "https://source.unsplash.com/400x300/?italian,restaurant"
    ],
    mapLink: "https://www.google.com/maps?daddr=Shop+No.+2,+Kalpitam+Building,+16th+Rd,+Bandra+West,+Mumbai,+Maharashtra+400050",
    zomatoLink: "https://www.zomato.com/mumbai/pomodoro-pasta-coffee-bar-pali-hill-bandra-west",
    rating: 4,
    openingHours: "12:00 PM – 4:00 PM & 6:30 PM – 11:30 PM (monday closed)" 
  },
  {
    name: "Chef James",
    slug: "chef-james",
    cuisine: ["japanese", "korean", "sushi", "pan asian"],
    area: "lokhandwala",
    dressCode: "too lazy to dress up",
    images: [
      "https://source.unsplash.com/400x300/?sushi,japanese",
      "https://source.unsplash.com/400x300/?ramen,restaurant"
    ],
    mapLink: "https://www.google.com/maps?q=Chef+James+Mumbai",
    zomatoLink: "https://www.zomato.com/mumbai/chef-james-japanese-kitchen-juhu/order",
    rating: 4.4,
    openingHours: "12:00 PM – 11:45 PM"
  },
  {
    name: "megumi",
    slug: "megumi",
    cuisine: ["japanese", "sushi", "pan asian","cantonese"],
    area: "santacruz west",
    dressCode: "yes ofc, dress up!!",
    images: [
      "https://source.unsplash.com/400x300/?vegan,healthy",
      "https://source.unsplash.com/400x300/?salad,plantbased"
    ],
    mapLink: "https://www.google.com/maps/dir/?api=1&destination=19.0756794046,72.8339549316",
    zomatoLink: "https://www.zomato.com/mumbai/megumi-santacruz-west/order",
    rating: 4.2,
    openingHours: "12:00 PM – 3:00 PM & 7:00 PM – 11:30 PM"
  },
  {
  name: "toast doughnut shop",
  slug: "toast-doughnut-shop",
  cuisine: ["bakery", "dessert", "cafe"],
  area: "bandra west",
  dressCode: "too lazy to dress up",
  images: [
    "https://source.unsplash.com/400x300/?tacos,mexican",
    "https://source.unsplash.com/400x300/?nachos,food"
  ],
  mapLink: "https://www.google.com/maps/dir/?api=1&destination=19.0651110683,72.8309367272",
  zomatoLink: "https://www.zomato.com/mumbai/taco-town",
  rating: 4.3,
    openingHours: "11:30 AM – 11:30 PM"
},
{
  name: "veronica",
  slug: "veronica",
  cuisine: ["burger", "cafe"],
  area: "bandra west",
  dressCode: "too lazy to dress up",
  images: [
    "https://source.unsplash.com/400x300/?thai,restaurant",
    "https://source.unsplash.com/400x300/?padthai,food"
  ],
  mapLink: "https://www.google.com/maps/dir/?api=1&destination=19.0596063585,72.8648571642",
  zomatoLink: "https://www.zomato.com/mumbai/veronicas-bandra-east",
  rating: 4.2,
    openingHours: "8:00 AM – 11:00 PM"
},
{
  name: "journal",
  slug: "journal",
  cuisine: ["continental", "cafe","italian", "bakery"],
  area: "santacruz west",
  dressCode: "too lazy to dress up",
  images: [
    "https://source.unsplash.com/400x300/?french,restaurant",
    "https://source.unsplash.com/400x300/?croissant,food"
  ],
  mapLink: "https://www.google.com/maps/dir/?api=1&destination=19.0788257679,72.8308002278",
  zomatoLink: "https://www.zomato.com/mumbai/journal-santacruz-west",
  rating: 4.5,
    openingHours: "8:15 AM – 10:45 PM"
},
{
  name: "ditas",
  slug: "ditas",
  cuisine: ["pan asian", "european", "italian", "continental"],
  area: "lower parel",
  dressCode: "yes ofc, dress up!!",
  images: [
    "https://source.unsplash.com/400x300/?mezze,middleeastern",
    "https://source.unsplash.com/400x300/?hummus,lebanese"
  ],
  mapLink: "https://www.google.com/maps/dir/?api=1&destination=19.0018519702,72.8281331062",
  zomatoLink: "https://www.zomato.com/mumbai/ditas-lower-parel",
  rating: 4.9,
    openingHours: "12:00 PM – 4:00 PM & 7:00 PM – 12:00 AM"
},
{
  name: "tuyas",
  slug: "tuyas",
  cuisine: ["north indian", "italian", "chinese", "street food", "asian", "pizza"],
  area: "juhu",
  dressCode: "yes ofc, dress up!!",
  images: [
    "https://source.unsplash.com/400x300/?greek,restaurant",
    "https://source.unsplash.com/400x300/?mediterranean,food"
  ],
  mapLink: "https://www.google.com/maps/dir/?api=1&destination=19.1100573000,72.8268885000",
  zomatoLink: "https://www.zomato.com/mumbai/tuyas-juhu",
  rating: 4.2,
    openingHours: "12:00 PM – 2:00 AM"
},
{
  name: "bawri",
  slug: "bawri",
  cuisine: ["north indian", "mughlai"],
  area: "bkc",
  dressCode: "yes ofc, dress up!!",
  images: [
    "https://source.unsplash.com/400x300/?seafood,restaurant",
    "https://source.unsplash.com/400x300/?fish,curry"
  ],
  mapLink: "https://www.google.com/maps/dir/?api=1&destination=19.0672350000,72.8660441000",
  zomatoLink: "https://www.zomato.com/mumbai/bawri-bandra-kurla-complex",
  rating: 4.5,
    openingHours: "12:00 PM – 3:15 PM & 7:00 PM – 11:15 PM"
},
{
  name: "araku",
  slug: "araku",
  cuisine: ["cafe", "coffee", "healthy"],
  area: "colaba",
  dressCode: "too lazy to dress up",
  images: [
    "https://source.unsplash.com/400x300/?burger,american",
    "https://source.unsplash.com/400x300/?fries,fastfood"
  ],
  mapLink: "https://www.google.com/maps/dir/?api=1&destination=18.9223471026,72.8323941423",
  zomatoLink: "https://www.zomato.com/mumbai/araku-2-colaba",
  rating: 3.7,
    openingHours: "8:00 AM – 9:45 PM"
},
{
  name: "boojee",
  slug: "boojee",
  cuisine: ["cafe", "coffee", "healthy", "continental", "burger"],
  area: "carter road", 
  dressCode: "too lazy to dress up",
  images: [
    "https://source.unsplash.com/400x300/?falafel,middleeastern",
    "https://source.unsplash.com/400x300/?wrap,vegan"
  ],
  mapLink: "https://www.google.com/maps/dir/?api=1&destination=19.0612978000,72.8244705000",
  zomatoLink: "https://www.zomato.com/mumbai/boojee-cafe-carter-road-bandra-west",
  rating: 4.0,
    openingHours: "7:00 AM – 11:00 PM"
},
{
  name: "the bagel shop",
  slug: "the-bagel-shop",
  cuisine: ["cafe", "burger", "healthy", "sandwich", "coffee"],
  area: "bandra west",
  dressCode: "too lazy to dress up",
  images: [
    "https://source.unsplash.com/400x300/?fusion,food",
    "https://source.unsplash.com/400x300/?gourmet,restaurant"
  ],
  mapLink: "https://www.google.com/maps/dir/?api=1&destination=19.0632257317,72.8247424588",
  zomatoLink: "https://www.zomato.com/mumbai/the-bagel-shop-carter-road-bandra-west",
  rating: 4.0,
    openingHours: "9:00 AM – 10:30 PM"
},
{
  name: "nomi",
  slug: "nomi",
  cuisine: ["lebanese", "middle eastern", "north indian", "shawarma", "continental"],
  area: "andheri west",
  dressCode: "yes ofc, dress up!!",
  images: [
    "https://source.unsplash.com/400x300/?shawarma,wrap",
    "https://source.unsplash.com/400x300/?lebanese,food"
  ],
  mapLink: "https://www.google.com/maps/dir/?api=1&destination=19.1393044382,72.8335937288",
  zomatoLink: "https://www.zomato.com/mumbai/nomi-veera-desai-area",
  rating: 4.1,
    openingHours: "5:00 PM – 1:30 AM"
},

  {
    name: "kofuku",
    slug: "kofuku",
    cuisine: ["japenese", "korean","sushi"],
    area: "bkc",
    dressCode: "yes ofc, dress up!!",
    images: [
      "https://source.unsplash.com/400x300/?indian,food",
    "https://source.unsplash.com/400x300/?spices,india"
  ],
    mapLink: "https://www.google.com/maps/dir/?api=1&destination=19.0538459234,72.8512123889",
    zomatoLink: "https://www.zomato.com/mumbai/kofuku-bandra-kurla-complex",
    rating: 4.3,
    openingHours: "11:00 AM – 11:00 PM"
  },
  {
    name: "izumi",
    slug: "izumi",
    cuisine: ["japenese", "ramen","sushi"],
    area: "bandra west",
    dressCode: "yes ofc, dress up!!",
    images: [
      "https://source.unsplash.com/400x300/?pasta,restaurant",
      "https://source.unsplash.com/400x300/?italian,restaurant"
    ],
    mapLink: "https://www.google.com/maps/dir/?api=1&destination=19.0642339000,72.8330875000",
    zomatoLink: "https://www.zomato.com/mumbai/izumi-linking-road-bandra-west",
    rating: 4,
    openingHours: "12:00 PM – 3:30 PM & 7:00 PM – 11:15 PM" 
  },
  {
    name: "kuuraku",
    slug: "kuuraku",
    cuisine: ["japanese", "ramen", "sushi", "pan asian"],
    area: "bandra west",
    dressCode: "yes ofc, dress up!!",
    images: [
      "https://source.unsplash.com/400x300/?sushi,japanese",
      "https://source.unsplash.com/400x300/?ramen,restaurant"
    ],
    mapLink: "https://www.google.com/maps/dir/?api=1&destination=19.0611632612,72.8369793547",
    zomatoLink: "https://www.zomato.com/mumbai/kuuraku-1-linking-road-bandra-west",
    rating: 4.4,
    openingHours: "12:30 PM – 11:00 PM"
  },
  {
    name: "origami",
    slug: "origami",
    cuisine: ["japanese", "korean", "sushi", "pan asian"],
    area: "powai",
    dressCode: "yes ofc, dress up!!",
    images: [
      "https://source.unsplash.com/400x300/?vegan,healthy",
      "https://source.unsplash.com/400x300/?salad,plantbased"
    ],
    mapLink: "https://www.google.com/maps/dir/?api=1&destination=19.1111907356,72.9084206745",
    zomatoLink: "https://www.zomato.com/mumbai/origami-japanese-and-korean-restaurant-powai",
    rating: 4.2,
    openingHours: "12:00 PM – 3:00 PM & 6:00 PM – 11:00 PM"
  },
  {
  name: "kyma",
  slug: "kyma",
  cuisine: ["continental", "mediterranean", "pan asian"],
  area: "bkc",
  dressCode: "yes ofc, dress up!!",
  images: [
    "https://source.unsplash.com/400x300/?tacos,mexican",
    "https://source.unsplash.com/400x300/?nachos,food"
  ],
  mapLink: "https://www.google.com/maps/dir/?api=1&destination=19.0600102262,72.8652361035",
  zomatoLink: "https://www.zomato.com/mumbai/kyma-bandra-kurla-complex",
  rating: 4.3,
    openingHours: "12:00 PM – 1:00 AM"
},
{
  name: "foo",
  slug: "foo",
  cuisine: ["pan asian"],
  area: "andheri west",
  dressCode: "yes ofc, dress up!!",
  images: [
    "https://source.unsplash.com/400x300/?thai,restaurant",
    "https://source.unsplash.com/400x300/?padthai,food"
  ],
  mapLink: "https://www.google.com/maps/dir/?api=1&destination=19.0533876000,72.8514054000",
  zomatoLink: "https://www.zomato.com/mumbai/foo-jio-world-drive-bandra-kurla-complex",
  rating: 4.2,
    openingHours: "12:00 PM – 12:30 AM"
},
{
  name: "yazu",
  slug: "yazu",
  cuisine: ["pan asian","sushi"],
  area: "lokandwala",
  dressCode: "yes ofc, dress up!!",
  images: [
    "https://source.unsplash.com/400x300/?french,restaurant",
    "https://source.unsplash.com/400x300/?croissant,food"
  ],
  mapLink: "https://www.google.com/maps/dir/?api=1&destination=19.1417595469,72.8301334686",
  zomatoLink: "https://www.zomato.com/mumbai/yazu-pan-asian-supper-club-andheri-lokhandwala/info",
  rating: 4.5,
    openingHours: "12:00 PM – 4:00 PM & 7:00 PM – 1:00 AM"
},
{
  name: "yauatcha",
  slug: "yauatcha",
  cuisine: ["pan asian","chinese"],
  area: "bkc",
  dressCode: "yes ofc, dress up!!",
  images: [
    "https://source.unsplash.com/400x300/?mezze,middleeastern",
    "https://source.unsplash.com/400x300/?hummus,lebanese"
  ],
  mapLink: "https://www.google.com/maps/dir/?api=1&destination=19.0610084434,72.8625421599",
  zomatoLink: "https://www.zomato.com/mumbai/yauatcha-bandra-kurla-complex",
  rating: 4.9,
    openingHours: "12:00 PM - 1:30 AM"
},
{
  name: "blabber all day",
  slug: "blabber all day",
  cuisine: ["north indian", "italian","pan-asian", "pizza"],
  area: "juhu",
  dressCode: "yes ofc, dress up!!",
  images: [
    "https://source.unsplash.com/400x300/?greek,restaurant",
    "https://source.unsplash.com/400x300/?mediterranean,food"
  ],
  mapLink: "https://www.google.com/maps/dir/?api=1&destination=19.1153638951,72.8357360140",
  zomatoLink: "https://www.zomato.com/mumbai/blabber-all-day-juhu",
  rating: 4.2,
    openingHours: "12:00 PM – 12:00 AM"
},
{
  name: "mangii ferra",
  slug: "mangii ferra",
  cuisine: ["continental", "italian", "pizza"],
  area: "juhu",
  dressCode: "yes ofc, dress up!!",
  images: [
    "https://source.unsplash.com/400x300/?seafood,restaurant",
    "https://source.unsplash.com/400x300/?fish,curry"
  ],
  mapLink: "https://www.google.com/maps/dir/?api=1&destination=19.1138236177,72.8356878832",
  zomatoLink: "https://www.zomato.com/mumbai/mangii-ferra-juhu",
  rating: 4.5,
    openingHours: "12:00 PM – 12:30 AM"
},
{
  name: "sukoon",
  slug: "sukoon",
  cuisine: ["pasta", "italian", "south indian"],
  area: "bandra west",
  dressCode: "yes ofc, dress up!!",
  images: [
    "https://source.unsplash.com/400x300/?burger,american",
    "https://source.unsplash.com/400x300/?fries,fastfood"
  ],
  mapLink: "https://www.google.com/maps/dir/?api=1&destination=19.0671288909,72.8241122357",
  zomatoLink: "https://www.zomato.com/mumbai/sukoon-carter-road-bandra-west",
  rating: 3.7,
    openingHours: "10:00 AM – 10:00 PM"
},
{
  name: "the nines",
  slug: "the-nines",
  cuisine: ["continental", "italian", "pizza", "pan asian", "sushi", "north indian"],
  area: "juhu", 
  dressCode: "yes ofc, dress up!!",
  images: [
    "https://source.unsplash.com/400x300/?falafel,middleeastern",
    "https://source.unsplash.com/400x300/?wrap,vegan"
  ],
  mapLink: "https://www.google.com/maps/dir/?api=1&destination=19.1162066345,72.8279387669",
  zomatoLink: "https://www.zomato.com/mumbai/the-nines-juhu",
  rating: 4.0,
    openingHours: "12:00 PM – 1:00 AM"
},
{
  name: "earth cafe",
  slug: "earth-cafe",
  cuisine: ["cafe", "italian", "healthy", "sandwich", "coffee"],
  area: "bandra west",
  dressCode: "too lazy to dress up",
  images: [
    "https://source.unsplash.com/400x300/?fusion,food",
    "https://source.unsplash.com/400x300/?gourmet,restaurant"
  ],
  mapLink: "https://www.google.com/maps/dir/?api=1&destination=19.1062531000,72.8263289000",
  zomatoLink: "https://www.zomato.com/mumbai/earth-cafe-@-juhu-1-juhu",
  rating: 4.0,
    openingHours: "8:00 AM – 11:30 PM"
},
{
  name: "gigi",
  slug: "gigi",
  cuisine: ["european", "japanese", "pizza", "pan asian", "sushi","pasta"],
  area: "bandra west",
  dressCode: "yes ofc, dress up!!",
  images: [
    "https://source.unsplash.com/400x300/?shawarma,wrap",
    "https://source.unsplash.com/400x300/?lebanese,food"
  ],
  mapLink: "https://www.google.com/maps/dir/?api=1&destination=19.0653093282,72.8325994292",
  zomatoLink: "https://www.zomato.com/mumbai/gigi-linking-road-bandra-west",
  rating: 4.1,
    openingHours: "12:00 PM – 4:00 PM & 7:00 PM – 1:00 AM"
},
{
  name: "a petal and paniyaram",
  slug: "a-petal-and-paniyaram",
  cuisine: ["south indian"],
  area: "goregaon west",
  dressCode: "too lazy to dress up",
  images: [
    "https://source.unsplash.com/400x300/?mezze,middleeastern",
    "https://source.unsplash.com/400x300/?hummus,lebanese"
  ],
  mapLink: "https://www.google.com/maps/dir/?api=1&destination=19.1551576807,72.8430597664",
  zomatoLink: "https://www.zomato.com/mumbai/a-petal-and-paniyaram-oshiwara",
  rating: 4.9,
    openingHours: "7:00 AM - 10:00 PM"
},
{
  name: "namma",
  slug: "namma",
  cuisine: ["south indian"],
  area: "lokhandwala",
  dressCode: "too lazy to dress up",
  images: [
    "https://source.unsplash.com/400x300/?greek,restaurant",
    "https://source.unsplash.com/400x300/?mediterranean,food"
  ],
  mapLink: "https://www.google.com/maps/dir/?api=1&destination=19.1365715000,72.8281755000",
  zomatoLink: "https://www.zomato.com/mumbai/namma-andheri-lokhandwala",
  rating: 4.2,
    openingHours: "8:00 AM - 11:00 PM"
},
{
  name: "bang bang noodles",
  slug: "bang-bang-noodles",
  cuisine: ["chinese","pan asian"],
  area: "goregaon west",
  dressCode: "too lazy to dress up",
  images: [
    "https://source.unsplash.com/400x300/?seafood,restaurant",
    "https://source.unsplash.com/400x300/?fish,curry"
  ],
  mapLink: "https://www.google.com/maps/dir/?api=1&destination=19.1542968000,72.8434235000",
  zomatoLink: "https://www.zomato.com/mumbai/bang-bang-noodle-goregaon-west",
  rating: 4.5,
    openingHours: "12:00 PM – 11:45 PM (mondays closed)"
},
{
  name: "cin cin",
  slug: "cin-cin",
  cuisine: ["italian","pasta","pizza"],
  area: "bkc",
  dressCode: "yes ofc, dress up!!",
  images: [
    "https://source.unsplash.com/400x300/?burger,american",
    "https://source.unsplash.com/400x300/?fries,fastfood"
  ],
  mapLink: "https://www.google.com/maps/dir/?api=1&destination=19.0611437560,72.8626474360",
  zomatoLink: "https://www.zomato.com/mumbai/cincin-bandra-kurla-complex",
  rating: 4.4,
    openingHours: "12:00 PM – 1:03 AM"
},
{
  name: "cecconi",
  slug: "cecconi",
  cuisine: ["italian", "pizza", "pasta"],
  area: "juhu", 
  dressCode: "yes ofc, dress up!!",
  images: [
    "https://source.unsplash.com/400x300/?falafel,middleeastern",
    "https://source.unsplash.com/400x300/?wrap,vegan"
  ],
  mapLink: "https://www.google.com/maps/dir/?api=1&destination=19.0884849430,72.8273465484",
  zomatoLink: "https://www.zomato.com/mumbai/cecconis-2-juhu",
  rating: 4.0,
    openingHours: "12:00 PM – 12:00 AM"
},
{
  name: "luuma house",
  slug: "luuma-housee",
  cuisine: ["continental","italian","pan asian","north indian"],
  area: "juhu",
  dressCode: "yes ofc, dress up!!",
  images: [
    "https://source.unsplash.com/400x300/?fusion,food",
    "https://source.unsplash.com/400x300/?gourmet,restaurant"
  ],
  mapLink: "https://www.google.com/maps/dir/?api=1&destination=19.1147397000,72.8357852000",
  zomatoLink: "https://www.zomato.com/mumbai/luuma-house-juhu",
  rating: 4.0,
    openingHours: "12:00 PM – 1:00 AM"
},
{
  name: "mokai",
  slug: "mokai",
  cuisine: ["cafe"],
  area: "bandra west",
  dressCode: "too lazy to dress up",
  images: [
    "https://source.unsplash.com/400x300/?shawarma,wrap",
    "https://source.unsplash.com/400x300/?lebanese,food"
  ],
  mapLink: "https://www.google.com/maps/dir/?api=1&destination=19.0526342105,72.8285468847",
  zomatoLink: "https://www.zomato.com/mumbai/mokai-reclamation-bandra-west",
  rating: 3.9,
    openingHours: "8:00 AM - 11:30 PM"
}
];

function RestaurantDetail() {
  const { slug } = useParams();
  const restaurant = restaurantData.find((r) => r.slug === slug);

  if (!restaurant) {
    return <div className="p-6 text-center text-pink-700">Restaurant not found.</div>;
  }

  return (
    <div className="min-h-screen bg-pink-50 text-pink-900 p-4">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="text-sm text-pink-600 hover:underline mb-4 inline-block">
          &larr; Back to Home
        </Link>

        <h1 className="text-3xl font-bold mb-2 text-pink-800">{restaurant.name}</h1>

<p className="text-pink-700 mb-2">
  <strong>Opening Hours:</strong> {restaurant.openingHours}
</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
  {restaurant.images.map((src, index) => (
    <img
      key={index}
      src={src}
      alt={`Restaurant ${index + 1}`}
      className="rounded-xl shadow-md object-cover w-full h-64"
    />
  ))}
</div>

        <div className="mb-6 space-x-4">
          <a href={restaurant.mapLink} target="_blank" rel="noopener noreferrer" className="bg-pink-600 text-white px-4 py-2 rounded hover:bg-pink-700">View on Maps</a>
          <a href={restaurant.zomatoLink} target="_blank" rel="noopener noreferrer" className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">View on Zomato</a>
        </div>

        <div className="text-lg text-yellow-500 font-semibold mb-6">
          {"⭐".repeat(Math.floor(restaurant.rating))} <span className="text-pink-700">({restaurant.rating} / 5)</span>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [selectedCuisines, setSelectedCuisines] = useState([]);
  const [selectedAreas, setSelectedAreas] = useState([]);
  const [dressCode, setDressCode] = useState("");

  const cuisines = Array.from(new Set(restaurantData.flatMap((r) => r.cuisine)));
  const areas = Array.from(new Set(restaurantData.map((r) => r.area)));

  const handleCuisineChange = (cuisine) => {
    setSelectedCuisines((prev) =>
      prev.includes(cuisine) ? prev.filter((c) => c !== cuisine) : [...prev, cuisine]
    );
  };

  const handleAreaChange = (area) => {
    setSelectedAreas((prev) =>
      prev.includes(area) ? prev.filter((a) => a !== area) : [...prev, area]
    );
  };

  const filteredRestaurants = restaurantData.filter((restaurant) => {
    const matchesCuisine =
      selectedCuisines.length === 0 ||
      selectedCuisines.some((cuisine) => restaurant.cuisine.includes(cuisine));
    const matchesArea =
      selectedAreas.length === 0 || selectedAreas.includes(restaurant.area);
    const matchesDressCode = dressCode === "" || restaurant.dressCode === dressCode;
    return matchesCuisine && matchesArea && matchesDressCode;
  });

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-pink-50">
        <header className="bg-pink-200 text-pink-900 p-4 shadow-md sticky top-0 z-10">
          <nav className="max-w-6xl mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold">PlatePeek</h1>
            <div className="space-x-4">
              <Link to="/" className="hover:underline">Home</Link>
              <a href="#restaurants" className="hover:underline">Restaurants</a>
              <a href="#about" className="hover:underline">About</a>
            </div>
          </nav>
        </header>

        <main className="flex-grow">
          <Routes>
            <Route
              path="/"
              element={
                <div className="max-w-6xl mx-auto px-4 py-8">
                  <h2 className="text-3xl font-semibold text-center text-pink-900 mb-2">Discover your next favourite restaurant</h2>
                  <p className="text-center text-pink-600 mb-8">Welcome to PlatePeek! Use the filters to find the perfect place to eat.</p>

                  {/* Filters */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    {/* Cuisine Filter */}
<div>
  <h3 className="text-lg font-semibold mb-2 text-pink-800">𐂐 Cuisine</h3>
  <div className="max-h-40 overflow-y-auto pr-2">
    {cuisines.map((cuisine) => (
      <label key={cuisine} className="block">
        <input
          type="checkbox"
          checked={selectedCuisines.includes(cuisine)}
          onChange={() => handleCuisineChange(cuisine)}
          className="mr-2"
        />
        {cuisine}
      </label>
    ))}
  </div>
</div>

{/* Area Filter */}
<div>
  <h3 className="text-lg font-semibold mb-2 text-pink-800">⚲ Area</h3>
  <div className="max-h-40 overflow-y-auto pr-2">
    {areas.map((area) => (
      <label key={area} className="block">
        <input
          type="checkbox"
          checked={selectedAreas.includes(area)}
          onChange={() => handleAreaChange(area)}
          className="mr-2"
        />
        {area}
      </label>
    ))}
  </div>
</div>

                    {/* Dress Code Filter */}
                    <div>
                      <h3 className="text-lg font-semibold mb-2 text-pink-800">Dress Code</h3>
                      <select
                        value={dressCode}
                        onChange={(e) => setDressCode(e.target.value)}
                        className="w-full border rounded p-2"
                      >
                        <option value="">All</option>
                        <option value="yes ofc, dress up!!">yes ofc, dress up!!</option>
                        <option value="too lazy to dress up">too lazy to dress up</option>
                      </select>
                    </div>
                  </div>

                  {/* Restaurant Cards */}
                  <div id="restaurants" className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
                    {filteredRestaurants.length === 0 ? (
                      <p className="col-span-full text-pink-600 text-center">
                        No restaurants match your filters. Try adjusting them!
                      </p>
                    ) : (
                      filteredRestaurants.map((restaurant) => (
                        <Link
                          to={`/restaurant/${restaurant.slug}`}
                          key={restaurant.slug}
                          className="bg-white rounded-lg shadow hover:shadow-xl transition block"
                        >
                          <img
                            src={restaurant.images[0]}
                            alt={restaurant.name}
                            className="rounded-t-lg h-48 w-full object-cover"
                          />
                          <div className="p-4 text-left">
                            <h3 className="text-xl font-semibold text-pink-800">
                              {restaurant.name}
                            </h3>
                            <p className="text-pink-600">{restaurant.area}</p>
                          </div>
                        </Link>
                      ))
                    )}
                  </div>
                </div>
              }
            />
            <Route path="/restaurant/:slug" element={<RestaurantDetail />} />
          </Routes>
        </main>

        <footer id="about" className="bg-pink-200 text-center py-4 text-pink-800 text-sm mt-10">
          Created by Monishka Jain · 2025 · monishkamjain@gmail.com · Ⓒ All rights reserved
        </footer>
      </div>
    </Router>
  );
}

export default App;