const { Client, GatewayIntentBits, EmbedBuilder } = require("discord.js");
const fs = require("fs");

// Discord bot
const bot = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

// TOKEN iz Render.com
const TOKEN = process.env.TOKEN;

// ADMIN uloga
const ADMIN_ROLE = "Boss";

// Lokacija sejva
const SAVE_FILE = "safeData.json";

// 🔹 Ako postoji safeData.json – učitaj ga
let serverSafe = {
    money: 1200000,
    mats: 3500,
    drugs: 120,
    firstAid: 25
};

if (fs.existsSync(SAVE_FILE)) {
    try {
        serverSafe = JSON.parse(fs.readFileSync(SAVE_FILE, "utf8"));
        console.log("✔ Učitan auto-save.");
    } catch (err) {
        console.log("Greška pri učitavanju save fajla:", err);
    }
}

// 🔹 Funkcija za auto-save
function saveSafe() {
    fs.writeFileSync(SAVE_FILE, JSON.stringify(serverSafe, null, 2));
}

// 🔹 Bot je startovao
bot.on("ready", () => {
    console.log(`Bot je pokrenut kao: ${bot.user.tag}`);
});

// 🔹 Komande
bot.on("messageCreate", msg => {
    if (msg.author.bot) return;

    const args = msg.content.trim().split(/ +/);
    const command = args[0].toLowerCase();

    // 📦 Embed – stanje sefa
    if (command === "!sef") {
        const embed = new EmbedBuilder()
            .setTitle("📦 STANJE SEFA")
            .setColor(0x3498db)
            .addFields(
                { name: "💰 Novac", value: `${serverSafe.money.toLocaleString()}$`, inline: false },
                { name: "🔧 Materijali", value: `${serverSafe.mats}`, inline: false },
                { name: "🌿 Droga", value: `${serverSafe.drugs}g`, inline: false },
                { name: "⛑️ Prva Pomoć", value: `${serverSafe.firstAid}`, inline: false }
            )
            .setTimestamp();

        msg.reply({ embeds: [embed] });
        return;
    }

    // 👮 Provera uloge
    const memberRoles = msg.member.roles.cache.map(r => r.name);
    if (!memberRoles.includes(ADMIN_ROLE)) {
        return msg.reply("❌ Nemaš dozvolu da menjaš sef.");
    }

    // 💰 Ostavljanje novca
    if (command === "!ostavinovac") {
        let amount = parseInt(args[1]);
        if (!amount || amount <= 0) return msg.reply("Unesi ispravan broj novca.");
        serverSafe.money += amount;
        saveSafe();
        msg.reply(`✅ Ostavljeno ${amount}$ u sefu. Trenutno: ${serverSafe.money}$`);
    }

    // 💰 Uzimanje novca
    else if (command === "!uzminovac") {
        let amount = parseInt(args[1]);
        if (!amount || amount <= 0) return msg.reply("Unesi ispravan broj novca.");
        if (amount > serverSafe.money) return msg.reply("❌ Nema toliko novca!");
        serverSafe.money -= amount;
        saveSafe();
        msg.reply(`✅ Uzeto ${amount}$ iz sefa. Trenutno: ${serverSafe.money}$`);
    }

    // 🔧 Ostavljanje materijala
    else if (command === "!ostavimats") {
        let amount = parseInt(args[1]);
        if (!amount || amount <= 0) return msg.reply("Unesi ispravan broj materijala.");
        serverSafe.mats += amount;
        saveSafe();
        msg.reply(`✅ Ostavljeno ${amount} materijala. Trenutno: ${serverSafe.mats}`);
    }

    // 🔧 Uzimanje materijala
    else if (command === "!uzmimats") {
        let amount = parseInt(args[1]);
        if (!amount || amount <= 0) return msg.reply("Unesi ispravan broj materijala.");
        if (amount > serverSafe.mats) return msg.reply("❌ Nema toliko materijala!");
        serverSafe.mats -= amount;
        saveSafe();
        msg.reply(`✅ Uzeto ${amount} materijala. Trenutno: ${serverSafe.mats}`);
    }

    // ⛑️ Ostavljanje pomoći
    else if (command === "!ostavipomoc") {
        let amount = parseInt(args[1]);
        if (!amount || amount <= 0) return msg.reply("Unesi ispravan broj prve pomoći.");
        serverSafe.firstAid += amount;
        saveSafe();
        msg.reply(`✅ Ostavljeno ${amount} prve pomoći. Trenutno: ${serverSafe.firstAid}`);
    }

    // ⛑️ Uzimanje pomoći
    else if (command === "!uzmipomoc") {
        let amount = parseInt(args[1]);
        if (!amount || amount <= 0) return msg.reply("Unesi ispravan broj prve pomoći.");
        if (amount > serverSafe.firstAid) return msg.reply("❌ Nema toliko prve pomoći!");
        serverSafe.firstAid -= amount;
        saveSafe();
        msg.reply(`✅ Uzeto ${amount} prve pomoći. Trenutno: ${serverSafe.firstAid}`);
    }

    // 🌿 Ostavljanje droge
    else if (command === "!ostavidrogu") {
        let amount = parseInt(args[1]);
        if (!amount || amount <= 0) return msg.reply("Unesi ispravan broj droge.");
        serverSafe.drugs += amount;
        saveSafe();
        msg.reply(`✅ Ostavljeno ${amount}g droge. Trenutno: ${serverSafe.drugs}g`);
    }

    // 🌿 Uzimanje droge
    else if (command === "!uzmidrogu") {
        let amount = parseInt(args[1]);
        if (!amount || amount <= 0) return msg.reply("Unesi ispravan broj droge.");
        if (amount > serverSafe.drugs) return msg.reply("❌ Nema toliko droge!");
        serverSafe.drugs -= amount;
        saveSafe();
        msg.reply(`✅ Uzeto ${amount}g droge. Trenutno: ${serverSafe.drugs}g`);
    }
});

bot.login(TOKEN);
