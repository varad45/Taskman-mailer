const { MailtrapClient } = require("mailtrap");

const TOKEN = "bd9063639676b48e039dc86fa6ec5812";
console.log(TOKEN);
const client = new MailtrapClient({
  token: TOKEN,
  testInboxId: 4525321,
});

module.exports = client;
