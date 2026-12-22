const mongoose = require("mongoose");

const categories = ["Women's Rights", "Government Schemes", "Helplines", "Support Organizations"];

const resourceSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, minlength: 3, maxlength: 120 },
  category: { type: String, required: true, enum: categories },
  description: { type: String, required: true, trim: true, minlength: 20 },
  contactNumber: { type: String, trim: true, default: "" },
  websiteLink: {
    type: String, trim: true, default: "",
    validate: {
      validator: value => !value || /^https?:\/\/.+\..+/.test(value),
      message: "Website must be a valid http or https URL."
    }
  },
  dateAdded: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model("Resource", resourceSchema);
