# Dusk · An offline countdown for OBS Studio

Design a countdown and download one HTML file. Drop it into OBS as a local Browser Source. Once you have the file, the timer works offline.

[Try Dusk in your browser](https://ahmetyxx.github.io/dusk-timer-obs/) · [Download the editor](https://github.com/ahmetyxx/dusk-timer-obs/archive/refs/heads/main.zip) · [Türkçe kurulum](#türkçe-kurulum)

![Dusk editor with a five-minute timer above a sunset](preview.webp)

## From a blank scene to a countdown

1. Download and extract the ZIP, then open `index.html` in your usual desktop browser.
2. Set a channel name, the opening and closing messages, and a duration between one second and 99 minutes 59 seconds. Pick a palette or check **Transparent background** if you have your own footage.
3. Click **Download timer**. Move `dusk-countdown.html` to a folder you plan to keep.
4. In OBS Studio, add a **Browser** source. Enable **Local file** and select that download. Set 1920 × 1080 for landscape or 1080 × 1920 for portrait. The same file works in both.
5. In Duration mode, enable **Refresh browser when scene becomes active** to restart on return. The final message stays on screen until the source is refreshed.

**One show, two layouts.** For a shared start time, choose **Go live at** and a time in the next 24 hours. The editor shows your local time zone. Use the same downloaded file in a vertical and a landscape scene. Refreshing either one keeps the original deadline. For separate computers, keep their clocks synchronized. Only the countdown is shared. Dusk cannot start a broadcast.

The preview starts over when you edit it. To change a saved timer, download a fresh copy and reselect it in OBS. This tool is silent and does not control OBS or switch scenes. It has no external dependencies, network requests or analytics.

## Türkçe kurulum

ZIP dosyasını çıkar, `index.html` dosyasını aç ve sağ üstten **Türkçe** seç. Kanalını, başlığını, süreyi ve bitiş yazısını düzenle. **Sayacı indir** düğmesi tek bir HTML dosyası oluşturur.

OBS’de **Kaynaklar → Ekle → Tarayıcı** yolunu izle. **Yerel dosya** seçeneğini açıp indirdiğin `dusk-countdown.html` dosyasını seç. Yatay yayın için 1920 × 1080, dikey yayın için 1080 × 1920 kullan. Sahneye her döndüğünde sayacın yeniden başlaması için tarayıcının sahne etkinleştirildiğinde yenilenmesini aç.

Birden çok sahne kullanıyorsan **Yayın saati** seçeneğiyle önümüzdeki 24 saat içinde bir başlangıç saati belirle. Aynı dosyayı dikey ve yatay sahnelere ekle. Sahneyi değiştirsen de geri sayım aynı anda biter. Bu seçenek yayını kendiliğinden başlatmaz.

## Custom stream screens

Dusk is free for personal and monetized streams. You can change the text, colors and timing in the editor without placing an order.

For the separate mountain design shown below, [view my Afterglow package on Fiverr](https://www.fiverr.com/ahmetcanik699/create-three-animated-obs-stream-screens-with-a-custom-countdown). The **$20 USD** set includes three animated 1920 × 1080 scenes with your channel name, colors and countdown. It covers Starting Soon, Be Right Back and Stream Ended. The delivery window is three days with one revision.

![A separate example of the mountain theme in three palettes](mountains.webp)

For a different layout, [describe the design you have in mind](https://github.com/ahmetyxx/dusk-timer-obs/issues/new?template=design-request.md). A single personalized screen starts at **$10 USD**. Issues are public, so leave out contact details, payment information and private files. For a Fiverr order, keep the entire conversation on Fiverr.

## Implementation and checks

The editor creates a local HTML document with embedded SVG, CSS and JavaScript. It uses a monotonic clock for elapsed time. Display text is inserted as plain text, and the preview runs inside a sandboxed frame. The code and demo art were developed with AI assistance. The editor was checked in Chromium and WebKit, with additional offline export and playback checks in Chromium.

You can use the downloaded timers in your own broadcasts and recorded videos. The custom example image is a portfolio sample.
