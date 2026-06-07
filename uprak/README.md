ini tugas uprak Fahri Alifian XIPPLG2 absen 13

pengenalan

1. tampilan dan konsep website ini terinspirasi dari discord, contoh konsep yang saya ambil 
    adalah untuk chat dan setel lagu dalam satu web

2. web ini saya buat dengan campuran koding saya sendiri dan ai (bukan vibe code 😂😂)

3. masih banyak bug (bikinnya buru buru)



     tampilan default yang berisi bar di kiri, nav dan container ditengah dan bar berita,lagu dan cuaca(gatau buat apa, biar keren aja), tampilan awal ada di beranda yang dimana containernya masih kosong (jika belum follow) dan ada tanda plus ditengahnya yang diberikan fungsi agar jika di klik langsung onfocus ke inputnya, pencarian user menggunakan id (susah kalo search make nama, jadi langsung nembak ke id)  


hook beserta pemakaiannya :

1.useState : banyak bener, saya ambil contoh satu yaitu value dan setValue 
             value: dipake di function doSearch yang dimana dia buat ngecek value dari input
             setValue : buat ngisi value yang ada di input misal diisi angka 2 atau 3

             setValue: buat ngisi value di input

             cara kerja :

             ketika button yang berisi function doSearch diklik, fungsi itu akan menjalankan
             1. jika value ga string kosong maka jadikan 
             setEnter true lalu ada setSearchError yang tidak berisi apa apa dan const id yang mengubah value yang tadinya "1" menjadi 1
             2. didalemnya ada nested : jika id bukan number maka,
                nah disinilah setSearchError bekerja, dia akan mengirim tulisan("masukkan id berupa angka) lalu setFoundUser tidak mengirim user karena dicari berdasarkan id, kalo semua dilakukan dengan benar
                user akan ditampilkan berdasarkan id yang diketik
             3. kalo value kosong lalu button di klik, tidak akan menghasilkan apa apa

2.useRef : disini useRef saya jadikan reference buat 
           input biar enak manggilnya

3.useEffect : saya pakai untuk masang api cuaca (semoga bapak ngeliat sebelum trialnya abis pak 🤣🤣), untuk daerah bisa diganti 
              tapi harus manual lewat const city

4.useContext : dipakai buat ngubah theme website


--------INFO TAMBAHAN---------

disini user yang udah di follow bisa bales chat kita dengan chat random tapi cuma di jam genap(saya set biar seolah usernya orang sibuk yang gabisa bales chat tiap waktu)

dan user yang udah di follow beserta pernak perniknya disimpan ke local
                        



