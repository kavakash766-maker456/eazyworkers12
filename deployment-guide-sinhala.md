# EazyWorkers - Complete VPS Deployment Guide (Sinhala)

මෙම මාර්ගෝපදේශය හරහා EazyWorkers වෙබ් අඩවිය Ubuntu VPS එකක සාර්ථකව host කරන ආකාරය පියවරෙන් පියවර පැහැදිලි කර ඇත. මෙය සම්පූර්ණයෙන්ම static වෙබ් අඩවියක් බැවින්, Nginx භාවිතා කර ඉතා පහසුවෙන් හා වේගවත්ව මෙය ධාවනය කළ හැක.

## පියවර 1: Ubuntu VPS එක සූදානම් කිරීම

ඔබගේ VPS එකට SSH හරහා ලොග් වන්න.
```bash
ssh root@ඔබගේ_VPS_IP_ලිපිනය
```

ඉන්පසු server එක update කරගන්න:
```bash
sudo apt update
sudo apt upgrade -y
```

## පියවර 2: Nginx Install කිරීම

අපගේ static files serve කිරීම සඳහා Nginx භාවිතා කරයි.
```bash
sudo apt install nginx -y
```
Nginx සාර්ථකව වැඩ කරනවාදැයි බැලීමට ඔබගේ IP address එක browser එකේ ගහල බලන්න.

## පියවර 3: Namecheap DNS හරහා Domain එක Connect කිරීම

1. Namecheap ගිණුමට ලොග් වී "Domain List" යන්න.
2. ඔබගේ domain එක (eazyworkers.com) ඉදිරියෙන් ඇති "Manage" click කරන්න.
3. "Advanced DNS" වලට යන්න.
4. අලුත් "A Record" එකක් සාදන්න:
   - Host: `@`
   - Value: `ඔබගේ_VPS_IP_ලිපිනය`
   - TTL: `Automatic`
5. තවත් "A Record" එකක් (හෝ CNAME) `www` සඳහා සාදන්න.

## පියවර 4: File Upload කිරීම

ඔබගේ local පරිගණකයේ ඇති EazyWorkers files, VPS එකට upload කිරීමට `scp` හෝ FileZilla (SFTP) භාවිතා කළ හැක.

වෙබ් අඩවියේ ලිපිගොනු දැමිය යුතු ස්ථානය:
```bash
sudo mkdir -p /var/www/eazyworkers.com/html
sudo chown -R $USER:$USER /var/www/eazyworkers.com/html
sudo chmod -R 755 /var/www/eazyworkers.com
```
දැන් files ටික `/var/www/eazyworkers.com/html` එක ඇතුලට upload කරන්න.

## පියවර 5: Nginx Configuration සැකසීම

අපගේ වෙබ් අඩවිය සඳහා අලුත් configuration file එකක් හදමු:
```bash
sudo nano /etc/nginx/sites-available/eazyworkers.com
```

පහත කේතය එයට paste කරන්න:
```nginx
server {
    listen 80;
    listen [::]:80;

    root /var/www/eazyworkers.com/html;
    index index.html;

    server_name eazyworkers.com www.eazyworkers.com;

    location / {
        try_files $uri $uri/ =404;
    }

    # Gzip Compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;

    # Caching
    location ~* \.(jpg|jpeg|png|gif|ico|css|js)$ {
        expires 30d;
        add_header Cache-Control "public, no-transform";
    }
}
```

Save කර exit වන්න (Ctrl+O, Enter, Ctrl+X).

දැන් එය enable කරන්න:
```bash
sudo ln -s /etc/nginx/sites-available/eazyworkers.com /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

## පියවර 6: SSL (Let's Encrypt) Setup කිරීම

නොමිලේ SSL සහතිකයක් ලබා ගැනීමට Certbot install කරමු:
```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d eazyworkers.com -d www.eazyworkers.com
```
උපදෙස් අනුගමනය කර HTTPS redirect enable කරන්න.

## පියවර 7: Cloudflare Setup (විකල්ප නමුත් නිර්දේශිතයි)

වේගය සහ ආරක්ෂාව වැඩි කිරීමට Cloudflare භාවිත කරන්න.
1. Cloudflare ගිණුමක් සාදා, Add Site හරහා eazyworkers.com ඇතුලත් කරන්න.
2. Namecheap හි Nameservers, Cloudflare ලබාදෙන Nameservers වලට වෙනස් කරන්න.
3. Cloudflare හි 'Speed' පටිත්තෙන් Auto Minify (HTML, CSS, JS) ක්‍රියාත්මක කරන්න.

## පියවර 8: Google Search Console & Bing Webmaster Setup

SEO සඳහා මෙය ඉතා වැදගත් වේ.
1. Google Search Console වෙත ගොස් domain එක verify කරන්න (DNS record එකක් මගින් හෝ HTML tag).
2. "Sitemaps" අංශයට ගොස් `https://eazyworkers.com/sitemap.xml` submit කරන්න.
3. Bing Webmaster Tools වෙතද ගොස් Search Console හරහා import කර sitemap එක submit කරන්න.

## පියවර 9: Adsterra මගින් මුදල් ඉපැයීම (Monetization)

1. Adsterra හි Publisher account එකක් සාදන්න.
2. "Add Website" click කර eazyworkers.com ඇතුලත් කරන්න.
3. Social Bar සහ Popunder Ad formats තෝරා අනුමැතිය ලබා ගන්න.
4. Adsterra ලබාදෙන කේතය (code snippets) ඔබගේ `index.html` සහ අනෙකුත් පිටුවල අදාල ස්ථානවල (placeholder ඇති තැන්වල) paste කරන්න.

ඔබගේ වෙබ් අඩවිය දැන් ලෝකයට විවෘතයි! ගූගල් හි rank වීම සඳහා අලුත් articles එකතු කරමින් SEO තවදුරටත් වර්ධනය කරන්න.
