const { MailtrapClient } = require("mailtrap");

const TOKEN = "21e36188d93393634682ab04f62532db";
console.log(TOKEN);
const client = new MailtrapClient({
  token: TOKEN,
  testInboxId: 4525321,
});

module.exports = client;
