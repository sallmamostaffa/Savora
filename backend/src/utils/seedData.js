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
    ["Margherita Pizza", "بيتزا مارجريتا", "Fresh tomato sauce, mozzarella, basil.", "صلصة طماطم طازجة وجبنة موزاريلا وريحان.", 12, "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"],
    ["Pepperoni Blast", "بيتزا بيبروني", "Loaded pepperoni with rich cheese.", "بيبروني غني مع جبنة ذائبة.", 14, "https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"],
    ["BBQ Chicken Pizza", "بيتزا دجاج باربكيو", "Smoky BBQ sauce and tender chicken.", "صلصة باربكيو مدخنة مع دجاج طري.", 15, "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"],
    ["Classic Beef Burger", "برجر لحم كلاسيك", "Grilled beef patty with cheddar.", "قطعة لحم مشوية مع جبنة شيدر.", 11, "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"],
    ["Crispy Chicken Burger", "برجر دجاج مقرمش", "Crispy chicken with garlic mayo.", "دجاج مقرمش مع مايونيز الثوم.", 10, "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"],
    ["Double Smash Burger", "برجر مزدوج", "Two smashed patties and pickles.", "قطعتان لحم مع مخلل.", 13, "https://images.unsplash.com/photo-1551782450-17144efb5723?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"],
    ["Creamy Alfredo Pasta", "باستا الفريدو", "Fettuccine in creamy parmesan sauce.", "فيتوتشيني بصلصة بارميزان كريمية.", 12, "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"],
    ["Spaghetti Bolognese", "سباغيتي بولونيز", "Slow-cooked meat and tomato sauce.", "صلصة طماطم مع لحم مطهو ببطء.", 13, "https://images.unsplash.com/photo-1551892376-3c0b9cb4b0e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"],
    ["Pesto Penne", "بيني بالبيستو", "Basil pesto, olive oil, and nuts.", "صلصة بيستو بالريحان وزيت الزيتون.", 11, "https://images.unsplash.com/photo-1551892376-3c0b9cb4b0e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"],
    ["Fresh Orange Juice", "عصير برتقال طازج", "Cold-pressed orange juice.", "عصير برتقال طبيعي منعش.", 5, "https://images.unsplash.com/photo-1600271886742-f049b0c56518?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"],
    ["Iced Latte", "لاتيه مثلج", "Espresso with chilled milk.", "إسبريسو مع حليب بارد.", 6, "https://images.unsplash.com/photo-1517701604599-bb29b565090c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"],
    ["Berry Smoothie", "سموثي التوت", "Mixed berries and yogurt.", "توت مشكل مع زبادي.", 7, "https://images.unsplash.com/photo-1505252585461-9044ba741705?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"],
    ["Chocolate Lava Cake", "كيك لافا شوكولاتة", "Warm cake with molten center.", "كيك دافئ بحشوة شوكولاتة سائلة.", 8, "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"],
    ["Cheesecake Slice", "شريحة تشيز كيك", "Creamy cheesecake with berries.", "تشيز كيك كريمي مع توت.", 7, "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"],
    ["Caramel Brownie", "براوني كراميل", "Fudgy brownie with caramel drizzle.", "براوني غني مع صوص الكراميل.", 6, "https://images.unsplash.com/photo-1607478900766-efe13248b125?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"],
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
