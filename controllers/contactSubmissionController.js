import contactSubmissionModel from "../models/contactSubmissionModel.js";

const createContactSubmission = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        if (!name || !email || !subject || !message) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }

        const submission = await contactSubmissionModel.create({
            name,
            email,
            subject,
            message
        });

        res.json({
            success: true,
            message: "Thanks for reaching out. We'll get back to you shortly.",
            submissionId: submission._id
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: error.message });
    }
};

const getContactSubmissions = async (_req, res) => {
    try {
        const submissions = await contactSubmissionModel.find({}).sort({ createdAt: -1 });
        res.json({ success: true, submissions });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: error.message });
    }
};

const deleteContactSubmission = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await contactSubmissionModel.findByIdAndDelete(id);

        if (!deleted) {
            return res.status(404).json({ success: false, message: "Submission not found" });
        }

        res.json({ success: true, message: "Submission deleted" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: error.message });
    }
};

export {
    createContactSubmission,
    getContactSubmissions,
    deleteContactSubmission
};
