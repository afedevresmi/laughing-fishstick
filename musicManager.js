
const { createAudioPlayer, createAudioResource, joinVoiceChannel, AudioPlayerStatus } = require('@discordjs/voice');

class MusicManager {
    constructor() {
        this.queues = new Map();
    }

    getQueue(guildId) {
        if (!this.queues.has(guildId)) {
            this.queues.set(guildId, {
                songs: [],
                player: createAudioPlayer(),
                connection: null,
                volume: 1.0,
                loop: false,
                isPlaying: false
            });
        }
        return this.queues.get(guildId);
    }

    deleteQueue(guildId) {
        const queue = this.queues.get(guildId);
        if (queue?.connection) {
            queue.connection.destroy();
        }
        this.queues.delete(guildId);
    }
}

module.exports = new MusicManager();
