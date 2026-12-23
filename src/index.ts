import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const slackBotToken = process.env.SLACK_BOT_TOKEN;
const slackSigningSecret = process.env.SLACK_SIGNING_SECRET;
const channelId = process.env.CHANNEL_ID;

if (!slackBotToken || !slackSigningSecret || !channelId) {
    throw new Error(
        "Missing required environment variables: SLACK_BOT_TOKEN, SLACK_SIGNING_SECRET, CHANNEL_ID",
    );
}

const port = process.env.PORT ? Number(process.env.PORT) : 3000;

if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`Invalid PORT: ${process.env.PORT}`);
}

const app = new App ({
    token: slackBotToken,
    signingSecret: slackSigningSecret,
});

app.event("member_joined_channel", async ({ event, say }) => {
    if (event.channel === channelId) {
        await say(`Knock knock! Who's there? <@${event.user}>'s here!`);
    }
});

(async () => {
    try {
        await app.start(port);
        app.logger.info("!!! Slack bot is currently running");
    } catch (error) {
        app.logger.error("Failed to start Slack bot", error);
        process.exitCode = 1;
    }
})();
