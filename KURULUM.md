
# 📦 AfeDev Discord Bot - Detaylı Kurulum Rehberi

**Created by AfeDev** | [YouTube: @afeyim](https://youtube.com/@afeyim) | [Discord](https://discord.gg/zHD2gDA8)

## 🎯 GitHub ve VSCode ile Kurulum

### Gereksinimler

- **Node.js** v16.0.0 veya üzeri ([İndir](https://nodejs.org))
- **Git** ([İndir](https://git-scm.com))
- **VSCode** ([İndir](https://code.visualstudio.com)) (önerilen)
- Discord Bot Token

---

## 🚀 Adım Adım Kurulum

### 1. Discord Developer Portal Ayarları

#### Bot Oluşturma
```bash
1. https://discord.com/developers/applications adresine git
2. "New Application" butonuna tıkla
3. Uygulamaya bir isim ver (örn: AfeDev Bot)
4. "Create" butonuna tıkla
```

#### Bot Token Alma
```bash
1. Sol menüden "Bot" sekmesine tıkla
2. "Reset Token" butonuna tıkla
3. Çıkan uyarıyı onayla
4. Token'ı KOPYALA (ÖNEMLİ: Bir daha göremezsin!)
```

#### Intent Ayarları
```
Privileged Gateway Intents bölümünde AÇ:
✅ Presence Intent
✅ Server Members Intent  
✅ Message Content Intent
```

### 2. Projeyi GitHub'dan Klonlama

#### Terminal/CMD'de:
```bash
# Repository'yi klonla
git clone https://github.com/AfeDev/discord-bot.git

# Proje klasörüne gir
cd discord-bot

# Bağımlılıkları yükle
npm install
```

### 3. VSCode ile Açma

```bash
# Terminal'de proje klasöründeyken:
code .

# Veya VSCode'da:
File > Open Folder > discord-bot klasörünü seç
```

### 4. Environment Variables (.env) Ayarlama

#### .env Dosyası Oluşturma

1. Proje klasöründe `.env` dosyası oluştur
2. Aşağıdaki içeriği yapıştır:

```env
DISCORD_TOKEN=BURAYA_BOT_TOKENINI_YAPIŞTIR
```

**Örnek:**
```env
DISCORD_TOKEN=MT*****************************************************
```

### 5. Config.json Düzenleme

`config.json` dosyasını aç ve düzenle:

```json
{
  "botName": "AfeDev Bot",
  "botVersion": "1.0.0",
  "defaultPrefix": "/",
  "embedColor": "#5865F2",
  "owners": ["BURAYA_DISCORD_ID_NİZİ_YAPIN"],
  "supportServer": "https://discord.gg/zHD2gDA8",
  "developer": "AfeDev",
  "github": "https://github.com/AfeDev",
  "youtube": "@afeyim"
}
```

#### Discord ID Alma:
```bash
1. Discord ayarlarından "Gelişmiş" > "Geliştirici Modu"nu aç
2. Kendi profiline sağ tıkla
3. "Kullanıcı ID'sini Kopyala" seçeneğine tıkla
4. Bu ID'yi config.json'daki "owners" dizisine yapıştır
```

### 6. Bot'u Sunucuya Davet Etme

#### OAuth2 URL Oluşturma
```bash
1. Developer Portal'da "OAuth2" > "URL Generator" sekmesine git

2. SCOPES seç:
   ✅ bot
   ✅ applications.commands

3. BOT PERMISSIONS seç:
   ✅ Administrator
   
4. Alttaki URL'yi KOPYALA
5. Tarayıcıya yapıştır
6. Sunucunu seç ve "Authorize" butonuna tıkla
```

### 7. Botu Çalıştırma

#### VSCode Terminal'de:
```bash
# Node.js ile başlat
node index.js

# Başarılı çıktı:
═══════════════════════════════════════
  🤖 AfeDev Discord Bot
═══════════════════════════════════════
🚀 Bot hazır! AfeDev Bot#1234 olarak giriş yapıldı
📊 Toplam 80+ komut yüklendi
💻 GitHub: https://github.com/AfeDev
📺 YouTube: @afeyim
💬 Discord: https://discord.gg/zHD2gDA8
═══════════════════════════════════════
```

#### VSCode Debug Modu (Önerilen):

1. `.vscode/launch.json` dosyası oluştur:
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "AfeDev Bot",
      "program": "${workspaceFolder}/index.js",
      "envFile": "${workspaceFolder}/.env"
    }
  ]
}
```

2. VSCode'da `F5` tuşuna bas veya Debug panelinden başlat

### 8. İlk Test

#### Discord'da:
```bash
1. Bir ses kanalına gir
2. /help komutunu kullan
3. /play url:https://youtube.com/watch?v=... komutuyla müzik çal
```

---

## 🔧 VSCode Önerilen Eklentiler

### Zorunlu
```bash
1. ESLint - Kod kalitesi kontrolü
2. Prettier - Kod formatlama
```

### Önerilen
```bash
3. Discord.js Snippets - Hızlı kod yazma
4. GitLens - Git geçmişi görüntüleme
5. Error Lens - Hataları satır içinde gösterme
```

#### Eklenti Kurulumu:
```
VSCode'da: Extensions (Ctrl+Shift+X) > Ara > Install
```

---

## 🐛 Sorun Giderme

### Bot Çevrimdışı Görünüyor
```bash
✅ .env dosyasında DISCORD_TOKEN'ı kontrol et
✅ Token'ın doğru kopyalandığından emin ol
✅ Developer Portal'da bot'un aktif olduğunu kontrol et
✅ Intents'lerin AÇIK olduğunu kontrol et
```

### Müzik Çalmıyor
```bash
✅ Ses kanalına GİRDİĞİNDEN emin ol
✅ YouTube URL'sinin GEÇERLİ olduğunu kontrol et
✅ Bot'un ses yetkilerini kontrol et
✅ npm install komutunu tekrar çalıştır
```

### Module Not Found Hatası
```bash
# Terminal'de:
npm install

# Veya belirli bir modül için:
npm install ytdl-core @discordjs/voice
```

### Slash Komutları Görünmüyor
```bash
✅ Bot'u sunucudan ÇIKAR ve tekrar DAVET et
✅ Discord'u YENİDEN BAŞLAT
✅ 5-10 dakika BEKLE (Discord komutları yüklemesi zaman alabilir)
✅ Bot'un APPLICATION.COMMANDS yetkisi olduğunu kontrol et
```

### VSCode'da .env Dosyası Okunmuyor
```bash
# .env dosyasını kontrol et:
1. Dosya adının TAM OLARAK ".env" olduğundan emin ol
2. .env.example değil, .env olmalı
3. launch.json'da envFile yolunu kontrol et
```

---

## 📞 Destek ve Kaynaklar

### Yardım Al
- **Discord Sunucusu:** https://discord.gg/zHD2gDA8
- **GitHub Issues:** https://github.com/AfeDev/discord-bot/issues

### Video Kurulum
- **YouTube:** [@afeyim](https://youtube.com/@afeyim) kanalında detaylı video kurulum

### Dokümantasyon
- **Discord.js Guide:** https://discordjs.guide/
- **Discord Developer Docs:** https://discord.com/developers/docs

---

## 🎉 Kurulum Tamamlandı!

Artık botunuz çalışıyor! Komutları görmek için:

```
/help
```

**Bol şans! 🚀**

---

**© 2024 AfeDev - Tüm hakları saklıdır**

*Bu bot AfeDev tarafından geliştirilmiştir. YouTube: @afeyim | Discord: https://discord.gg/zHD2gDA8*
