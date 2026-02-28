const mongoose = require("mongoose");

const contactSchema = mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    name: {
      type: String,
      required: [true, "Please Add the contact"],
    },
    email: {
      type: String,
      required: [true, "Please Add the email"],
    },
    phone: {
      type: String,
      required: [true, "Please Add  the Phone number"],
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Contact", contactSchema);
