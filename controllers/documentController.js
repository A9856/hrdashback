
const Document = require("../models/Document");
//  Upload Document 
exports.createDocument = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "File is required" });
    }

    const newDoc = await Document.create({
      userId: req.user._id,
       userName:req.user.name,
        type: req.body.type,
      fileName: req.file.filename,          
      filePath: "/uploads/" + req.file.filename  
    });

    res.json({ message: "Document uploaded", document: newDoc });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// HR Documents List 
exports.getHRDocuments = async (req, res) => {
  try {
    const documents = await Document.find({ type: "hr" })
      .populate("userId", "firstName lastName email");

    res.json({ documents });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete Document 
exports.deleteDocument = async (req, res) => {
  try {
    const doc = await Document.findById(req.params.id);
    if (!doc) return res.status(404).json({ error: "Document not found" });

    if (doc.type !== "hr")
      return res.status(403).json({ error: "Cannot delete non-HR document" });

    await doc.deleteOne();
    res.json({ message: "Document deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

