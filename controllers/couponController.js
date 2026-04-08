const coupon = require("../models/coupon");
const client = require("../config/mail");

const sendCoupons = async (req, res) => {
  try {
    const { email } = req.body;
    const coupons = await coupon
      .find({
        validity: { $gt: new Date() },
      })
      .sort({ validity: 1 });

    const html = `
      <h2>Available Coupons 🎉</h2>
      <ul>
        ${coupons
          .map(
            (c) =>
              `<li><b>${c.name}</b> - ${c.description} (Expires: ${new Date(
                c.validity,
              ).toDateString()})</li>`,
          )
          .join("")}
      </ul>
    `;

    const sender = {
      email: "hello@demomailtrap.co",
      name: "Mailtrap Test",
    };

    const recipients = [
      {
        email: email,
      },
    ];

    client
      .send({
        from: sender,
        to: recipients,
        subject: "Coupons",
        html: html,
        category: "Integration Test",
      })
      .then(console.log, console.error);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to send email" });
  }
};
module.exports = { sendCoupons };
