const dotenv = require("dotenv");
dotenv.config();

const Stripe = require("stripe");
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
const Purchase = require("../models/purchase.model");

exports.createCheckoutSession = async (req, res) => {
  const { course } = req.body;
  try {
    const clientUrl = (process.env.CLIENT_URL ? process.env.CLIENT_URL.split(",")[0] : "http://localhost:5173").trim();

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "inr",
            product_data: {
              name: course.title,
              images: [course.image],
              description: course.description,
            },
            unit_amount: course.price * 100,
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${clientUrl}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${clientUrl}/checkout`,
      metadata: {
        course: JSON.stringify({
          courseId: course.courseId || course._id,
          title: course.title,
          price: course.price,
          image: course.image,
          video: course.video,
          createdBy: course.createdBy,
        }),
      },
    });
    res.json({ id: session.id });
  } catch (error) {
    console.error("Stripe error:", error);
    res.status(500).json({ error: "Failed to initiate payment session" });
  }
};

exports.purchasedCourses = async (req, res) => {
  try {
    const courses = await Purchase.find({ userId: req.user.id });
    res.json(courses);
  } catch (err) {
    console.error("Error retrieving purchased courses:", err);
    res.status(500).json({ error: "Failed to retrieve purchased courses" });
  }
};

exports.storePayment = async (req, res) => {
  const { session_id, userId } = req.body;
  try {
    const session = await stripe.checkout.sessions.retrieve(session_id);
    const courseMetadata = JSON.parse(session.metadata.course);

    const purchase = new Purchase({
      userId,
      courseId: courseMetadata.courseId,
      title: courseMetadata.title,
      price: courseMetadata.price,
      image: courseMetadata.image,
      video: courseMetadata.video,
      createdBy: courseMetadata.createdBy,
    });
    await purchase.save();
    res.json({ success: true, message: "Purchase saved" });
  } catch (error) {
    console.error("Error saving purchase:", error);
    res.status(500).json({ error: "Failed to save purchase" });
  }
};
