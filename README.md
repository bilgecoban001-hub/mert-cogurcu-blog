# Mert Çöğürcü Blog: Yönetim paneline hazırlık

## Durum
Bu paket Pages CMS + GitHub Pages için hazırlanmış bir başlangıç projesidir. **Henüz internete yayımlanmadı.**
Mevcut yedi HTML yazısı, tasarım ve Disqus kimlikleri korunmuştur.

## Bir defalık kurulum
1. Bu klasörün içeriğini GitHub üzerinde yeni bir depoya yükleyin (kök dizine).
2. Depoda `main` dalını kullanın. GitHub Settings > Pages > Build and deployment > Source: **GitHub Actions** seçin.
3. Pages CMS (https://pagescms.org/) üzerinde GitHub ile giriş yapıp depoyu seçin. Yazı sahibine uygun depo erişimi verin.
4. Her kayıtta GitHub Actions siteyi yeniden üretir. Pages dağıtımı tamamlanınca yeni yazı görünür.
5. `hero.png`, `notebook.png`, `author.png` ve `blog1.png`, `blog2.png`, `blog3.png`, `blog6.png`, `blog7.png` fotoğraflarını eski site klasöründen depoya yükleyin. Bu dosyalar bize gönderilmediği için pakette yoktur.

## Yeni yazı
Pages CMS > Blog Yazıları > Yeni: başlık, yayın tarihi, kapak, kategori ve yazı metni girin. Önce `Yayında` kapalı tutarak taslak kaydedin. Hazır olunca açıp kaydedin. Yeni yazı ana sayfanın başına gelir ve SON YAZIYA GİT bağlantısı değişir.

## Teknik notlar
- `posts/*.md` yeni yazıların kaynağıdır. Eski yazılar `blog1.html` ... `blog7.html` olarak korunmuştur.
- Eski yazıların gerçek yayın tarihleri bilinmediğinden `legacy.json` içindeki 1..7 sırası korunmuştur. Yeni yazılar eski yazıların üzerinde, kendi tarihleriyle sıralanır.
- Yeni yazının URL'si `yazi-DOSYA-ADI.html` biçimindedir; Disqus kimliği aynı dosya adına dayanır. Yayımladıktan sonra dosya adını değiştirmeyin.
- Fotoğraf yolu `media/...` olarak kaydedilir; eksik fotoğraf yüklemeleri kartlarda kırık görsel oluşturur.
- `build.py` yeni Markdown yazıları HTML'e çevirir, `bloglar.js` listesini yeniden üretir. Siteyi yerel olarak denemek için `pip install -r requirements.txt` ve `python build.py` gerekir. `_site/index.html` çıktıdır.
- Yeni yazılarda ortak makale şablonu kullanılır. Eski yazıların özel kutu stilleri ve metinleri değişmez.
- Pages CMS düzenleme yetkisi GitHub depo erişimine bağlıdır; site ziyaretçileri bu panele erişemez.
- Disqus, internet üzerindeki gerçek site adresinde ayrıca test edilmelidir.
