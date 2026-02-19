
# 🎵 AfeDev Discord Bot

**Discord için gelişmiş moderasyon ve müzik botu**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Discord](https://img.shields.io/discord/YOUR_SERVER_ID?color=7289DA&label=Discord&logo=discord&logoColor=white)](https://discord.gg/zHD2gDA8)
[![YouTube](https://img.shields.io/badge/YouTube-@afeyim-red?logo=youtube)](https://youtube.com/@afeyim)

> **Created by AfeDev** - YouTube üzerinden müzik çalma, gelişmiş moderasyon, ticket sistemi ve daha fazlası!

## 📋 İçindekiler

- [Özellikler](#özellikler)
- [Kurulum](#kurulum)
- [Yapılandırma](#yapılandırma)
- [Komutlar](#komutlar)
- [Destek](#destek)
- [Lisans](#lisans)

## ✨ Özellikler

### 🎵 Müzik Sistemi
- ✅ YouTube'dan müzik çalma
- ✅ Müzik sırası yönetimi
- ✅ Şarkı atlama, duraklatma, devam ettirme
- ✅ Tekrar (loop) özelliği
- ✅ Şu an çalan şarkı bilgisi

### 🛡️ Moderasyon
- ✅ Ban, Kick, Timeout komutları
- ✅ Gelişmiş uyarı sistemi
- ✅ Anti-spam ve Anti-raid koruması
- ✅ Kanal kilitleme ve yönetimi
- ✅ Slowmode yönetimi

### 🎫 Ticket Sistemi
- ✅ Destek ticket oluşturma
- ✅ Ticket yönetimi ve claim
- ✅ Transcript kaydetme
- ✅ Kullanıcı ekleme/çıkarma

### 📊 Bilgi ve Yardım
- ✅ Detaylı `/help` komutu
- ✅ Sunucu ve kullanıcı bilgileri
- ✅ Bot istatistikleri
- ✅ Rol yönetimi

### 📝 Log Sistemi
- ✅ Mesaj logları (silme/düzenleme)
- ✅ Moderasyon logları
- ✅ Giriş/Çıkış logları
- ✅ Ses kanalı logları

## 🚀 Kurulum

### Gereksinimler

- Node.js v16.0.0 veya üzeri
- Git
- Discord Bot Token
- VSCode (önerilen) veya herhangi bir kod editörü

### 1. Discord Bot Oluşturma

1. [Discord Developer Portal](https://discord.com/developers/applications)'a gidin
2. "New Application" butonuna tıklayın
3. Bot'a bir isim verin
4. "Bot" sekmesine gidin ve "Add Bot" butonuna tıklayın
5. **Privileged Gateway Intents** bölümünden şunları aktif edin:
   - ✅ Presence Intent
   - ✅ Server Members Intent
   - ✅ Message Content Intent

### 2. Projeyi Klonlama

```bash
# Repository'yi klonlayın
git clone https://github.com/AfeDev/discord-bot.git
cd discord-bot

# Bağımlılıkları yükleyin
npm install
```

### 3. Yapılandırma

#### Environment Variables (.env)

Proje klasöründe `.env` dosyası oluşturun:

```env
DISCORD_TOKEN=BURAYA_BOT_TOKENINIZI_YAPIŞTIRIN
```

#### config.json Düzenleme

```json
{
  "botName": "AfeDev Bot",
  "botVersion": "1.0.0",
  "defaultPrefix": "/",
  "embedColor": "#5865F2",
  "owners": ["BURAYA_DISCORD_ID_NİZİ_EKLEYIN"],
  "supportServer": "https://discord.gg/zHD2gDA8"
}
```

**Discord ID Alma:**
1. Discord ayarlarından "Gelişmiş" > "Geliştirici Modu"nu açın
2. Kendi profilinize sağ tıklayın
3. "Kullanıcı ID'sini Kopyala" seçeneğini kullanın

### 4. Bot'u Davet Etme

1. Developer Portal'da "OAuth2" > "URL Generator" sekmesine gidin
2. **Scopes:** `bot` ve `applications.commands`
3. **Bot Permissions:** `Administrator`
4. Oluşan URL ile bot'u sunucunuza davet edin

### 5. Botu Çalıştırma

```bash
# VSCode Terminal veya herhangi bir terminal'de:
node index.js

# Başarılı çıktı:
# 🚀 Bot hazır! AfeDev Bot#1234 olarak giriş yapıldı
# 📊 Toplam XX komut yüklendi
```

## 📜 Komutlar

### 🆘 Yardım

| Komut | Açıklama |
|-------|----------|
| `/help` | Tüm komutları ve kategorileri gösterir |
| `/help kategori:music` | Müzik komutlarını gösterir |
| `/help kategori:moderation` | Moderasyon komutlarını gösterir |

### 🎵 Müzik Komutları

| Komut | Açıklama | Kullanım |
|-------|----------|----------|
| `/play` | YouTube'dan müzik çalar | `/play url:<YouTube_URL>` |
| `/stop` | Müziği durdurur | `/stop` |
| `/skip` | Şarkıyı atlar | `/skip` |
| `/pause` | Müziği duraklatır | `/pause` |
| `/resume` | Müziği devam ettirir | `/resume` |
| `/queue` | Müzik sırasını gösterir | `/queue` |
| `/nowplaying` | Şu an çalan şarkıyı gösterir | `/nowplaying` |
| `/loop` | Tekrarı açar/kapatır | `/loop` |

### 🛡️ Moderasyon Komutları

| Komut | Açıklama | Kullanım |
|-------|----------|----------|
| `/ban` | Kullanıcıyı banlar | `/ban user:<@user> reason:<sebep>` |
| `/kick` | Kullanıcıyı atar | `/kick user:<@user> reason:<sebep>` |
| `/timeout` | Kullanıcıyı susturur | `/timeout user:<@user> duration:<süre>` |
| `/warn` | Kullanıcıyı uyarır | `/warn user:<@user> reason:<sebep>` |
| `/clearwarns` | Uyarıları temizler | `/clearwarns user:<@user>` |
| `/warnings` | Uyarıları gösterir | `/warnings user:<@user>` |

Tüm komutlar için `/help` komutunu kullanın!

## 🛠️ VSCode ile Geliştirme

### Önerilen Eklentiler

- **ESLint** - Kod kalitesi için
- **Prettier** - Kod formatlama için
- **Discord.js Snippets** - Hızlı kod yazmak için

### Debug Yapılandırması

`.vscode/launch.json` oluşturun:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Launch Bot",
      "program": "${workspaceFolder}/index.js",
      "envFile": "${workspaceFolder}/.env"
    }
  ]
}
```

## 🆘 Destek

- **Discord Sunucusu:** [https://discord.gg/zHD2gDA8](https://discord.gg/zHD2gDA8)
- **Kurulum Videosu:** [@afeyim](https://youtube.com/@afeyim) YouTube kanalında
- **GitHub Issues:** [Sorun bildirin](https://github.com/AfeDev/discord-bot/issues)

## 🔧 Sorun Giderme

### Bot Çevrimdışı
```bash
✅ .env dosyasında DISCORD_TOKEN'ı kontrol edin
✅ Developer Portal'da Intents'lerin açık olduğunu kontrol edin
✅ npm install komutunu çalıştırın
```

### Müzik Çalmıyor
```bash
✅ Ses kanalına girdiğinizden emin olun
✅ YouTube URL'sinin geçerli olduğunu kontrol edin
✅ Bot'un ses yetkilerini kontrol edin
```

### Komutlar Görünmüyor
```bash
✅ Bot'u sunucudan çıkarıp tekrar davet edin
✅ Discord'u yeniden başlatın
✅ 5-10 dakika bekleyin
```

## 📝 Lisans

Bu proje [MIT lisansı](LICENSE) altında lisanslanmıştır.

```
Copyright (c) 2024 AfeDev

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software")...
```

## 👨‍💻 Geliştirici

**AfeDev**
- YouTube: [@afeyim](https://youtube.com/@afeyim)
- Discord: [Destek Sunucusu](https://discord.gg/zHD2gDA8)
- GitHub: [AfeDev](https://github.com/AfeDev)

## 🙏 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add amazing feature'`)
4. Branch'inizi push edin (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

---

**© 2024 AfeDev - Tüm hakları saklıdır**

⭐ Projeyi beğendiyseniz yıldız vermeyi unutmayın!
