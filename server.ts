import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { CAMPERVANS, ADDONS, DESTINATIONS, BLOGS, FAQS } from "./src/data/campervans";
import { Booking, UserProfile, Review, SupportTicket } from "./src/types";

// Setup initial state
let userProfile: UserProfile = {
  name: "Tejinder Singh",
  email: "tejinderrsinghofficial@gmail.com",
  phone: "+1 (555) 987-6543",
  avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150&auto=format&fit=crop",
  referralCode: "MOUNTAIN_TEJ_99",
  loyaltyPoints: 450,
  wishlist: ["van-glacier-loft"]
};

let bookings: Booking[] = [
  {
    id: "bk-1029",
    campervanId: "van-alpine-rover",
    campervanName: "Alpine Summit Rover",
    campervanImage: "https://images.unsplash.com/photo-1522441815192-d9f04eb0615c?q=80&w=1200&auto=format&fit=crop",
    startDate: "2026-05-10",
    endDate: "2026-05-15",
    totalDays: 5,
    basePrice: 925,
    addOnsPrice: 175,
    insurancePrice: 75,
    tax: 117.5,
    discount: 50,
    promoCode: "EXPLORE50",
    totalPrice: 1242.5,
    customerDetails: {
      name: "Tejinder Singh",
      email: "tejinderrsinghofficial@gmail.com",
      phone: "+1 (555) 987-6543"
    },
    addOns: [
      { id: "addon-bike", quantity: 1, price: 35 },
      { id: "addon-wifi", quantity: 1, price: 20 }
    ],
    insuranceSelected: "Standard Adventure",
    status: "Completed",
    paymentMethod: "Stripe",
    paymentStatus: "Paid",
    invoiceNumber: "INV-2026-1029",
    qrCodeUrl: "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=bk-1029-Tejinder",
    loyaltyPointsEarned: 124
  },
  {
    id: "bk-3044",
    campervanId: "van-glacier-loft",
    campervanName: "Glacier Vista Loft",
    campervanImage: "https://images.unsplash.com/photo-1533873984035-25970ab07461?q=80&w=1200&auto=format&fit=crop",
    startDate: "2026-08-20",
    endDate: "2026-08-25",
    totalDays: 5,
    basePrice: 1300,
    addOnsPrice: 400,
    insurancePrice: 225,
    tax: 192.5,
    discount: 0,
    totalPrice: 2117.5,
    customerDetails: {
      name: "Tejinder Singh",
      email: "tejinderrsinghofficial@gmail.com",
      phone: "+1 (555) 987-6543"
    },
    addOns: [
      { id: "addon-driver", quantity: 1, price: 120 },
      { id: "addon-wifi", quantity: 1, price: 20 }
    ],
    insuranceSelected: "Mountain Absolute Care",
    status: "Confirmed",
    paymentMethod: "Stripe",
    paymentStatus: "Paid",
    invoiceNumber: "INV-2026-3044",
    qrCodeUrl: "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=bk-3044-Tejinder",
    loyaltyPointsEarned: 211
  }
];

let reviews: Review[] = [
  {
    id: "rev-1",
    campervanId: "van-alpine-rover",
    userName: "Emma Watson",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop",
    rating: 5,
    date: "2026-06-20",
    comment: "The Alpine Summit Rover was flawless during our Jasper traverse! Having robust lithium battery backups meant we never worried about power.",
    verified: true
  },
  {
    id: "rev-2",
    campervanId: "van-glacier-loft",
    userName: "Marcus Aurelius",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop",
    rating: 5,
    date: "2026-07-01",
    comment: "Simply magnificent. The upper Vista Loft feels like sleeping inside a forest cocoon under the stars. Totally worth the premium rate.",
    verified: true
  },
  {
    id: "rev-3",
    campervanId: "van-horizon-cruiser",
    userName: "Sophia Lin",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=150&auto=format&fit=crop",
    rating: 4,
    date: "2026-07-15",
    comment: "The hybrid motor is extremely silent, and we cooked three fresh multi-course dinners on the slide-out center easily. Great experience!",
    verified: true
  }
];

let supportTickets: SupportTicket[] = [
  {
    id: "tkt-501",
    subject: "Starlink connection configuration support",
    category: "Technical Support",
    status: "Resolved",
    createdAt: "2026-07-10T14:30:00Z",
    messages: [
      { sender: "user", text: "How do I align the Starlink satellite receiver while in deep mountain passes?", timestamp: "2026-07-10T14:30:00Z" },
      { sender: "support", text: "Hi Tejinder, the Starlink unit automatically initiates its leveling motors upon boot-up. Ensure you have an unobstructed sky path with no tall pine blockages.", timestamp: "2026-07-10T14:35:00Z" }
    ]
  },
  {
    id: "tkt-802",
    subject: "Adding driver details to existing booking",
    category: "Booking",
    status: "Open",
    createdAt: "2026-07-19T20:10:00Z",
    messages: [
      { sender: "user", text: "I would like to add an all-terrain helper driver to my Glacier Vista Loft reservation starting August 20.", timestamp: "2026-07-19T20:10:00Z" }
    ]
  }
];

// Initialize Gemini Client
let ai: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (ai) return ai;
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    return null;
  }
  try {
    ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        }
      }
    });
    return ai;
  } catch (e) {
    console.error("Failed to initialize GoogleGenAI:", e);
    return null;
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // 1. Get Campervans
  app.get("/api/campervans", (req, res) => {
    res.json(CAMPERVANS);
  });

  // 2. Get specific Campervan
  app.get("/api/campervans/:id", (req, res) => {
    const van = CAMPERVANS.find(v => v.id === req.params.id);
    if (!van) {
      return res.status(404).json({ error: "Campervan not found" });
    }
    res.json(van);
  });

  // 3. Get Reviews
  app.get("/api/reviews", (req, res) => {
    res.json(reviews);
  });

  // 4. Post Review
  app.post("/api/reviews", (req, res) => {
    const { campervanId, userName, rating, comment, images } = req.body;
    if (!campervanId || !userName || !rating || !comment) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    const newReview: Review = {
      id: `rev-${Date.now()}`,
      campervanId,
      userName,
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150&auto=format&fit=crop",
      rating: Number(rating),
      date: new Date().toISOString().split('T')[0],
      comment,
      images: images || [],
      verified: true
    };
    reviews.unshift(newReview);
    res.status(201).json(newReview);
  });

  // 5. Get Profile
  app.get("/api/profile", (req, res) => {
    res.json(userProfile);
  });

  // 6. Update Profile / Wishlist
  app.post("/api/profile", (req, res) => {
    const { name, phone, wishlist } = req.body;
    if (name !== undefined) userProfile.name = name;
    if (phone !== undefined) userProfile.phone = phone;
    if (wishlist !== undefined) userProfile.wishlist = wishlist;
    res.json(userProfile);
  });

  // Toggle wishlist
  app.post("/api/profile/wishlist/toggle", (req, res) => {
    const { vanId } = req.body;
    if (!vanId) return res.status(400).json({ error: "Missing vanId" });
    
    if (userProfile.wishlist.includes(vanId)) {
      userProfile.wishlist = userProfile.wishlist.filter(id => id !== vanId);
    } else {
      userProfile.wishlist.push(vanId);
    }
    res.json(userProfile);
  });

  // Redeem points for referral
  app.post("/api/profile/referral/redeem", (req, res) => {
    const { code } = req.body;
    if (!code) return res.status(400).json({ error: "Missing referral code" });
    
    if (code.trim().toUpperCase() === "REFER100") {
      userProfile.loyaltyPoints += 100;
      return res.json({ success: true, message: "100 Loyalty Points successfully claimed!", profile: userProfile });
    }
    res.status(400).json({ error: "Invalid referral promo code" });
  });

  // 7. Get Bookings
  app.get("/api/bookings", (req, res) => {
    res.json(bookings);
  });

  // 8. Create Booking
  app.post("/api/bookings", (req, res) => {
    const {
      campervanId,
      startDate,
      endDate,
      addOns,
      insuranceSelected,
      promoCode,
      paymentMethod,
      customerDetails
    } = req.body;

    const van = CAMPERVANS.find(v => v.id === campervanId);
    if (!van) return res.status(404).json({ error: "Selected campervan not found" });

    // Days computation
    const start = new Date(startDate);
    const end = new Date(endDate);
    const msPerDay = 1000 * 60 * 60 * 24;
    const totalDays = Math.max(1, Math.round((end.getTime() - start.getTime()) / msPerDay));

    const basePrice = van.pricePerDay * totalDays;

    // AddOns price
    let addOnsPrice = 0;
    const selectedAddOnsList = (addOns || []).map((ao: { id: string; quantity: number }) => {
      const originalAddOn = ADDONS.find(a => a.id === ao.id);
      if (originalAddOn) {
        const itemCost = originalAddOn.unit === "per_day"
          ? originalAddOn.price * totalDays * ao.quantity
          : originalAddOn.price * ao.quantity;
        addOnsPrice += itemCost;
        return { id: ao.id, quantity: ao.quantity, price: itemCost };
      }
      return ao;
    });

    // Insurance price
    const insuranceOpt = van.insuranceOptions.find(opt => opt.name === insuranceSelected) || van.insuranceOptions[0];
    const insurancePrice = insuranceOpt.price * totalDays;

    // Promo Code computation
    let discount = 0;
    if (promoCode) {
      const codeUpper = promoCode.trim().toUpperCase();
      if (codeUpper === "EXPLORE50") discount = 50;
      if (codeUpper === "MOUNTAIN20") discount = Math.round(basePrice * 0.2);
    }

    const subtotal = basePrice + addOnsPrice + insurancePrice - discount;
    const tax = Math.round(subtotal * 0.1 * 10) / 10;
    const totalPrice = subtotal + tax;

    // Generate Invoice Number and QR Code
    const bookingId = `bk-${Math.floor(1000 + Math.random() * 9000)}`;
    const invoiceNumber = `INV-2026-${bookingId.substring(3)}`;
    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${bookingId}-${encodeURIComponent(customerDetails?.name || "Guest")}`;

    const pointsEarned = Math.round(totalPrice * 0.1);
    userProfile.loyaltyPoints += pointsEarned;

    const newBooking: Booking = {
      id: bookingId,
      campervanId,
      campervanName: van.name,
      campervanImage: van.images[0],
      startDate,
      endDate,
      totalDays,
      basePrice,
      addOnsPrice,
      insurancePrice,
      tax,
      discount,
      promoCode,
      totalPrice,
      customerDetails: customerDetails || {
        name: userProfile.name,
        email: userProfile.email,
        phone: userProfile.phone
      },
      addOns: selectedAddOnsList,
      insuranceSelected: insuranceOpt.name,
      status: "Confirmed",
      paymentMethod: paymentMethod || "Stripe",
      paymentStatus: "Paid",
      invoiceNumber,
      qrCodeUrl,
      loyaltyPointsEarned: pointsEarned
    };

    bookings.unshift(newBooking);
    res.status(201).json(newBooking);
  });

  // Cancel Booking
  app.post("/api/bookings/:id/cancel", (req, res) => {
    const booking = bookings.find(b => b.id === req.params.id);
    if (!booking) return res.status(404).json({ error: "Booking not found" });
    
    booking.status = "Cancelled";
    booking.paymentStatus = "Refunded";
    res.json(booking);
  });

  // 9. Support Tickets
  app.get("/api/support-tickets", (req, res) => {
    res.json(supportTickets);
  });

  app.post("/api/support-tickets", (req, res) => {
    const { subject, category, message } = req.body;
    if (!subject || !category || !message) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    const newTicket: SupportTicket = {
      id: `tkt-${Math.floor(100 + Math.random() * 900)}`,
      subject,
      category,
      status: "Open",
      createdAt: new Date().toISOString(),
      messages: [
        { sender: "user", text: message, timestamp: new Date().toISOString() }
      ]
    };
    supportTickets.unshift(newTicket);
    res.status(201).json(newTicket);
  });

  app.post("/api/support-tickets/:id/messages", (req, res) => {
    const ticket = supportTickets.find(t => t.id === req.params.id);
    if (!ticket) return res.status(404).json({ error: "Ticket not found" });

    const { text } = req.body;
    if (!text) return res.status(400).json({ error: "Message text is required" });

    ticket.messages.push({
      sender: "user",
      text,
      timestamp: new Date().toISOString()
    });

    // Simulate an AI support assistant answer
    setTimeout(() => {
      const aiReplies = [
        "Thank you for reaching out! We've updated your ticket notes. A fleet coordinator is looking over the engine specs and will call you soon.",
        "Understood. We are verifying the insurance adjustments on your reservation. Your policy covers direct high-altitude rescue.",
        "Your update has been received. Our team in Calgary has flagged this for immediate priority and will send dispatch coordinates shortly."
      ];
      ticket.messages.push({
        sender: "support",
        text: aiReplies[Math.floor(Math.random() * aiReplies.length)],
        timestamp: new Date().toISOString()
      });
    }, 1000);

    res.json(ticket);
  });

  // 10. AI Chatbot (Interactive Live Support with Gemini)
  app.post("/api/ai-chatbot", async (req, res) => {
    const { message, chatHistory } = req.body;
    if (!message) return res.status(400).json({ error: "Message is required" });

    const client = getGeminiClient();
    if (!client) {
      // Elegant, rich travel-focused fallback answer if API key is not present
      const msgLower = message.toLowerCase();
      let responseText = "Greetings from MountainCamp Vans! I'm your AI route assistant. ";
      if (msgLower.includes("alpine") || msgLower.includes("rover")) {
        responseText += "The Alpine Summit Rover is our premium model, featuring 4WD capability, a built-in induction stove, and 300W of solar panels. It has a base price of $185/day and is ideal for rougher high-altitude pathways like the Icefields Parkway.";
      } else if (msgLower.includes("glacier") || msgLower.includes("loft")) {
        responseText += "The Glacier Vista Loft ($260/day) represents our absolute finest luxury tier. It features an automated pop-up penthouse deck, integrated espresso bar, and starlink terminal.";
      } else if (msgLower.includes("camp") || msgLower.includes("park") || msgLower.includes("sleep")) {
        responseText += "For incredible alpine parking spots, we highly recommend wild parking spots on Icefields Parkway, Banff, or Neist Point on Isle of Skye. Our vans feature integrated lithium backup cells so you remain fully heated and powered.";
      } else if (msgLower.includes("price") || msgLower.includes("cost") || msgLower.includes("discount")) {
        responseText += "Our rates range from $95/day for the Valley Scout Lite up to $260/day for the Glacier Vista Loft. You can use code 'EXPLORE50' during checkout to save $50 off your next adventure!";
      } else {
        responseText += "I am ready to help you plan your high-altitude campervan journey! You can ask me about our luxury fleet (Alpine Summit Rover, Glacier Vista Loft, Horizon Eco-Explorer), dynamic pricing, custom add-ons, or scenic mountain routes.";
      }
      return res.json({ response: responseText });
    }

    try {
      // Clean chat history for Gemini API
      const formattedHistory = (chatHistory || []).map((msg: { sender: "user" | "ai"; text: string }) => ({
        role: msg.sender === "user" ? "user" : "model",
        parts: [{ text: msg.text }]
      }));

      const chat = client.chats.create({
        model: "gemini-3.5-flash",
        config: {
          systemInstruction: "You are the primary AI travel and route assistant for MountainCamp Vans, a premium campervan booking company. You are professional, adventure-inspired, and incredibly helpful. Answer questions about campervan specifications (Alpine Rover, Glacier Vista, Horizon, Valley Scout), add-on amenities, pricing, scenic locations, hiking difficulty, packing guidelines, and wild camping rules. Keep answers friendly, highly knowledgeable, and concise."
        }
      });

      // Pass previous context by sending messages in sequence, or direct send
      let response;
      if (formattedHistory.length > 0) {
        // Set context or directly generate content based on the prompt structure
        const promptText = `Here is our conversation history:\n${(chatHistory || []).map((h: any) => `${h.sender}: ${h.text}`).join("\n")}\n\nUser: ${message}\nAssistant:`;
        response = await client.models.generateContent({
          model: "gemini-3.5-flash",
          contents: promptText,
          config: {
            systemInstruction: "You are MountainCamp Vans AI assistant. Read conversation history to continue naturally."
          }
        });
      } else {
        response = await chat.sendMessage({ message });
      }

      res.json({ response: response.text });
    } catch (e: any) {
      console.error("Gemini API error during Chatbot:", e);
      res.status(500).json({ error: "AI support is currently offline. Please try again soon." });
    }
  });

  // 11. AI Trip Planner (Generate full structured itineraries with Gemini)
  app.post("/api/ai-trip-planner", async (req, res) => {
    const { vanId, destination, days, difficulty, addOns } = req.body;
    if (!destination || !days) {
      return res.status(400).json({ error: "Missing destination or duration fields." });
    }

    const van = CAMPERVANS.find(v => v.id === vanId) || CAMPERVANS[0];
    const client = getGeminiClient();

    if (!client) {
      // Robust rich static mountain response fallback if API key is not configured
      const fallbackItinerary = {
        title: `Alpine Journey: Scenic Expedition in ${destination}`,
        summary: `A majestic ${days}-day expedition optimized for the ${van.name}. This route combines incredible high-altitude vistas, secure eco-friendly campsites, and custom trail challenges suitable for a ${difficulty || "Moderate"} pace.`,
        days: Array.from({ length: Number(days) }).map((_, i) => ({
          day: i + 1,
          route: `High Alpine Route Section ${i + 1}`,
          title: i === 0 ? "Initial Ascent & Lake Camp Setup" : i === Number(days) - 1 ? "Panoramic Descent & Gear Return" : "Deep Peak Discovery Loop",
          activities: [
            `Navigate the campervan along beautiful panoramic mountain passes.`,
            `Pull over at safe designated viewpoints to prepare fresh lunch in the van kitchen.`,
            `Park at an authorized campsite and charge the house lithium cells under open skies.`
          ],
          campsite: `Alpine Forest Wilderness Spot (Latitude: ${45 + i}.8, Longitude: ${-110 - i}.5)`,
          weather: "Sunny alpine breeze, high 21°C / low 8°C"
        })),
        safetyTips: [
          "Check tire pressures before starting any high elevation climbs.",
          "Keep waste water tanks sealed until reaching designated grey water disposal sites.",
          "Activate the camper's diesel cabin heater if overnight temperatures drop below 5°C."
        ]
      };
      return res.json({ itinerary: fallbackItinerary });
    }

    try {
      const prompt = `Generate a complete, beautiful campervan travel itinerary. 
Destination: ${destination}
Duration: ${days} Days
Campervan selected: ${van.name} (${van.tagline})
Route style / Pace: ${difficulty || "Moderate"}
Add-ons rented: ${(addOns || []).join(", ")}

Format your response as a strict, valid JSON object matching the following TypeScript structure exactly (do not output any markdown code blocks, just pure JSON):
{
  "title": "A catchy adventure-inspired itinerary title",
  "summary": "A 2-3 sentence engaging overview of the route",
  "days": [
    {
      "day": 1,
      "route": "Segment start to Segment end",
      "title": "Topic/Theme for this day",
      "activities": ["Activity 1 details", "Activity 2 details"],
      "campsite": "Recommended campsite or wild parking spot with coordinates",
      "weather": "Typical mountain weather forecast for this segment"
    }
  ],
  "safetyTips": ["Mountain safety tip 1", "Mountain safety tip 2"]
}`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          systemInstruction: "You are an elite, highly experienced mountain guide and travel planner specializing in high-end campervan routes. Output raw valid JSON only matching the schema."
        }
      });

      const parsed = JSON.parse(response.text || "{}");
      res.json({ itinerary: parsed });
    } catch (e: any) {
      console.error("Gemini API error during Trip Planner:", e);
      res.status(500).json({ error: "Could not generate AI Itinerary at this time." });
    }
  });

  // 12. Emergency SOS Button Trigger
  app.post("/api/emergency-sos", (req, res) => {
    const { coordinates, campervanId, message } = req.body;
    
    // Log the SOS trigger to simulating satellite alerts
    console.log(`⚠️ EMERGENCY SOS BROADCAST SENT FROM ${campervanId || "UNKNOWN VAN"}:`, coordinates);

    res.json({
      success: true,
      alertId: `SOS-${Date.now().toString().substring(8)}`,
      status: "Dispatched",
      instructions: [
        "DO NOT leave your campervan. The van is designed to provide safety shelter, heating, and insulated protection.",
        "A search-and-rescue team in Calgary has been alerted with your satellite telemetry.",
        "Ensure your vehicle rooftop is clear of heavy snow cover to let the satellite distress radio and GPS antennas broadcast cleanly.",
        "Ration your fresh water. If cold, activate the primary cabin diesel heating lines (which draw directly from the vehicle diesel tanks)."
      ]
    });
  });

  // 13. Admin metrics
  app.get("/api/admin/metrics", (req, res) => {
    const totalRevenue = bookings
      .filter(b => b.paymentStatus === "Paid")
      .reduce((sum, b) => sum + b.totalPrice, 0);
    
    const activeRentals = bookings.filter(b => b.status === "Confirmed").length;
    const pendingMaintenance = CAMPERVANS.length - activeRentals;

    res.json({
      totalRevenue,
      totalBookings: bookings.length,
      activeRentals,
      pendingMaintenance,
      vansByStatus: [
        { name: "Alpine Summit Rover", active: 2, inMaintenance: 0 },
        { name: "Glacier Vista Loft", active: 1, inMaintenance: 0 },
        { name: "Horizon Eco-Explorer", active: 1, inMaintenance: 1 },
        { name: "Valley Scout Lite", active: 0, inMaintenance: 1 }
      ],
      revenueHistory: [
        { month: "Jan", revenue: 4200 },
        { month: "Feb", revenue: 5800 },
        { month: "Mar", revenue: 8900 },
        { month: "Apr", revenue: 12400 },
        { month: "May", revenue: 15900 },
        { month: "Jun", revenue: 22800 },
        { month: "Jul", revenue: totalRevenue }
      ]
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`MountainCamp Vans Express Server running on port ${PORT}`);
  });
}

startServer();
