const { default: makeWASocket, useMultiFileAuthState, DisconnectReason } = require('@whiskeysockets/baileys')
const pino = require('pino')

// ====== OLD KING SINETH BBH BOT V5 ======

const BOT_NUMBER = "const { default: makeWASocket, useMultiFileAuthState, DisconnectReason } = require('@whiskeysockets/baileys')
const pino = require('pino')

// ====== OLD KING SINETH BBH BOT V5 ======

const BOT_NUMBER = "94759621468"
const OWNER_NAME = "OLD KING SINETH"
const BOT_NAME = "OLD KING SINETH BBH BOT V5"

async function start() {
    const { state, saveCreds } = await useMultiFileAuthState('session')
    const sock = makeWASocket({
        logger: pino({ level: 'silent' }),
        auth: state,
        printQRInTerminal: false,
        browser: ["OLD KING SINETH", "Chrome", "1.0"]
    })

    sock.ev.on('creds.update', saveCreds)

    // ===== PAIRING CODE =====
    if (!sock.authState.creds.registered) {
        setTimeout(async () => {
            try {
                const code = await sock.requestPairingCode(BOT_NUMBER)
                console.log("======== PAIRING CODE ========")
                console.log("CODE: " + code)
                console.log("==============================")
            } catch(e) { console.log("Pairing Error: " + e) }
        }, 3000)
    }

    sock.ev.on('connection.update', (update) => {
        const { connection, lastDisconnect } = update
        if (connection === 'open') console.log("✅ BOT CONNECTED! " + BOT_NAME)
        if (connection === 'close') {
            console.log("Reconnecting...")
            start()
        }
    })

    sock.ev.on('messages.upsert', async ({ messages }) => {
        const msg = messages[0]
        if (!msg.message || msg.key.fromMe) return
        const text = (msg.message.conversation || msg.message.extendedTextMessage?.text || "").trim()
        const from = msg.key.remoteJid
        const pushName = msg.pushName || "Friend"

        // ===== MENU =====
        if (text === '.menu' || text === '.help' || text === 'menu') {
            await sock.sendMessage(from, { text:
`┏━━━━━━━━━━━━━━━━━━━━┓
  ✨ *${BOT_NAME} 👑* ✨
┗━━━━━━━━━━━━━━━━━━━━┛
  👋 *Hey ${pushName}!*

┌─ 📂 *CATEGORIES* ───┐
│ ➊ *Owner Panel* 👑 - 1
│ ➋ *Main Panel* 🛠️ - 2
│ ➌ *Downloads* 📥 - 3
│ ➍ *Group Tools* 👥 - 4
│ ➎ *Fun Panel* 😂 - 5
└──────────────────────┘

> *Type Number To Open Panel*
> *${OWNER_NAME} ☬*` })
        }

        // ===== PANELS =====
        if (text === '1') await sock.sendMessage(from, { text: `✨ *OWNER PANEL V5 👑* ✨\n\n│ ◦ .alive\n│ ◦ .ping\n│ ◦ .owner\n│ ◦ .menu` })
        if (text === '2') await sock.sendMessage(from, { text: `✨ *MAIN PANEL V5 🛠️* ✨\n\n│ ◦ .menu\n│ ◦ .ping\n│ ◦ .alive\n│ ◦ .owner` })
        if (text === '3') await sock.sendMessage(from, { text: `✨ *DOWNLOAD PANEL V5 📥* ✨\n\n│ ◦ .song <name>\n│ ◦ .video <name>\n│ ◦ .fb <link>\n│ ◦ .ig <link>\n│ ◦ .tt <link>` })
        if (text === '4') await sock.sendMessage(from, { text: `✨ *GROUP PANEL V5 👥* ✨\n\n│ ◦ .tagall\n│ ◦ .kick @user\n│ ◦ .add 94xx\n│ ◦ .promote @user\n│ ◦ .demote @user` })
        if (text === '5') await sock.sendMessage(from, { text: `✨ *FUN PANEL V5 😂* ✨\n\n│ ◦ .joke\n│ ◦ .quote\n│ ◦ .love` })

        // ===== COMMANDS =====
        if (text === '.ping') await sock.sendMessage(from, { text: `pong! 🏓\nSpeed: Fast ⚡\n*${BOT_NAME}* Online!` })
        if (text === '.alive') await sock.sendMessage(from, { text: `👑 *${BOT_NAME} Alive!*\n\n> Owner: ${OWNER_NAME}\n> Status: Online ✅\n> Version: V5 💋🖤` })
        if (text === '.owner') await sock.sendMessage(from, { text: `👑 *OWNER INFO*\n\nName: ${OWNER_NAME}\nBot: ${BOT_NAME}\n\n> Don't Spam ❌` })
        if (text === '.joke') await sock.sendMessage(from, { text: `😂 Joke: Bot කෙනෙක් වුණාට මමත් Single 😭` })
        if (text === '.quote') await sock.sendMessage(from, { text: `✨ "King කෙනෙක් කවදාවත් පරාද වෙන්නේ නෑ, ඌ ඉගෙන ගන්නවා විතරයි 👑"` })
        if (text === '.love') await sock.sendMessage(from, { text: `❤️ ඔයාගේ Crush ගේ නම දන්නවද? 😏` })
    })
}
start()"
const OWNER_NAME = "OLD KING SINETH"
const BOT_NAME = "OLD KING SINETH BBH BOT V5"

async function start() {
    const { state, saveCreds } = await useMultiFileAuthState('session')
    const sock = makeWASocket({
        logger: pino({ level: 'silent' }),
        auth: state,
        printQRInTerminal: false,
        browser: ["OLD KING SINETH", "Chrome", "1.0"]
    })

    sock.ev.on('creds.update', saveCreds)

    // ===== PAIRING CODE =====
    if (!sock.authState.creds.registered) {
        setTimeout(async () => {
            try {
                const code = await sock.requestPairingCode(BOT_NUMBER)
                console.log("======== PAIRING CODE ========")
                console.log("CODE: " + code)
                console.log("==============================")
            } catch(e) { console.log("Pairing Error: " + e) }
        }, 3000)
    }

    sock.ev.on('connection.update', (update) => {
        const { connection, lastDisconnect } = update
        if (connection === 'open') console.log("✅ BOT CONNECTED! " + BOT_NAME)
        if (connection === 'close') {
            console.log("Reconnecting...")
            start()
        }
    })

    sock.ev.on('messages.upsert', async ({ messages }) => {
        const msg = messages[0]
        if (!msg.message || msg.key.fromMe) return
        const text = (msg.message.conversation || msg.message.extendedTextMessage?.text || "").trim()
        const from = msg.key.remoteJid
        const pushName = msg.pushName || "Friend"

        // ===== MENU =====
        if (text === '.menu' || text === '.help' || text === 'menu') {
            await sock.sendMessage(from, { text:
`┏━━━━━━━━━━━━━━━━━━━━┓
  ✨ *${BOT_NAME} 👑* ✨
┗━━━━━━━━━━━━━━━━━━━━┛
  👋 *Hey ${pushName}!*

┌─ 📂 *CATEGORIES* ───┐
│ ➊ *Owner Panel* 👑 - 1
│ ➋ *Main Panel* 🛠️ - 2
│ ➌ *Downloads* 📥 - 3
│ ➍ *Group Tools* 👥 - 4
│ ➎ *Fun Panel* 😂 - 5
└──────────────────────┘

> *Type Number To Open Panel*
> *${OWNER_NAME} ☬*` })
        }

        // ===== PANELS =====
        if (text === '1') await sock.sendMessage(from, { text: `✨ *OWNER PANEL V5 👑* ✨\n\n│ ◦ .alive\n│ ◦ .ping\n│ ◦ .owner\n│ ◦ .menu` })
        if (text === '2') await sock.sendMessage(from, { text: `✨ *MAIN PANEL V5 🛠️* ✨\n\n│ ◦ .menu\n│ ◦ .ping\n│ ◦ .alive\n│ ◦ .owner` })
        if (text === '3') await sock.sendMessage(from, { text: `✨ *DOWNLOAD PANEL V5 📥* ✨\n\n│ ◦ .song <name>\n│ ◦ .video <name>\n│ ◦ .fb <link>\n│ ◦ .ig <link>\n│ ◦ .tt <link>` })
        if (text === '4') await sock.sendMessage(from, { text: `✨ *GROUP PANEL V5 👥* ✨\n\n│ ◦ .tagall\n│ ◦ .kick @user\n│ ◦ .add 94xx\n│ ◦ .promote @user\n│ ◦ .demote @user` })
        if (text === '5') await sock.sendMessage(from, { text: `✨ *FUN PANEL V5 😂* ✨\n\n│ ◦ .joke\n│ ◦ .quote\n│ ◦ .love` })

        // ===== COMMANDS =====
        if (text === '.ping') await sock.sendMessage(from, { text: `pong! 🏓\nSpeed: Fast ⚡\n*${BOT_NAME}* Online!` })
        if (text === '.alive') await sock.sendMessage(from, { text: `👑 *${BOT_NAME} Alive!*\n\n> Owner: ${OWNER_NAME}\n> Status: Online ✅\n> Version: V5 💋🖤` })
        if (text === '.owner') await sock.sendMessage(from, { text: `👑 *OWNER INFO*\n\nName: ${OWNER_NAME}\nBot: ${BOT_NAME}\n\n> Don't Spam ❌` })
        if (text === '.joke') await sock.sendMessage(from, { text: `😂 Joke: Bot කෙනෙක් වුණාට මමත් Single 😭` })
        if (text === '.quote') await sock.sendMessage(from, { text: `✨ "King කෙනෙක් කවදාවත් පරාද වෙන්නේ නෑ, ඌ ඉගෙන ගන්නවා විතරයි 👑"` })
        if (text === '.love') await sock.sendMessage(from, { text: `❤️ ඔයාගේ Crush ගේ නම දන්නවද? 😏` })
    })
}
start()
