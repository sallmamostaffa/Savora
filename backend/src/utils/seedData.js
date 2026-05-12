const dotenv = require("dotenv");
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const User = require("../models/User");
const Category = require("../models/Category");
const Product = require("../models/Product");

dotenv.config();

const fallbackImage =
  "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1200";

const runSeed = async () => {
  await connectDB();
  await Promise.all([User.deleteMany(), Category.deleteMany(), Product.deleteMany()]);

  const admin = await User.create({
    name: "Admin User",
    email: "admin@electrofood.com",
    password: "Admin@123",
    isAdmin: true,
  });

  const categories = await Category.insertMany([
    { name: "Pizza", nameAr: "بيتزا" },
    { name: "Burgers", nameAr: "برجر" },
    { name: "Pasta", nameAr: "باستا" },
    { name: "Drinks", nameAr: "مشروبات" },
    { name: "Desserts", nameAr: "حلويات" },
  ]);

  const getCat = (name) => categories.find((c) => c.name === name)._id;
  const products = [
    ["Margherita Pizza", "بيتزا مارجريتا", "Fresh tomato sauce, mozzarella, basil.", "صلصة طماطم طازجة وجبنة موزاريلا وريحان.", 12, "https://images.pexels.com/photos/825661/pexels-photo-825661.jpeg?auto=compress&cs=tinysrgb&w=1200"],
    ["Pepperoni Blast", "بيتزا بيبروني", "Loaded pepperoni with rich cheese.", "بيبروني غني مع جبنة ذائبة.", 14, "https://images.pexels.com/photos/1146760/pexels-photo-1146760.jpeg?auto=compress&cs=tinysrgb&w=1200"],
    ["BBQ Chicken Pizza", "بيتزا دجاج باربكيو", "Smoky BBQ sauce and tender chicken.", "صلصة باربكيو مدخنة مع دجاج طري.", 15, "https://images.pexels.com/photos/708587/pexels-photo-708587.jpeg?auto=compress&cs=tinysrgb&w=1200"],
    ["Classic Beef Burger", "برجر لحم كلاسيك", "Grilled beef patty with cheddar.", "قطعة لحم مشوية مع جبنة شيدر.", 11, "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=1200"],
    ["Crispy Chicken Burger", "برجر دجاج مقرمش", "Crispy chicken with garlic mayo.", "دجاج مقرمش مع مايونيز الثوم.", 10, "https://images.pexels.com/photos/2983099/pexels-photo-2983099.jpeg?auto=compress&cs=tinysrgb&w=1200"],
    ["Double Smash Burger", "برجر مزدوج", "Two smashed patties and pickles.", "قطعتان لحم مع مخلل.", 13, "https://images.pexels.com/photos/3219483/pexels-photo-3219483.jpeg?auto=compress&cs=tinysrgb&w=1200"],
    ["Creamy Alfredo Pasta", "باستا الفريدو", "Fettuccine in creamy parmesan sauce.", "فيتوتشيني بصلصة بارميزان كريمية.", 12, "https://images.pexels.com/photos/1527603/pexels-photo-1527603.jpeg?auto=compress&cs=tinysrgb&w=1200"],
    ["Spaghetti Bolognese", "سباغيتي بولونيز", "Slow-cooked meat and tomato sauce.", "صلصة طماطم مع لحم مطهو ببطء.", 13, "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=1200"],
    ["Pesto Penne", "بيني بالبيستو", "Basil pesto, olive oil, and nuts.", "صلصة بيستو بالريحان وزيت الزيتون.", 11, "https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg?auto=compress&cs=tinysrgb&w=1200"],
    ["Fresh Orange Juice", "عصير برتقال طازج", "Cold-pressed orange juice.", "عصير برتقال طبيعي منعش.", 5, "https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=1200"],
    ["Iced Latte", "لاتيه مثلج", "Espresso with chilled milk.", "إسبريسو مع حليب بارد.", 6, "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=1200"],
    ["Berry Smoothie", "سموثي التوت", "Mixed berries and yogurt.", "توت مشكل مع زبادي.", 7, "https://images.pexels.com/photos/775032/pexels-photo-775032.jpeg?auto=compress&cs=tinysrgb&w=1200"],
    ["Chocolate Lava Cake", "كيك لافا شوكولاتة", "Warm cake with molten center.", "كيك دافئ بحشوة شوكولاتة سائلة.", 8, "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=1200"],
    ["Cheesecake Slice", "شريحة تشيز كيك", "Creamy cheesecake with berries.", "تشيز كيك كريمي مع توت.", 7, "https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=1200"],
    ["Caramel Brownie", "براوني كراميل", "Fudgy brownie with caramel drizzle.", "براوني غني مع صوص الكراميل.", 6, "https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg?auto=compress&cs=tinysrgb&w=1200"],
  ].map((item, index) => {
    const [name, nameAr, description, descriptionAr, price, image] = item;
    let category = "Pizza";
    if (index >= 3 && index <= 5) category = "Burgers";
    if (index >= 6 && index <= 8) category = "Pasta";
    if (index >= 9 && index <= 11) category = "Drinks";
    if (index >= 12) category = "Desserts";
    return {
      name,
      nameAr,
      description,
      descriptionAr,
      price,
      image: image || fallbackImage,
      category: getCat(category),
      featured: index < 6,
      createdBy: admin._id,
    };
  });

  await Product.insertMany(products);
  // eslint-disable-next-line no-console
  console.log("Seed complete. Admin: admin@electrofood.com / Admin@123");
  await mongoose.connection.close();
};

runSeed();
