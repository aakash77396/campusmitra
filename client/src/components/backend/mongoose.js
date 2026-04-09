const mongoose = require("mongoose");

mongoose
    .connect("mongodb://127.0.0.1:27017/database", {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
    .then(() => {
        console.log("MongoDB Connected");
    })
    .catch((err) => console.log("Connection Error:", err));

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
});

const User = mongoose.model("User", UserSchema);

const userDetails = { name: "Aakash Kumar", email: "aakash@example.com" };

async function saveUser() {
    try {
        await User.create(userDetails);
        console.log("User Saved Successfully");
    } catch (err) {
        console.log("Error Saving User:", err);
    } finally {
        mongoose.connection.close();
    }
}

saveUser();
