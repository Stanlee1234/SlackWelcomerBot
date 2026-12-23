import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Knock knock! Who's there? <@${event.user}>'s here! :yay:`);
        }
    });

    app.message(/^(thanks chilly|thx chilly|ty chilly|w chilly).*/i, async ({ say }) => {
        await say(`:yay-love:`);
    });

    app.message('supercalifragilisticexpialidocious', async ({ message, say }) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
            await say(`:gold-paper-guy:`);
        }
    });

    app.message(/\bbruh\b/i, async ({ message, client, logger }) => {
        if (message.subtype !== undefined) return;

        try {
            await client.reactions.add({
                channel: message.channel,
                timestamp: message.ts,
                name: 'wave',
            });
        } catch (error) {
            logger.error('Failed to add reaction:', error);
        }
    });

    await app.start(process.env.PORT || 3000);
    app.logger.info('!!! Slack bot is currently running');
})();
