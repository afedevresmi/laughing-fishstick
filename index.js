/**
 * AfeDev Discord Bot
 * Created by AfeDev
 * GitHub: https://github.com/afeyimmm
 * YouTube: @afeyim
 * Discord: https://discord.gg/zHD2gDA8
 */

require('dotenv').config();
const { Client, GatewayIntentBits, Collection, REST, Routes } = require('discord.js');
const fs = require('fs');
const path = require('path');
const chalk = require('chalk');
const figlet = require('figlet'); // 📦 npm install chalk figlet

// 🚀 Discord Client oluştur
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildModeration,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildPresences,
        GatewayIntentBits.GuildMessageReactions,
        GatewayIntentBits.GuildVoiceStates,
    ]
});

client.commands = new Collection();

// 🔹 Commands klasöründen komutları yükle
const commandsPath = path.join(__dirname, 'commands');

function getAllCommandFiles(dirPath, arrayOfFiles = []) {
    const files = fs.readdirSync(dirPath);
    for (const file of files) {
        const filePath = path.join(dirPath, file);
        if (fs.statSync(filePath).isDirectory()) {
            getAllCommandFiles(filePath, arrayOfFiles);
        } else if (file.endsWith('.js')) {
            arrayOfFiles.push(filePath);
        }
    }
    return arrayOfFiles;
}

const commandFiles = getAllCommandFiles(commandsPath);

for (const file of commandFiles) {
    const command = require(file);
    if ('data' in command && 'execute' in command) {
        client.commands.set(command.data.name, command);
        console.log(chalk.green(`✅ Komut yüklendi: ${command.data.name}`));
    } else {
        console.log(chalk.yellow(`⚠️ ${file} geçerli bir komut dosyası değil!`));
    }
}

// 🔹 Bot hazır olduğunda
client.once('ready', async () => {
    console.clear();

    // 🎨 ASCII Logo
    console.log(chalk.cyan(figlet.textSync('AfeDev', { font: 'ANSI Shadow' })));

    // 🧩 Bilgi Paneli
    console.log(chalk.hex('#5865F2')('══════════════════════════════════════════════'));
    console.log(chalk.cyanBright(`🤖 ${chalk.bold('Bot Adı:')} ${client.user.tag}`));
    console.log(chalk.green(`📊 ${chalk.bold('Komut Sayısı:')} ${client.commands.size}`));
    console.log(chalk.yellow(`🌐 ${chalk.bold('Durum:')} Bot aktif ve çalışıyor!`));
    console.log(chalk.magenta(`📺 YouTube: @afeyim`));
    console.log(chalk.blue(`💻 GitHub: https://github.com/afeyimmm`));
    console.log(chalk.hex('#5865F2')('══════════════════════════════════════════════\n'));
    console.log(chalk.whiteBright('🔄 Slash komutları Discord API’ye kaydediliyor...\n'));

    const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);

    try {
        await rest.put(
            Routes.applicationGuildCommands(client.user.id, process.env.GUILD_ID),
            { body: client.commands.map(cmd => cmd.data.toJSON()) }
        );

        console.log(chalk.greenBright(`✅ ${client.commands.size} komut başarıyla Discord’a yüklendi!`));
    } catch (error) {
        console.error(chalk.red('❌ Komut yükleme hatası:'), error);
    }
});

// 🔹 Slash komutlarını çalıştır
client.on('interactionCreate', async interaction => {
    if (!interaction.isChatInputCommand()) return;

    const command = client.commands.get(interaction.commandName);
    if (!command) return;

    try {
        await command.execute(interaction);
    } catch (error) {
        console.error(chalk.red(`❌ Komut hatası [${interaction.commandName}]:`), error);
        await interaction.reply({ content: '❌ Komut çalıştırılırken bir hata oluştu!', ephemeral: true });
    }
});

// 🔹 Botu başlat
client.login(process.env.DISCORD_TOKEN).catch(err => {
    console.error(chalk.red('❌ Bot giriş hatası:'), err.message);
});
