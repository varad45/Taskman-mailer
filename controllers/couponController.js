const coupon = require("../models/coupon");
const client = require("../config/mail");

const sendCoupons = async (req, res) => {
  try {
    const { email } = req.body;
    console.log("Coupon collection ==>", coupon.collection.name);
    const coupons = await coupon.find();
    console.log(coupons);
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
      name: "Radix Coupons",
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
