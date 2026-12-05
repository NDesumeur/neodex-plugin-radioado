// Radio Ado : une vraie radio qui ne passe que les chansons d'Ado, prises sur sa chaîne YouTube officielle.
// On ne choisit pas la chanson : la grille est calculée à partir de l'heure (même liste, même ordre, mêmes durées), donc tout le monde
// entend la même chanson au même moment, sans rien demander à un serveur. Allumer la radio, c'est prendre la chanson en cours là où elle en est.
// La liste vient du serveur de NeoDex (/v1/radio/ado), redemandée une fois par semaine ; sans réseau, la liste livrée ici.
// Le son est lu chez YouTube par NeoMusic (yt-dlp, dépendance) : rien ne passe par le serveur. Il continue onglet caché tant qu'il joue.
const SERVEUR = 'https://neodex-serveur.neodex.workers.dev/v1/radio/ado', SEMAINE = 7 * 864e5;
// la liste de secours (le 02/12/2026, durées complétées le 05/12) : id YouTube, titre, c = reprise, d = durée en secondes (240 si inconnue)
const LISTE = [{"id":"Kd8gn8lqXqk","t":"Shinka","d":206},{"id":"wodpaLwL7II","t":"BRAIN","c":1,"d":157},{"id":"BcjqWNViVU0","t":"And July (Feat. DEAN, DJ Friz)","c":1,"d":230},{"id":"JO66tA5Yngs","t":"Patient A","d":289},{"id":"7DBSMzbPQzc","t":"Raven Sky","d":252},{"id":"__qvPGatwus","t":"DND feat. KUROMI","d":188},{"id":"iTNwVheLpj8","t":"好きでいて (Suki de Ite)","d":247},{"id":"MhViuFoLkbs","t":"Fairytale","c":1,"d":299},{"id":"4IKHox-DKrM","t":"Monstruo","d":193},{"id":"xIYfDbkq-SM","t":"Haru Ni Mau","d":238},{"id":"qpcz3-iDUP8","t":"綺羅（KIRA）","d":198},{"id":"u_xepAGGEGM","t":"え？あぁ、そう。","c":1,"d":194},{"id":"_8CNByAq1n4","t":"AiAiA","d":259},{"id":"YvYii6dluM8","t":"Vivarium","d":271},{"id":"aGSmxr-dUq0","t":"エンゼルシーク","d":229},{"id":"8-Qekf_GBow","t":"CAT'S EYE","d":185},{"id":"j3nwow5QXkw","t":"彗星列車のベルが鳴る","c":1,"d":267},{"id":"l0WArCNh6G0","t":"MAGIC","d":172},{"id":"ErQTJSkle9g","t":"和解Say Yo!","d":211},{"id":"JC0R7B3VRiA","t":"勇気のReason","c":1,"d":231},{"id":"4NA6FJOCmjE","t":"夏夜のマジック","c":1,"d":305},{"id":"Wjzd6O_CsEc","t":"怪盗・窪園チヨコは絶対ミスらない","c":1,"d":241},{"id":"dir5nFkhpcc","t":"橙ゲノム","c":1,"d":219},{"id":"Tbi4kahNcdc","t":"従属ふりったー","c":1,"d":218},{"id":"BFVn0ZQwGpk","t":"十戒（1984）（Lyric Video）","d":212},{"id":"EFsSYiNl2AQ","t":"ヒバナ","c":1,"d":205},{"id":"trIiMhTDKxo","t":"Charles Prod. by Kitani Tatsuya","d":224},{"id":"hRJpiCZlLX8","t":"ROCKSTAR","d":231},{"id":"_RAffg8JQ6g","t":"Bouquet for Me","d":227},{"id":"SbxR25brgoE","t":"Elf","d":262},{"id":"JpnqXqy-XMg","t":"Nukegara","d":188},{"id":"9dKZeL2UbUM","t":"Episode X","d":225},{"id":"nIWZfhpnq6M","t":"Sakura Biyori and Time Machine with Hatsune Miku","d":330},{"id":"GORsp0gc2Nc","t":"Shoka","d":235},{"id":"vvG3BhuBLz8","t":"Villain","c":1,"d":190},{"id":"OyrXt_XnHEE","t":"シュガーバイン","c":1,"d":258},{"id":"KBXoX8p0mV4","t":"唱（TeddyLoid Remix)","d":227},{"id":"jYo4TtNRAsU","t":"唱 Another Story","d":190},{"id":"o0eEFR6Q9as","t":"アクシデントコーディネイター","c":1,"d":245},{"id":"0Z_YqhYHhpg","t":"RuLe","d":198},{"id":"5cUq9qgez5w","t":"とても素敵な六月でした","c":1,"d":285},{"id":"kRZ9y2yqjxQ","t":"渇愛論II","c":1,"d":177},{"id":"nV5SHldicJY","t":"きっとコースター","d":182},{"id":"zsBBWBEZkFQ","t":"MIRROR","d":180},{"id":"ZErhdHtPar0","t":"夜のくじら","c":1,"d":225},{"id":"5iAQF_q6FSk","t":"Value","d":192},{"id":"c5j7lpWprro","t":"Chocolat Cadabra","d":200},{"id":"CdcSSJZS89w","t":"メーベル","c":1,"d":193},{"id":"0tmJOrV-UE4","t":"唱 / Show (Jax Jones Remix)","d":155},{"id":"WEYTjr4z70o","t":"Hello Signals","d":102},{"id":"iL7uoLCbJoc","t":"ブリキノダンス","c":1,"d":202},{"id":"eZuDklxsaRg","t":"unravel","c":1,"d":240},{"id":"lfw8W3uWO7s","t":"All Night Radio","d":214},{"id":"13ZBjvLH9NE","t":"カルチャ","c":1,"d":153},{"id":"OqmvHWZ2dhc","t":"Blue Flame","c":1,"d":202},{"id":"LyorMhAGkxE","t":"インタビュア","c":1,"d":268},{"id":"W_fHWaoQwkw","t":"Kura Kura","d":190},{"id":"Q9X0J_tLHwY","t":"DIGNITY","d":252},{"id":"pgXpM4l_MwI","t":"Show（唱）","d":189},{"id":"lZwThdw6IYA","t":"Ready Steady","c":1,"d":211},{"id":"eoV6Cb8sYGs","t":"新人類","c":1,"d":154},{"id":"k2CO3gJTnYE","t":"アタシ×I×MY∴理想論 / 初音ミク","d":188},{"id":"aOKa-5AHCtU","t":"Himawari","d":258},{"id":"oy2WTnhVT2w","t":"いばら","d":260},{"id":"eXy6ZSEIAX0","t":"ビバハピ","c":1,"d":213},{"id":"sGNkT6XyQRc","t":"Overdose","c":1,"d":193},{"id":"lZGo8jcEW2M","t":"I'm a Controversy","d":195},{"id":"5PPJ9qp8Y2I","t":"From Past to the Future","d":212},{"id":"nGsdH78_pXY","t":"New Genesis Best Artist 2022 Special Music Video","d":132},{"id":"2EmstVQeEiA","t":"ダーリンダンス","c":1,"d":205},{"id":"LVgCDkzSJwI","t":"プリキュア5、スマイル go go!","c":1,"d":237},{"id":"hgyGhu49sGc","t":"FREEDOM","d":181},{"id":"VQtmqpSE64w","t":"missing / 行方知れず","d":196},{"id":"OSVLeArML9c","t":"Mr.シャーデンフロイデ","c":1,"d":249},{"id":"0Y8e0LJf0i0","t":"Rebellion","d":178},{"id":"YO-rXgQKlF8","t":"Where the Wind Blows / 風のゆくえ（UTA from ONE PIECE FILM RED）","d":287},{"id":"1UVwsed3JQU","t":"東京は夜","c":1,"d":182},{"id":"V9_ZpqfqHFI","t":"Tot Musica（UTA from ONE PIECE FILM RED）","d":201},{"id":"b3GCfyNKeLs","t":"The World's Continuation / 世界のつづき (UTA from ONE PIECE FILM RED)","d":295},{"id":"hyV1AJiFNyo","t":"Fleeting Lullaby / ウタカタララバイ（UTA from ONE PIECE FILM RED）","d":193},{"id":"x1UsJ2Znjk0","t":"”罪と罰 / Crime & Punishment\"","c":1,"d":290},{"id":"7i_nc5GGIsI","t":"神っぽいな","c":1,"d":204},{"id":"gt-v_YCkaMY","t":"Backlight / 逆光（UTA from ONE PIECE FILM RED）","d":250},{"id":"sk1Z-Hqwwog","t":"I'm invincible / 私は最強 (UTA from ONE PIECE FILM RED)","d":270},{"id":"1FliVTcX8bQ","t":"New Genesis / 新時代 (UTA from ONE PIECE FILM RED)","d":237},{"id":"u-G_zzhLSy8","t":"Lucky Bruto / ラッキー・ブルート","d":208},{"id":"_wZfYtYwxro","t":"Motherland / マザーランド","d":260},{"id":"iRMYLKIWyUk","t":"Domestic De Violence / ドメスティックでバイオレンス","d":156},{"id":"ZHAnZTVF_10","t":"Eien No Akuruhi / 永遠のあくる日","d":246},{"id":"55W2LxbQoHc","t":"Kagakushu / 過学習","d":214},{"id":"5_-TcIOxm60","t":"Fireworks","d":216},{"id":"BMb5IetESGE","t":"心という名の不可解 (KokoroToIuNanoFukakai)","d":270},{"id":"wuYIVacOTF8","t":"ラブ＆デストロイ","c":1,"d":213},{"id":"Uuqp7WH4-Wo","t":"嗚呼、素晴らしきニャン生","c":1,"d":222},{"id":"nuvNgt60km4","t":"Snow Song Show","c":1,"d":265},{"id":"cyq5-StPISU","t":"阿修羅ちゃん (Ashura-chan)","d":198},{"id":"Flw53ezXBYg","t":"シザーハンズ","c":1,"d":276},{"id":"PcA3BIzKxiw","t":"アダムとイブになれたら","c":1,"d":267},{"id":"y-dMrhGdCms","t":"よくばり","c":1,"d":208},{"id":"Cw_tD7MXeEI","t":"踊 (Bon-Odo Remix)","d":173},{"id":"pWZwiUaA0O8","t":"ザネリ","c":1,"d":245},{"id":"jTVSU-Lr1ew","t":"会いたくて (Aitakute)","d":287},{"id":"-KQAAeUTOQ4","t":"夜のピエロ (Yoru No Pierrot) [TeddyLoid Remix]","d":227},{"id":"cSgZxz3le7s","t":"夜のピエロ (Yoru No Pierrot)","d":200},{"id":"UcpAHDF8yZI","t":"16ビットガール","c":1,"d":263},{"id":"1OI4Bp8fGYw","t":"恋は戦争","c":1,"d":236},{"id":"YnSW8ian29w","t":"踊 (Odo)","d":209},{"id":"sOiMD45QGLs","t":"ギラギラ (Gira Gira)","d":277},{"id":"m_x_aUharLc","t":"うっせぇわ (Usseewa) [Giga Remix]","d":191},{"id":"QLsXgj4_gOc","t":"君の体温","c":1,"d":242},{"id":"jg09lNupc1s","t":"レディメイド (Readymade)","d":242},{"id":"nMpD5q5wqPM","t":"ブラック★ロックシューター","c":1,"d":293},{"id":"YTQV48V44Sw","t":"ラブカ？","c":1,"d":185},{"id":"Qp3b-RXtz4w","t":"うっせぇわ (Usseewa)","d":203},{"id":"1M_A3OIEceg","t":"Sunny Wave","c":1,"d":274},{"id":"13dECLUD-5Q","t":"Limbo","c":1,"d":140},{"id":"n_sDtV5oZR0","t":"半色の感傷","c":1,"d":234},{"id":"UoGacSBPYPc","t":"ヒステリックナイトガール","c":1,"d":308},{"id":"aOIrxUTBRgs","t":"馬鹿","c":1,"d":201},{"id":"X9aKVLPoKJk","t":"ボッカデラベリタ","c":1,"d":200},{"id":"slcfa-0urok","t":"ラストリゾート","c":1,"d":187},{"id":"9cBPLMrCG6o","t":"’20KYO","d":414},{"id":"A4fcb5LV1F8","t":"バスケットワーム(Basket Worm)","c":1,"d":246},{"id":"NfkXMkJV98A","t":"bin","c":1,"d":209},{"id":"8Lf_sgxIWlg","t":"ハングリーニコル","c":1,"d":287},{"id":"6uR_UxqGoug","t":"邪魔","c":1,"d":208},{"id":"tYMSo9gW8Ks","t":"脳内革命ガール","c":1,"d":219},{"id":"N5cSFdGANVc","t":"乙女解剖","c":1,"d":230},{"id":"h1q7BNK5U9A","t":"アディショナルメモリー","c":1,"d":240},{"id":"OZYqBsmtwuA","t":"メルティランドナイトメア","c":1,"d":270},{"id":"R8SsFdv35Dg","t":"アクシデントコーディネイター","c":1,"d":245},{"id":"iHIrEqU5cwM","t":"恋愛裁判","c":1,"d":222},{"id":"cfVYSHvAhaQ","t":"うみなおし","c":1,"d":248},{"id":"gmJiYoRhO5g","t":"キライ・キライ・ジガヒダイ！","c":1,"d":214},{"id":"Io9gOyAlq9g","t":"妄想感傷代償連盟","c":1,"d":119}];

const HTML = `<div class="appWrap wide adApp">
  <section class="adHero" id="adHero">
    <canvas class="adBg" id="adBg" width="24" height="14"></canvas>
    <header class="adHead">
      <div class="adBrand"><span class="adLogo"></span><b>RADIO ADO</b></div>
      <span class="adAir" id="adLive"><i></i>EN DIRECT</span><span class="adClock" id="adClock">00:00:00</span>
    </header>
    <div class="adMain">
      <div class="adArt"><canvas class="adVinyl" id="adVin" width="32" height="32"></canvas><div class="adCover"><canvas id="adPoch" width="48" height="48"></canvas></div></div>
      <div class="adNow">
        <div class="adKick"><span class="adTag" id="adTag"></span><span class="adState" id="adSub">Allume la radio</span></div>
        <div class="adTitle" id="adTitle">—</div>
        <div class="adArtist">ADO</div>
        <div class="adProg"><div class="adTrack"><i id="adBarI"></i></div><div class="adTimes"><span id="adPos">0:00</span><span id="adDur">0:00</span></div></div>
        <div class="adCtl"><button class="adPower" id="adPlay">ALLUMER</button><button class="adRound" id="adFav" title="Favori">☆</button>
          <label class="adVol"><span>VOL</span><input type="range" id="adVol" min="0" max="100" value="70" aria-label="Volume"></label></div>
      </div>
    </div>
    <canvas id="adCv" class="adViz" width="200" height="18" role="img" aria-label="Spectre de Radio Ado"></canvas>
  </section>
  <div class="adGrid">
    <section class="adCard"><h3>À SUIVRE</h3><div class="adNext" id="adNext"></div></section>
    <section class="adCard"><h3>MA RADIO</h3><div class="adStats" id="adStats"></div><h3>MES FAVORIS</h3><div class="adFavList" id="adFavList"></div></section>
  </div>
  <div class="adKeys">Espace : allumer ou éteindre · F : favori · + et − : volume</div>
</div>`;
// un poste de radio en pixel art : la pochette YouTube de la chanson redessinée en 48 × 48 pixels (et en mosaïque pour le fond), un vinyle en pixels
// qui sort quand la radio joue, le voyant EN DIRECT, l'horloge, un spectre en blocs de LED ; des panneaux aux coins crantés et biseautés.
// Les pochettes viennent de i.ytimg.com (permission network)
const CRAN = 'polygon(0 var(--n),var(--n) var(--n),var(--n) 0,calc(100% - var(--n)) 0,calc(100% - var(--n)) var(--n),100% var(--n),100% calc(100% - var(--n)),calc(100% - var(--n)) calc(100% - var(--n)),calc(100% - var(--n)) 100%,var(--n) 100%,var(--n) calc(100% - var(--n)),0 calc(100% - var(--n)))';
const BISEAU = 'inset 0 0 0 3px #03040f,inset 3px 3px 0 3px rgba(255,255,255,.14),inset -3px -3px 0 3px rgba(0,0,0,.45)';
const CSS = `.adApp{--ab:#3d6bff;--al:#a4b8ff;--ap:#ff5fa8;--at:#eef2ff;--am:#8b93b8;--n:4px;container-type:inline-size}
.adApp canvas{image-rendering:pixelated}
.adHero,.adCard,.adStats>div,.adPower,.adRound,.adAir,.adClock,.adTag,.adCover,.adTh,.adLogo,.adNext>div.first{clip-path:${CRAN}}
.adHero{--n:8px;position:relative;isolation:isolate;overflow:hidden;padding:18px 26px 0;background:#070a1f;box-shadow:inset 0 0 0 4px #03040f,inset 0 0 0 8px #1a2466,inset 4px 4px 0 8px rgba(164,184,255,.18)}
.adBg{position:absolute;inset:0;z-index:-3;width:100%;height:100%;filter:brightness(.42) saturate(1.4)}
.adHero::before{content:'';position:absolute;inset:0;z-index:-2;background:linear-gradient(90deg,rgba(7,10,31,.92),rgba(7,10,31,.45) 60%,rgba(7,10,31,.7)),linear-gradient(0deg,#070a1f 6%,transparent 45%)}
.adHero::after{content:'';position:absolute;inset:0;z-index:-1;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(0,0,0,.28) 0 2px,transparent 2px 4px)}
.adHead{display:flex;align-items:center;gap:12px;padding:4px 0 14px;border-bottom:4px solid rgba(164,184,255,.14)}
.adBrand{display:flex;align-items:center;gap:12px;margin-right:auto;min-width:0} .adBrand b{font:12px var(--title);letter-spacing:3px;color:var(--at);white-space:nowrap;text-shadow:3px 3px 0 #03040f}
.adLogo{flex:none;width:32px;height:32px;background:var(--rose) center/24px no-repeat,#16207a;image-rendering:pixelated;box-shadow:${BISEAU}}
.adAir{display:inline-flex;align-items:center;gap:8px;padding:8px 12px;font:10px var(--title);letter-spacing:2px;color:#6a3a4e;background:#180c14;box-shadow:inset 0 0 0 3px #3a1a28;white-space:nowrap}
.adAir i{width:6px;height:6px;background:#4a2030}
.adAir.on{color:#fff;background:#e8204e;box-shadow:inset 0 0 0 3px #7a0a26,inset 3px 3px 0 3px #ff7a98;text-shadow:2px 2px 0 #7a0a26}
.adAir.on i{background:#fff;animation:adBeat 1s steps(1) infinite}
@keyframes adBeat{50%{opacity:0}}
.adClock{padding:8px 10px;font:11px var(--title);letter-spacing:1px;color:#7aff9a;background:#020806;box-shadow:inset 0 0 0 3px #0e2a18;text-shadow:0 0 6px rgba(122,255,154,.6)}
.adMain{display:grid;grid-template-columns:auto minmax(0,1fr);gap:clamp(20px,4cqi,44px);align-items:center;padding:26px 0 6px}
.adArt{position:relative;width:clamp(144px,24cqi,264px);aspect-ratio:1;margin-right:clamp(40px,8cqi,96px)}
.adVinyl{position:absolute;top:6%;right:0;width:88%;height:88%;transition:right .8s steps(8)}
.adHero.live .adVinyl{right:-42%}
.adCover{--n:6px;position:relative;z-index:1;width:100%;height:100%;background:var(--rose) center/42% no-repeat,#16207a}
.adCover canvas{display:block;width:100%;height:100%;opacity:0} .adCover canvas.ok{opacity:1}
.adCover::after{content:'';position:absolute;inset:0;pointer-events:none;box-shadow:${BISEAU}}
.adNow{min-width:0;display:flex;flex-direction:column;gap:10px}
.adKick{display:flex;align-items:center;gap:10px;flex-wrap:wrap;min-height:26px}
.adTag{font:9px var(--title);letter-spacing:1px;padding:8px 10px;color:#dfe8ff;background:#2a4ad8;box-shadow:inset 0 0 0 2px #0a1460,inset 2px 2px 0 2px #6a8aff} .adTag:empty{display:none}
.adTag.c{background:#d8307a;box-shadow:inset 0 0 0 2px #5a0a2a,inset 2px 2px 0 2px #ff8ac0}
.adState{font-size:13px;color:var(--am)}
.adTitle{font:clamp(18px,3cqi,34px)/1.35 var(--title),'DotGothic16','MS Gothic',monospace;color:#fff;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;text-shadow:4px 4px 0 #03040f}
.adArtist{font:12px var(--title);letter-spacing:3px;color:var(--ap);text-shadow:2px 2px 0 #03040f}
.adProg{margin-top:8px}
.adTrack{height:12px;padding:3px;background:#03040f;box-shadow:inset 0 0 0 1px #1a2466}
.adTrack i{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--ab),var(--ap));-webkit-mask:repeating-linear-gradient(90deg,#000 0 6px,transparent 6px 8px);mask:repeating-linear-gradient(90deg,#000 0 6px,transparent 6px 8px)}
.adTimes{display:flex;justify-content:space-between;margin-top:8px;font:9px var(--title);color:var(--am)}
.adCtl{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:8px}
.adPower{all:unset;box-sizing:border-box;cursor:var(--cp,pointer);display:inline-flex;align-items:center;gap:12px;height:48px;padding:0 22px 0 18px;font:11px var(--title);letter-spacing:2px;color:#0a0d26;background:#eef2ff;box-shadow:inset 0 0 0 3px #03040f,inset 3px 3px 0 3px #fff,inset -3px -3px 0 3px #9aa6d8}
.adPower::before{content:'';width:12px;height:12px;background:currentColor;clip-path:polygon(0 0,33% 0,33% 17%,67% 17%,67% 33%,100% 33%,100% 67%,67% 67%,67% 83%,33% 83%,33% 100%,0 100%)}
.adPower:active{transform:translateY(2px)}
.adPower.on{color:#fff;background:#232a6a;box-shadow:inset 0 0 0 3px #03040f,inset 3px 3px 0 3px #3a4aa8,inset -3px -3px 0 3px #12164a}
.adPower.on::before{clip-path:none}
.adRound{all:unset;box-sizing:border-box;cursor:var(--cp,pointer);width:48px;height:48px;display:grid;place-items:center;font-size:20px;color:var(--at);background:#1a2058;box-shadow:${BISEAU}}
.adRound:active{transform:translateY(2px)} .adRound.on{color:#fff;background:#d8307a;box-shadow:inset 0 0 0 3px #03040f,inset 3px 3px 0 3px #ff8ac0,inset -3px -3px 0 3px #7a1040}
.adPower:focus-visible,.adRound:focus-visible{outline:3px solid var(--ap);outline-offset:3px}
.adVol{display:flex;align-items:center;gap:10px;flex:1;min-width:140px;max-width:260px;font:9px var(--title);letter-spacing:2px;color:var(--am)} .adVol input{flex:1;accent-color:var(--ap)}
.adViz{display:block;width:calc(100% + 52px);height:72px;margin:4px -26px 0}
.adGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr));gap:16px;margin-top:16px}
.adCard{--n:6px;padding:20px;background:#0b0f2c;box-shadow:inset 0 0 0 3px #03040f,inset 0 0 0 6px #18205c,inset 3px 3px 0 6px rgba(164,184,255,.1)}
.adCard h3{margin:0 0 14px;font:10px var(--title);letter-spacing:3px;color:var(--al);text-shadow:2px 2px 0 #03040f} .adCard h3:not(:first-child){margin-top:22px}
.adNext,.adFavList{display:flex;flex-direction:column;gap:4px}
.adNext>div,.adFavList>div{display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:14px;align-items:center;padding:8px}
.adNext>div:hover,.adFavList>div:hover{background:rgba(164,184,255,.05)} .adNext>div.first{background:#16205e;box-shadow:inset 0 0 0 2px #2a3aa8}
.adTh{width:44px;height:44px;background:var(--rose) center/60% no-repeat,#141a4a} .adTh canvas{display:block;width:100%;height:100%;opacity:0} .adTh canvas.ok{opacity:1}
.adNext p,.adFavList p{margin:0;min-width:0} .adNext b,.adFavList b{display:block;font-weight:400;color:var(--at);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.adNext small,.adFavList small{font-size:12px;color:var(--am)} .adNext small em{font-style:normal;color:var(--ap)}
.adWhen{font:9px var(--title);color:var(--al);white-space:nowrap}
.adStats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.adStats>div{padding:14px;background:#131a4a;box-shadow:inset 0 0 0 2px #03040f,inset 2px 2px 0 2px #222c70;display:flex;flex-direction:column;gap:8px;min-width:0}
.adStats b{font:18px var(--title);font-weight:400;color:#fff;text-shadow:3px 3px 0 #03040f} .adStats small{font-size:12px;color:var(--am)}
.adStats u{display:block;height:8px;padding:2px;background:#03040f;text-decoration:none} .adStats u i{display:block;height:100%;background:var(--ap);-webkit-mask:repeating-linear-gradient(90deg,#000 0 4px,transparent 4px 6px);mask:repeating-linear-gradient(90deg,#000 0 4px,transparent 4px 6px)}
.adFavList:empty::after{content:attr(data-vide);font-size:13px;line-height:1.5;color:var(--am)}
.adKeys{margin-top:14px;text-align:center;font-size:12px;color:var(--am)}
@container (max-width:620px){.adMain{grid-template-columns:1fr;justify-items:center;text-align:center}.adArt{margin-right:0}.adHero.live .adVinyl{right:-32%}.adKick,.adCtl{justify-content:center}.adVol{max-width:none}.adHead .adClock{display:none}}
@media (prefers-reduced-motion:reduce){.adAir.on i{animation:none}}`;
const ROSE = ['......kkkk......', '....kkbBBbkk....', '...kbBbddbBbk...', '..kbBdbBBbdBbk..', '..kBdbBddBbdBk..', '..kbdBdbbdBdbk..', '..kBbdBBBBdbBk..', '...kbBddddBbk...',
  '....kkbbbbkk....', '......kddk......', '.......kk.......', '.kkk...kk.......', 'kGGgk..kk..kkk..', '.kGgkk.kk.kgGGk.', '..kkk.kgk..kkk..', '.......kk.......'];
const ROSE_P = { k: '#06051a', b: '#2a5aff', B: '#8ab0ff', d: '#14248a', g: '#1a6a44', G: '#3ac87a' };
// la pochette d'une vidéo YouTube (hqdefault : 480 × 360 avec des bandes noires ; la vidéo est en 0,45 → 480 × 270, le carré du milieu en 105,45 → 270 × 270)
const POCHETTE = id => 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg';
const fmt = s => { s = Math.max(0, Math.floor(+s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const hm = t => { const d = new Date(t); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };

// ---- la grille : la même pour tout le monde. Un tour = toutes les chansons une fois, dans un ordre mélangé propre à ce tour ----
// (copiée telle quelle dans l'appli Radio, qui affiche le titre en cours : les deux doivent rester identiques)
const DUREE = 240;
const hasard = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
function ordre(titres, tour) {
  const a = [...titres].sort((x, y) => x.id < y.id ? -1 : 1), r = hasard(tour * 7919 + 17);
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
// la chanson en cours à l'instant « now » et les n suivantes : [{ x, debut, fin }] (en ms)
function grille(titres, now = Date.now(), n = 0) {
  if (!titres.length) return [];
  const tot = titres.reduce((s, x) => s + (x.d || DUREE), 0) * 1000, out = [];
  let tour = Math.floor(now / tot), t = tour * tot, a = ordre(titres, tour), i = 0;
  while (out.length <= n) {
    if (i === a.length) { tour++; a = ordre(titres, tour); i = 0; }
    const d = (a[i].d || DUREE) * 1000;
    if (out.length || now < t + d) out.push({ x: a[i], debut: t, fin: t + d });
    t += d; i++;
  }
  return out;
}
// quand passe une chanson pour la prochaine fois (dans les deux tours qui viennent)
function prochain(titres, id, now = Date.now()) {
  const h = grille(titres, now, titres.length * 2).slice(1).find(s => s.x.id === id); return h ? h.debut : 0;
}
// la vérification interne : la liste de secours, la grille (continue, sans trou, la même à chaque calcul), les dessins
function verifie() {
  const ok = (c, m) => { if (!c) throw new Error(m); };
  ok(LISTE.length > 100 && LISTE.every(x => /^[\w-]{11}$/.test(x.id) && x.t && (!x.d || x.d > 30)) && new Set(LISTE.map(x => x.id)).size === LISTE.length, 'liste de secours');
  const t0 = 1764633600000, g = grille(LISTE, t0, 300);
  ok(g[0].debut <= t0 && t0 < g[0].fin && g.every((s, i) => !i || s.debut === g[i - 1].fin), 'grille continue');
  ok(new Set(g.slice(0, LISTE.length).map(s => s.x.id)).size > LISTE.length * .6, 'tour mélangé');
  const m = grille(LISTE, g[3].debut + 1)[0]; ok(m.x.id === g[3].x.id && m.debut === g[3].debut, 'grille recalculée');
  const k = g.findIndex((s, i) => i > 0 && i < 200 && !g.slice(1, i).some(y => y.x.id === s.x.id));
  ok(prochain(LISTE, g[k].x.id, t0) === g[k].debut, 'prochain passage');
  ok(ROSE.every(r => r.length === 16) && /^https:\/\/i\.ytimg\.com\/vi\/[\w-]{11}\//.test(POCHETTE(LISTE[0].id)), 'dessins');
  return 'ok';
}

export default async function (ctx) {
  const { el } = ctx, t = s => ctx.t ? ctx.t(s) : s;
  ctx.view.innerHTML = HTML; const st = document.createElement('style'); st.textContent = CSS; document.head.append(st);
  const $ = id => ctx.view.querySelector('#' + id), cv = $('adCv'), g = cv.getContext('2d');
  ctx.view.dataset.selfcheck = (() => { try { return verifie(); } catch (e) { return e.message; } })();
  $('adFavList').dataset.vide = t("Appuie sur ☆ pendant une chanson pour la garder ici, avec l'heure de son prochain passage");

  // ce qui est gardé (et synchronisé) : pas la chanson en cours, pour ne pas écrire à chaque chanson
  const cfg = Object.assign({ vol: 70, fav: [], ecoutes: 0, reprises: 0, vues: [], liste: null }, (await ctx.folder.read('storage')) || {});
  delete cfg.mode; delete cfg.shuf;  // les réglages de la 1.0 (on choisissait les chansons)
  let dirty = false; const save = () => { dirty = false; ctx.folder.write('storage', cfg).catch(() => {}); };
  const later = () => { dirty = true; clearTimeout(later.t); later.t = setTimeout(save, 4000); };
  ctx.onClose?.(() => { if (dirty) save(); });
  const trophy = id => ctx.games?.unlock(id).catch(() => {});

  // la liste : celle du serveur (une fois par semaine), sinon la dernière gardée, sinon celle livrée ici
  let titres = cfg.liste?.titres?.length ? cfg.liste.titres : LISTE;
  async function rafraichir() {
    if (cfg.liste && Date.now() - cfg.liste.at < SEMAINE) return;
    try {
      const r = await fetch(SERVEUR); if (!r.ok) throw new Error(r.status);
      const j = await r.json(); const ok = Array.isArray(j.titres) ? j.titres.filter(x => /^[\w-]{11}$/.test(x?.id) && typeof x.t === 'string').slice(0, 2000) : [];
      if (ok.length < 20) throw new Error('liste trop courte');
      cfg.liste = { at: Date.now(), maj: String(j.maj || ''), titres: ok.map(x => ({ id: x.id, t: x.t.slice(0, 160), ...(x.c ? { c: 1 } : {}), ...(x.n ? { n: 1 } : {}), ...(x.d > 30 && x.d < 3600 ? { d: Math.round(x.d) } : {}) })) };
      titres = cfg.liste.titres; save(); affiche();
    } catch { if (cfg.liste) { cfg.liste.at = Date.now() - SEMAINE + 864e5; later(); } }  // le serveur ne répond pas : on réessaie demain
  }

  // ---- le son : la chanson de la grille, lue par NeoMusic, prise là où elle en est ; la suivante est préparée 40 s avant ----
  const audio = new Audio(); audio.preload = 'auto'; audio.volume = cfg.vol / 100;
  let actx = null, an = null, spec = new Uint8Array(1024);
  const bufs = new Map();  // id -> promesse de l'adresse blob ; 3 au plus en mémoire
  const charge = id => {
    if (!bufs.has(id)) {
      const p = ctx.neo.musicBuffer('neoplugin://neodex.music/stream/?u=' + encodeURIComponent('https://www.youtube.com/watch?v=' + id)).then(b => URL.createObjectURL(new Blob([b], { type: 'audio/webm' })));
      p.catch(() => bufs.delete(id)); bufs.set(id, p);
      while (bufs.size > 3) { const [k, v] = bufs.entries().next().value; if (k === cur?.x.id) break; bufs.delete(k); v.then(u => URL.revokeObjectURL(u)).catch(() => {}); }
    }
    return bufs.get(id);
  };
  let cause = '', allume = false, cur = null, loading = false, trou = false, err = '', fails = 0, tick = 0, ecoute = 0, lastT = 0, prep = '', attente = null, bn = 0;
  async function lance(s) {
    cur = s; loading = true; trou = false; err = ''; ecoute = 0; lastT = 0; attente = null; bn = 0; audio.volume = cfg.vol / 100; affiche(); widget();
    try {
      const u = await charge(s.x.id); if (cur !== s || !allume) return;
      if (audio.src !== u) { audio.src = u; await new Promise((ok, ko) => { audio.onloadedmetadata = ok; audio.onerror = ko; }); }
      if (cur !== s || !allume) return;
      const off = (Date.now() - s.debut) / 1000;
      if (off >= audio.duration - 1) { audio.pause(); bouche(s); }  // la vraie chanson est plus courte que sa place dans la grille : une autre en attendant
      else { audio.currentTime = Math.max(0, off); lastT = audio.currentTime; await audio.play(); }
      fails = 0;
      ecouteur();
    } catch (e) {
      if (cur !== s) return;
      fails++; bufs.delete(s.x.id); trou = true; cause = String(e?.message || e || 'erreur du lecteur');
      err = /PERMISSION|music/i.test(e?.message || '') ? t('NeoMusic doit être installé et autorisé') : fails >= 4 ? t('YouTube ne répond pas : vérifie ta connexion') : t("Chanson illisible : la suivante arrive à l'heure");
      if (!/PERMISSION|music/i.test(e?.message || '')) bouche(s);
    } finally { if (cur === s) loading = false; affiche(); widget(); }
  }
  // le bouche-trou : quand la chanson de la grille ne se lit pas ou finit avant la fin de sa place, une autre chanson (la même pour tout
  // le monde : tirée de l'heure de la place) remplit le temps qui reste, depuis son début ; la grille reprend à l'heure avec la suivante
  async function bouche(s, essai = 0) {
    if (cur !== s || !allume || essai > 3 || s.fin - Date.now() < 15e3) { trou = true; attente = null; return; }
    const r = hasard(Math.floor(s.debut / 1000) + essai * 31), autres = titres.filter(y => y.id !== s.x.id && !y.n), y = autres[Math.floor(r() * autres.length)];
    if (!y) { trou = true; return; }
    attente = y; trou = false; affiche();
    try {
      const u = await charge(y.id); if (cur !== s || !allume) return;
      audio.src = u; await new Promise((ok, ko) => { audio.onloadedmetadata = ok; audio.onerror = ko; });
      if (cur !== s || !allume) return;
      audio.currentTime = 0; lastT = 0; await audio.play(); ecouteur();
    } catch { if (cur === s) return bouche(s, essai + 1); } finally { if (cur === s) { affiche(); widget(); } }
  }
  // une chanson plus longue que sa place dans la grille baisse doucement pendant ses 3 dernières secondes, au lieu d'être coupée net
  setInterval(() => { if (allume && cur && !audio.paused) audio.volume = cfg.vol / 100 * Math.max(0, Math.min(1, (cur.fin - Date.now()) / 3000)); }, 100);
  // une écoute compte si on a entendu au moins une minute de la chanson
  function compte() {
    if (!cur || ecoute < 60) return; const x = cur.x; ecoute = 0;
    cfg.ecoutes++; if (x.c) cfg.reprises++; if (!cfg.vues.includes(x.id)) cfg.vues.push(x.id); later();
    trophy('premiere'); if (cfg.ecoutes >= 10) trophy('dix'); if (cfg.ecoutes >= 100) trophy('cent'); if (cfg.reprises >= 20) trophy('reprises'); if (cfg.vues.length >= 100) trophy('tout');
    if (new Date().getHours() < 4) trophy('nuit');
  }
  // chaque seconde : la grille dit quelle chanson passe ; si ce n'est plus la même, on change
  function horloge() {
    if (!allume) return;
    const [s, n] = grille(titres, Date.now(), 1);
    if (!s) return;
    if (!cur || cur.x.id !== s.x.id || cur.debut !== s.debut) { compte(); lance(s); }
    if (n && s.fin - Date.now() < 40e3 && prep !== n.x.id) { prep = n.x.id; charge(n.x.id).catch(() => {}); }
  }
  setInterval(horloge, 1000);
  audio.ontimeupdate = () => { const d = audio.currentTime - lastT; if (d > 0 && d < 2 && !attente) ecoute += d; lastT = audio.currentTime; };  // le bouche-trou ne compte pas comme une écoute
  audio.onended = () => { if (!attente) compte(); if (cur && allume) bouche(cur, attente ? ++bn : 0); affiche(); };
  // l'analyse du son pour le spectre : le contexte audio est créé au clic (sinon Chromium le laisse en pause), et le lecteur n'y est branché
  // qu'une fois le contexte en marche (un lecteur branché sur un contexte en pause ne ferait plus aucun son)
  function ecouteur() {
    try {
      actx ||= new AudioContext(); if (actx.state !== 'running') actx.resume().then(() => { if (allume) ecouteur(); }).catch(() => {});
      if (an || actx.state !== 'running') return;
      an = actx.createAnalyser(); an.fftSize = 2048; an.smoothingTimeConstant = .45; an.minDecibels = -90; an.maxDecibels = -16;
      actx.createMediaElementSource(audio).connect(an); an.connect(actx.destination);
    } catch { an = null; }
  }
  function bascule(on = !allume) {
    allume = on; ctx.host.playing?.(on); if (on) ecouteur();
    if (on) { cur = null; horloge(); } else { compte(); audio.pause(); cur = null; loading = false; trou = false; err = ''; attente = null; }
    affiche(); widget();
  }

  // ---- l'écran ----
  // la rose bleue en petite image : le logo, et la pochette de secours (hors ligne ou pochette introuvable)
  const rc = document.createElement('canvas'); rc.width = rc.height = 16; const rg = rc.getContext('2d');
  ROSE.forEach((r, j) => [...r].forEach((p, i) => { if (p !== '.') { rg.fillStyle = ROSE_P[p]; rg.fillRect(i, j, 1, 1); } }));
  ctx.view.querySelector('.adApp').style.setProperty('--rose', 'url(' + rc.toDataURL() + ')');
  // les pochettes, redessinées en gros pixels sur de petits canevas (une image chargée une fois par chanson, 40 au plus gardées)
  const pochettes = new Map();
  const charge1 = id => { if (!pochettes.has(id)) { const p = new Promise((ok, ko) => { const im = new Image(); im.referrerPolicy = 'no-referrer'; im.onload = () => ok(im); im.onerror = ko; im.src = POCHETTE(id); }); p.catch(() => pochettes.delete(id)); pochettes.set(id, p); if (pochettes.size > 40) pochettes.delete(pochettes.keys().next().value); } return pochettes.get(id); };
  const pixelise = (c, id, sx = 105, sy = 45, sw = 270, sh = 270) => {
    if (c.dataset.id === id) return c; c.dataset.id = id; c.classList.remove('ok');
    charge1(id).then(im => { if (c.dataset.id !== id) return; const k = c.getContext('2d'); k.imageSmoothingEnabled = true; k.clearRect(0, 0, c.width, c.height); k.drawImage(im, sx, sy, sw, sh, 0, 0, c.width, c.height); c.classList.add('ok'); }).catch(() => {});
    return c;
  };
  const vignette = id => { const s = el('span', 'adTh'), c = document.createElement('canvas'); c.width = c.height = 16; s.append(pixelise(c, id)); return s; };
  const dans = at => { const m = Math.round((at - Date.now()) / 6e4); return m < 1 ? t('maintenant') : t('dans') + ' ' + m + ' min'; };
  function affiche() {
    const [s, ...apres] = grille(titres, Date.now(), 4), x = allume && cur ? cur.x : s?.x;
    $('adTitle').textContent = x ? x.t : '—';
    $('adTag').textContent = x ? (x.c ? t('Reprise') : t("Chanson d'Ado")) : ''; $('adTag').classList.toggle('c', !!x?.c);
    $('adSub').textContent = allume && attente ? (err ? t('Chanson illisible') + ' · ' : '') + t('En attendant : ') + attente.t : err || (!allume ? t('Radio éteinte · passe en ce moment') : loading ? t('Chargement depuis YouTube…') : trou ? t('À suivre dans un instant') : '');
    if (x) { pixelise($('adPoch'), x.id); pixelise($('adBg'), x.id, 0, 45, 480, 270); }
    $('adPlay').textContent = allume ? t('ÉTEINDRE') : t('ALLUMER'); $('adPlay').classList.toggle('on', allume);
    $('adLive').classList.toggle('on', allume); $('adHero').classList.toggle('live', allume);
    $('adFav').textContent = x && cfg.fav.includes(x.id) ? '★' : '☆'; $('adFav').classList.toggle('on', !!x && cfg.fav.includes(x.id));
    $('adNext').replaceChildren(...apres.map((a, i) => {
      const d = el('div', i ? '' : 'first'), p = el('p'), sm = el('small', '', hm(a.debut));
      if (a.x.c) sm.append(' · ', el('em', '', t('Reprise')));
      p.append(el('b', '', a.x.t + (cfg.fav.includes(a.x.id) ? ' ★' : '')), sm);
      const w = el('span', 'adWhen', dans(a.debut)); w.dataset.at = a.debut;
      d.append(vignette(a.x.id), p, w); return d;
    }));
    $('adStats').replaceChildren(...[[cfg.ecoutes, t('écoutes')], [cfg.vues.length + '/' + titres.length, t('chansons entendues'), cfg.vues.length / titres.length], [cfg.fav.length, t('favoris')]].map(([n, l, part]) => {
      const d = el('div'); d.append(el('b', '', String(n)), el('small', '', l));
      if (part !== undefined) { const u = el('u'), i = el('i'); i.style.width = Math.min(100, part * 100).toFixed(1) + '%'; u.append(i); d.append(u); }
      return d;
    }));
    $('adFavList').replaceChildren(...cfg.fav.map(id => titres.find(y => y.id === id)).filter(Boolean).map(y => {
      const pr = prochain(titres, y.id), d = el('div'), p = el('p'); p.append(el('b', '', y.t), el('small', '', y.c ? t('Reprise') : t("Chanson d'Ado")));
      d.append(vignette(y.id), p); if (pr) { const w = el('span', 'adWhen', hm(pr)); d.append(w); } return d;
    }));
  }
  function favori() {
    const x = (allume && cur ? cur : grille(titres)[0])?.x; if (!x) return;
    const i = cfg.fav.indexOf(x.id); if (i < 0) cfg.fav.push(x.id); else cfg.fav.splice(i, 1);
    if (cfg.fav.length >= 10) trophy('favoris'); later(); affiche();
  }
  const vol = v => { cfg.vol = Math.max(0, Math.min(100, v)); audio.volume = cfg.vol / 100; $('adVol').value = cfg.vol; later(); };
  $('adPlay').onclick = () => bascule(); $('adFav').onclick = favori;
  $('adVol').value = cfg.vol; $('adVol').oninput = e => vol(+e.target.value);
  document.addEventListener('keydown', e => {
    if (e.target.matches?.('input:not([type=range]),textarea')) return;
    if (e.key === ' ') { e.preventDefault(); bascule(); } else if (e.key === 'f' || e.key === 'F') favori(); else if (e.key === '+') vol(cfg.vol + 5); else if (e.key === '-') vol(cfg.vol - 5);
  });
  // play : allumer ou éteindre ; on et off : pour l'appli Radio, qui allume Radio Ado depuis son poste
  ctx.commands?.on('play', () => bascule()); ctx.commands?.on('on', () => bascule(true)); ctx.commands?.on('off', () => bascule(false));

  // le widget de l'accueil : le titre, l'état, la place dans la grille (il avance tout seul entre deux envois)
  function widget() { const s = allume && cur ? cur : grille(titres)[0]; ctx.widget?.set({ data: { t: s?.x.t || '', c: !!s?.x.c, on: allume, loading, debut: s?.debut || 0, fin: s?.fin || 0 } }).catch?.(() => {}); }
  let vu = ''; setInterval(() => { const s = grille(titres)[0]; if (!allume && s && s.x.id !== vu) { vu = s.x.id; affiche(); widget(); } }, 5000);  // radio éteinte : le titre suit quand même la grille

  // ---- le dessin (30 images par seconde) : le spectre en blocs de LED, le vinyle en pixels, l'horloge, la barre et les comptes à rebours ----
  const lisse = new Float32Array(160), pics = new Float32Array(160), vin = $('adVin').getContext('2d');
  const joue = () => allume && !loading && !trou && !audio.paused;
  // le vinyle, 32 × 32 : des sillons, l'étiquette rose et bleue, et un reflet qui tourne avec la musique (par crans de 45°)
  function vinyle() {
    vin.clearRect(0, 0, 32, 32);
    for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) {
      const r = Math.hypot(x - 15.5, y - 15.5); if (r > 15.6) continue;
      vin.fillStyle = r > 14.6 ? (x + y < 28 ? '#6a6a8e' : '#03040f') : r < 2 ? '#03040f' : r < 6.5 ? (x < 16 ? '#ff5fa8' : '#3d6bff') : Math.floor(r) % 2 ? '#2c2c3e' : '#18182a'; vin.fillRect(x, y, 1, 1);
    }
    const a = (allume ? Math.floor(tick / 4) % 8 : 1) * Math.PI / 4;
    for (const d of [8, 9, 10, 11, 12]) { vin.fillStyle = d === 10 ? 'rgba(255,255,255,.35)' : 'rgba(255,255,255,.16)'; vin.fillRect(Math.round(15.5 + Math.cos(a) * d - .5), Math.round(15.5 + Math.sin(a) * d - .5), 1, 1); }
    vin.fillStyle = '#fff'; vin.fillRect(Math.round(15.5 + Math.cos(a) * 4 - .5), Math.round(15.5 + Math.sin(a) * 4 - .5), 1, 1);
  }
  function dessine() {
    tick++;
    const vrai = an && joue(); if (vrai) an.getByteFrequencyData(spec);
    // le spectre en basse résolution (un pixel du canevas = 4 pixels de l'écran), agrandi sans lissage
    const W = Math.max(40, Math.round(cv.clientWidth / 4)), H = 18;
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    g.clearRect(0, 0, W, H);
    // une barre par bande de fréquences, de 50 Hz (à gauche) à 16 kHz (à droite), sur une échelle logarithmique comme l'oreille : la barre prend le plus fort de sa bande
    const n = Math.min(160, Math.floor(W / 3)), x0 = Math.floor((W - n * 3) / 2), hz = an ? actx.sampleRate / an.fftSize : 1;
    for (let i = 0; i < n; i++) {
      let v = 0;
      if (vrai) { const a = Math.floor(50 * 320 ** (i / n) / hz), b = Math.max(a + 1, Math.floor(50 * 320 ** ((i + 1) / n) / hz)); for (let k = a; k < b && k < spec.length; k++) v = Math.max(v, spec[k]); v /= 255; }
      lisse[i] += (v - lisse[i]) * (v > lisse[i] ? .8 : .3); pics[i] = Math.max(pics[i] - .015, lisse[i]);
      const repos = allume ? 0 : .06 + .05 * Math.sin(tick / 10 + i / 4);
      const h = Math.max(1, Math.round(Math.max(repos, lisse[i]) * (H - 2))), x = x0 + i * 3;
      for (let y = 0; y < h; y++) { g.fillStyle = y > H * .7 ? '#ffffff' : y > H * .45 ? '#ff5fa8' : '#3d6bff'; g.fillRect(x, H - 1 - y, 2, 1); }
      const p = Math.round(pics[i] * (H - 2)); if (allume && p > h) { g.fillStyle = '#a4b8ff'; g.fillRect(x, H - 1 - p, 2, 1); }
    }
    if (tick % 4 === 0) vinyle();
    // l'horloge, la barre de la chanson (l'heure de la grille), et « dans 4 min » une fois par seconde
    if (tick % 30 === 1) {
      const d = new Date();
      $('adClock').textContent = [d.getHours(), d.getMinutes(), d.getSeconds()].map(v => String(v).padStart(2, '0')).join(':');
      for (const w of ctx.view.querySelectorAll('#adNext [data-at]')) w.textContent = dans(+w.dataset.at);
      const s = allume && cur ? cur : grille(titres)[0], du = s ? (s.fin - s.debut) / 1000 : 0, p = s ? Math.min(du, (Date.now() - s.debut) / 1000) : 0;
      $('adBarI').style.width = du ? (p / du * 100).toFixed(2) + '%' : '0'; $('adPos').textContent = fmt(p); $('adDur').textContent = fmt(du);
    }
  }
  cv.__state = () => ({ cur: cur?.x.id || '', grille: grille(titres)[0]?.x.id || '', t: audio.currentTime, allume, loading, trou, err, n: titres.length, ecoute, cause, attente: attente?.id || '' });
  const loop = () => { if (!document.hidden) dessine(); setTimeout(loop, 33); }; loop();

  affiche(); widget(); rafraichir();
}
