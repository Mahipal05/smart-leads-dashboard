import type { LeadSource, LeadStatus } from "./constants/lead";
import { connectDatabase } from "./config/db";
import { env } from "./config/env";
import { LeadModel } from "./models/lead.model";
import { UserModel } from "./models/user.model";

const sampleLeads = [
  { name: "Rahul Verma", email: "rahul.verma@example.com", status: "qualified", source: "instagram" },
  { name: "Ananya Shah", email: "ananya.shah@example.com", status: "contacted", source: "website" },
  { name: "Priya Nair", email: "priya.nair@example.com", status: "new", source: "referral" },
  { name: "Arjun Mehta", email: "arjun.mehta@example.com", status: "lost", source: "website" },
  { name: "Simran Kaur", email: "simran.kaur@example.com", status: "qualified", source: "referral" },
  { name: "Neha Rao", email: "neha.rao@example.com", status: "contacted", source: "instagram" },
  { name: "Vikram Sethi", email: "vikram.sethi@example.com", status: "new", source: "website" },
  { name: "Ishita Sen", email: "ishita.sen@example.com", status: "qualified", source: "website" },
  { name: "Aman Joshi", email: "aman.joshi@example.com", status: "contacted", source: "referral" },
  { name: "Karan Malhotra", email: "karan.malhotra@example.com", status: "lost", source: "instagram" },
  { name: "Ritika Kapoor", email: "ritika.kapoor@example.com", status: "new", source: "website" },
  { name: "Sonal Gupta", email: "sonal.gupta@example.com", status: "qualified", source: "instagram" }
].map((lead) => lead as { name: string; email: string; status: LeadStatus; source: LeadSource });

const ensureSeedUser = async (payload: {
  name: string;
  email: string;
  password: string;
  role: "admin" | "sales";
}) => {
  const existingUser = await UserModel.findOne({ email: payload.email.toLowerCase() }).select("+password");

  if (!existingUser) {
    return UserModel.create({
      ...payload,
      email: payload.email.toLowerCase()
    });
  }

  existingUser.name = payload.name;
  existingUser.email = payload.email.toLowerCase();
  existingUser.role = payload.role;

  const passwordChanged = !(await existingUser.comparePassword(payload.password));
  if (passwordChanged) {
    existingUser.password = payload.password;
  }

  await existingUser.save();
  return existingUser;
};

const seed = async () => {
  await connectDatabase();

  const [admin, sales] = await Promise.all([
    ensureSeedUser({
      name: env.SEED_ADMIN_NAME,
      email: env.SEED_ADMIN_EMAIL,
      password: env.SEED_ADMIN_PASSWORD,
      role: "admin"
    }),
    ensureSeedUser({
      name: env.SEED_SALES_NAME,
      email: env.SEED_SALES_EMAIL,
      password: env.SEED_SALES_PASSWORD,
      role: "sales"
    })
  ]);

  if (!admin || !sales) {
    throw new Error("Failed to create seed users");
  }

  const existingLeadCount = await LeadModel.countDocuments();

  if (existingLeadCount === 0) {
    const seededLeads = sampleLeads.map((lead, index) => ({
      ...lead,
      createdBy: index % 2 === 0 ? admin._id : sales._id
    }));

    await LeadModel.insertMany(seededLeads);
  }

  console.log("Seed complete");
  console.log(`Admin: ${env.SEED_ADMIN_EMAIL} / ${env.SEED_ADMIN_PASSWORD}`);
  console.log(`Sales: ${env.SEED_SALES_EMAIL} / ${env.SEED_SALES_PASSWORD}`);
  process.exit(0);
};

seed().catch((error) => {
  console.error("Seed failed", error);
  process.exit(1);
});
