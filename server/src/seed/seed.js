import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";

import connectDB from "../config/db.js";

import Brand from "../models/Brand.js";
import Category from "../models/Category.js";
import Product from "../models/Product.js";

const categories = [
  {
    name: "Whisky",
    slug: "whisky",
    description: "Bold Nigerian and international whisky selections.",
    image: "/images/categories/whisky.jpg",
    featured: true,
    sortOrder: 1,
  },
  {
    name: "Bitters",
    slug: "bitters",
    description: "Classic bitters and herbal drinks.",
    image: "/images/categories/bitters.jpg",
    featured: true,
    sortOrder: 2,
  },
  {
    name: "Gin",
    slug: "gin",
    description: "Gin selections for every kind of occasion.",
    image: "/images/categories/gin.jpg",
    featured: true,
    sortOrder: 3,
  },
  {
    name: "Beer & Stout",
    slug: "beer-stout",
    description: "Popular Nigerian beers and stouts.",
    image: "/images/categories/beer-stout.jpg",
    featured: true,
    sortOrder: 4,
  },
  {
    name: "Sachet Drinks",
    slug: "sachet-drinks",
    description: "Affordable sachet-sized drinks and bitters.",
    image: "/images/categories/sachet-drinks.jpg",
    featured: true,
    sortOrder: 5,
  },
  {
    name: "Other Drinks",
    slug: "other-drinks",
    description: "More drinks from our growing catalogue.",
    image: "/images/categories/other-drinks.jpg",
    featured: false,
    sortOrder: 6,
  },
];

const brands = [
  {
    name: "Japata",
    slug: "japata",
    description: "Nigerian spirits and gin.",
    featured: true,
  },
  {
    name: "8PM",
    slug: "8pm",
    description: "Premium alcoholic drinks.",
    featured: true,
  },
  {
    name: "Best",
    slug: "best",
    description: "Whisky and spirits.",
    featured: true,
  },
  {
    name: "Action Bitters",
    slug: "action-bitters",
    description: "Herbal bitters.",
    featured: true,
  },
  {
    name: "Chelsea",
    slug: "chelsea",
    description: "Gin and spirits.",
    featured: true,
  },
  {
    name: "Hero",
    slug: "hero",
    description: "Lager beer.",
    featured: true,
  },
  {
    name: "Star",
    slug: "star",
    description: "Nigerian lager beer.",
    featured: false,
  },
  {
    name: "Gulder",
    slug: "gulder",
    description: "Nigerian lager beer.",
    featured: false,
  },
  {
    name: "33 Export",
    slug: "33-export",
    description: "Nigerian lager beer.",
    featured: false,
  },
  {
    name: "Legend",
    slug: "legend",
    description: "Nigerian stout.",
    featured: false,
  },
  {
    name: "Goldberg",
    slug: "goldberg",
    description: "Nigerian lager beer.",
    featured: false,
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    console.log("Clearing existing catalogue...");

    await Product.deleteMany({});
    await Brand.deleteMany({});
    await Category.deleteMany({});

    console.log("Creating categories...");

    const createdCategories = await Category.insertMany(categories);

    console.log(`${createdCategories.length} categories created.`);

    console.log("Creating brands...");

    const createdBrands = await Brand.insertMany(brands);

    console.log(`${createdBrands.length} brands created.`);

    const categoryMap = {};
    const brandMap = {};

    createdCategories.forEach((category) => {
      categoryMap[category.slug] = category._id;
    });

    createdBrands.forEach((brand) => {
      brandMap[brand.slug] = brand._id;
    });

    const products = [
      {
        name: "Japata Nigerian Dry Gin",
        slug: "japata-nigerian-dry-gin",
        brand: brandMap.japata,
        category: categoryMap.gin,
        description:
          "Nigerian dry gin for the classic local spirits experience.",
        price: 6500,
        volume: "70cl",
        alcoholPercentage: 40,
        thumbnail: "/images/products/japata-gin.jpg",
        images: ["/images/products/japata-gin.jpg"],
        stock: 25,
        featured: true,
        bestseller: true,
        available: true,
      },

      {
        name: "8PM Premium Blend",
        slug: "8pm-premium-blend",
        brand: brandMap["8pm"],
        category: categoryMap.whisky,
        description:
          "A smooth blended spirit presented as one of our featured selections.",
        price: 7500,
        volume: "75cl",
        alcoholPercentage: 40,
        thumbnail: "/images/products/8pm.jpg",
        images: ["/images/products/8pm.jpg"],
        stock: 20,
        featured: true,
        bestseller: true,
        available: true,
      },

      {
        name: "Best Original Whisky",
        slug: "best-original-whisky",
        brand: brandMap.best,
        category: categoryMap.whisky,
        description:
          "A classic whisky selection for customers looking for a familiar bottle.",
        price: 8500,
        volume: "75cl",
        alcoholPercentage: 40,
        thumbnail: "/images/products/best-whisky.jpg",
        images: ["/images/products/best-whisky.jpg"],
        stock: 18,
        featured: true,
        bestseller: true,
        available: true,
      },

      {
        name: "Action Bitters",
        slug: "action-bitters",
        brand: brandMap["action-bitters"],
        category: categoryMap.bitters,
        description:
          "Herbal bitters presented as part of our Nigerian bitters collection.",
        price: 3500,
        volume: "20cl",
        alcoholPercentage: 20,
        thumbnail: "/images/products/action-bitters.jpg",
        images: ["/images/products/action-bitters.jpg"],
        stock: 40,
        featured: true,
        bestseller: true,
        available: true,
      },

      {
        name: "Chelsea London Dry Gin",
        slug: "chelsea-london-dry-gin",
        brand: brandMap.chelsea,
        category: categoryMap.gin,
        description: "A classic gin selection from the Chelsea range.",
        price: 7000,
        volume: "70cl",
        alcoholPercentage: 40,
        thumbnail: "/images/products/chelsea-gin.jpg",
        images: ["/images/products/chelsea-gin.jpg"],
        stock: 15,
        featured: true,
        bestseller: false,
        available: true,
      },

      {
        name: "Hero Lager",
        slug: "hero-lager",
        brand: brandMap.hero,
        category: categoryMap["beer-stout"],
        description:
          "A popular Nigerian lager featured in our beer collection.",
        price: 900,
        volume: "60cl",
        alcoholPercentage: 5,
        thumbnail: "/images/products/hero-lager.jpg",
        images: ["/images/products/hero-lager.jpg"],
        stock: 100,
        featured: true,
        bestseller: true,
        available: true,
      },
    ];

    console.log("Creating products...");

    const createdProducts = await Product.insertMany(products);

    console.log(`${createdProducts.length} products created.`);

    console.log("Database seeded successfully.");

    await mongoose.connection.close();

    process.exit(0);
  } catch (error) {
    console.error("Database seed failed:", error);

    await mongoose.connection.close();

    process.exit(1);
  }
};

seedDatabase();
