require("dotenv").config();

const { App } = require("@slack/bolt");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true
});

app.command("/dido739-ping", async ({ command, ack, respond }) => {
  const start = Date.now();
  await ack();
  const latency = Date.now() - start;
  await respond({ text: `Pong!\nLatency: ${latency}ms` });
});

app.command("/dido739-greet", async ({ command, ack, respond }) => {
  await ack();
  await respond({ text: `Hello, <@${command.user_id}>!` });
});


app.command("/dido739-weather", async ({ command, ack, respond }) => {
  await ack();
  const city = command.text.trim();
    if (!city) {
      await respond({ text: "Please specify a city." });
      return;
    }
    const apiKey = process.env.WEATHER_API_KEY;
    const url = `https://api.weatherapi.com/v1/current.json?q=${encodeURIComponent(city)}&key=${apiKey}`;
    try {
      const res = await fetch(url);
      const data = await res.json();
      await respond({ text: `The weather in ${city} is ${data.current.temp_c}°C with ${data.current.condition.text}.` });
    } catch (error) {
      console.error("Error fetching weather data:", error);
      await respond({ text: "Sorry, I couldn't fetch the weather information." });
    }
});
app.command("/dido739-no", async ({ command, ack, respond }) => {
    await ack();
    const url = "https://naas.isalman.dev/no"
    try {        const res = await fetch(url);
        const data = await res.json();
        await respond({ text: `${data.reason}` });

    }catch (error) {
        console.error("Error fetching no data:", error);
        await respond({ text: "Something went wrong." });
    }
});
app.command("/dido739-joke", async ({ command, ack, respond }) => {
    await ack();
    const url = "https://official-joke-api.appspot.com/jokes/random"
    try {        const res = await fetch(url);
        const data = await res.json();
        await respond({ text: `${data.setup}\n${data.punchline}` });

    }catch (error) {
        console.error("Error fetching joke data:", error);
        await respond({ text: "Something went wrong." });
    }
});
app.command("/dido739-help", async ({ command, ack, respond }) => {
    await ack();
    await respond({ text: "Available commands:\n/dido739-ping - Check bot latency\n/dido739-greet - Get a personalized greeting\n/dido739-weather [city] - Get current weather for a city\n/dido739-no - Get a random reason to say no\n/dido739-joke - Get a random joke\n/dido739-help - Show this help message\n/dido739-echo - Repeat a message\n/dido739-8ball - Ask the magic 8-ball a question" });
});
app.command("/dido739-echo", async ({ command, ack, respond }) => {
    await ack();
    const message = command.text.trim();
    await respond({ text: message });
});
app.command("/dido739-8ball", async ({ command, ack, respond }) => {
    await ack();
    const question = command.text.trim();
    const responses = [
        "It is certain.",
        "It is decidedly so.",
        "Without a doubt.",
        "Yes, definitely.",
        "You may rely on it.",
        "As I see it, yes.",
        "Most likely.",
        "Outlook good.",
        "Yes.",
        "Signs point to yes."
    ];
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];
    await respond({ text: `${question} ${randomResponse}` });
});
(async () => {
  await app.start();
  console.log("bot is running!");
})();