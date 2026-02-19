import "dotenv/config";
import app from "./src/app.js";
import connectDB from "./src/config/db.js";
import createRootAdmin from "./src/utils/createRootAdmin.js";

// Connect to Database & Bootstrap Admin
connectDB().then(() => {
  createRootAdmin();
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
