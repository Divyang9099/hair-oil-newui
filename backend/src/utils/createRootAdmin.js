import Admin from "../models/Admin.js";

const createRootAdmin = async () => {
  try {
    const rootEmail = "root@gmail.com";
    const rootPassword = "Root@123"; // 👈 You can change this later

    let admin = await Admin.findOne({ email: rootEmail });

    if (!admin) {
      // 1. Create if doesn't exist
      await Admin.create({
        name: "Main Root Admin",
        email: rootEmail,
        password: rootPassword, // Hashing is handled by the model pre-save hook!
        role: "ROOT_ADMIN",
        isActive: true
      });
      console.log(`✅ Root Admin Created: ${rootEmail}`);
    } else {
      // 2. Reset password if it exists (Fixes the "Cannot Login" issue)
      admin.password = rootPassword;
      admin.role = "ROOT_ADMIN";
      admin.isActive = true;
      await admin.save();
      console.log(`🔄 Root Admin updated & password reset: ${rootEmail}`);
    }
  } catch (error) {
    console.error("❌ Error in createRootAdmin utility:", error.message);
  }
};

export default createRootAdmin;
