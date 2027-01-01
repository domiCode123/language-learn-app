'use strict';
const nextPacks=[
['colors','🎨','Farben & Formen',`あかい|rot|akai;あおい|blau|aoi;しろい|weiß|shiroi;くろい|schwarz|kuroi;きいろい|gelb|kiiroi;みどり|grün|midori;むらさき|violett|murasaki;ちゃいろ|braun|chairo;はいいろ|grau|haiiro;ぴんく|rosa|pinku;おれんじ|orange|orenji;いろ|Farbe|iro;かたち|Form|katachi;まる|Kreis|maru;しかく|Viereck|shikaku;さんかく|Dreieck|sankaku;せん|Linie|sen;てん|Punkt|ten;おおきさ|Größe|ookisa;ながさ|Länge|nagasa;ふとい|dick|futoi;ほそい|dünn|hosoi;ながい|lang|nagai;みじかい|kurz|mijikai;ひろい|weit / geräumig|hiroi;せまい|eng|semai;おもい|schwer|omoi;かるい|leicht|karui;かたい|hart|katai;やわらかい|weich|yawarakai`],
['clothing','👕','Kleidung & Mode',`しゃつ|Hemd|shatsu;てぃーしゃつ|T-Shirt|tiishatsu;ずぼん|Hose|zubon;すかーと|Rock|sukaato;どれす|Kleid|doresu;こーと|Mantel|kooto;じゃけっと|Jacke|jaketto;せーたー|Pullover|seetaa;ぼうし|Hut / Mütze|boushi;てぶくろ|Handschuhe|tebukuro;くつした|Socken|kutsushita;ねくたい|Krawatte|nekutai;べると|Gürtel|beruto;めがね|Brille|megane;うでどけい|Armbanduhr|udedokei;ゆびわ|Ring|yubiwa;ねっくれす|Halskette|nekkuresu;ぴあす|Ohrstecker / Piercing|piasu;さいふ|Geldbörse|saifu;はんかち|Taschentuch|hankachi;せいふく|Uniform|seifuku;きもの|Kimono|kimono;ゆかた|Yukata|yukata;ぬぐ|ausziehen (Kleidung)|nugu;きる|anziehen (Oberteil)|kiru;はく|anziehen (Hose / Schuhe)|haku;かぶる|aufsetzen (Hut)|kaburu;にあう|gut stehen / passen|niau;おしゃれ|modisch / stilvoll|oshare;ふぁっしょん|Mode|fasshon`],
['transport','🚦','Verkehr & Bewegung',`どうろ|Straße (Fahrbahn)|douro;ほどう|Gehweg|hodou;こうさてん|Kreuzung|kousaten;しんごう|Ampel|shingou;おうだんほどう|Zebrastreifen|oudanhodou;はし|Brücke|hashi;とんねる|Tunnel|tonneru;ちゅうしゃじょう|Parkplatz|chuushajou;こうそくどうろ|Autobahn|kousokudouro;じゅうたい|Stau|juutai;うんてん|Fahren (Fahrzeug)|unten;うんてんしゅ|Fahrer/in|untenshu;じょうきゃく|Fahrgast|joukyaku;しゅっぱつ|Abfahrt|shuppatsu;とうちゃく|Ankunft|touchaku;のりば|Haltestelle / Einstiegsstelle|noriba;のりかえ|Umsteigen|norikae;おくれる|sich verspäten|okureru;まにあう|rechtzeitig schaffen|maniau;とおる|durchgehen / passieren|tooru;わたる|überqueren|wataru;まがる|abbiegen|magaru;すすむ|vorwärtsgehen|susumu;もどる|zurückgehen|modoru;はこぶ|transportieren|hakobu;うごく|sich bewegen|ugoku;とぶ|fliegen / springen|tobu;およぐ|schwimmen|oyogu;のぼる|hinaufsteigen|noboru;くだる|hinuntergehen|kudaru`],
['hobbies','🎸','Hobbys & Sport',`しゅみ|Hobby|shumi;すぽーつ|Sport|supootsu;さっかー|Fußball|sakkaa;やきゅう|Baseball|yakyuu;てにす|Tennis|tenisu;ばすけっとぼーる|Basketball|basukettobooru;ばれーぼーる|Volleyball|bareebooru;たっきゅう|Tischtennis|takkyuu;すいえい|Schwimmen (Sport)|suiei;じょぎんぐ|Joggen|jogingu;さんぽ|Spaziergang|sanpo;とざん|Bergsteigen|tozan;きゃんぷ|Camping|kyanpu;つり|Angeln|tsuri;だんす|Tanz|dansu;うた|Lied|uta;うたう|singen|utau;ひく|ein Instrument spielen|hiku;ぎたー|Gitarre|gitaa;ぴあの|Klavier|piano;どらむ|Schlagzeug|doramu;え|Bild / Zeichnung|e;えをかく|zeichnen|e o kaku;しょうせつ|Roman|shousetsu;まんが|Manga|manga;あにめ|Anime|anime;げーむ|Spiel|geemu;しょうぎ|Shogi|shougi;ご|Go (Brettspiel)|go;しゃしんさつえい|Fotografie|shashin satsuei`],
['shopping','🛒','Einkaufen & Geld',`ねだん|Preis|nedan;かかく|Preis (formell)|kakaku;しょうひん|Ware / Produkt|shouhin;ひんしつ|Qualität|hinshitsu;ざいこ|Lagerbestand|zaiko;うりば|Verkaufsabteilung|uriba;れじ|Kasse|reji;れしーと|Kassenbon|reshiito;りょうしゅうしょ|Quittung|ryoushuusho;おつり|Wechselgeld|otsuri;げんきん|Bargeld|genkin;くれじっとかーど|Kreditkarte|kurejitto kaado;しはらい|Bezahlung|shiharai;わりびき|Rabatt|waribiki;せーる|Sale / Sonderangebot|seeru;ちゅうもん|Bestellung|chuumon;はいたつ|Lieferung|haitatsu;そうりょう|Versandkosten|souryou;へんぴん|Rückgabe (Ware)|henpin;こうかん|Umtausch|koukan;うりきれ|ausverkauft|urikire;むりょう|kostenlos|muryou;ゆうりょう|kostenpflichtig|yuuryou;ごうけい|Gesamtsumme|goukei;しょうひぜい|Verbrauchssteuer|shouhizei;かう|kaufen|kau;うる|verkaufen|uru;はらう|bezahlen|harau;えらぶ|auswählen|erabu;ためす|ausprobieren|tamesu`],
['time2','⏰','Zeit & Häufigkeit',`じかん|Zeit / Stunde|jikan;ふん|Minute|fun;びょう|Sekunde|byou;はん|halb (Uhrzeit)|han;ごぜん|vormittags|gozen;ごご|nachmittags|gogo;しょうご|Mittag (12 Uhr)|shougo;まよなか|Mitternacht|mayonaka;まいあさ|jeden Morgen|maiasa;まいばん|jeden Abend|maiban;まいしゅう|jede Woche|maishuu;まいつき|jeden Monat|maitsuki;まいとし|jedes Jahr|maitoshi;こんしゅう|diese Woche|konshuu;らいしゅう|nächste Woche|raishuu;せんしゅう|letzte Woche|senshuu;こんげつ|dieser Monat|kongetsu;らいげつ|nächster Monat|raigetsu;せんげつ|letzter Monat|sengetsu;ことし|dieses Jahr|kotoshi;らいねん|nächstes Jahr|rainen;きょねん|letztes Jahr|kyonen;いつも|immer|itsumo;よく|oft|yoku;ときどき|manchmal|tokidoki;たまに|gelegentlich|tama ni;ほとんど|fast / größtenteils|hotondo;ぜんぜん|überhaupt nicht|zenzen;すぐ|sofort|sugu;あとで|später|ato de`],
['verbs2','⚡','Weitere Verben',`あつめる|sammeln|atsumeru;すてる|wegwerfen|suteru;ひろう|aufheben|hirou;さがす|suchen|sagasu;みつける|finden|mitsukeru;なくす|verlieren (Gegenstand)|nakusu;なおす|reparieren|naosu;こわす|kaputtmachen|kowasu;こわれる|kaputtgehen|kowareru;はじめる|anfangen|hajimeru;おわる|enden|owaru;つづける|fortsetzen|tsuzukeru;やめる|aufhören|yameru;ふえる|zunehmen|fueru;へる|abnehmen|heru;かえる|ändern|kaeru;かわる|sich verändern|kawaru;ふやす|vermehren|fuyasu;へらす|reduzieren|herasu;そだてる|aufziehen / züchten|sodateru;そだつ|aufwachsen|sodatsu;うまれる|geboren werden|umareru;しぬ|sterben|shinu;いきる|leben|ikiru;まける|verlieren (Wettkampf)|makeru;かつ|gewinnen|katsu;はじめて|zum ersten Mal|hajimete;たしかめる|bestätigen / überprüfen|tashikameru;きづく|bemerken|kizuku;つたえる|mitteilen|tsutaeru`],
['adverbs','🔀','Adverbien & Verbindungen',`とても|sehr|totemo;かなり|ziemlich|kanari;すごく|sehr (umgangssprachlich)|sugoku;もっと|mehr|motto;いちばん|am meisten|ichiban;すこし|ein bisschen|sukoshi;ちょっと|ein wenig (umgangssprachlich)|chotto;たくさん|viel|takusan;いっぱい|voll / sehr viel|ippai;だいたい|ungefähr|daitai;おそらく|vermutlich|osoraku;きっと|bestimmt|kitto;ぜったいに|auf jeden Fall|zettai ni;もし|falls|moshi;もしも|falls (betont)|moshimo;だから|deshalb|dakara;それで|und so / daraufhin|sorede;しかし|jedoch|shikashi;でも|aber|demo;そして|und dann|soshite;それから|danach|sorekara;また|wieder / auch|mata;さらに|darüber hinaus|sarani;それに|außerdem|soreni;ところで|übrigens|tokorode;まず|zuerst|mazu;つぎに|als Nächstes|tsugi ni;さいごに|zum Schluss|saigo ni;とくに|besonders|toku ni;じつは|in Wirklichkeit|jitsu wa`],
['school2','🎒','Schule & Universität',`しょうがっこう|Grundschule|shougakkou;ちゅうがっこう|Mittelschule|chuugakkou;こうこう|Oberschule|koukou;だいがく|Universität|daigaku;だいがくせい|Student/in|daigakusei;せいと|Schüler/in|seito;きょうし|Lehrer/in (Beruf)|kyoushi;こうちょう|Schulleiter/in|kouchou;きょうしつ|Klassenzimmer|kyoushitsu;こうどう|Aula|koudou;たいいくかん|Sporthalle|taiikukan;しょくどう|Mensa / Kantine|shokudou;こくご|Muttersprache (Schulfach)|kokugo;すうがく|Mathematik|suugaku;りか|Naturwissenschaften (Schulfach)|rika;しゃかいか|Gesellschaftskunde|shakaika;おんがくか|Musikzweig (Fachrichtung)|ongakuka;びじゅつ|Bildende Kunst|bijutsu;たいいく|Sportunterricht|taiiku;せいせき|Noten / Leistung|seiseki;てんすう|Punktzahl|tensuu;ごうかく|Bestehen einer Prüfung|goukaku;ふごうかく|Nichtbestehen|fugoukaku;よしゅう|Vorbereitung auf Unterricht|yoshuu;ふくしゅう|Wiederholung des Lernstoffs|fukushuu;あんき|Auswendiglernen|anki;さくぶん|Aufsatz|sakubun;はっぴょう|Präsentation|happyou;ろんぶん|wissenschaftliche Arbeit|ronbun;せんこう|Studienfach|senkou`],
['geography','🗺️','Geografie & Orte',`くに|Land|kuni;ちいき|Region|chiiki;とどうふけん|Präfekturen Japans|todoufuken;けん|Präfektur|ken;し|Stadt (Verwaltung)|shi;むら|Dorf|mura;いなか|ländliche Gegend|inaka;とかい|Großstadt|tokai;しゅと|Hauptstadt|shuto;こっきょう|Landesgrenze|kokkyou;たいりく|Kontinent|tairiku;はんとう|Halbinsel|hantou;かいがん|Küste|kaigan;みなと|Hafen|minato;たき|Wasserfall|taki;たに|Tal|tani;おか|Hügel|oka;へいや|Ebene|heiya;さばく|Wüste|sabaku;どうくつ|Höhle|doukutsu;おんせん|heiße Quelle|onsen;じしん|Erdbeben|jishin;ふんか|Vulkanausbruch|funka;かざん|Vulkan|kazan;しまぐに|Inselstaat|shimaguni;きた|Norden|kita;みなみ|Süden|minami;ひがし|Osten|higashi;にし|Westen|nishi;ちゅうおう|Zentrum|chuuou`]
];
for(const [id,icon,title,raw] of nextPacks){units.push({id,icon,title,desc:'Zusätzlicher Wortschatz',items:raw.split(';').map(x=>x.split('|'))})}

const extraPacks=[
['weekdays','📆','Wochentage & Kalender',`げつようび|Montag|getsuyoubi;かようび|Dienstag|kayoubi;すいようび|Mittwoch|suiyoubi;もくようび|Donnerstag|mokuyoubi;きんようび|Freitag|kinyoubi;どようび|Samstag|doyoubi;にちようび|Sonntag|nichiyoubi;しゅうまつ|Wochenende|shuumatsu;へいじつ|Werktag|heijitsu;きゅうじつ|freier Tag|kyuujitsu;しゅくじつ|Feiertag|shukujitsu;たんじょうび|Geburtstag|tanjoubi;きねんび|Jahrestag|kinenbi;ひづけ|Datum|hizuke;こよみ|Kalender|koyomi;よていひょう|Terminplan|yoteihyou;いちにち|ein Tag|ichinichi;ふつか|zwei Tage / zweiter Tag|futsuka;みっか|drei Tage / dritter Tag|mikka;よっか|vier Tage / vierter Tag|yokka;いつか|fünf Tage / fünfter Tag|itsuka;むいか|sechs Tage / sechster Tag|muika;なのか|sieben Tage / siebter Tag|nanoka;ようか|acht Tage / achter Tag|youka;ここのか|neun Tage / neunter Tag|kokonoka;とおか|zehn Tage / zehnter Tag|tooka;はつか|zwanzigster Tag|hatsuka;ついたち|erster Tag des Monats|tsuitachi;つき|Monat / Mond|tsuki;ねん|Jahr|nen`],
['quantities','🔢','Mengen & Zähler',`ひとつ|ein Stück|hitotsu;ふたつ|zwei Stück|futatsu;みっつ|drei Stück|mittsu;よっつ|vier Stück|yottsu;いつつ|fünf Stück|itsutsu;むっつ|sechs Stück|muttsu;ななつ|sieben Stück|nanatsu;やっつ|acht Stück|yattsu;ここのつ|neun Stück|kokonotsu;とお|zehn Stück|too;ひとり|eine Person|hitori;ふたり|zwei Personen|futari;さんにん|drei Personen|sannin;よにん|vier Personen|yonin;ごにん|fünf Personen|gonin;いっぽん|ein langes Objekt|ippon;にほん|zwei lange Objekte|nihon;さんぼん|drei lange Objekte|sanbon;いちまい|ein flaches Objekt|ichimai;にまい|zwei flache Objekte|nimai;さんまい|drei flache Objekte|sanmai;いっさつ|ein Buch (Zähler)|issatsu;にさつ|zwei Bücher (Zähler)|nisatsu;さんさつ|drei Bücher (Zähler)|sansatsu;いっぴき|ein kleines Tier|ippiki;にひき|zwei kleine Tiere|nihiki;さんびき|drei kleine Tiere|sanbiki;はんぶん|Hälfte|hanbun;ぜんぶ|alles|zenbu;いちぶ|ein Teil|ichibu`],
['kitchen2','🥕','Weitere Lebensmittel',`じゃがいも|Kartoffel|jagaimo;にんじん|Karotte|ninjin;たまねぎ|Zwiebel|tamanegi;きゃべつ|Kohl|kyabetsu;れたす|Salat|retasu;とまと|Tomate|tomato;きゅうり|Gurke|kyuuri;なす|Aubergine|nasu;ぴーまん|Paprika (grün)|piiman;かぼちゃ|Kürbis|kabocha;だいこん|Rettich|daikon;ほうれんそう|Spinat|hourensou;きのこ|Pilz|kinoko;いちご|Erdbeere|ichigo;ぶどう|Trauben|budou;ばなな|Banane|banana;もも|Pfirsich|momo;なし|Birne (japanisch)|nashi;すいか|Wassermelone|suika;めろん|Melone|meron;れもん|Zitrone|remon;ぱん|Brot|pan;ばたー|Butter|bataa;ちーず|Käse|chiizu;よーぐると|Joghurt|yooguruto;はちみつ|Honig|hachimitsu;じゃむ|Marmelade|jamu;こしょう|Pfeffer|koshou;す|Essig|su;あぶら|Öl|abura`],
['cooking','🍳','Kochen & Küche',`やく|braten / backen|yaku;にる|kochen / schmoren|niru;ゆでる|in Wasser kochen|yuderu;むす|dämpfen|musu;あげる|frittieren|ageru;いためる|anbraten|itameru;きる|schneiden|kiru;まぜる|mischen|mazeru;そそぐ|eingießen|sosogu;あたためる|erwärmen|atatameru;さます|abkühlen lassen|samasu;こげる|anbrennen|kogeru;あじ|Geschmack|aji;におい|Geruch|nioi;しょっかん|Konsistenz im Mund|shokkan;ざいりょう|Zutat|zairyou;ぶんりょう|Menge (Rezept)|bunryou;れしぴ|Rezept|reshipi;したごしらえ|Vorbereitung der Zutaten|shitagoshirae;もりつけ|Anrichten von Speisen|moritsuke;なま|roh|nama;しんせん|frisch|shinsen;くさる|verderben|kusaru;しょうみきげん|Mindesthaltbarkeitsdatum|shoumikigen;ほぞんする|aufbewahren|hozon suru;れいとう|Einfrieren|reitou;かいとう|Auftauen|kaitou;あじみ|Probieren (Geschmack)|ajimi;おかわり|Nachschlag|okawari;たべのこし|Essensreste|tabenokoshi`],
['jobs','🧑‍💼','Berufe',`かいしゃいん|Firmenangestellte/r|kaishain;こうむいん|Beamte/r|koumuin;けいさつかん|Polizist/in|keisatsukan;しょうぼうし|Feuerwehrkraft|shouboushi;べんごし|Anwalt / Anwältin|bengoshi;さいばんかん|Richter/in|saibankan;ぎんこういん|Bankangestellte/r|ginkouin;てんいん|Verkäufer/in|tenin;りょうりにん|Koch / Köchin|ryourinin;うんてんしゅ|Fahrer/in|untenshu;ぱいろっと|Pilot/in|pairotto;きゃくしつじょうむいん|Flugbegleiter/in|kyakushitsu joumuin;えんじにあ|Ingenieur/in|enjinia;ぷろぐらまー|Programmierer/in|puroguramaa;でざいなー|Designer/in|dezainaa;けんちくか|Architekt/in|kenchikuka;のうか|Landwirt/in|nouka;りょうし|Fischer/in|ryoushi;さっか|Schriftsteller/in|sakka;きしゃ|Journalist/in|kisha;ほんやくか|Übersetzer/in|honyakuka;つうやく|Dolmetscher/in|tsuuyaku;かしゅ|Sänger/in|kashu;はいゆう|Schauspieler/in|haiyuu;がか|Maler/in|gaka;おんがくか|Musiker/in|ongakuka;せんしゅ|Sportler/in|senshu;かんとく|Trainer/in / Regisseur/in|kantoku;しゃちょう|Firmenchef/in|shachou;けいえいしゃ|Unternehmer/in|keieisha`],
['office','📎','Büro & Organisation',`じむしょ|Büro|jimusho;うけつけ|Empfang|uketsuke;かいぎしつ|Besprechungsraum|kaigishitsu;せき|Sitzplatz|seki;しょるい|Dokumente|shorui;けいやく|Vertrag|keiyaku;みつもり|Kostenvoranschlag|mitsumori;せいきゅうしょ|Rechnung (Dokument)|seikyuusho;りょうしゅう|Zahlungseingang / Erhalt|ryoushuu;きゅうりょう|Gehalt|kyuuryou;ざんぎょう|Überstunden|zangyou;しゅっきん|Arbeitsantritt|shukkin;たいきん|Feierabend (Arbeit verlassen)|taikin;きゅうけい|Pause|kyuukei;ゆうきゅう|bezahlter Urlaub|yuukyuu;めんせつ|Vorstellungsgespräch|mensetsu;りれきしょ|Lebenslauf|rirekisho;さいよう|Einstellung / Rekrutierung|saiyou;たいしょく|Ausscheiden aus Firma|taishoku;てんしょく|Jobwechsel|tenshoku;ぶしょ|Abteilung|busho;たんとう|Zuständigkeit|tantou;ぎょうむ|Arbeitsaufgabe|gyoumu;こうりつ|Effizienz|kouritsu;せいか|Arbeitsergebnis|seika;きげん|Frist / Termin|kigen;しゅうせい|Korrektur|shuusei;かくにん|Bestätigung|kakunin;しょうにん|Genehmigung|shounin;ていしゅつ|Einreichen|teishutsu`],
['emotions2','❤️','Weitere Gefühle',`まんぞく|Zufriedenheit|manzoku;ふまん|Unzufriedenheit|fuman;こうふん|Aufregung|koufun;かんどう|Rührung|kandou;しつぼう|Enttäuschung|shitsubou;こうかい|Reue|koukai;ほこり|Stolz|hokori;じしん|Selbstvertrauen|jishin;ゆうき|Mut|yuuki;おそれ|Furcht|osore;いらいら|Gereiztheit|iraira;わくわく|gespannte Vorfreude|wakuwaku;どきどき|Herzklopfen|dokidoki;ほっとする|erleichtert sein|hotto suru;おちつく|sich beruhigen|ochitsuku;なやむ|sich Sorgen machen|nayamu;あきらめる|aufgeben|akirameru;がんばる|sich anstrengen|ganbaru;たえる|aushalten|taeru;こらえる|ertragen / zurückhalten|koraeru;あこがれる|bewundern / sich sehnen|akogareru;うらやましい|neidisch|urayamashii;ねたむ|beneiden|netamu;おそれる|fürchten|osoreru;きたい|Erwartung|kitai;ねがい|Wunsch|negai;いのり|Gebet / Bitte|inori;あい|Liebe|ai;にくしみ|Hass|nikushimi;よろこび|Freude|yorokobi`],
['environment2','♻️','Umwelt & Nachhaltigkeit',`ごみ|Müll|gomi;ごみばこ|Mülleimer|gomibako;ぶんべつ|Mülltrennung|bunbetsu;りさいくる|Recycling|risaikuru;さいりよう|Wiederverwendung|sairiyou;おせん|Verschmutzung|osen;たいき|Atmosphäre|taiki;すいしつ|Wasserqualität|suishitsu;ちきゅう|Erde (Planet)|chikyuu;おんだんか|Erwärmung|ondanka;きこう|Klima|kikou;きおん|Temperatur|kion;はいきがす|Abgas|haikigasu;にさんかたんそ|Kohlendioxid|nisanka tanso;でんりょく|elektrische Energie|denryoku;たいようこう|Sonnenlicht|taiyoukou;ふうりょく|Windkraft|fuuryoku;せきゆ|Erdöl|sekiyu;せきたん|Kohle|sekitan;てんねんがす|Erdgas|tennen gasu;しょうえね|Energiesparen|shouene;せつでん|Stromsparen|setsuden;せっすい|Wassersparen|sessui;ほご|Schutz|hogo;ほぜん|Erhaltung / Bewahrung|hozen;せいたいけい|Ökosystem|seitaikei;ぜつめつ|Aussterben|zetsumetsu;やせい|Wildnis / wildlebend|yasei;しょくぶつ|Pflanze|shokubutsu;せいぶつ|Lebewesen|seibutsu`],
['communication2','🗨️','Kommunikation & Debatte',`はなしあい|Gespräch / Diskussion|hanashiai;たいわ|Dialog|taiwa;こうしょう|Verhandlung|koushou;せっとく|Überzeugung|settoku;しゅちょう|Behauptung / Standpunkt|shuchou;ろんてん|Streitpunkt|ronten;こんきょ|Begründung / Beleg|konkyo;しょうこ|Beweis|shouko;じじつ|Tatsache|jijitsu;うわさ|Gerücht|uwasa;ごかい|Missverständnis|gokai;りかい|Verständnis|rikai;きょうかん|Empathie|kyoukan;はんろん|Gegenargument|hanron;けつろん|Schlussfolgerung|ketsuron;ようてん|Hauptpunkt|youten;がいよう|Zusammenfassung|gaiyou;しょうさい|Einzelheiten|shousai;せいかく|Genauigkeit|seikaku;あいまい|mehrdeutig / unklar|aimai;めいかく|klar / eindeutig|meikaku;ろんり|Logik|ronri;ごうりてき|rational|gouriteki;きゃっかんてき|objektiv|kyakkanteki;しゅかんてき|subjektiv|shukanteki;ひはん|Kritik|hihan;ひょうか|Bewertung|hyouka;ていあん|Vorschlag|teian;たいあん|Gegenvorschlag|taian;ごうい|Einigung|goui`],
['technology2','🖥️','Digitale Welt',`つうしん|Kommunikation / Datenübertragung|tsuushin;つうち|Benachrichtigung|tsuuchi;きどう|Starten (System)|kidou;しゅうりょう|Beenden|shuuryou;さいきどう|Neustart|saikidou;とうろく|Registrierung|touroku;ろぐいん|Login|roguin;ろぐあうと|Logout|roguauto;あかうんと|Konto|akaunto;りようしゃ|Nutzer/in|riyousha;きのう|Funktion|kinou;そうさ|Bedienung|sousa;しよう|Spezifikation|shiyou;しすてむ|System|shisutemu;でーた|Daten|deeta;ふぁいる|Datei|fairu;ふぉるだ|Ordner|foruda;だうんろーど|Download|daunroodo;あっぷろーど|Upload|appuroodo;いんすとーる|Installation|insutooru;あんいんすとーる|Deinstallation|aninsutooru;ばっくあっぷ|Sicherungskopie|bakkuappu;ふっきゅう|Wiederherstellung|fukkyuu;えらー|Fehler|eraa;ばぐ|Softwarefehler|bagu;しゅうふく|Reparatur / Instandsetzung|shuufuku;せきゅりてぃ|Sicherheit (IT)|sekyuriti;あんごう|Verschlüsselung / Code|angou;にんしょう|Authentifizierung|ninshou;せつぞく|Verbindung|setsuzoku`]
];
for(const [id,icon,title,raw] of extraPacks)units.push({id,icon,title,desc:'Vertiefender Wortschatz',items:raw.split(';').map(x=>x.split('|'))});

const milestonePacks=[
['animals2','🐾','Weitere Tiere',`らいおん|Löwe|raion;とら|Tiger|tora;ぞう|Elefant|zou;きりん|Giraffe|kirin;さる|Affe|saru;くま|Bär|kuma;しか|Hirsch|shika;きつね|Fuchs|kitsune;たぬき|Marderhund|tanuki;おおかみ|Wolf|ookami;りす|Eichhörnchen|risu;ねずみ|Maus|nezumi;へび|Schlange|hebi;かえる|Frosch|kaeru;かめ|Schildkröte|kame;わに|Krokodil|wani;さめ|Hai|same;くじら|Wal|kujira;いるか|Delfin|iruka;たこ|Oktopus|tako;いか|Tintenfisch|ika;えび|Garnele|ebi;かに|Krabbe|kani;かい|Muschel|kai;ちょう|Schmetterling|chou;はち|Biene|hachi;あり|Ameise|ari;か|Mücke|ka;くも|Spinne|kumo;むし|Insekt|mushi`],
['plants','🌺','Pflanzen & Garten',`さくら|Kirschblüte|sakura;うめ|Pflaumenblüte|ume;ばら|Rose|bara;ひまわり|Sonnenblume|himawari;ちゅーりっぷ|Tulpe|chuurippu;ゆり|Lilie|yuri;きく|Chrysantheme|kiku;たんぽぽ|Löwenzahn|tanpopo;あじさい|Hortensie|ajisai;すみれ|Veilchen|sumire;たけ|Bambus|take;まつ|Kiefer|matsu;すぎ|Zeder|sugi;もみじ|Ahorn / Herbstlaub|momiji;いちょう|Ginkgobaum|ichou;えだ|Ast|eda;はっぱ|Blatt|happa;ね|Wurzel|ne;み|Frucht|mi;たね|Samen|tane;つぼみ|Knospe|tsubomi;はなびら|Blütenblatt|hanabira;くき|Stängel|kuki;こけ|Moos|koke;しばふ|Rasen|shibafu;はたけ|Feld|hatake;たんぼ|Reisfeld|tanbo;みずやり|Gießen (Pflanzen)|mizuyari;うえる|pflanzen|ueru;さく|blühen|saku`],
['housework','🧹','Hausarbeit',`せんたく|Wäschewaschen|sentaku;そうじ|Putzen|souji;かたづけ|Aufräumen|katazuke;ごみだし|Müll hinausbringen|gomidashi;せんざい|Waschmittel|senzai;せっけん|Seife|sekken;しゃんぷー|Shampoo|shanpuu;りんす|Haarspülung|rinsu;はぶらし|Zahnbürste|haburashi;はみがきこ|Zahnpasta|hamigakiko;たおる|Handtuch|taoru;ぞうきん|Putzlappen|zoukin;ほうき|Besen|houki;ちりとり|Kehrschaufel|chiritori;そうじき|Staubsauger|soujiki;ばけつ|Eimer|baketsu;すぽんじ|Schwamm|suponji;ふきん|Geschirrtuch|fukin;せんたくもの|Wäsche|sentakumono;ものほし|Wäscheständer|monohoshi;あいろん|Bügeleisen|airon;たたむ|zusammenfalten|tatamu;ふく|abwischen|fuku;みがく|polieren / putzen|migaku;かわかす|trocknen (etwas)|kawakasu;ほす|zum Trocknen aufhängen|hosu;ぬれる|nass werden|nureru;よごれる|schmutzig werden|yogoreru;きれいにする|sauber machen|kirei ni suru;せいり|Ordnen / Sortieren|seiri`],
['family2','👨‍👩‍👧','Familie & Lebensphasen',`あかちゃん|Baby|akachan;ようじ|Kleinkind|youji;しょうねん|Junge / Jugendlicher|shounen;しょうじょ|Mädchen / Jugendliche|shoujo;わかもの|junger Mensch|wakamono;こうれいしゃ|älterer Mensch|koureisha;しんせき|Verwandte|shinseki;おじ|Onkel (eigener)|oji;おば|Tante (eigene)|oba;いとこ|Cousin / Cousine|itoko;おい|Neffe|oi;めい|Nichte|mei;むすこ|Sohn|musuko;むすめ|Tochter|musume;きょうだい|Geschwister|kyoudai;しまい|Schwestern|shimai;ちょうなん|ältester Sohn|chounan;ちょうじょ|älteste Tochter|choujo;すえっこ|jüngstes Kind|suekko;けっこん|Heirat|kekkon;りこん|Scheidung|rikon;しゅっさん|Geburt (Entbindung)|shussan;こそだて|Kindererziehung|kosodate;せいちょう|Wachstum|seichou;せいじん|Volljährigkeit|seijin;じんせい|Leben (Lebensweg)|jinsei;せいかつ|Alltagsleben|seikatsu;おもいで|Erinnerung|omoide;せだい|Generation|sedai;かてい|Haushalt / Familie|katei`],
['health2','🏥','Medizin & Pflege',`しょうじょう|Symptom|shoujou;ずつう|Kopfschmerz|zutsuu;ふくつう|Bauchschmerz|fukutsuu;はきけ|Übelkeit|hakike;めまい|Schwindel|memai;はなみず|laufende Nase|hanamizu;くしゃみ|Niesen|kushami;のど|Hals / Kehle|nodo;はれる|anschwellen|hareru;はれ|Schwellung|hare;ほね|Knochen|hone;きんにく|Muskel|kinniku;けつえき|Blut|ketsueki;しんぞう|Herz (Organ)|shinzou;はい|Lunge|hai;い|Magen|i;ちょう|Darm|chou;ひふ|Haut|hifu;めがね|Brille|megane;こんたくと|Kontaktlinse|kontakuto;しょほうせん|Rezept (Arzt)|shohousen;ちゅうしゃ|Spritze / Injektion|chuusha;てんてき|Infusion|tenteki;けんさ|Untersuchung / Test|kensa;しゅじゅつ|Operation|shujutsu;にゅういん|Krankenhausaufnahme|nyuuin;たいいん|Krankenhausentlassung|taiin;かいふく|Genesung|kaifuku;よぼう|Vorbeugung|yobou;えいせい|Hygiene|eisei`],
['economy2','💹','Wirtschaft & Finanzen',`しゅうにゅう|Einkommen|shuunyuu;ししゅつ|Ausgaben|shishutsu;よさん|Budget|yosan;ちょきん|Ersparnisse|chokin;こうざ|Bankkonto|kouza;りそく|Zinsen|risoku;かりいれ|Kreditaufnahme|kariire;へんさい|Rückzahlung|hensai;とうし|Investition|toushi;りえき|Gewinn|rieki;そんしつ|Verlust|sonshitsu;うりあげ|Umsatz|uriage;こすと|Kosten|kosuto;ひよう|Aufwand / Unkosten|hiyou;じゅよう|Nachfrage|juyou;きょうきゅう|Angebot (Markt)|kyoukyuu;ぶっか|Preisniveau|bukka;いんふれ|Inflation|infure;でふれ|Deflation|defure;ふけいき|Rezession|fukeiki;けいき|Konjunktur|keiki;こよう|Beschäftigung|koyou;しつぎょう|Arbeitslosigkeit|shitsugyou;ろうどう|Arbeit (wirtschaftlich)|roudou;ちんぎん|Lohn|chingin;ぜいきん|Steuern|zeikin;ねあげ|Preiserhöhung|neage;ねさげ|Preissenkung|nesage;ぼうえき|Handel zwischen Ländern|boueki;ゆしゅつ|Export|yushutsu`],
['arts','🎭','Kunst & Kultur',`げいじゅつ|Kunst|geijutsu;さくひん|Werk / Kunstwerk|sakuhin;てんらんかい|Ausstellung|tenrankai;えんげき|Theateraufführung|engeki;ぶたい|Bühne|butai;きゃくせき|Zuschauerplätze|kyakuseki;かんきゃく|Publikum|kankyaku;こうえん|Aufführung|kouen;えんそう|Musikaufführung|ensou;おんがくたい|Musikgruppe|ongakutai;がっき|Musikinstrument|gakki;おんぷ|Musiknote|onpu;りずむ|Rhythmus|rizumu;めろでぃー|Melodie|merodii;かし|Liedtext|kashi;さっきょく|Komposition|sakkyoku;さくし|Textdichtung|sakushi;ろくが|Videoaufnahme|rokuga;へんしゅう|Bearbeitung / Schnitt|henshuu;かんとく|Regie|kantoku;きゃくほん|Drehbuch|kyakuhon;ものがたり|Erzählung|monogatari;しゅじんこう|Hauptfigur|shujinkou;とうじょうじんぶつ|Figur (Erzählung)|toujoujinbutsu;けつまつ|Ende einer Geschichte|ketsumatsu;ひょうげん|Ausdruck|hyougen;そうぞう|Vorstellung / Fantasie|souzou;そうさく|kreatives Schaffen|sousaku;でんせつ|Legende|densetsu;しんわ|Mythos|shinwa`],
['science2','🔬','Wissenschaft & Forschung',`じっけん|Experiment|jikken;かせつ|Hypothese|kasetsu;りろん|Theorie|riron;ほうほう|Methode|houhou;ぶんせき|Analyse|bunseki;かんさつ|Beobachtung|kansatsu;そくてい|Messung|sokutei;すうち|Zahlenwert|suuchi;でーたぶんせき|Datenanalyse|deeta bunseki;けいさん|Berechnung|keisan;すうしき|Formel|suushiki;ぶつり|Physik|butsuri;かがく|Chemie|kagaku;せいぶつがく|Biologie|seibutsugaku;ちりがく|Geografie (Wissenschaft)|chirigaku;てんもんがく|Astronomie|tenmongaku;しんりがく|Psychologie|shinrigaku;いがく|Medizin (Wissenschaft)|igaku;こうがく|Ingenieurwissenschaft|kougaku;すうがく|Mathematik|suugaku;げんそ|Element (Chemie)|genso;ぶんし|Molekül|bunshi;げんし|Atom|genshi;さいぼう|Zelle|saibou;いでんし|Gen|idenshi;しんか|Evolution|shinka;じゅうりょく|Schwerkraft|juuryoku;おんど|Temperatur|ondo;あつりょく|Druck|atsuryoku;そくど|Geschwindigkeit|sokudo`],
['politics2','🏛️','Politik & Verwaltung',`せいじ|Politik|seiji;せいとう|politische Partei|seitou;ぎかい|Parlament|gikai;ぎいん|Abgeordnete/r|giin;せんきょ|Wahl|senkyo;とうひょう|Stimmabgabe|touhyou;ゆうけんしゃ|Wahlberechtigte/r|yuukensha;こうほ|Kandidat/in|kouho;だいひょう|Vertreter/in|daihyou;しゅしょう|Premierminister/in|shushou;だいとうりょう|Präsident/in|daitouryou;ちじ|Gouverneur/in|chiji;しちょう|Bürgermeister/in|shichou;ぎょうせい|Verwaltung|gyousei;せいさく|Politikmaßnahme|seisaku;かいかく|Reform|kaikaku;せいど|System / Institution|seido;こうきょう|öffentlich|koukyou;こくさい|international|kokusai;がいこう|Diplomatie|gaikou;きょうてい|Abkommen|kyoutei;じょうやく|Vertrag (zwischen Staaten)|jouyaku;どうめい|Bündnis|doumei;ふんそう|Konflikt|funsou;へいわてき|friedlich|heiwateki;みんしゅしゅぎ|Demokratie|minshushugi;けんぽう|Verfassung|kenpou;しほう|Justiz|shihou;りっぽう|Gesetzgebung|rippou;ぎょうせいきかん|Behörde|gyousei kikan`],
['weather2','🌧️','Wetterberichte',`てんきよほう|Wettervorhersage|tenkiyohou;よほう|Vorhersage|yohou;はれ|sonniges Wetter|hare;くもり|bewölktes Wetter|kumori;こさめ|leichter Regen|kosame;おおあめ|Starkregen|ooame;ゆきぐも|Schneewolke|yukigumo;ふぶき|Schneesturm|fubuki;ひょう|Hagel|hyou;しも|Frost|shimo;きり|Nebel|kiri;つゆ|Regenzeit|tsuyu;かんそう|Trockenheit|kansou;しつど|Luftfeuchtigkeit|shitsudo;さいこうきおん|Höchsttemperatur|saikou kion;さいていきおん|Tiefsttemperatur|saitei kion;こうすいかくりつ|Regenwahrscheinlichkeit|kousui kakuritsu;ふうそく|Windgeschwindigkeit|fuusoku;かぜむき|Windrichtung|kazemuki;きあつ|Luftdruck|kiatsu;こうきあつ|Hochdruckgebiet|koukiatsu;ていきあつ|Tiefdruckgebiet|teikiatsu;ぜんせん|Wetterfront|zensen;ぼうふう|starker Sturmwind|boufuu;こうずい|Überschwemmung|kouzui;どしゃくずれ|Erdrutsch|doshakuzure;ひでり|Dürre|hideri;ねったいや|Tropennacht|nettaiya;もうしょ|extreme Hitze|mousho;かんぱ|Kältewelle|kanpa`],
['travel2','🧳','Reisen & Unterkunft',`かんこう|Sightseeing|kankou;かんこうきゃく|Tourist/in|kankoukyaku;めいしょ|Sehenswürdigkeit|meisho;あんない|Führung / Information|annai;がいど|Reiseführer/in|gaido;つあー|Tour|tsuaa;にってい|Reiseplan / Zeitplan|nittei;たび|Reise|tabi;しゅくはく|Übernachtung|shukuhaku;ちぇっくいん|Check-in|chekkuin;ちぇっくあうと|Check-out|chekkuauto;ふろんと|Hotelrezeption|furonto;へやだい|Zimmerpreis|heyadai;しんぐる|Einzelzimmer|shinguru;だぶる|Doppelzimmer|daburu;ついん|Zweibettzimmer|tsuin;あさしょく|Frühstück (Hotel)|asashoku;ゆうしょく|Abendessen|yuushoku;きんえん|Rauchverbot|kin'en;きつえん|Rauchen|kitsuen;りょうがえ|Geldwechsel|ryougae;ぱすぽーと|Reisepass|pasupooto;びざ|Visum|biza;ぜいかん|Zoll|zeikan;にゅうこく|Einreise|nyuukoku;しゅっこく|Ausreise|shukkoku;こくせき|Staatsangehörigkeit|kokuseki;たいざい|Aufenthalt|taizai;おみやげ|Mitbringsel|omiyage;めんぜいてん|Duty-free-Shop|menzeiten`],
['language2','📝','Sprache & Lernen',`はつおん|Aussprache|hatsuon;あくせんと|Akzent|akusento;いんとねーしょん|Intonation|intoneeshon;ぶんぽう|Grammatik|bunpou;ごい|Wortschatz|goi;たんご|Vokabel|tango;ぶん|Satz|bun;ぶんしょう|Text|bunshou;だんらく|Absatz|danraku;もじ|Schriftzeichen|moji;ひらがな|Hiragana|hiragana;かたかな|Katakana|katakana;ろーまじ|Romaji|roomaji;おんせつ|Silbe|onsetsu;どうし|Verb|doushi;めいし|Nomen|meishi;けいようし|Adjektiv|keiyoushi;ふくし|Adverb|fukushi;じょし|Partikel|joshi;じせい|Zeitform|jisei;かこけい|Vergangenheitsform|kakokei;ひてい|Verneinung|hitei;ぎもん|Frage / Zweifel|gimon;めいれい|Befehl|meirei;けいご|Höflichkeitssprache|keigo;そんけいご|respektvolle Sprache|sonkeigo;けんじょうご|bescheidene Sprache|kenjougo;ふつうけい|informelle Form|futsuukei;ていねいご|höfliche Sprache|teineigo;れいぶん|Beispielsatz|reibun`]
];
for(const [id,icon,title,raw] of milestonePacks)units.push({id,icon,title,desc:'Wortschatz für fortgeschrittenes Lernen',items:raw.split(';').map(x=>x.split('|'))});

units.push(
{id:'music2',icon:'🎼',title:'Musik & Klang',desc:'Weitere musikalische Begriffe',items:`おんかい|Tonleiter|onkai;おんてい|Tonhöhe|ontei;おんしつ|Klangqualität|onshitsu;おんりょう|Lautstärke|onryou;おんがくかい|Konzert|ongakukai;がっしょう|Chorgesang|gasshou;どくしょう|Sologesang|dokushou;きょく|Musikstück|kyoku;しんきょく|neues Musikstück|shinkyoku;めいきょく|berühmtes Musikstück|meikyoku;こもりうた|Wiegenlied|komoriuta;どうよう|Kinderlied|douyou;みんよう|Volkslied|minyou;こてんおんがく|klassische Musik|koten ongaku;でんしおんがく|elektronische Musik|denshi ongaku;かんげんがく|Orchestermusik|kangengaku;げんがっき|Saiteninstrument|gengakki;かんがっき|Blasinstrument|kangakki;だがっき|Schlaginstrument|dagakki;ばいおりん|Violine|baiorin;ふるーと|Flöte|furuuto;とらんぺっと|Trompete|toranpetto;ちぇろ|Cello|chero;くらりねっと|Klarinette|kurarinetto;おーぼえ|Oboe|ooboe;はーぷ|Harfe|haapu;しきしゃ|Dirigent/in|shikisha;がくふ|Notenblatt|gakufu;れんだん|Klavier zu vier Händen|rendan;そっきょう|Improvisation|sokkyou`.split(';').map(x=>x.split('|'))},
{id:'community2',icon:'🏘️',title:'Gemeinschaft & Dienste',desc:'Öffentliches Leben',items:`ちょうないかい|Nachbarschaftsverein|chounaikai;じちかい|Anwohnerverein|jichikai;ぼらんてぃあ|Ehrenamtliche/r|borantia;ぼきん|Spendenaktion|bokin;きふ|Spende|kifu;ふくし|Wohlfahrt|fukushi;かいご|Pflege / Betreuung|kaigo;ほいく|Kinderbetreuung|hoiku;ほいくえん|Kindertagesstätte|hoikuen;ようちえん|Kindergarten|youchien;じどうかん|Kinderzentrum|jidoukan;こうみんかん|Gemeindezentrum|kouminkan;しゅうかい|Versammlung|shuukai;かいらんばん|Rundschreiben in der Nachbarschaft|kairanban;おしらせ|Mitteilung|oshirase;けいじばん|Schwarzes Brett|keijiban;まちづくり|Stadtentwicklung durch Bürger|machizukuri;ちいきかつどう|Gemeinschaftsaktivität|chiiki katsudou;ぼうさい|Katastrophenvorsorge|bousai;ひなん|Evakuierung|hinan;ひなんじょ|Notunterkunft|hinanjo;ひじょうぐち|Notausgang|hijouguchi;きゅうえん|Nothilfe / Hilfsmaßnahmen|kyuuen;きゅうじょ|Rettungsaktion|kyuujo;さいがい|Katastrophe|saigai;ひさいしゃ|Katastrophenopfer|hisaisha;しえん|Unterstützung|shien;きょうどう|gemeinschaftliches Handeln|kyoudou;こうりゅう|Austausch / Begegnung|kouryuu;さんか|Teilnahme|sanka`.split(';').map(x=>x.split('|'))});

// Stage 2: curated thematic expansion; existing indices remain unchanged.
const advancedPacks=[
['legal','⚖️','Recht & Verträge',`さいばん|Gerichtsverfahren|saiban;さいばんしょ|Gericht|saibansho;そしょう|Klage|soshou;ひこく|Angeklagte/r|hikoku;げんこく|Kläger/in|genkoku;しょうにん|Zeuge / Zeugin|shounin;はんけつ|Urteil|hanketsu;ばっきん|Geldstrafe|bakkin;けいばつ|Strafe|keibatsu;はんざい|Straftat|hanzai;たいほ|Festnahme|taiho;ちょうさ|Ermittlung / Untersuchung|chousa;しょうこひん|Beweisstück|shoukohin;いほう|rechtswidrig|ihou;ごうほう|rechtmäßig|gouhou;きょか|Erlaubnis / Genehmigung|kyoka;しんせい|Antrag|shinsei;てつづき|Verfahren / Formalität|tetsuzuki;しょめい|Unterschrift|shomei;どうい|Einverständnis|doui`],
['psychology','🧠','Psychologie & Verhalten',`せいかく|Persönlichkeit|seikaku;こうどう|Verhalten|koudou;たいど|Haltung / Einstellung|taido;どうき|Motivation / Anlass|douki;よくぼう|Verlangen|yokubou;しゅうちゅう|Konzentration|shuuchuu;ちゅうい|Aufmerksamkeit|chuui;きおく|Gedächtnis|kioku;ぼうきゃく|Vergessen|boukyaku;にんち|Wahrnehmung / Kognition|ninchi;はんだん|Urteilsvermögen|handan;けってい|Entscheidung|kettei;せんたく|Auswahl|sentaku;はんのう|Reaktion|hannou;しげき|Reiz|shigeki;すとれす|Stress|sutoresu;きゅうそく|Erholung / Ruhe|kyuusoku;すいみん|Schlaf|suimin;ふみん|Schlaflosigkeit|fumin;じこひょうか|Selbstbewertung|jiko hyouka`],
['business','📊','Geschäft & Management',`きぎょう|Unternehmen|kigyou;じぎょう|Geschäftstätigkeit|jigyou;きかく|Planung / Projektidee|kikaku;せんりゃく|Strategie|senryaku;もくひょう|Ziel|mokuhyou;たっせい|Erreichen eines Ziels|tassei;かんり|Management / Verwaltung|kanri;うんえい|Betrieb / Organisation|un'ei;えいぎょう|Vertrieb|eigyou;こきゃく|Kundschaft|kokyaku;とりひき|Geschäftstransaktion|torihiki;しょうだん|Geschäftsverhandlung|shoudan;きょうそう|Wettbewerb|kyousou;しじょう|Markt|shijou;しじょうちょうさ|Marktforschung|shijou chousa;こうこく|Werbeanzeige / Reklame|koukoku;せんでん|Werbung / Promotion|senden;ぶらんど|Marke|burando;せいひん|Produkt|seihin;さーびす|Dienstleistung|saabisu`],
['emergency','🚨','Notfälle & Sicherheit',`きんきゅう|Notfall|kinkyuu;ひじょう|Notlage|hijou;きゅうきゅう|Erste Hilfe / Notversorgung|kyuukyuu;きゅうきゅうたい|Rettungsteam|kyuukyuutai;かじ|Brand|kaji;かさい|Feuerkatastrophe|kasai;しょうか|Brandbekämpfung|shouka;けむり|Rauch|kemuri;けいほう|Warnung / Alarm|keihou;けいほうき|Alarmgerät|keihouki;ひなんけいろ|Fluchtweg|hinan keiro;きけんぶつ|Gefahrstoff|kikenbutsu;ぼうご|Schutz / Abwehr|bougo;あんぜんたいさく|Sicherheitsmaßnahme|anzen taisaku;じこぼうし|Unfallverhütung|jiko boushi;おうきゅうしょち|Erste-Hilfe-Maßnahme|oukyuu shochi;きゅうじょしゃ|Retter/in|kyuujosha;ひがい|erlittener Schaden|higai;そんがい|finanzieller Schaden|songai;ふっこう|Wiederaufbau|fukkou`],
['architecture','🏗️','Bau & Architektur',`けんちく|Architektur / Bau|kenchiku;けんせつ|Bauausführung|kensetsu;せっけい|Entwurf / Konstruktion|sekkei;ずめん|Bauzeichnung|zumen;こうじ|Bauarbeiten|kouji;げんば|Baustelle / Einsatzort|genba;きそ|Fundament|kiso;はしら|Säule|hashira;やね|Dach|yane;かいだん|Treppe|kaidan;えれべーたー|Aufzug|erebeetaa;えすかれーたー|Rolltreppe|esukareetaa;いりぐち|Eingang|iriguchi;でぐち|Ausgang|deguchi;ろうか|Flur|rouka;ちか|Untergeschoss|chika;おくじょう|Dachterrasse|okujou;かいそう|Stockwerk|kaisou;こうぞう|Struktur / Konstruktion|kouzou;ざいりょう|Baumaterial|zairyou`],
['agriculture','🌾','Landwirtschaft',`のうぎょう|Landwirtschaft|nougyou;さくもつ|Feldfrucht|sakumotsu;しゅうかく|Ernte|shuukaku;さいばい|Anbau|saibai;ひりょう|Dünger|hiryou;のうやく|Pestizid|nouyaku;どじょう|Boden (Erde)|dojou;かんがい|Bewässerung|kangai;たねまき|Aussaat|tanemaki;はつが|Keimung|hatsuga;のうじょう|Bauernhof|noujou;ぼくじょう|Weide / Ranch|bokujou;ちくさん|Viehzucht|chikusan;かちく|Nutztiere|kachiku;ぎゅうにゅうせいひん|Milchprodukte|gyuunyuu seihin;こめ|Reis (ungekocht)|kome;こむぎ|Weizen|komugi;だいず|Sojabohne|daizu;とうもろこし|Mais|toumorokoshi;しょくりょう|Nahrungsmittel|shokuryou`],
['education3','🎓','Bildung & Forschung',`きょういく|Bildung / Erziehung|kyouiku;がくしゅう|Lernen|gakushuu;しどう|Anleitung / Betreuung|shidou;こうぎ|Vorlesung|kougi;ぜみ|Seminar|zemi;けんしゅう|Fortbildung|kenshuu;きょうざい|Lehrmaterial|kyouzai;かだい|Aufgabe / Herausforderung|kadai;じゅこう|Kursteilnahme|jukou;じゅけん|Prüfung ablegen|juken;にゅうがく|Schuleintritt / Immatrikulation|nyuugaku;しんがく|Weiterbildung an höherer Schule|shingaku;がくひ|Studiengebühren|gakuhi;しょうがくきん|Stipendium|shougakukin;がくい|akademischer Grad|gakui;はかせ|Doktortitel|hakase;しゅうし|Masterabschluss|shuushi;がくし|Bachelorabschluss|gakushi;せんもん|Fachgebiet|senmon;せんもんか|Fachperson|senmonka`],
['relationships3','🤲','Soziale Beziehungen',`であい|Begegnung|deai;わかれ|Abschied / Trennung|wakare;さいかい|Wiedersehen|saikai;こうさい|Umgang / Beziehung|kousai;こうゆう|Freundschaft|kouyuu;ゆうじょう|Freundschaftsgefühl|yuujou;しんゆう|enger Freund / enge Freundin|shin'yuu;なかよくする|gut miteinander auskommen|nakayoku suru;つきあう|Umgang haben / zusammen sein|tsukiau;さそう|einladen / auffordern|sasou;ことわり|Absage|kotowari;れいぎ|Höflichkeit / Etikette|reigi;まなー|Manieren|manaa;しつれい|Unhöflichkeit|shitsurei;きづかい|Rücksichtnahme|kizukai;おもいやり|Mitgefühl / Rücksicht|omoiyari;きずな|Bindung|kizuna;つながり|Verbindung / Beziehung|tsunagari;きょうりょくしゃ|Unterstützer/in|kyouryokusha;ちーむわーく|Teamarbeit|chiimuwaaku`],
['literature','📚','Literatur & Sprache',`ぶんがく|Literatur|bungaku;し|Gedicht|shi;しじん|Dichter/in|shijin;たんか|Tanka-Gedicht|tanka;はいく|Haiku|haiku;ずいひつ|Essay|zuihitsu;きこうぶん|Reisebericht|kikoubun;じでん|Autobiografie|jiden;でんき|Biografie|denki;どうわ|Märchen|douwa;みんわ|Volkserzählung|minwa;かたりて|Erzähler/in|katarite;どくしゃ|Leser/in|dokusha;しゅっぱん|Veröffentlichung|shuppan;しゅっぱんしゃ|Verlag|shuppansha;へんしゅうしゃ|Redakteur/in|henshuusha;もくじ|Inhaltsverzeichnis|mokuji;ひょうし|Buchumschlag|hyoushi;あとがき|Nachwort|atogaki;いんよう|Zitat|in'you`],
 ['logic','🧩','Argumentation & Logik',`ぜんてい|Voraussetzung|zentei;すいろん|Schlussfolgerung (logisch)|suiron;すいそく|Vermutung|suisoku;かくりつ|Wahrscheinlichkeit|kakuritsu;ひかく|Vergleich|hikaku;たいしょう|Gegenüberstellung|taishou;むじゅん|Widerspruch|mujun;いっかんせい|Konsistenz|ikkansei;いっぱんか|Verallgemeinerung|ippanka;れいがい|Ausnahme|reigai;ぐたいてき|konkret|gutaiteki;ちゅうしょうてき|abstrakt|chuushouteki;ろんりてき|logisch|ronriteki;ひろんりてき|unlogisch|hironriteki;だとう|angemessen / stichhaltig|datou;せいとう|berechtigt / legitim|seitou;ふせいかく|ungenau|fuseikaku;めいりょう|deutlich|meiryou;こんらん|Verwirrung|konran;せいりする|ordnen / strukturieren|seiri suru`]
];
advancedPacks.push(
 ['appliances3','🔌','Haushaltsgeräte',`せんたくき|Waschmaschine|sentakuki;れいぞうこ|Kühlschrank|reizouko;そうじき|Staubsauger|soujiki;でんしれんじ|Mikrowelle|denshi renji;すいはんき|Reiskocher|suihanki;でんきゅう|Glühbirne|denkyuu;こんせんと|Steckdose|konsento;でんげん|Stromversorgung|dengen;りもこん|Fernbedienung|rimokon;えあこん|Klimaanlage|eakon;かしつき|Luftbefeuchter|kashitsuki;じょしつき|Luftentfeuchter|joshitsuki;せんぷうき|Ventilator|senpuuki;すとーぶ|Heizofen|sutoobu;ゆわかしき|Wasserkocher|yuwakashiki;とーすたー|Toaster|toosutaa;みきさー|Mixer|mikisaa;でんどうはぶらし|elektrische Zahnbürste|dendou haburashi;どらいやー|Föhn|doraiyaa;あいろん|Bügeleisen|airon;ふとん|Futon|futon;まくら|Kopfkissen|makura;もうふ|Decke|moufu;かーてん|Vorhang|kaaten;ごみばこ|Mülleimer|gomibako`],
 ['cityservices3','🏢','Stadt und Einrichtungen',`しやくしょ|Rathaus|shiyakusho;くやくしょ|Bezirksamt|kuyakusho;しょうぼうしょ|Feuerwache|shoubousho;けいさつしょ|Polizeiwache|keisatsusho;ほけんじょ|Gesundheitsamt|hokenjo;こうばん|Polizeihäuschen|kouban;こうきょうしょくぎょうあんていじょ|Arbeitsamt|koukyou shokugyou anteijo;はいたつ|Zustellung|haitatsu;ゆうびんうけ|Briefkasten|yuubinuke;ゆうびんきょくいん|Postangestellte/r|yuubinkyokuin;ごみしゅうしゅう|Müllabholung|gomi shuushuu;しげんごみ|Wertstoff|shigen gomi;しょりじょう|Verarbeitungsanlage|shorijou;さいせいしょり|Wiederaufbereitung|saisei shori;ちゅうりんじょう|Fahrradparkplatz|chuurinjou;こいんらんどりー|Waschsalon|koin randorii;びよういん|Friseursalon|biyouin;とこや|Barbier|tokoya;くりにっく|Klinik|kurinikku;しんりょうじょ|Arztpraxis|shinryoujo;やっきょく|Apotheke|yakkyoku;ほんや|Buchhandlung|honya;ぶんぐてん|Schreibwarenladen|bunguten;しょくひんてん|Lebensmittelgeschäft|shokuhinten;ちゅうしゃけん|Parkticket|chuushaken`],
 ['digital3','💻','Digitale Geräte und Netze',`きーぼーど|Tastatur|kiiboodo;まうす|Maus (Computer)|mausu;もにたー|Monitor|monitaa;ぷりんたー|Drucker|purintaa;すきゃなー|Scanner|sukyanaa;でーた|Daten|deeta;ふぁいる|Datei|fairu;ふぉるだー|Ordner (digital)|forudaa;あぷり|App|apuri;そふとうぇあ|Software|sofutouea;はーどうぇあ|Hardware|haadouea;ぱすわーど|Passwort|pasuwaado;あかうんと|Benutzerkonto|akaunto;ろぐいん|Anmeldung|roguin;ろぐあうと|Abmeldung|roguauto;だうんろーど|Download|daunroodo;あっぷろーど|Upload|appuroodo;ほぞん|Speichern|hozon;けんさく|Suche|kensaku;けんさくけっか|Suchergebnis|kensaku kekka;りんく|Link|rinku;さいと|Webseite|saito;ねっとわーく|Netzwerk|nettowaaku;むせん|drahtlos|musen;つうしん|Kommunikation|tsuushin`],
 ['materials3','🧱','Materialien und Werkstoffe',`きんぞく|Metall|kinzoku;てつ|Eisen|tetsu;どう|Kupfer|dou;ぎん|Silber|gin;きん|Gold|kin;あるみ|Aluminium|arumi;すてんれす|Edelstahl|sutenresu;がらす|Glas|garasu;ぷらすちっく|Kunststoff|purasuchikku;ごむ|Gummi|gomu;かわ|Leder|kawa;ぬの|Stoff|nuno;もめん|Baumwolle|momen;うーる|Wolle|uuru;しるく|Seide|shiruku;かみ|Papier|kami;だんぼーる|Pappe|danbooru;いた|Brett|ita;いたがね|Blech|itagane;せっこう|Gips|sekkou;れんが|Ziegel|renga;せめんと|Zement|semento;すな|Sand|suna;いし|Stein|ishi;ねんど|Ton|nendo`]
);
advancedPacks.push(
 ['crafttools3','🛠️','Werkzeuge und Reparaturen',`どらいばー|Schraubenzieher|doraibaa;ぺんち|Zange|penchi;のこぎり|Handsäge|nokogiri;かなづち|Hammer|kanazuchi;くぎ|Nagel (Metall)|kugi;ねじ|Schraube|neji;ぼると|Bolzen|boruto;なっと|Mutter (Schraube)|natto;すぱな|Schraubenschlüssel|supana;れんち|Schraubenschlüssel|renchi;めじゃー|Maßband|mejaa;すいへいき|Wasserwaage|suiheiki;きり|Bohrer|kiri;どりる|Bohrmaschine|doriru;やすり|Feile|yasuri;かんな|Hobel|kanna;のみ|Stemmeisen|nomi;ぺんき|Farbe (Anstrich)|penki;はけ|Pinsel|hake;ろーらー|Farbroller|rooraa;せっちゃくざい|Klebstoff|setchakuzai;がむてーぷ|Klebeband|gamuteepu;ひも|Schnur|himo;わいやー|Draht|waiyaa;てぶくろ|Arbeitshandschuh|tebukuro`],
 ['farming3','🚜','Landwirtschaftliche Arbeit',`たがやす|pflügen|tagayasu;うね|Pflanzreihe|une;なえ|Setzling|nae;びょう|Jungpflanze|byou;め|Spross|me;くき|Stängel|kuki;ね|Wurzel|ne;は|Blatt|ha;はな|Blüte|hana;み|Frucht|mi;ほ|Ähre|ho;いね|Reispflanze|ine;もみ|Reiskorn mit Spelze|momi;ぬか|Reiskleie|nuka;わら|Stroh|wara;かま|Sichel|kama;くわ|Hacke|kuwa;すき|Pflug|suki;たねいも|Pflanzkartoffel|taneimo;しゅびょう|Saatgut|shubyou;たいひ|Kompostdünger|taihi;たいさく|Maßnahme|taisaku;かんさつ|Beobachtung|kansatsu;ぼくそう|Weidegras|bokusou;えさ|Tierfutter|esa`],
 ['postal3','📮','Post und Pakete',`ゆうびんぶつ|Postsendung|yuubinbutsu;こづつみ|Päckchen|kozutsumi;こくさいゆうびん|internationale Post|kokusai yuubin;はがき|Postkarte|hagaki;てがみ|Brief|tegami;ふうとう|Briefumschlag|fuutou;きって|Briefmarke|kitte;あてな|Adresse|atena;おくりぬし|Absender/in|okurinushi;うけとりにん|Empfänger/in|uketorinin;おとどけさき|Lieferadresse|otodokesaki;おくりじょう|Versandetikett|okurijou;おいそぎびん|Expressversand|oisogibin;たくはいびん|Paketdienst|takuhai bin;ちゃくばらい|Nachnahme|chakubarai;こわれもの|zerbrechlicher Inhalt|kowaremono;われもの|zerbrechliche Ware|waremono;ついせき|Sendungsverfolgung|tsuiseki;はいそう|Auslieferung|haisou;さいはいたつ|erneute Zustellung|saihaitatsu;ふざい|Abwesenheit|fuzai;にもつうけ|Paketannahme|nimotsu uke;ほかん|Aufbewahrung|hokan;てんそう|Weiterleitung|tensou;ゆうびんばんごう|Postleitzahl|yuubin bangou`],
 ['weatherobs3','🌡️','Wetter und Klima beobachten',`きしょう|Meteorologie|kishou;きこう|Klima|kikou;きおん|Lufttemperatur|kion;ちじょう|Erdoberfläche|chijou;かんそく|Messbeobachtung|kansoku;かんそくじょ|Messstation|kansokujo;あめりょう|Regenmenge|ameryou;こうすいりょう|Niederschlagsmenge|kousuiryou;ひので|Sonnenaufgang|hinode;ひのいり|Sonnenuntergang|hinoiri;にっしょう|Sonnenscheindauer|nisshou;にっこう|Sonnenlicht|nikkou;たいようこう|Sonnenstrahlung|taiyoukou;うんりょう|Wolkenmenge|unryou;くもがた|Wolkenform|kumogata;きおんけい|Thermometer|kionkei;しつどけい|Hygrometer|shitsudokei;ふうそくけい|Anemometer|fuusokukei;あめんりょうけい|Regenmesser|amenryoukei;きあつけい|Barometer|kiatsukei;きしょうだい|Wetterstation|kishoudai;かんそくきろく|Messprotokoll|kansoku kiroku;へんか|Veränderung|henka;ねんへいきん|Jahresdurchschnitt|nenheikin;きこうへんどう|Klimawandel|kikou hendou`]
);
for(const [id,icon,title,raw] of advancedPacks)units.push({id,icon,title,desc:'Erweiterter Wortschatz',items:raw.split(';').map(x=>x.split('|'))});
units.find(u=>u.id==='technology2').items.push(
 ['ぱそこん','Computer','pasokon'],['たぶれっと','Tablet','taburetto'],['すまーとふぉん','Smartphone','sumaatofon'],['へっどほん','Kopfhörer','heddohon'],['まいく','Mikrofon','maiku'],['かめら','Kamera','kamera'],['れんず','Objektiv','renzu'],['ばってりー','Batterie','batterii'],['じゅうでんき','Ladegerät','juudenki'],['けーぶる','Kabel','keeburu'],['さーばー','Server','saabaa'],['くらうど','Cloud (IT)','kuraudo'],['でーたほご','Datenschutz','deetahogo'],['ういるす','Computervirus','uirusu'],['しすてむこうしん','Systemaktualisierung','shisutemu koushin'],['そざい','Material (Datei)','sozai'],['へんしゅう','Bearbeitung','henshuu'],['きょうゆう','Teilen (digital)','kyouyuu'],['じどうほぞん','automatisches Speichern','jidou hozon'],['ふぁいあうぉーる','Firewall','faia uooru'],['あくせす','Zugriff','akusesu'],['けんげん','Berechtigung','kengen'],['しょうにん','Genehmigung','shounin'],['ふくごうにんしょう','Mehrfachauthentifizierung','fukugou ninshou'],['じょうほうろうえい','Datenleck','jouhou rouei']
);
units.find(u=>u.id==='travel2').items.push(
 ['きっさてん','Café','kissaten'],['しゅくはくしせつ','Unterkunft','shukuhaku shisetsu'],['よやくばんごう','Buchungsnummer','yoyaku bangou'],['よやくかくにん','Buchungsbestätigung','yoyaku kakunin'],['へやのかぎ','Zimmerschlüssel','heya no kagi'],['あんないじょ','Informationsstelle','annaijo'],['りょこうがいしゃ','Reisebüro','ryokougaisha'],['りょこうしゃ','Reisende/r','ryokousha'],['かんこうあんない','Reiseinformation','kankou annai'],['しゅっぱつじこく','Abfahrtszeit','shuppatsu jikoku'],['とうちゃくじこく','Ankunftszeit','touchaku jikoku'],['しゅっぱつび','Abreisedatum','shuppatsubi'],['きこく','Rückkehr ins Heimatland','kikoku'],['きゅうこう','Expresszug','kyuukou'],['かくえきていしゃ','Nahverkehrszug','kakueki teisha'],['おうふくきっぷ','Hin- und Rückfahrkarte','oufuku kippu'],['かたみちきっぷ','einfache Fahrkarte','katamichi kippu'],['していせき','reservierter Sitzplatz','shiteiseki'],['じゆうせき','nicht reservierter Sitzplatz','jiyuuseki'],['まどがわ','Fensterplatz','madogawa'],['つうろがわ','Gangplatz','tsuurogawa'],['にもつあずかり','Gepäckaufbewahrung','nimotsu azukari'],['てにもつ','Handgepäck','tenimotsu'],['りょひ','Reisekosten','ryohi'],['しゅっちょう','Dienstreise','shucchou']
);
units.find(u=>u.id==='animals2').items.push(
 ['ぱんだ','Panda','panda'],['こあら','Koala','koara'],['かんがるー','Känguru','kangaruu'],['らくだ','Kamel','rakuda'],['さい','Nashorn','sai'],['かば','Nilpferd','kaba'],['しまうま','Zebra','shimauma'],['ひょう','Leopard','hyou'],['ちーたー','Gepard','chiitaa'],['ごりら','Gorilla','gorira'],['ちんぱんじー','Schimpanse','chinpanjii'],['おらんうーたん','Orang-Utan','oran-uutan'],['あざらし','Robbe','azarashi'],['あしか','Seelöwe','ashika'],['らっこ','Seeotter','rakko'],['ぺんぎん','Pinguin','pengin'],['ふくろう','Eule','fukurou'],['わし','Adler','washi'],['たか','Falke','taka'],['つる','Kranich','tsuru'],['はくちょう','Schwan','hakuchou'],['ふらみんご','Flamingo','furamingo'],['おうむ','Papagei','oumu'],['かも','Ente','kamo'],['はと','Taube','hato']
);
units.find(u=>u.id==='words').items.push(
 ['ゆうがた','Abend (früher Abend)','yuugata'],['まいにち','jeden Tag','mainichi'],['まいあさ','jeden Morgen','maiasa'],['まいばん','jeden Abend','maiban'],['あさって','übermorgen','asatte'],['おととい','vorgestern','ototoi'],['ひるやすみ','Mittagspause','hiruyasumi'],['おやつ','Zwischenmahlzeit','oyatsu'],['ちかく','in der Nähe','chikaku'],['となり','nebenan','tonari'],['まえ','vorne / vorher','mae'],['うしろ','hinten / danach','ushiro'],['うえ','oben / auf','ue'],['した','unten / unter','shita'],['なか','innen / innerhalb','naka'],['そと','draußen / außerhalb','soto'],['つぎ','als Nächstes','tsugi'],['さいしょ','Anfang / zuerst','saisho'],['さいご','Ende / zuletzt','saigo'],['ひるごろ','gegen Mittag','hirugoro'],['よるごろ','gegen Abend','yorugoro'],['しずか','ruhig','shizuka'],['たいせつ','wichtig','taisetsu'],['あかるい','hell','akarui'],['くらい','dunkel','kurai']
);
units.find(u=>u.id==='words').items.push(
 ['こめ','Reis (ungekocht)','kome']
);
units.find(u=>u.id==='shopping').items.push(
 ['かいものけん','Einkaufsgutschein','kaimono ken'],['ふくろだい','Tütengebühr','fukuro dai'],['むりょうこうかん','kostenloser Umtausch','muryou koukan'],['しょうひんほしょう','Produktgarantie','shouhin hoshou'],['はいそうじょうきょう','Lieferstatus','haisou joukyou'],['つうはんさいと','Onlineshop','tsuuhan saito'],['かいものよやく','Einkaufsreservierung','kaimono yoyaku'],['しょうひんきげん','Produktfrist','shouhin kigen'],['ちゅうもんばんごう','Bestellnummer','chuumon bangou'],['りょうきんせってい','Gebührenfestlegung','ryoukin settei']
);
units.find(u=>u.id==='environment2').items.push(
 ['かんきょうふか','Umweltbelastung','kankyou fuka'],['かんきょうひょうか','Umweltbewertung','kankyou hyouka'],['かんきょうかんり','Umweltmanagement','kankyou kanri'],['かんきょうほうしん','Umweltpolitik','kankyou houshin'],['かんきょうもくひょう','Umweltziel','kankyou mokuhyou'],['かんきょうきょうてい','Umweltabkommen','kankyou kyoutei'],['かんきょうきょうりょく','Umweltkooperation','kankyou kyouryoku'],['かんきょうじょうほう','Umweltinformation','kankyou jouhou'],['かんきょうきろく','Umweltdokumentation','kankyou kiroku'],['かんきょうかつどう','Umweltaktivität','kankyou katsudou'],['しぜんかんきょう','natürliche Umwelt','shizen kankyou'],['しぜんしげん','natürliche Ressourcen','shizen shigen'],['しげんかつよう','Ressourcennutzung','shigen katsuyou'],['しげんじゅんかん','Ressourcenkreislauf','shigen junkan'],['こうじょうはいすい','Industrieabwasser','koujou haisui'],['はいきぶつしょり','Abfallbehandlung','haikibutsu shori'],['おせんげん','Verschmutzungsquelle','osen gen'],['だいきぼかいはつ','Großentwicklung','daikibo kaihatsu'],['しぜんさいせい','Renaturierung','shizen saisei'],['しんりんほぜん','Walderhaltung','shinrin hozen'],['うみのほご','Meeresschutz','umi no hogo'],['せいたいけいほぜん','Ökosystemerhaltung','seitaikei hozen'],['きこうたいさく','Klimaschutzmaßnahme','kikou taisaku'],['おんだんかたいさく','Klimawandelmaßnahme','ondanka taisaku'],['かんきょうきじゅんち','Umweltgrenzwert','kankyou kijunchi'],['かんきょうほうれい','Umweltverordnung','kankyou hourei'],['かんきょうぜいせい','Umweltbesteuerung','kankyou zeisei'],['こうがいぼうし','Verschmutzungsvermeidung','kougai boushi'],['たいきおせん','Luftverschmutzung','taiki osen'],['すいおせん','Wasserverschmutzung','sui osen'],['どじょうおせん','Bodenverschmutzung','dojou osen'],['おんしつこうか','Treibhauseffekt','onshitsu kouka']
);
units.find(u=>u.id==='words').items.push(
 ['としょかん','Bibliothek','toshokan'],['ぎんこう','Bank','ginkou'],['ゆうびんきょく','Postamt','yuubinkyoku']
);
units.find(u=>u.id==='hobbies').items.push(
 ['じゅうどう','Judo','juudou'],['けんどう','Kendo','kendou'],['からて','Karate','karate'],['きゅうどう','Kyudo','kyuudou'],['すもう','Sumo','sumou'],['たいそう','Gymnastik','taisou'],['すけーと','Schlittschuhlaufen','sukeeto'],['すのーぼーど','Snowboarden','sunooboodo'],['さいくりんぐ','Radfahren','saikuringu'],['ぱずる','Puzzle','pazuru'],['おりがみ','Origami','origami'],['てづくり','Handarbeit','tedzukuri'],['どくしょかい','Lesekreis','dokusho kai'],['えんげきぶ','Theatergruppe','engekibu'],['がっしょう','Chorgesang','gasshou'],['がっきれんしゅう','Instrumentalübung','gakki renshuu'],['やまのぼり','Bergwandern','yamanobori'],['はなみ','Blütenschau','hanami'],['ぼーどげーむ','Brettspiel','boodo geemu'],
);
units.find(u=>u.id==='community2').items.push(
 ['ちいきこうりゅう','Austausch in der Nachbarschaft','chiiki kouryuu'],['じゅうみんかつどう','Aktivität von Einwohnern','juumin katsudou'],['ちいきじゅうみん','Einwohner/innen vor Ort','chiiki juumin'],['じゅうみんそうかい','Einwohnerversammlung','juumin soukai'],['ちいきしゃかい','Gemeinschaft vor Ort','chiiki shakai'],['ちいきふくし','soziale Fürsorge vor Ort','chiiki fukushi'],['みんせいいいん','Sozialberater/in','minsei iin'],['しゃかいふくしし','Sozialarbeiter/in','shakai fukushishi'],['こどもしえん','Kinderförderung','kodomo shien'],['こうれいしゃふくし','Altenfürsorge','koureisha fukushi'],['しょうがいしゃしえん','Unterstützung für Menschen mit Behinderung','shougaisha shien'],['せいかつそうだん','Lebensberatung','seikatsu soudan'],['ふくししせつ','Sozialeinrichtung','fukushi shisetsu'],['しえんきん','Unterstützungsgeld','shienkin'],['きょうどうくみあい','Genossenschaft','kyoudou kumiai'],['ちいきぼらんてぃあ','lokales Ehrenamt','chiiki borantia'],['じゅうみんさんか','Beteiligung der Einwohner','juumin sanka'],['ちいきぎょうせい','Kommunalverwaltung','chiiki gyousei'],['こうみんかんこうざ','Kurs im Gemeindezentrum','kouminkan kouza'],['ちいきかつどうほうこく','Bericht über lokale Aktivitäten','chiiki katsudou houkoku'],['しみんこうざ','Bürgerkurs','shimin kouza'],['こうきょうこうつう','öffentlicher Verkehr','koukyou koutsuu'],['こうきょうしせつ','öffentliche Einrichtung','koukyou shisetsu'],['しみんかつどう','Bürgeraktivität','shimin katsudou'],['みんかんだんたい','private Organisation','minkan dantai'],['かつどうきょてん','Aktionszentrum','katsudou kyoten'],['ちいききょういく','lokale Bildung','chiiki kyouiku'],['じゅうみんいしき','Bewusstsein der Einwohner','juumin ishiki'],['こうきょうりえき','öffentliches Interesse','koukyou rieki'],['ふくしせいさく','Sozialpolitik','fukushi seisaku'],['ちいきしげん','lokale Ressourcen','chiiki shigen'],['たすけあいかつどう','gegenseitige Hilfeleistung','tasukeai katsudou'],['こうれいしゃかい','alternde Gesellschaft','koureisha shakai'],['しゃかいさんか','gesellschaftliche Teilhabe','shakai sanka'],['ちいきかだい','lokale Aufgabe / Herausforderung','chiiki kadai'],['こうきょうさーびす','öffentliche Dienstleistung','koukyou saabisu']
);
units.find(u=>u.id==='economy2').items.push(
 ['けいざいせいちょう','Wirtschaftswachstum','keizai seichou'],['けいざいきき','Wirtschaftskrise','keizai kiki'],['けいざいかつどう','Wirtschaftstätigkeit','keizai katsudou'],['けいざいこうぞう','Wirtschaftsstruktur','keizai kouzou'],['けいざいせいさく','Wirtschaftspolitik','keizai seisaku'],['こくないそうせいさん','Bruttoinlandsprodukt','kokunai souseisan'],['こくみんしょとく','Volkseinkommen','kokumin shotoku'],['こくさいしゅうし','internationale Zahlungsbilanz','kokusai shuushi'],['ぼうえきしゅうし','Handelsbilanz','boueki shuushi'],['かわせれーと','Wechselkurs','kawase reeto'],['きんりせいさく','Zinspolitik','kinri seisaku'],['こうきょうさい','Staatsanleihe','koukyou sai'],['こっこさい','Staatsobligation','kokkosai'],['しゃさいはっこう','Ausgabe von Unternehmensanleihen','shasai hakkou'],['しじょうきんり','Marktzins','shijou kinri'],['きんゆうきき','Finanzkrise','kinyuu kiki'],['けいきへんどう','Konjunkturschwankung','keiki hendou'],['こようしゃすう','Zahl der Beschäftigten','koyoushasuu'],['ろうどうじゅよう','Arbeitskräftenachfrage','roudou juyou'],['しょうひしゃぶっか','Verbraucherpreise','shouhisha bukka'],['ぶっかしすう','Preisindex','bukka shisuu']
);
units.find(u=>u.id==='architecture').items.push(
 ['けんちくせっけい','Architekturentwurf','kenchiku sekkei'],['けんちくかくにん','Baugenehmigungsprüfung','kenchiku kakunin'],['けんちくきょか','Baugenehmigung','kenchiku kyoka'],['けんちくきじゅんほう','Bauordnung','kenchiku kijun hou'],['けんちくし','Architekt/in','kenchikushi'],['こうぞうせっけい','Tragwerksplanung','kouzou sekkei'],['せっけいず','Entwurfszeichnung','sekkeizu'],['しようしょ','Spezifikation','shiyousho'],['こうじけいかく','Bauplan','kouji keikaku'],['こうじきかん','Bauzeitraum','kouji kikan'],['けんせつひ','Baukosten','kensetsuhi'],['けんちくひ','Gebäudekosten','kenchikuhi'],['こうじひ','Bauausgaben','koujihi'],['かんりひ','Verwaltungskosten','kanrihi'],['たてものかんり','Gebäudemanagement','tatemono kanri'],['しゅうぜんひ','Reparaturkosten','shuuzenhi'],['たいしんほきょう','Erdbebenverstärkung','taishin hokyou'],['かべしん','Wandachse','kabe shin'],['こうぞうぶざい','Bauteil','kouzou buzai'],['こうじじょうけん','Bauanforderung','koujijouken'],['けんせつぎょう','Baugewerbe','kensetsugyou']
);
units.find(u=>u.id==='words').items.push(
 ['こうちゃ','Schwarztee','koucha']
);
units.find(u=>u.id==='shopping').items.push(
 ['しなだし','Warenauffüllung','shinadashi'],['しょうひんしゅるい','Produktsorte','shouhin shurui'],['しょうひんしょうさい','Produktdetails','shouhin shousai'],['てんぽ','Ladengeschäft','tenpo'],['ねっとつうはん','Onlinehandel','netto tsuuhan'],['しはらいきげん','Zahlungsfrist','shiharai kigen'],['はっそうび','Versanddatum','hassoubi'],['とりおき','Reservierung einer Ware','torioki'],['しょうひんかんり','Warenverwaltung','shouhin kanri'],['しょくひんうりば','Lebensmittelabteilung','shokuhin uriba']
);
units.find(u=>u.id==='technology2').items.push(
 ['しょうひょう','Marke / Warenzeichen','shouhyou'],['とくちょう','Merkmal','tokuchou'],['ふきゅう','Verbreitung','fukyuu'],['りようじょうきょう','Nutzungssituation','riyou joukyou'],['りようきやく','Nutzungsbedingungen','riyou kiyaku'],['たいおうきしゅ','kompatibles Modell','taiou kishu'],['ぷろぐらむげんご','Programmiersprache','puroguramu gengo'],['げんごしょり','Sprachverarbeitung','gengo shori'],['おーぷんそーす','Open Source','oopun soosu'],['じっそう','Implementierung','jissou'],['かいはつかんきょう','Entwicklungsumgebung','kaihatsu kankyou'],['じどうか','Automatisierung','jidouka'],['せいごうせい','Konsistenz','seigousei'],['そうごうせい','Kompatibilität','sougousei'],['しんごう','Signal','shingou'],['でーたしょり','Datenverarbeitung','deeta shori'],['でーたしゅうしゅう','Datenerhebung','deeta shuushuu'],['しすてむかんり','Systemverwaltung','shisutemu kanri'],['そうさせい','Bedienbarkeit','sousasei'],['あくせすせい','Zugänglichkeit','akusesusei'],['たいきゅうせい','Belastbarkeit / Haltbarkeit','taikyuu sei'],['おうとうせい','Reaktionsfähigkeit','outousei'],['かくちょうせい','Erweiterbarkeit','kakuchousei'],['きょうゆうかのう','teilbar / gemeinsam nutzbar','kyouyuu kanou'],['でんしけんしょう','elektronische Prüfung','denshi kenshou'],['けんさくきのう','Suchfunktion','kensaku kinou'],['じょうほうか','Digitalisierung','jouhouka'],['でんしけいさん','elektronische Berechnung','denshi keisan'],['あぷりけーしょん','Anwendungsprogramm','apurikeeshon'],['ふごうか','Verschlüsselung','fugouka'],['でんししょり','elektronische Verarbeitung','denshi shori'],['そうごうしすてむ','integriertes System','sougou shisutemu'],['じょうほうきょうゆう','Informationsaustausch','jouhou kyouyuu'],['しすてむこうちく','Systemaufbau','shisutemu kouchiku'],['でーたれんけい','Datenverknüpfung','deeta renkei']
);
units.find(u=>u.id==='food').items.push(
 ['おにぎり','Reisbällchen','onigiri'],['やきそば','gebratene Buchweizennudeln','yakisoba']
);
units.find(u=>u.id==='shopping').items.push(
 ['しんぴん','Neuware','shinpin'],['ちゅうこ','gebrauchte Ware','chuuko'],['しなぎれ','nicht vorrätig','shinagire'],['しょうひんだな','Warenregal','shouhin dana'],['さいずひょう','Größentabelle','saizuhyou'],['いろちがい','andere Farbvariante','irochigai'],['しちゃくしつ','Umkleidekabine','shichakushitsu'],['むりょうはいたつ','kostenlose Lieferung','muryou haitatsu'],['しゅうり','Reparatur','shuuri'],['しょうひんけん','Warengutschein','shouhinken'],['ぎふとかーど','Geschenkkarte','gifuto kaado'],['ぽいんと','Punkte (Treueprogramm)','pointo'],['かいものかご','Einkaufskorb','kaimono kago'],['しょうひんせつめい','Produktbeschreibung','shouhin setsumei']
);
units.find(u=>u.id==='office').items.push(
 ['しょくいんしつ','Mitarbeiterzimmer','shokuinshitsu'],['きんむひょう','Dienstplan','kinmuhyou'],['しゅうぎょうきそく','Arbeitsordnung','shuugyou kisoku'],['しょくむけいれき','beruflicher Werdegang','shokumu keireki'],['きゅうよめいさい','Gehaltsabrechnung','kyuuyo meisai'],['たいむかーど','Stempeluhrkarte','taimu kaado'],['しゅうろう','Beschäftigung','shuurou'],['きゅうしょく','Arbeitssuche','kyuushoku'],['さいしゅうめんせつ','Abschlussgespräch','saishuu mensetsu'],['しょくばたいけん','Berufspraktikum','shokuba taiken'],['ぎょうむないよう','Arbeitsinhalt','gyoumu naiyou'],['しょくむぶんたん','Aufgabenteilung','shokumu buntan'],['こうむ','Dienstpflicht','koumu'],['ひきつぎしょ','Übergabedokument','hikitsugisho'],['しょくばふっき','Rückkehr an den Arbeitsplatz','shokuba fukki'],['しゅっちょうひ','Reisekosten','shucchouhi'],['しょくむけんげん','Befugnis im Amt','shokumu kengen'],['こうせいひ','Wohlfahrtsausgaben','kouseihi'],['かんりしょく','Führungskraft','kanrishoku'],['しょくちょう','Abteilungsleiter/in','shokuchou'],['ぶちょう','Abteilungschef/in','buchou'],['かちょう','Teamleiter/in','kachou'],['しゅにん','verantwortliche/r Mitarbeiter/in','shunin'],['しょくばのきまり','Arbeitsplatzregel','shokuba no kimari'],['こうじょうせい','Arbeitszufriedenheit','koujousei'],['ぎょうむれんらく','Arbeitsmitteilung','gyoumu renraku'],['きゅうかしんせい','Urlaubsantrag','kyuuka shinsei'],['しゅっきんりつ','Anwesenheitsrate','shukkinritsu'],['たいしょくきん','Abfindung / Ruhestandsgeld','taishokukin'],['しょくぎょうくんれん','Berufsausbildung','shokugyou kunren'],['じんじひょうか','Personalbeurteilung','jinji hyouka'],['しょくいんかいぎ','Mitarbeiterversammlung','shokuin kaigi'],['きぎょうねんきん','Betriebsrente','kigyou nenkin'],['きゅうよたいけい','Vergütungssystem','kyuuyo taikei']
);
units.find(u=>u.id==='psychology').items.push(
 ['じこけってい','Selbstbestimmung','jiko kettei'],['じこちょうせい','Selbstregulierung','jiko chousei'],['しこうけいこう','Denkneigung','shikou keikou'],['しこうりょく','Denkvermögen','shikouryoku'],['にんちてき','kognitiv','ninchiteki'],['かんじょうてき','emotional','kanjouteki'],['りせいてき','rational','riseiteki'],['ちょっかん','Intuition','chokkan'],['けいけんち','Erfahrungswert','keikenchi'],['せんたくし','Auswahlmöglichkeit','sentakushi'],['きょうせい','Zwang / Nötigung','kyousei'],['どうちょう','Konformität','douchou'],['はんどう','Gegenreaktion','handou'],['じこぼうえい','Selbstverteidigung','jiko bouei'],['しんりてき','psychologisch','shinriteki'],['かんじょうはんのう','emotionale Reaktion','kanjou hannou'],['しんりてきあんてい','psychische Stabilität','shinriteki antei'],['しんりてきふたん','psychische Belastung','shinriteki futan'],['じこかん','Selbstbild','jikokan'],['たしゃりかい','Verständnis anderer','tasha rikai'],['かんじょうせいぎょ','Emotionsregulation','kanjou seigyo'],['しこうかいろ','Denkprozess','shikou kairo'],['けつだんりょく','Entscheidungsfähigkeit','ketsudanryoku'],['しゅうちゅうりょく','Konzentrationsfähigkeit','shuuchuuryoku'],['きおくりょく','Gedächtnisleistung','kiokuryoku']
);
units.find(u=>u.id==='architecture').items.push(
 ['けんちくようしき','Baustil','kenchiku youshiki'],['でんとうけんちく','traditionelle Architektur','dentou kenchiku'],['きんだいけんちく','moderne Architektur','kindai kenchiku'],['こうきょうけんちく','öffentlicher Bau','koukyou kenchiku'],['じゅうたくけんちく','Wohnungsbau','juutaku kenchiku'],['けんちくせいげん','Bauvorschrift','kenchiku seigen'],['けんちくきじゅん','Baustandard','kenchiku kijun'],['たいしんせっけい','erdbebensichere Planung','taishin sekkei'],['ぼうさいせっけい','Katastrophenschutzplanung','bousai sekkei'],['かんきょうせっけい','umweltgerechte Planung','kankyou sekkei'],['こうぞうぶつ','Bauwerk','kouzoubutsu'],['こうぞうざい','Baustoff','kouzouzai'],['けんちくめんせき','Gebäudefläche','kenchiku menseki'],['のべゆかめんせき','Gesamtgeschossfläche','nobe yukamenseki'],['たてものほぜん','Gebäudeerhaltung','tatemono hozen'],['ほしゅてんけん','Wartungsinspektion','hoshu tenken'],['かいそうこうじ','Umbauarbeiten','kaisou kouji'],['こうぞうきょうど','strukturelle Festigkeit','kouzou kyoudo'],['じゅうたくせつび','Wohnungsinstallationen','juutaku setsubi'],['ぼうかせつび','Brandschutzeinrichtung','bouka setsubi'],['だんねつざい','Dämmmaterial','dannetsuzai'],['けつろたいさく','Tauwasserschutz','ketsuro taisaku'],['しょうめいけいかく','Beleuchtungsplanung','shoumei keikaku'],['はいすいせつび','Entwässerungsanlage','haisui setsubi'],['たてものしんさ','Gebäudeprüfung','tatemono shinsa']
);
units.find(u=>u.id==='words').items.push(
 ['てぬぐい','Handtuch','tenugui'],['ふくろ','Tasche / Beutel','fukuro'],['たおる','Handtuch','taoru']
);
units.find(u=>u.id==='shopping').items.push(
 ['おとりよせ','Bestellung von außerhalb','otoriyose'],['しなもの','Waren','shinamono'],['はいそうび','Lieferdatum','haisoubi'],['おおがたてん','Kaufhaus / Großmarkt','oogataten'],['せんもんてん','Fachgeschäft','senmonten'],['ふくろづめ','Einpacken in eine Tüte','fukurozume'],['しょくひん','Lebensmittel','shokuhin'],['しょうみきげん','Mindesthaltbarkeitsdatum','shoumikigen'],['ほしょう','Garantie','hoshou'],['しゅうのう','Aufbewahrung','shuunou'],['かいものりれき','Kaufverlauf','kaimono rireki'],['しはらいほうほう','Zahlungsart','shiharai houhou'],['しょうひんせんたく','Produktauswahl','shouhin sentaku'],['せいさん','Bezahlvorgang','seisan'],['かかくひょう','Preisliste','kakakuhyou'],['しょうひんばんごう','Artikelnummer','shouhin bangou'],['へんぴんきげん','Rückgabefrist','henpin kigen']
);
units.find(u=>u.id==='office').items.push(
 ['じんじかんり','Personalverwaltung','jinji kanri'],['じんじいどう','Personalversetzung','jinji idou'],['じんじこうか','Personalbeurteilung','jinji kouka'],['しょくばけんしゅう','betriebliche Weiterbildung','shokuba kenshuu'],['しょくぎょうせんたく','Berufswahl','shokugyou sentaku'],['しょくむけん','berufliche Befugnis','shokumuken'],['しゅうぎょうじかん','Arbeitszeit','shuugyou jikan'],['きんむたいせい','Arbeitsorganisation','kinmu taisei'],['ふれっくすせい','Gleitzeitregelung','furekkusu sei'],['じたんきんむ','verkürzte Arbeitszeit','jitan kinmu'],['ざいたくせいど','Homeoffice-Regelung','zaitaku seido'],['しょくばふっきしえん','Unterstützung bei Rückkehr zur Arbeit','shokuba fukki shien'],['しょくばない','innerhalb des Arbeitsplatzes','shokuba nai'],['しょくばがい','außerhalb des Arbeitsplatzes','shokuba gai'],['けんしゅうせいど','Fortbildungssystem','kenshuu seido'],['ひょうかせいど','Beurteilungssystem','hyouka seido'],['めんだんきろく','Gesprächsprotokoll','mendan kiroku'],['しょくむぶんせき','Stellenanalyse','shokumu bunseki'],['しょくぎょうのうりょく','berufliche Kompetenz','shokugyou nouryoku'],['しょくばふうど','Betriebsklima','shokuba fuudo'],['きゅうよかいてい','Gehaltsanpassung','kyuuyo kaitei'],['しょうよせいど','Bonussystem','shouyo seido'],['ろうどうけいやく','Arbeitsvertrag','roudou keiyaku'],['ろうどうじょうけん','Arbeitsbedingung','roudou jouken'],['しょくばないかくさ','innerbetriebliche Ungleichheit','shokuba nai kakusa'],['しょくばのあんぜん','Arbeitssicherheit','shokuba no anzen'],['ろうさいほけん','Arbeitsunfallversicherung','rousai hoken'],['けんこうかんり','Gesundheitsmanagement','kenkou kanri'],['しょくいんけんしゅう','Mitarbeiterschulung','shokuin kenshuu'],['ぎょうむひょうか','Leistungsbewertung','gyoumu hyouka']
);
units.find(u=>u.id==='food').items.push(
 ['にんじん','Karotte','ninjin'],['きゅうり','Gurke','kyuuri'],['とまと','Tomate','tomato']
);
units.find(u=>u.id==='kitchen2').items.push(
 ['まないた','Schneidebrett','manaita'],['ちゃわん','Reisschale','chawan'],['どんぶり','große Schale','donburi'],['きゅうす','Teekanne','kyuusu'],['ふた','Deckel','futa'],['すいとう','Trinkflasche','suitou'],['かんきり','Dosenöffner','kankiri'],['ほうろうなべ','Emailletopf','hourou nabe'],['しゃもじ','Reislöffel','shamoji'],['しゃくし','Schöpflöffel','shakushi'],['こんろ','Herdplatte','konro'],['ふらいぱん','Bratpfanne','furaipan'],['あくとり','Schaumlöffel','akutori'],['なべぶた','Topfdeckel','nabe buta']
);
units.find(u=>u.id==='health2').items.push(
 ['かんせんしょう','Infektionskrankheit','kansenshou'],['よぼうせっしゅ','Schutzimpfung','yobou sesshu'],['かんせんけいろ','Infektionsweg','kansen keiro'],['しょうどくえき','Desinfektionsmittel','shoudoku eki'],['たいおうりょく','Widerstandskraft','taiouryoku'],['めんえき','Immunität','meneki'],['めんえきりょく','Immunkraft','menekiryoku'],['かんせんよぼう','Infektionsprävention','kansen yobou'],['しょうじょうかんり','Symptomkontrolle','shoujou kanri'],['ちりょうほう','Behandlungsmethode','chiryouhou'],['しんりょうか','Fachabteilung','shinryouka'],['けんこうしんだん','Gesundheitsuntersuchung','kenkou shindan'],['けんこうほけん','Krankenversicherung','kenkou hoken'],['ほけんりょう','Versicherungsbeitrag','hokenryou'],['かんじゃすう','Patientenzahl','kanja suu'],['いりょうきかん','medizinische Einrichtung','iryou kikan'],['いりょうひ','Behandlungskosten','iryouhi'],['にゅういんひ','Krankenhauskosten','nyuuinhi'],['かんご','Krankenpflege','kango'],['かんごきろく','Pflegedokumentation','kango kiroku'],['しんたいけんさ','körperliche Untersuchung','shintai kensa'],['けつえきけんさ','Blutuntersuchung','ketsueki kensa'],['にょうけんさ','Urinuntersuchung','nyou kensa'],['ほうしゃせん','Strahlung','houshasen'],['ほうしゃせんちりょう','Strahlentherapie','houshasen chiryou'],['とうつう','Schmerz','toutsuu'],['かんわけあ','Palliativpflege','kanwa kea'],['しょくじりょうほう','Ernährungstherapie','shokuji ryouhou'],['りはびり','Rehabilitation','rihabiri'],['こうれいしゃいりょう','Altersmedizin','koureisha iryou'],['しょうにいりょう','Kinderheilkunde','shouni iryou'],['いりょうそうだん','medizinische Beratung','iryou soudan'],['じゅしん','Arztbesuch','jushin']
);
units.find(u=>u.id==='food').items.push(
 ['もも','Pfirsich','momo'],['なし','Birne','nashi'],['ぶどう','Weintraube','budou'],['いちご','Erdbeere','ichigo'],['すいか','Wassermelone','suika'],['れもん','Zitrone','remon'],['ばなな','Banane','banana'],['ぱん','Brot','pan'],['ちーず','Käse','chiizu'],['こーひー','Kaffee','koohii']
);
units.find(u=>u.id==='kitchen2').items.push(
 ['おたま','Schöpflöffel','otama'],['すりばち','Mörser','suribachi'],['おろしがね','Reibe','oroshigane'],['あみ','Grillrost','ami'],['ふきん','Küchentuch','fukin'],['みずきりかご','Abtropfkorb','mizukiri kago'],['けいりょうかっぷ','Messbecher','keiryou kappu'],['けいりょうすぷーん','Messlöffel','keiryou supuun'],['ぼうる','Schüssel','bouru'],['ばっと','Backblech','batto'],['むしき','Dampfgarer','mushiki'],['やかん','Wasserkessel','yakan'],['おしぼり','feuchtes Handtuch','oshibori'],['らっぷ','Frischhaltefolie','rappu'],['あるみほいる','Alufolie','arumi hoiru']
);
units.find(u=>u.id==='technology2').items.push(
 ['じんこうちのう','künstliche Intelligenz','jinkou chinou'],['きかいがくしゅう','maschinelles Lernen','kikai gakushuu'],['でーたべーす','Datenbank','deetabeesu'],['じょうほうせきゅりてぃ','Informationssicherheit','jouhou sekyuriti'],['さいばーこうげき','Cyberangriff','saibaa kougeki'],['ふせいあくせす','unbefugter Zugriff','fusei akusesu'],['でんししょうめい','digitale Signatur','denshi shoumei'],['こじんにんしょう','persönliche Authentifizierung','kojin ninshou'],['でんしけいやく','elektronischer Vertrag','denshi keiyaku'],['ぶろっくちぇーん','Blockchain','burokku cheen'],['じょうほうつうしん','Informationsübertragung','jouhou tsuushin'],['つうしんりょう','Datenvolumen','tsuushin ryou'],['こうそくつうしん','Hochgeschwindigkeitsverbindung','kousoku tsuushin'],['つうしんしょうがい','Netzwerkausfall','tsuushin shougai'],['でんぱ','Funkwelle','denpa'],['こうせん','Lichtstrahl','kousen'],['でんししょせき','E-Book','denshi shoseki'],['おんせいにんしき','Spracherkennung','onsei ninshiki'],['じどうほんやく','automatische Übersetzung','jidou honyaku'],['がぞうにんしき','Bilderkennung','gazou ninshiki'],['あんぜんせい','Sicherheit (Eigenschaft)','anzensei'],['ふくごうか','Komplexität / Verknüpfung','fukugouka'],['しんらいせい','Zuverlässigkeit','shinraisei'],['かどうりつ','Betriebszeitquote','kadouritsu'],['でんししゅっせき','digitale Anwesenheitserfassung','denshi shusseki']
);
units.find(u=>u.id==='words').items.push(
 ['はこ','Schachtel','hako'],['しんぶん','Zeitung','shinbun'],['ざっし','Zeitschrift','zasshi'],['かみぶくろ','Papiertüte','kamibukuro'],['えんぴつ','Bleistift','enpitsu'],['けしごむ','Radiergummi','keshigomu'],['のーと','Heft','nooto'],['はさみ','Schere','hasami'],['じょうぎ','Lineal','jougi'],['いろえんぴつ','Buntstift','iroenpitsu'],['といれ','Toilette','toire'],['せんめんじょ','Waschraum','senmenjo'],['すりっぱ','Hausschuhe','surippa'],['くし','Kamm','kushi'],['かがみ','Spiegel','kagami'],['かぎ','Schlüssel','kagi'],['まど','Fenster','mado'],['いす','Stuhl','isu'],['でんき','Licht / Strom','denki'],['でんとう','Lampe','dentou'],['いりぐち','Eingang','iriguchi'],['でぐち','Ausgang','deguchi'],['くつべら','Schuhlöffel','kutsubera'],['せっけん','Seife','sekken'],['ぞうきん','Putztuch','zoukin']
);
units.find(u=>u.id==='politics2').items.push(
 ['せいじてきはんだん','politische Einschätzung','seijiteki handan'],['こうきょうとうし','öffentliche Investition','koukyou toushi'],['せいさくゆうせんじゅんい','politische Priorität','seisaku yuusen jun i'],['せいさくこうか','Wirkung einer Politikmaßnahme','seisaku kouka'],['せいさくじっし','Umsetzung einer Politikmaßnahme','seisaku jisshi'],['ぎょうせいかいかく','Verwaltungsreform','gyousei kaikaku'],['こっかせんりゃく','nationale Strategie','kokka senryaku'],['ちほうせいさく','Regionalpolitik','chihou seisaku'],['こくさいせいじ','internationale Politik','kokusai seiji'],['せいじしゅたい','politischer Akteur','seiji shutai'],['せいじてきしゅうきょう','politische Religion','seijiteki shukyou'],['せいじしんらい','politisches Vertrauen','seiji shinrai'],['せいじさんかりつ','politische Beteiligungsquote','seiji sanka ritsu'],['ぎいんていすう','Zahl der Abgeordneten','giin teisuu'],['かいはつえんじょ','Entwicklungshilfe','kaihatsu enjo'],['こくさいふんそう','internationaler Konflikt','kokusai funsou'],['へいわこうしょう','Friedensverhandlungen','heiwa koushou'],['こくさいほうじん','internationale Rechtsperson','kokusai houjin'],['たいがいせいさく','Außenpolitik / Außenbeziehungen','taigai seisaku'],['こくさいじょうやく','internationaler Vertrag','kokusai jouyaku'],['こくさいきょうてい','internationales Abkommen','kokusai kyoutei'],['みんしゅてき','demokratisch','minshuteki'],['せいとうせい','Legitimität','seitousei'],['こうきょうせいさく','öffentliche Politik','koukyou seisaku'],['せいじてきちゅうりつ','politische Neutralität','seijiteki chuuritsu']
);
units.find(u=>u.id==='business').items.push(
 ['きぎょうかんり','Unternehmensverwaltung','kigyou kanri'],['けいえいかんり','Management','keiei kanri'],['とうしけいかく','Investitionsplan','toushi keikaku'],['とうしりえきりつ','Investitionsrendite','toushi rieki ritsu'],['しさんうんよう','Vermögensverwaltung','shisan unyou'],['ざいむせいさく','Finanzpolitik','zaimu seisaku'],['けいえいせんりゃく','Unternehmensstrategie','keiei senryaku'],['じぎょうぶんせき','Geschäftsanalyse','jigyou bunseki'],['そんえきぶんきてん','Gewinnschwelle','son eki bunki ten'],['こきゃくかち','Kundenwert','kokyaku kachi'],['しょうひんせい','Marktfähigkeit eines Produkts','shouhin sei'],['せいさんせい','Produktivität','seisansei'],['こすとさくげん','Kostensenkung','kosuto sakugen'],['じゅようよそく','Nachfrageprognose','juyou yosoku'],['しじょうどうこう','Marktentwicklung','shijou doukou'],['きょうきゅうりょう','Angebotsmenge','kyoukyuu ryou'],['はんばいりょく','Vertriebskraft','hanbairyoku'],['こうこくせんりゃく','Werbestrategie','koukoku senryaku'],['こきゃくたいおう','Kundenbetreuung','kokyaku taiou'],['ちょうたつ','Beschaffung','choutatsu'],['ざいこかんり','Lagerverwaltung','zaiko kanri'],['けいやくこうりつ','Vertragseffizienz','keiyaku kouritsu'],['ぎょうむかいぜん','Verbesserung von Arbeitsabläufen','gyoumu kaizen'],['きぎょうれんけい','Unternehmenskooperation','kigyou renkei'],['けいえいきばん','Unternehmensgrundlage','keiei kiban']
);
units.find(u=>u.id==='community2').items.push(
 ['ちいきぼうさい','Katastrophenschutz vor Ort','chiiki bousai'],['ぼうさいくんれん','Katastrophenschutzübung','bousai kunren'],['じゅんかい','Rundgang / Streife','junkai'],['みまもり','aufsichtliche Unterstützung','mimamori'],['みまもりたい','Betreuungsteam','mimamoritai'],['せいそうかつどう','gemeinschaftliche Reinigung','seisou katsudou'],['ごみひろい','Müllsammeln','gomi hiroi'],['こうれいしゃしえん','Unterstützung älterer Menschen','koureisha shien'],['こそだてしえん','Unterstützung für Eltern','kosodate shien'],['こどもかい','Kindergruppe','kodomokai'],['あいさつうんどう','Begrüßungsaktion','aisatsu undou'],['こうほうし','Gemeindeblatt','kouhoushi'],['ちいきほうそう','lokaler Rundfunk','chiiki housou'],['じゅうみんひょう','Einwohnerregister','juuminhyou'],['せたい','Haushalt (Familie)','setai'],['じゅうみん','Einwohner/in','juumin'],['かいちょう','Vorsitzende/r','kaichou'],['やくいん','Vorstandsmitglied','yakuin'],['そうかい','Mitgliederversammlung','soukai'],['ぎじろく','Sitzungsprotokoll','gijiroku'],['かいひ','Mitgliedsbeitrag','kaihi'],['こうえき','Gemeinwohl','koueki'],['ちいきれんけい','Zusammenarbeit vor Ort','chiiki renkei'],['たすけあい','gegenseitige Hilfe','tasukeai'],['ぼらんてぃあかつどう','ehrenamtliche Tätigkeit','borantia katsudou']
);
units.find(u=>u.id==='health2').items.push(
 ['ないか','Innere Medizin','naika'],['げか','Chirurgie','geka'],['しょうにか','Kinderheilkunde','shounika'],['がんか','Augenheilkunde','ganka'],['しか','Zahnmedizin','shika'],['せいしんか','Psychiatrie','seishinka'],['びょうとう','Krankenstation','byoutou'],['がいらい','ambulante Behandlung','gairai'],['しんさつ','ärztliche Untersuchung','shinsatsu'],['しんだん','Diagnose','shindan'],['ちりょう','Behandlung','chiryou'],['とうやく','Medikamentengabe','touyaku'],['ふくさよう','Nebenwirkung','fukusayou'],['かんじゃ','Patient/in','kanja'],['かんごし','Krankenpfleger/in','kangoshi'],['いし','Arzt / Ärztin','ishi'],['けんおん','Temperaturmessung','kenon'],['けつあつ','Blutdruck','ketsuatsu'],['たいおん','Körpertemperatur','taion'],['しんぱく','Herzschlag','shinpaku'],['つういん','ambulante Behandlung (regelmäßig)','tsuuin'],['ほうたい','Verband','houtai'],['しょうどく','Desinfektion','shoudoku'],['まんせい','chronisch','mansei'],['きゅうせい','akut','kyuusei']
);
units.find(u=>u.id==='office').items.push(
 ['めーる','E-Mail','meeru'],['でんわかいぎ','Telefonkonferenz','denwa kaigi'],['びでおかいぎ','Videokonferenz','bideo kaigi'],['しゅっせきしゃ','Teilnehmer/in','shusseki sha'],['けっせき','Abwesenheit (Sitzung)','kesseki'],['ぎだい','Tagesordnungspunkt','gidai'],['しんぎ','Beratung','shingi'],['けっていじこう','Beschlusspunkt','kettei jikou'],['ほうこくしょ','Bericht','houkokusho'],['ていあんしょ','Vorschlag / Antrag','teiansho'],['しりょう','Unterlagen','shiryou'],['そえじょう','Begleitschreiben','soejou'],['めいし','Visitenkarte','meishi'],['しゃない','innerhalb des Unternehmens','shanai'],['しゃがい','außerhalb des Unternehmens','shagai'],['ほんしゃ','Hauptsitz','honsha'],['してん','Niederlassung','shiten'],['そうむ','allgemeine Verwaltung','soumu'],['けいり','Buchhaltung','keiri'],['じんじ','Personalwesen','jinji'],['はっちゅう','Bestellung','hacchuu'],['のうひん','Lieferung von Waren','nouhin'],['はっそう','Versand','hassou'],['ざいむ','Finanzwesen','zaimu'],['けいえい','Unternehmensführung','keiei']
);
units.find(u=>u.id==='cooking').items.push(
 ['すりおろす','reiben (Lebensmittel)','suriorosu'],['きざむ','fein hacken','kizamu'],['つぶす','zerdrücken','tsubusu'],['こす','durchsieben / abseihen','kosu'],['ぬる','bestreichen','nuru'],['つけこむ','marinieren / einlegen','tsukekomu'],['ねかせる','ruhen lassen (Teig)','nekaseru'],['こねる','kneten','koneru'],['のばす','ausrollen','nobasu'],['かためる','fest werden lassen','katameru'],['とかす','auflösen / schmelzen','tokasu'],['あわだてる','schaumig schlagen','awadateru'],['からめる','mit Sauce vermengen','karameru'],['ふりかける','darüberstreuen','furikakeru'],['まぶす','umhüllen / bestäuben','mabusu'],['ひたす','einweichen','hitasu'],['しぼる','auspressen','shiboru'],['むく','schälen','muku'],['ほぐす','auflockern / zerteilen','hogusu'],['こまぎれ','klein geschnittene Stücke','komagire'],['みじんぎり','fein gehackt','mijingiri'],['せんぎり','in Streifen geschnitten','sengiri'],['うすぎり','dünne Scheiben','usugiri'],['あつぎり','dicke Scheiben','atsugiri'],['ひとくちだい','mundgerechte Größe','hitokuchidai']
);
units.find(u=>u.id==='environment2').items.push(
 ['かんきょうほぜん','Umweltschutz','kankyou hozen'],['しぜんほご','Naturschutz','shizen hogo'],['しぜんさいがい','Naturkatastrophe','shizen saigai'],['こうがい','Umweltverschmutzung','kougai'],['そうおん','Lärmbelästigung','souon'],['しんりんはかい','Waldzerstörung','shinrin hakai'],['さばくか','Desertifikation','sabakuha'],['かんきょうえいきょう','Umweltauswirkung','kankyou eikyou'],['かんきょうきじゅん','Umweltstandard','kankyou kijun'],['かんきょうもんだい','Umweltproblem','kankyou mondai'],['しげんごみ','Wertstoffabfall','shigen gomi'],['ゆうがいぶっしつ','Schadstoff','yuugai busshitsu'],['はいすい','Abwasser','haisui'],['はいきぶつ','Abfallstoff','haikibutsu'],['しょぶん','Entsorgung','shobun'],['しょうきゃく','Verbrennung','shoukyaku'],['うめたて','Aufschüttung / Deponierung','umetate'],['かんきょうぜい','Umweltsteuer','kankyou zei'],['かんきょうほう','Umweltgesetz','kankyou hou'],['えこかー','umweltfreundliches Auto','eko kaa'],['でんきじどうしゃ','Elektroauto','denki jidousha'],['ふんじん','Staubpartikel','funjin'],['しぜんえねるぎー','erneuerbare Energie','shizen enerugii'],['しょうひでんりょく','Stromverbrauch','shouhi denryoku'],['かんきょうきょういく','Umweltbildung','kankyou kyouiku']
);
units.find(u=>u.id==='society').items.push(
 ['こくみん','Staatsbürger/in','kokumin'],['せんきょけん','Wahlrecht','senkyoken'],['ひょうけつ','Abstimmung','hyouketsu'],['ぎあん','Gesetzesentwurf','gian'],['かいせい','Gesetzesänderung','kaisei'],['じょうれい','Verordnung','jourei'],['こうむいん','Beamte/r','koumuin'],['しょくいん','Mitarbeiter/in (Behörde)','shokuin'],['ちほう','Region / Provinz','chihou'],['ちほうじち','kommunale Selbstverwaltung','chihou jichi'],['しゅうぜい','Steuererhebung','shuuzei'],['ふくし','Sozialhilfe','fukushi'],['しゃかいほしょう','soziale Sicherung','shakai hoshou'],['ねんきん','Rente','nenkin'],['ほいく','Kinderbetreuung','hoiku'],['がくどうほいく','Hortbetreuung','gakudou hoiku'],['こうれいか','Alterung der Gesellschaft','koureika'],['しょうしか','Geburtenrückgang','shoushika'],['しょうがいしゃ','Mensch mit Behinderung','shougaisha'],['しゃかいふっき','soziale Wiedereingliederung','shakai fukki'],['ぼうりょく','Gewalt','bouryoku'],['ぎゃくたい','Misshandlung','gyakutai'],['さいばん','Gerichtsverfahren','saiban'],['こくさいしゃかい','internationale Gemeinschaft','kokusai shakai'],['じんどうしえん','humanitäre Hilfe','jindou shien']
);
units.find(u=>u.id==='work').items.push(
 ['しょくば','Arbeitsplatz','shokuba'],['しょくしゅ','Berufsart','shokushu'],['しょくれき','Beruflicher Werdegang','shokureki'],['しかく','Qualifikation','shikaku'],['のうりょく','Fähigkeit','nouryoku'],['せんもんせい','Fachkenntnis','senmonsei'],['じっせき','Leistung / Erfolgsbilanz','jisseki'],['きゅうよ','Vergütung','kyuuyo'],['しょうよ','Bonuszahlung','shouyo'],['ろうどうじかん','Arbeitszeit','roudou jikan'],['きんむ','Dienst / Arbeit','kinmu'],['ふくぎょう','Nebentätigkeit','fukugyou'],['ざいたくきんむ','Arbeit im Homeoffice','zaitaku kinmu'],['しょくばかんきょう','Arbeitsumfeld','shokuba kankyou'],['ろうどうじょうけん','Arbeitsbedingungen','roudou jouken'],['さいようめんせつ','Bewerbungsgespräch','saiyou mensetsu'],['おうぼ','Bewerbung','oubo'],['ぼしゅう','Stellenausschreibung','boshuu'],['こうしん','Verlängerung','koushin'],['かいこ','Entlassung','kaiko'],['しゃないけんしゅう','betriebliche Schulung','shanai kenshuu'],['じこしょうかい','Selbstvorstellung','jiko shoukai'],['めんだん','persönliches Gespräch','mendan'],['しょくむ','Aufgabenbereich','shokumu'],['ひきつぎ','Übergabe','hikitsugi']
);
units.find(u=>u.id==='clothing').items.push(
 ['ながそで','langärmelig','nagasode'],['はんそで','kurzärmelig','hansode'],['えり','Kragen','eri'],['そで','Ärmel','sode'],['すそ','Saum','suso'],['ぽけっと','Tasche (Kleidung)','poketto'],['ぼたん','Knopf','botan'],['ちゃっく','Reißverschluss','chakku'],['ぬいめ','Naht','nuime'],['うらじ','Futterstoff','uraji'],['たんもの','Kimono-Stoffbahn','tanmono'],['きじ','Stoff / Gewebe','kiji'],['あつで','dickes Material','atsude'],['うすで','dünnes Material','usude'],['きゅうくつ','eng (Kleidung)','kyuukutsu'],['ゆったり','locker / bequem','yuttari'],['ぴったり','genau passend','pittari'],['りゅうこう','Modeerscheinung','ryuukou'],['しちゃく','Anprobe','shichaku'],['さいず','Größe (Kleidung)','saizu'],['みずぎ','Badeanzug','mizugi'],['ぱじゃま','Pyjama','pajama'],['ながぐつ','Gummistiefel','nagagutsu'],['うわぎ','Jacke / Oberteil','uwagi'],['したぎ','Unterwäsche','shitagi']
);
units.find(u=>u.id==='geography').items.push(
 ['ちけい','Geländeform','chikei'],['さんみゃく','Gebirgskette','sanmyaku'],['こうげん','Hochland','kougen'],['ぼんち','Becken (Geografie)','bonchi'],['みさき','Kap','misaki'],['わん','Bucht','wan'],['ないりく','Binnenland','nairiku'],['りくち','Landfläche','rikuchi'],['すいめん','Wasseroberfläche','suimen'],['しんかい','Tiefsee','shinkai'],['かいこう','Tiefseegraben','kaikou'],['さんごしょう','Korallenriff','sangoshou'],['さんちょう','Berggipfel','sanchou'],['ふもと','Bergfuß','fumoto'],['しゃめん','Hang','shamen'],['がけ','Klippe','gake'],['いわば','Felsenküste','iwaba'],['すいげん','Quelle eines Flusses','suigen'],['かわぐち','Flussmündung','kawaguchi'],['かわぞこ','Flussbett','kawazoko'],['こうずい','Überschwemmung','kouzui'],['こうずいげん','Überschwemmungsgebiet','kouzuigen'],['ちそう','geologische Schicht','chisou'],['ちひょう','Erdoberfläche','chihyou'],['かんそうちたい','Trockengebiet','kansou chitai']
);
units.find(u=>u.id==='relationships').items.push(
 ['しんせつ','freundlich','shinsetsu'],['しんぼう','Geduld','shinbou'],['おもいやり','Rücksichtnahme','omoiyari'],['こうどう','Verhalten','koudou'],['たいど','Haltung / Einstellung','taido'],['しぐさ','Geste / Verhalten','shigusa'],['ひょうじょう','Gesichtsausdruck','hyoujou'],['ほんね','wahre Absicht','honne'],['たてまえ','öffentliche Haltung','tatemae'],['うわさ','Gerücht','uwasa'],['ひみつ','Geheimnis','himitsu'],['なやみ','Sorge / Problem','nayami'],['なぐさめる','trösten','nagusameru'],['はげます','ermutigen','hagemasu'],['ゆるす','verzeihen','yurusu'],['ことわる','ablehnen','kotowaru'],['うけいれる','akzeptieren','ukeireru'],['たのむ','bitten / beauftragen','tanomu'],['こたえる','antworten','kotaeru'],['つたえる','übermitteln','tsutaeru'],['きく','zuhören / fragen','kiku'],['うなずく','nicken','unazuku'],['しょうたいする','einladen','shoutai suru'],['でむかえる','abholen / begrüßen','demukaeru'],['みおくる','verabschieden','miokuru']
);
units.find(u=>u.id==='music2').items.push(
 ['ちょうし','Tonart / Stimmung','choushi'],['わおん','Akkord','waon'],['ふし','Melodie / Tonfolge','fushi'],['ひびき','Klang','hibiki'],['はく','Takt / Schlag','haku'],['びょうし','Taktmaß','byoushi'],['てんぽ','Tempo','tenpo'],['きょくちょう','Melodieverlauf','kyokuchou'],['ちょうおん','lang gehaltener Ton','chouon'],['おんしょく','Klangfarbe','onshoku'],['くちぶえ','Pfeifen (mit dem Mund)','kuchibue'],['がくてん','Musiktheorie','gakuten'],['どれみ','Notennamen do-re-mi','doremi'],['おんさ','Stimmgabel','onsa'],['めとろのーむ','Metronom','metoronomu'],['ちゅーなー','Stimmgerät','chuunaa'],['ぴっく','Plektrum','pikku'],['ばち','Trommelstock','bachi'],['ぺだる','Pedal','pedaru'],['ゆびづかい','Fingersatz','yubizukai'],['れんしゅうきょく','Übungsstück','renshuukyoku'],['えんそうかい','Musikaufführung','ensoukai'],['おんがくしつ','Musikzimmer','ongakushitsu'],['えんそうしゃ','Musiker/in','ensousha'],['ひょうげんりょく','Ausdruckskraft','hyougenryoku']
);
units.find(u=>u.id==='arts').items.push(
 ['すいさい','Aquarell','suisai'],['あぶらえ','Ölgemälde','aburae'],['にほんが','japanische Malerei','nihonga'],['すみえ','Tuschemalerei','sumie'],['ちょうこく','Skulptur','choukoku'],['ぞうけい','plastische Kunst','zoukei'],['とうげい','Töpferei','tougei'],['やきもの','Keramik','yakimono'],['しょどう','Kalligrafie','shodou'],['しゃしんてん','Fotoausstellung','shashinten'],['びじゅつさくひん','Kunstwerk','bijutsu sakuhin'],['がざい','Malutensilien','gazai'],['えのぐ','Farbe (Malerei)','enogu'],['ふで','Pinsel','fude'],['すずり','Tuschestein','suzuri'],['すみ','Tusche','sumi'],['かんしょう','Betrachtung / Genuss','kanshou'],['ひょうろん','Kunstkritik','hyouron'],['がろう','Kunstgalerie','garou'],['そうてい','Buchgestaltung','soutei'],['いしょう','Kostümdesign','ishou'],['てんじ','Ausstellung (Präsentation)','tenji'],['こうさく','Bastelarbeit','kousaku'],['はいけい','Hintergrund','haikei'],['いろづかい','Farbgebung','irozukai']
);
units.find(u=>u.id==='science2').items.push(
 ['けんきゅうしゃ','Forscher/in','kenkyuusha'],['けんきゅうきばん','Forschungsinfrastruktur','kenkyuu kiban'],['けんきゅうひ','Forschungskosten','kenkyuuhi'],['けんきゅうかい','Forschungsgesellschaft','kenkyuukai'],['じっけんしつ','Experimentierraum','jikkenshitsu'],['しけんかん','Reagenzglas','shikenkan'],['びーかー','Becherglas','biikaa'],['ふらすこ','Kolben (Labor)','furasuko'],['ぴぺっと','Pipette','pipetto'],['けんびきょう','Mikroskop','kenbikyou'],['ぼうえんきょう','Teleskop','bouenkyou'],['てんびん','Waage','tenbin'],['おんどけい','Temperaturmesser','ondokei'],['でんりゅう','elektrischer Strom','denryuu'],['でんあつ','elektrische Spannung','denatsu'],['じしゃく','Magnet','jishaku'],['はんのう','Reaktion','hannou'],['しつりょう','Masse','shitsuryou'],['たいせき','Volumen','taiseki'],['ひょうほん','Probe / Muster','hyouhon'],['さいしゅう','Probenentnahme','saishuu'],['けんしょう','Überprüfung','kenshou'],['さいげんせい','Reproduzierbarkeit','saigensei'],['ゆういさ','statistische Signifikanz','yuuisa'],['ちょうさけっか','Untersuchungsergebnis','chousa kekka']
);
units.find(u=>u.id==='economy2').items.push(
 ['かわせ','Wechselkurs','kawase'],['かわせそうば','Devisenkurs','kawase souba'],['てすうりょう','Gebühr / Provision','tesuuryou'],['ふりこみ','Überweisung','furikomi'],['ひきだし','Abhebung','hikidashi'],['ざんだか','Kontostand','zandaka'],['つうちょう','Bankbuch','tsuuchou'],['かーど','Karte (Bankkarte)','kaado'],['きんゆう','Finanzwesen','kinyuu'],['きんゆうきかん','Finanzinstitut','kinyuu kikan'],['かぶしき','Aktie','kabushiki'],['かぶか','Aktienkurs','kabuka'],['しょうけん','Wertpapier','shouken'],['さいけん','Anleihe / Forderung','saiken'],['しさん','Vermögen','shisan'],['ふさい','Verbindlichkeit / Schuld','fusai'],['かいけい','Rechnungswesen','kaikei'],['けっさん','Abschlussrechnung','kessan'],['ぼき','Buchführung','boki'],['げんか','Selbstkosten','genka'],['ぜいりつ','Steuersatz','zeiritsu'],['かんぜい','Zollgebühr','kanzei'],['ゆにゅう','Import','yunyuu'],['こくさいとりひき','internationaler Handel','kokusai torihiki'],['けいやくしゃ','Vertragspartner/in','keiyakusha']
);
units.find(u=>u.id==='politics2').items.push(
 ['こっかい','Nationalparlament','kokkai'],['さんぎいん','Oberhaus','sangiin'],['しゅうぎいん','Unterhaus','shuugiin'],['せんきょく','Wahlkreis','senkyoku'],['せんきょかつどう','Wahlkampf','senkyo katsudou'],['こうやく','Wahlversprechen','kouyaku'],['せいけん','Regierungsmacht','seiken'],['よとう','Regierungspartei','yotou'],['やとう','Opposition','yatou'],['かくぎ','Kabinett','kakugi'],['だいじん','Minister/in','daijin'],['ふくしゅしょう','Vizepremierminister/in','fukushushou'],['しちょうそん','Gemeinde / Kommune','shichouson'],['ちょうそん','Stadt / Dorfverwaltung','chouson'],['しぎかい','Stadtrat','shigikai'],['ちほうこうきょうだんたい','kommunale Körperschaft','chihou koukyou dantai'],['こうむ','öffentliche Angelegenheit','koumu'],['こうぶんしょ','amtliches Dokument','koubunsho'],['じょうほうこうかい','Informationsfreiheit / Offenlegung','jouhou koukai'],['せいじかつどう','politische Tätigkeit','seiji katsudou'],['ろうどうくみあい','Gewerkschaft','roudou kumiai'],['しみんだんたい','Bürgergruppe','shimin dantai'],['こうほう','Öffentlichkeitsarbeit','kouhou'],['せいさくひょうか','Politikevaluierung','seisaku hyouka'],['こくみんとうひょう','Volksabstimmung','kokumin touhyou']
);
units.find(u=>u.id==='legal').items.push(
 ['ほうてい','Gerichtssaal','houtei'],['べんごし','Rechtsanwalt / Rechtsanwältin','bengoshi'],['けんさつかん','Staatsanwalt / Staatsanwältin','kensatsukan'],['さいばんかん','Richter/in','saibankan'],['ほうりつか','Jurist/in','houritsuka'],['こくせんべんご','Pflichtverteidigung','kokusen bengo'],['じゅんびしょめん','vorbereitender Schriftsatz','junbishomen'],['こうそ','Berufung','kouso'],['さいこうさい','Oberster Gerichtshof','saikousai'],['みんじ','Zivilrechtssache','minji'],['けいじ','Strafsache','keiji'],['そんがいばいしょう','Schadensersatz','songai baishou'],['わじ','gütliche Einigung','waji'],['ちょうてい','Schlichtung','choutei'],['こうしょう','Verhandlung','koushou'],['りこんとどけ','Scheidungsantrag','rikon todoke'],['こじんじょうほう','personenbezogene Daten','kojin jouhou'],['ちょさくけん','Urheberrecht','chosakuken'],['しょうひしゃ','Verbraucher/in','shouhisha'],['しょうひしゃほご','Verbraucherschutz','shouhisha hogo'],['けいやくしょ','Vertragsdokument','keiyakusho'],['やくそくごと','Vereinbarung','yakusokugoto'],['しょるいそうけん','Aktenübersendung an die Staatsanwaltschaft','shorui souken'],['ほうてきせきにん','rechtliche Verantwortung','houteki sekinin'],['むこう','Unwirksamkeit','mukou']
);
units.find(u=>u.id==='psychology').items.push(
 ['かんじょう','Emotion','kanjou'],['きょうふ','Angst / Furcht','kyoufu'],['あんしん','Erleichterung / Sicherheit','anshin'],['こうふん','Aufregung','koufun'],['よろこび','Freude','yorokobi'],['いかり','Ärger / Wut','ikari'],['かなしみ','Trauer','kanashimi'],['しっと','Eifersucht','shitto'],['こうかい','Bedauern','koukai'],['まんぞく','Zufriedenheit','manzoku'],['ふまん','Unzufriedenheit','fuman'],['じしん','Selbstvertrauen','jishin'],['じそんしん','Selbstwertgefühl','jisonshin'],['いしき','Bewusstsein','ishiki'],['むいしき','Unbewusstes','muishiki'],['しゅうせい','Gewohnheitsbildung','shuusei'],['しゅうかんか','Gewöhnung','shuukanka'],['せんにゅうかん','Vorurteil / vorgefasste Meinung','sennyuukan'],['おもいこみ','Annahme / Einbildung','omoikomi'],['きょうか','Verstärkung','kyouka'],['がくしゅうこうか','Lerneffekt','gakushuu kouka'],['じこりかい','Selbsterkenntnis','jiko rikai'],['たいじんかんけい','zwischenmenschliche Beziehung','taijin kankei'],['はったつ','Entwicklung','hattatsu'],['せいしんてき','psychisch','seishinteki']
);
units.find(u=>u.id==='plants').items.push(
 ['ねっこ','Wurzelwerk','nekko'],['しんめ','neuer Trieb','shinme'],['めばえ','Keimling','mebae'],['おしべ','Staubblatt','oshibe'],['めしべ','Stempel (Blüte)','meshibe'],['かふん','Blütenstaub','kafun'],['じゅふん','Bestäubung','jufun'],['おばな','männliche Blüte','obana'],['ごま','Sesam','goma'],['かだん','Blumenbeet','kadan'],['はちうえ','Topfpflanze','hachiue'],['うえきばち','Blumentopf','ueki bachi'],['えんげい','Gartenbau','engei'],['しょくぶつえん','Botanischer Garten','shokubutsuen'],['くさばな','Wildblume','kusabana'],['まき','Saat / Aussaat','maki'],['おちば','Falllaub','ochiba'],['かれは','dürres Blatt','kareha'],['しんりん','Wald','shinrin'],['じゅりん','Baumbestand','jurin'],['こうようじゅ','Laubbaum','kouyouju'],['じょうりょくじゅ','immergrüner Baum','jouryokuju'],['しんようじゅ','Nadelbaum','shin youju'],['かんようしょくぶつ','Zierpflanze','kan you shokubutsu'],['かんそう','Trocknen','kansou']
);
units.find(u=>u.id==='weather2').items.push(
 ['らいう','Donner','raiu'],['らいめい','Donnergrollen','raimei'],['いなずま','Blitz','inazuma'],['かみなりぐも','Gewitterwolke','kaminari gumo'],['かみなり','Gewitter / Donner','kaminari'],['つむじかぜ','Windhose','tsumujikaze'],['たつまき','Tornado','tatsumaki'],['りゅうひょう','Treibeis','ryuuhyou'],['かいふう','Seewind','kaifuu'],['りくふう','Landwind','rikufuu'],['そよかぜ','leichte Brise','soyokaze'],['むしあつさ','Schwüle','mushiatsusa'],['しゅうちゅうごうう','Starkregen in kurzer Zeit','shuuchuu gouu'],['ゆうだち','Abendregen','yuudachi'],['にわかあめ','kurzer Regenschauer','niwakaame'],['あられ','Graupel','arare'],['つらら','Eiszapfen','tsurara'],['こおり','Eis','koori'],['かんとう','Kälte','kantou'],['ねっちゅうしょう','Hitzschlag','necchuushou'],['かんそくき','Messinstrument','kansokuki'],['こうずいけいほう','Hochwasserwarnung','kouzui keihou'],['ぼうふうけいほう','Sturmwarnung','boufuu keihou'],['てんこう','Witterung','tenkou'],['きしょうじょうほう','Wetterinformation','kishou jouhou']
);
units.find(u=>u.id==='emergency').items.push(
 ['しょうぼうたい','Feuerwehrtrupp','shouboutai'],['しょうぼうしゃ','Feuerwehrwagen','shoubousha'],['きゅうきゅうしゃ','Krankenwagen','kyuukyuusha'],['けいさつかん','Polizist/in','keisatsukan'],['しょうぼうし','Feuerwehrmann / Feuerwehrfrau','shouboushi'],['さいがいはけん','Katastropheneinsatz','saigai haken'],['ひさいち','Katastrophengebiet','hisaichi'],['ひなんじょうほう','Evakuierungsinformation','hinan jouhou'],['ひなんかんこく','Evakuierungsaufforderung','hinan kankoku'],['ひなんしじ','Evakuierungsanweisung','hinan shiji'],['ひなんばしょ','Evakuierungsort','hinan basho'],['ひじょうしょく','Notration','hijoushoku'],['ひじょうようひん','Notfallbedarf','hijouyouhin'],['ぼうさいぐっず','Katastrophenschutzartikel','bousai guzzu'],['きゅうじょぶくろ','Rettungstasche','kyuujo bukuro'],['しょうかき','Feuerlöscher','shoukaki'],['かさいほうちき','Rauchmelder','kasai houchiki'],['ひじょうでんげん','Notstromversorgung','hijou dengen'],['ていでん','Stromausfall','teiden'],['だんすい','Wasserstillstand','dansui'],['がけくずれ','Hangrutsch','gakekuzure'],['つなみ','Tsunami','tsunami'],['よしん','Nachbeben','yoshin'],['かんし','Überwachung','kanshi'],['きゅうめい','Lebensrettung','kyuumei']
);
units.find(u=>u.id==='agriculture').items.push(
 ['こくもつ','Getreide','kokumotsu'],['むぎ','Gerste / Weizen','mugi'],['そば','Buchweizen','soba'],['あわ','Hirse','awa'],['ひえ','Kolbenhirse','hie'],['いも','Knolle','imo'],['さつまいも','Süßkartoffel','satsumaimo'],['じゃがいも','Kartoffel','jagaimo'],['やまいも','Yamswurzel','yamaimo'],['まめ','Bohne','mame'],['あずき','Adzukibohne','azuki'],['えんどうまめ','Erbse','endoumame'],['ごま','Sesam','goma'],['はくさい','Chinakohl','hakusai'],['だいこん','Rettich','daikon'],['にんじん','Karotte','ninjin'],['たまねぎ','Zwiebel','tamanegi'],['ねぎ','Lauchzwiebel','negi'],['きゅうり','Gurke','kyuuri'],['なす','Aubergine','nasu'],['かぼちゃ','Kürbis','kabocha'],['とまと','Tomate','tomato'],['ぴーまん','Paprika','piiman'],['しいたけ','Shiitake-Pilz','shiitake'],['きのこ','Pilz','kinoko']
);
units.find(u=>u.id==='business').items.push(
 ['かぶぬし','Aktionär/in','kabunushi'],['しほん','Kapital','shihon'],['しほんしゅぎ','Kapitalismus','shihonshugi'],['しゃさい','Unternehmensanleihe','shasai'],['じょうじょう','Börsennotierung','joujou'],['はいとう','Dividende','haitou'],['しゅうえき','Erlös','shuueki'],['しゅうえきせい','Rentabilität','shuuekisei'],['そんえき','Gewinn und Verlust','son eki'],['そんえきけいさん','Gewinn-und-Verlust-Rechnung','son eki keisan'],['しきん','Geldmittel','shikin'],['しきんちょうたつ','Kapitalbeschaffung','shikin choutatsu'],['けいえいしゃ','Unternehmer/in','keieisha'],['とりしまりやく','Vorstandsmitglied','torishimariyaku'],['かぶぬしそうかい','Hauptversammlung','kabunushi soukai'],['けいえいほうしん','Unternehmenspolitik','keiei houshin'],['ちゅうきけいかく','Mittelfristplan','chuuki keikaku'],['しんきじぎょう','neues Geschäftsfeld','shinki jigyou'],['じぎょうけいかく','Geschäftsplan','jigyou keikaku'],['きぎょうしゅうえきせい','Unternehmensrentabilität','kigyou shuuekisei'],['ざいむしょひょう','Finanzbericht','zaimu shohyou'],['こうこくひ','Werbekosten','koukokuhi'],['しょうひしゃにーず','Kundenbedürfnisse','shouhisha niizu'],['あらりえき','Bruttogewinn','ararieki'],['けいぞく','Fortführung','keizoku']
);
units.find(u=>u.id==='architecture').items.push(
 ['へきめん','Wandfläche','hekimen'],['ゆかめん','Bodenfläche','yukamen'],['てんじょう','Decke (Raum)','tenjou'],['まどわく','Fensterrahmen','madowaku'],['とびら','Tür','tobira'],['かべざい','Wandmaterial','kabezai'],['ゆかざい','Bodenbelag','yukazai'],['だんねつ','Wärmedämmung','dannetsu'],['ぼうおん','Schalldämmung','bouon'],['はいかん','Rohrleitung','haikan'],['でんせん','Stromleitung','densen'],['てっきん','Bewehrungsstahl','tekkin'],['てっこつ','Stahlrahmen','tekkotsu'],['もくぞう','Holzbau','mokuzou'],['てっきんこんくりーと','Stahlbeton','tekkin konkurito'],['こうぞうけいさん','Strukturberechnung','kouzou keisan'],['せこう','Bauausführung','sekou'],['せこうず','Ausführungszeichnung','sekouzu'],['けんちくか','Architekt/in','kenchikuka'],['せっけいしゃ','Entwurfsplaner/in','sekkeisha'],['かんとく','Bauleiter/in','kantoku'],['たてもの','Gebäude','tatemono'],['しゅうぜん','Renovierung','shuuzen'],['かいしゅう','Sanierung','kaishuu'],['たてかえ','Neubau nach Abriss','tatekae']
);
units.find(u=>u.id==='literature').items.push(
 ['びょうしゃほう','Erzähltechnik','byoushahou'],['ぶんたい','Schreibstil','buntai'],['ひっしゃ','Autor/in','hissha'],['さっか','Schriftsteller/in','sakka'],['しゅっぱんぶつ','Publikation','shuppanbutsu'],['しんかん','Neuerscheinung','shinkan'],['ふるほん','antiquarisches Buch','furuhon'],['ぶんこぼん','Taschenbuch','bunkobon'],['しょせき','Buchwerk','shoseki'],['げんこう','Manuskript','genkou'],['こうせい','Korrekturlesen','kousei'],['こうせいしゃ','Lektor/in','kouseisha'],['さくしゃ','Verfasser/in','sakusha'],['ほんやくしゃ','Übersetzer/in','honyakusha'],['ほんやく','Übersetzung','honyaku'],['かいせつ','Erläuterung','kaisetsu'],['ちゅうしゃく','Anmerkung','chuushaku'],['じょせつ','Einleitung','josetsu'],['しょうせつか','Romanautor/in','shousetsuka'],['れんさい','Fortsetzungsgeschichte','rensai'],['ぶんしょう','Text / Schriftstück','bunshou'],['せりふ','Dialogzeile','serifu'],['じのぶん','Erzähltext','jinobun'],['よみごたえ','Lesegenuss','yomigotae'],['どくしょかんそう','Leseeindruck','dokusho kansou']
);
units.find(u=>u.id==='logic').items.push(
 ['ろんてん','Streitpunkt / Argument','ronten'],['ろんきょ','Begründung','ronkyo'],['しょうめい','Beweisführung','shoumei'],['はんしょう','Widerlegung','hanshou'],['ろんぱ','Entkräftung eines Arguments','ronpa'],['ぎろん','Debatte','giron'],['ろんそう','Auseinandersetzung / Streitgespräch','ronsou'],['すうがくてきろんり','mathematische Logik','suugakuteki ronri'],['きごうろんり','Symbolische Logik','kigou ronri'],['ていり','Theorem','teiri'],['こうり','Axiom','kouri'],['こうてい','Bejahung','koutei'],['ひてい','Verneinung','hitei'],['こうていぶん','bejahender Satz','kouteibun'],['じょうけん','Bedingung','jouken'],['ひつようじょうけん','notwendige Bedingung','hitsuyou jouken'],['じゅうぶんじょうけん','hinreichende Bedingung','juubun jouken'],['ゆえん','Grund / Ursache','yuen'],['けつごう','Konjunktion','ketsugou'],['せんげん','Deklaration / Behauptung','sengen'],['ぎゃく','Umkehrung','gyaku'],['たいぐう','Kontraposition','taiguu'],['ろんりしき','logischer Ausdruck','ronrishiki'],['しんぴょうせい','Glaubwürdigkeit','shinpyousei'],['せつめいりょく','Erklärungskraft','setsumeiryoku']
);
units.find(u=>u.id==='media').items.push(
 ['しゅざい','Berichterstattung / Recherche','shuzai'],['へんしゅうぶ','Redaktion','henshuubu'],['へんしゅうちょう','Chefredakteur/in','henshuuchou'],['とうこう','Beitrag / Einsendung','toukou'],['きしゃ','Reporter/in','kisha'],['きしゃかいけん','Pressekonferenz','kisha kaiken'],['ほうどう','Nachrichtenberichterstattung','houdou'],['ほうどうきかん','Nachrichtenmedium','houdou kikan'],['しゅざいきょひ','Verweigerung eines Interviews','shuzai kyohi'],['とくしゅう','Sonderbeitrag','tokushuu'],['れんさいきじ','Fortsetzungsartikel','rensai kiji'],['みだし','Überschrift','midashi'],['しゃしんきしゃ','Pressefotograf/in','shashin kisha'],['どくしゃ','Leser/in','dokusha'],['ちょうしゅうしゃ','Zuhörer/in','choushuusha'],['しちょうしゃ','Zuschauer/in','shichousha'],['こうこくぬし','Werbekunde','koukokunushi'],['ばんぐみひょう','Programmübersicht','bangumihyou'],['ほうそうきょく','Rundfunksender','housoukyoku'],['しゅうかんし','Wochenzeitschrift','shuukanshi'],['にっかんし','Tageszeitung','nikkanshi'],['けいさい','Veröffentlichung / Abdruck','keisai'],['ていきこうどく','Abonnement','teiki koudoku'],['はいしん','Streaming / Verbreitung','haishin'],['しちょうりつ','Einschaltquote','shichouritsu']
);
units.find(u=>u.id==='communication2').items.push(
 ['いしそつう','Informationsaustausch','ishi sotsuu'],['いみあい','Bedeutungsnuance','imiai'],['ことばづかい','Wortwahl','kotobazukai'],['いいまわし','Ausdrucksweise','iimawashi'],['たとえ','Vergleich / Beispiel','tatoe'],['たとえはなし','Gleichnis','tatoebanashi'],['ゆうどう','Lenkung / Heranführung','yuudou'],['かくにん','Bestätigung','kakunin'],['さいかくにん','erneute Bestätigung','saikakunin'],['おうとう','Erwiderung','outou'],['はつげん','Äußerung','hatsugen'],['はつげんしゃ','Sprecher/in','hatsugensha'],['ちんもく','Schweigen','chinmoku'],['あいづち','zustimmende Zwischenlaute','aizuchi'],['はなしことば','gesprochene Sprache','hanashikotoba'],['かきことば','geschriebene Sprache','kakikotoba'],['けいご','Höflichkeitssprache','keigo'],['そんけいご','Ehrensprache','sonkeigo'],['けんじょうご','bescheidene Sprache','kenjougo'],['ひょうじゅんご','Standardsprache','hyoujungo'],['ほうげん','Dialekt','hougen'],['つうやく','Dolmetschen','tsuuyaku'],['つうやくしゃ','Dolmetscher/in','tsuuyakusha'],['でんたつ','Übermittlung','dentatsu'],['ないようかくにん','Inhaltsprüfung','naiyou kakunin']
);
units.find(u=>u.id==='education3').items.push(
 ['こうとうきょういく','Hochschulbildung','koutou kyouiku'],['がくぶ','Fakultät','gakubu'],['がっか','Studienfach','gakka'],['こうざ','Kurs / Vorlesungsreihe','kouza'],['せんこうかもく','Wahlpflichtfach','senkou kamoku'],['ひっしゅうかもく','Pflichtfach','hisshuu kamoku'],['しゅうりょう','Abschluss eines Kurses','shuuryou'],['たんい','Leistungspunkt','tani'],['しゅうしょく','Arbeitsaufnahme','shuushoku'],['しゅうしょくかつどう','Jobsuche','shuushoku katsudou'],['きょういん','Lehrkraft (Schule)','kyouin'],['こうし','Dozent/in','koushi'],['がくちょう','Rektor/in','gakuchou'],['こうちょう','Schulleiter/in','kouchou'],['としょしつ','Schulbibliothek','toshoshitsu'],['きょうしつ','Klassenzimmer','kyoushitsu'],['こうない','Schulgelände','kounai'],['がくねん','Schuljahrgang','gakunen'],['しゅうがくりょこう','Klassenfahrt','shuugaku ryokou'],['りゅうがく','Auslandsstudium','ryuugaku'],['りゅうがくせい','Austauschstudent/in','ryuugakusei'],['きょういくかてい','Lehrplan','kyouiku katei'],['せいせきひょう','Zeugnis','seisekihyou'],['ひょうかきじゅん','Bewertungskriterien','hyouka kijun'],['そつぎょうろんぶん','Abschlussarbeit','sotsugyou ronbun']
);
units.find(u=>u.id==='relationships3').items.push(
 ['おたがい','einander / gegenseitig','otagai'],['しんみつ','vertraut / eng','shinmitsu'],['しんこう','Vertrautheit','shinkou'],['そっけない','kühl / abweisend','sokkenai'],['したしい','vertraut / nahestehend','shitashii'],['うちとける','sich öffnen / auftauen','uchitokeru'],['なれなれしい','aufdringlich vertraut','narenareshii'],['つきあい','Umgang / Beziehung','tsukiai'],['こうりゅうかい','Austauschtreffen','kouryuukai'],['しんぜんかい','geselliges Treffen','shinzenkai'],['かんげいかい','Willkommensfeier','kangeikai'],['そうべつかい','Abschiedsfeier','soubetsukai'],['なかだち','Vermittlung','nakadachi'],['しょうかいしゃ','Vermittler/in','shoukaisha'],['しんろう','Bräutigam','shinrou'],['しんぷ','Braut','shinpu'],['こんやく','Verlobung','konyaku'],['こんやくしゃ','Verlobte/r','konyakusha'],['どうきゅうせい','Mitschüler/in','doukyuusei'],['せんぱい','ältere/r Mitschüler/in / Kollege/in','senpai'],['こうはい','jüngere/r Mitschüler/in / Kollege/in','kouhai'],['ゆうじんかんけい','Freundschaftsbeziehung','yuujin kankei'],['しんらいかんけい','Vertrauensverhältnis','shinrai kankei'],['ふうふかんけい','Ehebeziehung','fuufu kankei'],['かぞくかんけい','familiäre Beziehung','kazoku kankei']
);
units.find(u=>u.id==='jobs').items.push(
 ['かいごし','Pflegekraft','kaigoshi'],['ほいくし','Erzieher/in','hoikushi'],['きゅうしょくし','Ernährungsberater/in','kyuushokushi'],['やくざいし','Apotheker/in','yakuzaishi'],['りがくりょうほうし','Physiotherapeut/in','rigaku ryouhoshi'],['ほうそうさっか','Drehbuchautor/in','housou sakka'],['せいゆう','Synchronsprecher/in','seiyuu'],['しかいしゃ','Moderator/in','shikaisha'],['おんきょうか','Toningenieur/in','onkyouka'],['しょうぼうだんいん','Mitglied der Feuerwehr','shouboudan in'],['きゅうじょたい','Rettungskraft','kyuujo tai'],['けんきゅういん','Forschungsmitarbeiter/in','kenkyuuin'],['だいく','Zimmermann / Zimmerfrau','daiku'],['さかん','Stuckateur/in','sakan'],['でんきこう','Elektriker/in','denkikou'],['すいどうこう','Sanitärinstallateur/in','suidoukou'],['びようし','Friseur/in','biyoushi'],['りようし','Barbier','riyoushi'],['せいびし','Mechaniker/in','seibishi'],['うんそうぎょうしゃ','Transportunternehmen','unsougyousha'],['しいくいん','Tierpfleger/in','shiikuin'],['がいこうかん','Diplomat/in','gaikoukan'],['しゅわつうやくしゃ','Gebärdensprachdolmetscher/in','shuwa tsuuyakusha'],['ろうむたんとう','Personalverantwortliche/r','roumu tantou'],['きゅうめいし','Rettungssanitäter/in','kyuumeishi']
);
units.find(u=>u.id==='home').items.push(
 ['おしいれ','Wandschrank','oshiire'],['ふすま','Schiebetür (Papier)','fusuma'],['しょうじ','Papier-Schiebetür','shouji'],['ろうか','Flur','rouka'],['かいだん','Treppe','kaidan'],['おしいれだな','Schrankregal','oshiire dana'],['ほんだな','Bücherregal','hondana'],['かべかけどけい','Wanduhr','kabekake dokei'],['でんしれんじ','Mikrowelle','denshi renji'],['でんきがま','Reiskocher','denki gama'],['せんめんだい','Waschbecken','senmendai'],['しゃわー','Dusche','shawaa'],['ゆぶね','Badewanne','yubune'],['せっけん','Seife','sekken'],['せんざい','Waschmittel','senzai'],['ぞうきん','Putztuch','zoukin'],['ちりとり','Kehrschaufel','chiritori'],['ほうき','Besen','houki'],['ものほし','Wäscheständer','monohoshi'],['かんそうき','Trockner','kansouki'],['しょっきだな','Geschirrschrank','shokkidana'],['みずきり','Abtropfgestell','mizukiri'],['すいどう','Wasserleitung','suidou'],['はいすいこう','Abfluss','haisuikou'],['かんきせん','Lüftungsanlage','kankisen']
);
units.find(u=>u.id==='transport').items.push(
 ['ふね','Schiff','fune'],['こうくうき','Flugzeug','koukuuki'],['へりこぷたー','Hubschrauber','herikoputaa'],['ろせんばす','Linienbus','rosenbasu'],['こうそくばす','Fernbus','kousoku basu'],['とっきゅう','Schnellzug','tokkyuu'],['しんかんせん','Hochgeschwindigkeitszug','shinkansen'],['ろめんでんしゃ','Straßenbahn','romen densha'],['もーたーさいくる','Motorrad','mootaa saikuru'],['でんどうじてんしゃ','Elektrofahrrad','dendou jitensha'],['じどうしゃどう','Autobahn','jidoushadou'],['しゃせん','Fahrspur','shasen'],['ほこうしゃ','Fußgänger/in','hokousha'],['じてんしゃどう','Radweg','jitenshadou'],['ふみきり','Bahnübergang','fumikiri'],['てつどう','Eisenbahn','tetsudou'],['うんこう','Betrieb (Verkehrsmittel)','unkou'],['うんきゅう','Betriebsausfall','unkyuu'],['じこくひょう','Fahrplan','jikokuhyou'],['のりおくれる','Verkehrsmittel verpassen','noriokureru'],['のりすごす','Haltestelle verpassen','norisugosu'],['おいこす','überholen','oikosu'],['ていしゃ','Halt (Zug)','teisha'],['しゅうてん','Endstation','shuuten'],['うんちん','Fahrpreis','unchin']
);
units.find(u=>u.id==='animals2').items.push(
 ['かわせみ','Eisvogel','kawasemi'],['すずめ','Spatz','suzume'],['つばめ','Schwalbe','tsubame'],['からす','Krähe','karasu'],['きつつき','Specht','kitsutsuki'],['みみずく','Uhu','mimizuku'],['かもめ','Möwe','kamome'],['うみねこ','Japanmöwe','umineko'],['ぺりかん','Pelikan','perikan'],['きじ','Fasan','kiji'],['うぐいす','Japanischer Buschrohrsänger','uguisu'],['めじろ','Japanbrillenvogel','mejiro'],['つぐみ','Drossel','tsugumi'],['いのしし','Wildschwein','inoshishi'],['もぐら','Maulwurf','mogura'],['はりねずみ','Igel','harinezumi'],['こうもり','Fledermaus','koumori'],['かぴばら','Wasserschwein','kapibara'],['ももんが','Flughörnchen','momonga'],['やまあらし','Stachelschwein','yama arashi'],['あらいぐま','Waschbär','araiguma'],['かわうそ','Otter','kawauso'],['やぎ','Ziege','yagi'],['ひつじ','Schaf','hitsuji'],['あひる','Ente','ahiru'],['くじゃく','Pfau','kujaku'],['だちょう','Strauß','dachou']
);
units.find(u=>u.id==='politics2').items.push(
 ['せいじしきん','politische Finanzmittel','seiji shikin'],['せいじしきんきせいほう','Gesetz zur politischen Finanzkontrolle','seiji shikin kiseihou'],['こうしょくせんきょほう','Wahlgesetz für öffentliche Ämter','koushoku senkyo hou'],['こっかいぎいん','Parlamentsmitglied','kokkai giin'],['ほうあん','Gesetzesvorlage','houan'],['りっぽうかつどう','Gesetzgebungstätigkeit','rippou katsudou'],['せいさくていげん','politischer Vorschlag','seisaku teigen'],['せいさくけってい','politische Entscheidungsfindung','seisaku kettei'],['ぎょうせいしどう','behördliche Anleitung','gyousei shidou'],['ぎょうせいしょぶん','Verwaltungsakt','gyousei shobun'],['ふふくもうしたて','Widerspruch gegen einen Bescheid','fufuku moushitate'],['こうてききかん','öffentliche Institution','kouteki kikan'],['どくりつぎょうせいほうじん','unabhängige Verwaltungsbehörde','dokuritsu gyousei houjin'],['ちほうぶんけん','Dezentralisierung','chihou bunken'],['じゅうみんとうひょう','Bürgerentscheid','juumin touhyou'],['せいさくひょうめい','Grundsatzerklärung','seisaku hyoumei'],['こくさいきょうりょく','internationale Zusammenarbeit','kokusai kyouryoku'],['こくさいきかん','internationale Organisation','kokusai kikan'],['へいわいじ','Friedenssicherung','heiwa iji'],['がいこうせいさく','Außenpolitik','gaikou seisaku'],['なんみんしえん','Flüchtlingshilfe','nanmin shien'],['じんけんほご','Schutz der Menschenrechte','jinken hogo'],['こうむいんせいど','Beamtenwesen','koumuin seido'],['せいじさんか','politische Teilhabe','seiji sanka'],['こうきょうせい','Öffentlichkeit / Gemeinwohlorientierung','koukyousei']
);
units.find(u=>u.id==='legal').items.push(
 ['けんりぎむ','Rechte und Pflichten','kenri gimu'],['けいやくこうしょう','Vertragsverhandlung','keiyaku koushou'],['けいやくてきせきにん','vertragliche Haftung','keiyaku teki sekinin'],['そんがいがく','Schadenshöhe','songai gaku'],['かしつ','Fahrlässigkeit','kashitsu'],['こい','Vorsatz','koi'],['ちょさくぶつ','urheberrechtlich geschütztes Werk','chosakubutsu'],['ちょさくしゃ','Urheber/in','chosakusha'],['しょゆうけん','Eigentumsrecht','shoyuuken'],['しようけん','Nutzungsrecht','shiyouken'],['ちてきざいさん','geistiges Eigentum','chiteki zaisan'],['ひみつほじ','Geheimhaltung','himitsu hoji'],['こじんじょうほうほご','Schutz persönlicher Daten','kojin jouhou hogo'],['ほうてきはんい','rechtlicher Geltungsbereich','houteki hani'],['ゆうこうきげん','Gültigkeitsdauer','yuukou kigen'],['むこうか','Ungültigkeitserklärung','mukouka'],['しっこう','Vollstreckung','shikkou'],['さしおさえ','Pfändung','sashiosae'],['とうき','Registrierung (amtlich)','touki'],['こうしょうにん','Notar/in','koushounin'],['こうせいしょうしょ','notarielle Urkunde','kousei shousho'],['そしょうてつづき','Gerichtsverfahren','soshou tetsuzuki'],['しょうこほぜん','Beweissicherung','shouko hozen'],['ちょうていあん','Schlichtungsvorschlag','chouteian'],['さいばんひよう','Gerichtskosten','saiban hiyou']
);
units.find(u=>u.id==='business').items.push(
 ['けいえいせきにん','Managementverantwortung','keiei sekinin'],['きぎょうりんり','Unternehmensethik','kigyou rinri'],['こーぽれーとがばなんす','Unternehmensführung / Corporate Governance','kooporeetogabanansu'],['じょうほうかいじ','Offenlegung von Informationen','jouhou kaiji'],['かぶぬしりえき','Aktionärsinteresse','kabunushi rieki'],['しじょうかかく','Marktpreis','shijou kakaku'],['かかくせってい','Preisgestaltung','kakaku settei'],['しょうひんかいはつ','Produktentwicklung','shouhin kaihatsu'],['しじょうしんにゅう','Markteintritt','shijou shinnyuu'],['きょうそうりょく','Wettbewerbsfähigkeit','kyousouryoku'],['うりあげだか','Umsatzsumme','uriagedaka'],['はんばいかつどう','Vertriebstätigkeit','hanbai katsudou'],['こくさいてんかい','internationale Expansion','kokusai tenkai'],['ぎょうむていたい','Betriebsunterbrechung','gyoumu teitai'],['きぎょうとうごう','Unternehmensfusion','kigyou tougou'],['きぎょうばいしゅう','Unternehmensübernahme','kigyou baishuu'],['しんきじょうじょう','Börsengang','shinki joujou'],['けいえいさいせい','Unternehmensrevitalisierung','keiei saisei'],['ぶんしゃか','Ausgliederung','bunshaka'],['かいしゃほう','Gesellschaftsrecht','kaishahou'],['こくさいかいけい','internationale Rechnungslegung','kokusai kaikei'],['しんようりすく','Kreditrisiko','shinyou risuku'],['けいえいじょうほう','Managementinformation','keiei jouhou'],['きょうきゅうもう','Liefernetzwerk','kyoukyuu mou'],['かちそうぞう','Wertschöpfung','kachisouzou']
);
units.find(u=>u.id==='science2').items.push(
 ['ぶんけい','Fachbereich Geisteswissenschaften','bunkei'],['りけい','Fachbereich Naturwissenschaften','rikei'],['かがくぎじゅつ','Wissenschaft und Technik','kagaku gijutsu'],['せんたんぎじゅつ','Spitzentechnologie','sentan gijutsu'],['かがくてきこんきょ','wissenschaftliche Grundlage','kagakuteki konkyo'],['けんしょうほうほう','Prüfverfahren','kenshou houhou'],['さいしゅうけっか','Endergebnis','saishuu kekka'],['とうけいてき','statistisch','toukeiteki'],['とうけいしょり','statistische Verarbeitung','toukei shori'],['かくりつぶんぷ','Wahrscheinlichkeitsverteilung','kakuritsu bunpu'],['へんすう','Variable','hensuu'],['かんすう','Funktion (Mathematik)','kansuu'],['ちょくせん','Gerade (Geometrie)','chokusen'],['きょくせん','Kurve','kyokusen'],['ほうていしき','Gleichung','houteishiki'],['びぶん','Differentialrechnung','bibun'],['せきぶん','Integralrechnung','sekibun'],['でんじは','elektromagnetische Welle','denjiha'],['こうし','Gitter / Gitterstruktur','koushi'],['ぶっしつ','Substanz','busshitsu'],['しゅうごう','Menge (Mathematik)','shuugou'],['かんきょうへんすう','Umgebungsvariable','kankyou hensuu'],['てきおう','Anpassung','tekiou'],['かんきょうおうとう','Umweltreaktion','kankyou outou'],['けんきゅうろんぶん','Forschungsarbeit','kenkyuu ronbun']
);
units.push(
{id:'household4',icon:'🧺',title:'Haushalt und Werkzeuge',desc:'Alltagsgegenstände und kleine Reparaturen',items:[
['ものほし','Wäscheständer','monohoshi'],['せんたくばさみ','Wäscheklammer','sentakubasami'],['ぞうきん','Putzlappen','zoukin'],['ほうき','Besen','houki'],['ちりとり','Kehrschaufel','chiritori'],['ごみぶくろ','Müllbeutel','gomibukuro'],['ごみばこ','Mülleimer','gomibako'],['せんざい','Waschmittel','senzai'],['せんめんき','Waschschüssel','senmenki'],['かがみだい','Spiegelkommode','kagamidai'],['かべかけどけい','Wanduhr','kabekakedokei'],['でんきゅう','Glühbirne','denkyuu'],['でんち','Batterie','denchi'],['のこぎり','Säge','nokogiri'],['かなづち','Hammer','kanazuchi'],['くぎぬき','Nagelzieher','kuginuki'],['ねじまわし','Schraubendreher','nejimawashi'],['ものさし','Lineal','monosashi'],['はさみ','Schere','hasami'],['せっちゃくざい','Klebstoff','setchakuzai'],['ぬいばり','Nähnadel','nuibari'],['いとまき','Garnspule','itomaki'],['ぬいめ','Naht','nuime'],['あなあけき','Locher','anaakeki'],['ひきだし','Schublade','hikidashi']
]},
{id:'citylife4',icon:'🏙️',title:'Stadtleben',desc:'Orte, Dienstleistungen und Einrichtungen',items:[
['しやくしょ','Rathaus','shiyakusho'],['くやくしょ','Bezirksamt','kuyakusho'],['こうばん','Polizeiwache','kouban'],['しょうぼうしょ','Feuerwache','shoubousho'],['ほけんじょ','Gesundheitsamt','hokenjo'],['くりにっく','Klinik','kurinikku'],['しんりょうじょ','Arztpraxis','shinryoujo'],['やっきょく','Apotheke','yakkyoku'],['ほいくえん','Kindertagesstätte','hoikuen'],['ようちえん','Kindergarten','youchien'],['じどうかん','Jugendzentrum','jidoukan'],['こうみんかん','Bürgerhaus','kouminkan'],['たいいくかん','Sporthalle','taiikukan'],['りくじょうきょうぎじょう','Leichtathletikstadion','rikujou kyougijou'],['すいぞくかん','Aquarium','suizokukan'],['どうぶつえん','Zoo','doubutsuen'],['てんぼうだい','Aussichtsplattform','tenboudai'],['ちゅうしゃじょう','Parkplatz','chuushajou'],['じてんしゃおきば','Fahrradstellplatz','jitensha okiba'],['しんごうき','Ampel','shingouki'],['おうだんほどう','Zebrastreifen','oudan hodou'],['ほどうきょう','Fußgängerbrücke','hodoukyou'],['こうさてん','Kreuzung','kousaten'],['まちかど','Straßenecke','machikado'],['しょうてんがい','Einkaufsstraße','shoutengai']
]},
{id:'dailyactions4',icon:'🧹',title:'Alltagshandlungen',desc:'Nützliche Verben und Tätigkeiten',items:[
['かたづける','aufräumen','katazukeru'],['しまう','wegräumen','shimau'],['とりだす','herausnehmen','toridasu'],['もちあげる','hochheben','mochiageru'],['おろす','herunternehmen','orosu'],['おちる','herunterfallen','ochiru'],['ころぶ','stürzen','korobu'],['すべる','ausrutschen','suberu'],['ぬれる','nass werden','nureru'],['かわかす','trocknen (lassen)','kawakasu'],['かわく','trocken werden','kawaku'],['こぼす','verschütten','kobosu'],['こぼれる','verschüttet werden','koboreru'],['まぜる','vermischen','mazeru'],['つつむ','einwickeln','tsutsumu'],['むすぶ','binden','musubu'],['ほどく','aufbinden / lösen','hodoku'],['はずす','abnehmen / lösen','hazusu'],['とりかえる','austauschen','torikaeru'],['なおす','reparieren','naosu'],['こわれる','kaputtgehen','kowareru'],['なおる','wieder in Ordnung kommen','naoru'],['ひろう','aufheben','hirou'],['すてる','wegwerfen','suteru'],['ならべる','nebeneinanderstellen','naraberu']
]},
{id:'communitylife4',icon:'🤝',title:'Gemeinschaft und Alltag',desc:'Zusammenleben und lokale Aktivitäten',items:[
['ちょうないかい','Nachbarschaftsverein','chounaikai'],['かいらんばん','Rundschreiben in der Nachbarschaft','kairanban'],['ぼうさいくんれん','Katastrophenschutzübung','bousai kunren'],['ひなんばしょ','Evakuierungsort','hinan basho'],['ごみだし','Müllentsorgung','gomidashi'],['ぶんべつ','Mülltrennung','bunbetsu'],['しゅうしゅうび','Abholtag (Müll)','shuushuu bi'],['そうじとうばん','Putzdienst','souji touban'],['とうばん','Dienst / eingeteilte Aufgabe','touban'],['ちいきぎょうじ','Veranstaltung im Viertel','chiiki gyouji'],['ぼんおどり','Bon-Tanz','bon odori'],['うんどうかい','Sportfest','undoukai'],['えんそく','Schulausflug','ensoku'],['もちつき','Reiskuchenstampfen','mochitsuki'],['しょくいく','Ernährungsbildung','shokuiku'],['こそだて','Kindererziehung','kosodate'],['かいご','Pflege','kaigo'],['みまもり','Fürsorge / auf jemanden achten','mimamori'],['おくりむかえ','Bringen und Abholen','okurimukae'],['おさがり','weitergegebene gebrauchte Kleidung','osagari'],['おすそわけ','abgegebener Teil einer Gabe','osusowake'],['おみやげもの','Souvenirartikel','omiyagemono'],['おれい','Dank / Gegengeschenk','orei'],['おみまい','Besuch bei einer kranken Person','omimai'],['きんじょづきあい','Kontakt mit der Nachbarschaft','kinjozukiai']
]}
);
// Temporary fragment: one complete B1 package. Integrate before // Feste Wort-ID.
const vocabFinalB1Raw = `
さいがいへのそなえ|Vorsorge für Katastrophen
ひなんけいろ|Evakuierungsweg
きしょうじょうほう|Wetterwarnung
こうずいよそく|Hochwasservorhersage
つなみけいほう|Tsunamiwarnung
ぼうさいたいさく|Katastrophenschutzmaßnahme
じしんそくほう|Erdbebenfrühwarnung
さいがいふっこう|Wiederaufbau nach einer Katastrophe
きゅうえんぶっし|Hilfsgüter
おうきゅうしょち|Erste Hilfe
しょきしょうじょう|erste Symptome
けんこうしんだん|Gesundheitsuntersuchung
たいりょくづくり|Aufbau der körperlichen Fitness
しょくせいかつ|Ernährungsweise
すいぶんほきゅう|Flüssigkeitszufuhr
えいようそ|Nährstoff
しんたいそくてい|Körpermessung
きゅうようじかん|Ruhezeit
せいかつしゅうかん|Lebensgewohnheit
はつねつ|Fieber
せきこむ|stark husten
ねつさまし|Fiebermittel
かふんしょう|Heuschnupfen
しんさつけん|Patientenkarte (Karte der Arztpraxis)

こうきょうしせつ|öffentliche Einrichtung
しみんだんたい|Bürgerorganisation
ちいきかつどう|Aktivität in der Gemeinde
せいねんかい|Jugendverein
ろうじんくらぶ|Seniorenclub
しゃかいさんか|gesellschaftliche Teilhabe
せいかつしえん|Alltagshilfe
こどもしょくどう|Gemeinschaftsküche für Kinder
ぼらんてぃあかつどう|ehrenamtliche Tätigkeit
きふきん|Geldspende / Spendenbetrag
しえんきん|Unterstützungsgeld
こうれいかしゃかい|alternde Gesellschaft
しょうしか|sinkende Geburtenrate
かぞくこうせい|Familienstruktur
せたいぬし|Haushaltsvorstand
ひとりぐらし|allein leben
こそだてしえん|Unterstützung für Eltern
いくじきゅうぎょう|Elternzeit
せいかつひ|Lebenshaltungskosten
しゅうにゅうげん|Einkommensquelle
きんきゅうれんらくさき|Notfallkontakt
みまもりたい|Betreuungsgruppe
あんぜんかくにん|Sicherheitskontrolle
ちいきこうりゅう|Austausch in der Gemeinde

しょくばかんきょう|Arbeitsumfeld
きんむじかん|Arbeitszeit
ざんぎょうじかん|Überstunden
ゆうきゅうきゅうか|bezahlter Urlaub
きゅうけいしつ|Pausenraum
しゅうぎょうきそく|Arbeitsordnung
しょくむけいれき|Berufserfahrung
しゅうしょくかつどう|Jobsuche
さいようめんせつ|Bewerbungsgespräch
おうぼしょるい|Bewerbungsunterlagen
しょくぎょうくんれん|Berufsausbildung
けんしゅうせいど|Weiterbildungssystem
こうしんけいやく|Verlängerung eines Vertrags
たんとうしゃ|zuständige Person
れんらくたいせい|Kommunikationsstruktur
しごとのてじゅん|Arbeitsablauf
さぎょうこうりつ|Arbeitseffizienz
きょうどうさぎょう|gemeinsame Arbeit
しゅうちゅうりょく|Konzentrationsfähigkeit
しんちょくじょうきょう|Fortschrittsstatus
しめきりび|Abgabetermin
しょるいせいり|Dokumentenablage
しゅっきんりつ|Anwesenheitsquote
きゅうよめいさい|Gehaltsabrechnung

じゅぎょうないよう|Unterrichtsinhalt
がくしゅうもくひょう|Lernziel
きょうざいけんきゅう|Vorbereitung und Analyse von Unterrichtsmaterialien
じしゅがくしゅう|selbstständiges Lernen
がくしゅうけっか|Lernergebnis
しゅくだいりょう|Umfang der Hausaufgaben
しけんきかん|Prüfungszeitraum
せいせきひょう|Zeugnis
たんいしゅうとく|Erwerb von Leistungspunkten
にゅうがくしけん|Aufnahmeprüfung
そつぎょうけんきゅう|Abschlussarbeit
きょういくかてい|Lehrplan
がくねんべつ|nach Jahrgangsstufe
きょういくひ|Bildungskosten
りゅうがくせい|Austauschstudent/in
せんたくかもく|Wahlfach
ひっすかもく|Pflichtfach
こうぎしつ|Hörsaal
けんきゅうしつ|Forschungsraum
がくない|auf dem Campus
ほしゅうじゅぎょう|Förderunterricht
がくしゅうしゃ|Lernende/r
じゅこうしゃ|Kursteilnehmer/in
こうしゅうかい|Seminar

ほうどうきかん|Nachrichtenorganisation
しゅざいかつどう|Recherchearbeit
しゅざいげんば|Ort der Berichterstattung
きしゃかいけん|Pressekonferenz
ほうどうないよう|Berichterstattungsinhalt
しゃしんきしゃ|Pressefotograf/in
しんぶんこうこく|Zeitungsanzeige
きじのないよう|Inhalt eines Artikels
しゃせつらん|Leitartikel
とうこうきじ|Leserbeitrag
ばんぐみこうせい|Sendungsablauf
しゅうろくずみ|bereits aufgezeichnet
ほうそうじこく|Sendezeit
ちゅうけいほうそう|Liveübertragung
しちょうしゃすう|Zuschauerzahl
とうこうしゃ|Einsender/in
えつらんかいすう|Aufrufzahl
はっしんもと|Quelle einer Nachricht
じょうほうげん|Informationsquelle
しんらいできる|vertrauenswürdig
ないようをかくにん|den Inhalt überprüfen
うわさばなし|Gerücht
ひょうげんのしかた|Art des Ausdrucks
しゃかいのはんのう|gesellschaftliche Reaktion

しぜんほご|Naturschutz
せいたいけい|Ökosystem
しぜんかんきょう|natürliche Umwelt
しげんのさいりよう|Wiederverwendung von Ressourcen
ごみげんりょう|Abfallverringerung
かんきょうきょういく|Umweltbildung
かんきょうほぜん|Umwelterhaltung
ちきゅうおんだんか|Erderwärmung
たいきおせん|Luftverschmutzung
すいしつおせん|Wasserverschmutzung
しんりんほぜん|Walderhaltung
しょくぶつのしゅるい|Pflanzenart
どうぶつのせいそくち|Lebensraum von Tieren
やせいどうぶつ|Wildtier
ぜつめつきぐしゅ|vom Aussterben bedrohte Art
せいぶつたようせい|Artenvielfalt
かんばつ|Dürre
ごうう|Starkregen
かんきょうへのえいきょう|Umweltauswirkung
しぜんさいがい|Naturkatastrophe
かんきょうほう|Umweltgesetz
しげんをまもる|Ressourcen schützen
しぜんときょうぞん|im Einklang mit der Natur leben
こうがいひがい|Umweltschaden

いどうしゅだん|Fortbewegungsmittel
のりかえじかん|Umsteigezeit
うんこうじょうきょう|Betriebslage
ていきけんうりば|Schalter für Pendlerkarten
しゅうてんえき|Endbahnhof
しはつでんしゃ|erster Zug des Tages
さいしゅうでんしゃ|letzter Zug des Tages
でんしゃのまどぐち|Bahnschalter
きっぷうりば|Fahrkartenschalter
うんちんひょう|Fahrpreistabelle
じこくひょう|Fahrplan
おくれじかん|Verspätungsdauer
きゅうこうでんしゃ|Expresszug
かくえきていしゃ|Zug mit Halt an allen Stationen
ゆうせんせき|Vorrangsitz
しゃないほうそう|Durchsage im Zug
むじんえき|unbesetzter Bahnhof
おりば|Ausstiegsstelle
のりばばんごう|Bahnsteignummer
こうつうじじょう|Verkehrslage
つうきんけいろ|Arbeitsweg
じゅうたいじょうほう|Stauinformation
どうろこうじ|Straßenarbeiten
あんぜんうんてん|sicheres Fahren
うんてんしゅ|Fahrer/in

ぶたいげいじゅつ|Bühnenkunst
えんげきぶ|Theatergruppe
しゅえんしゃ|Hauptdarsteller/in
えんしゅつか|Regisseur/in
こうえんかいじょう|Aufführungsort
はっぴょうかい|Aufführung
さくひんてん|Ausstellung von Werken
おんがくきごう|Notenzeichen / musikalisches Zeichen
がっそう|Ensemble-Spiel
しきしゃ|Dirigent/in
びじゅつさくひん|Kunstwerk
ちょうこくか|Bildhauer/in
すいさいが|Aquarell
えんそうかい|Konzert
げいじゅつぶんや|Kunstbereich
そうさくかつどう|kreative Tätigkeit
ひょうげんぎほう|Ausdruckstechnik
かんしょうかい|gemeinsames Betrachten eines Kunstwerks
げいじゅつてき|künstlerisch
さくひんのてーま|Thema eines Werks
しゅうろくさくひん|aufgenommenes Werk
ぶんかこうりゅう|kultureller Austausch
でんとうげいのう|traditionelle darstellende Kunst
げいじゅつさい|Kunstfestival
かいがてん|Kunstausstellung

いしのそつう|gegenseitiges Verständnis
いけんをつたえる|eine Meinung mitteilen
あいてのたちば|Standpunkt des Gegenübers
せつめいをくわえる|eine Erklärung ergänzen
ごかいをまねく|ein Missverständnis hervorrufen
はなしあいのば|Ort für ein Gespräch
はなしをすすめる|ein Gespräch voranbringen
あいてのはなしをきく|dem Gegenüber zuhören
しつもんにこたえる|eine Frage beantworten
おたがいにゆずる|einander entgegenkommen
ことばをえらぶ|Worte auswählen
ていねいなことばづかい|höfliche Ausdrucksweise
いらいをうけいれる|eine Bitte annehmen
いらいをことわる|eine Bitte ablehnen
ほうこくをまとめる|einen Bericht zusammenfassen
れんらくをとりあう|einander kontaktieren
しゅちょうをのべる|eine Position darlegen
はつげんのきかい|Gelegenheit zu sprechen
はなしのないよう|Gesprächsinhalt
はなしあいのけっか|Gesprächsergebnis
ちゅういをうながす|auf etwas aufmerksam machen
ごいりょく|Wortschatzkompetenz
いいかえひょうげん|Paraphrase
しゅうしょくご|Attribut / modifizierendes Wort

じょうほうつうしん|Informationsübertragung
むせんつうしん|drahtlose Kommunikation
つうしんきろく|Kommunikationsprotokoll
でんぱじょうきょう|Signalempfang
でんししょせき|E-Book
でんししゅっせき|digitale Anwesenheitserfassung
あんごうかぎ|Verschlüsselungsschlüssel
あんぜんせってい|Sicherheitseinstellung
せきゅりてぃたいさく|Sicherheitsmaßnahme
こじんじょうほう|persönliche Daten
あくせすけんげん|Zugriffsberechtigung
でーたのほぞん|Datenspeicherung
でーたをふくげん|Daten wiederherstellen
こしょうのげんいん|Fehlerursache
しすてむのこうしん|Systemaktualisierung
うんようじょうきょう|Betriebsstatus
りようきろく|Nutzungsprotokoll
せつぞくさき|Verbindungsziel
こうしんつうち|Update-Benachrichtigung
ひょうじせってい|Anzeigeeinstellung
にゅうりょくらん|Eingabefeld
がめんをきりかえる|den Bildschirm wechseln
そうさほうほう|Bedienmethode
でんししょるい|digitales Dokument

きしょうかんそく|Wetterbeobachtung
きおんへんか|Temperaturveränderung
しつどけい|Hygrometer
かんそうちゅういほう|Warnung vor trockener Luft
こうすいりょう|Niederschlagsmenge
ふうそく|Windgeschwindigkeit
かぜむき|Windrichtung
てんきのかいふく|Wetteraufklarung
くもりぞら|bewölkter Himmel
あめもよう|Anzeichen für Regen
ゆきどけ|Schneeschmelze
ひょうがふる|hageln
かみなりぐも|Gewitterwolke
にじがかかる|ein Regenbogen erscheint
たいふうのしんろ|Zugbahn eines Taifuns
きしょうよほう|Wettervorhersage
かんそくきろく|Beobachtungsprotokoll
きおんけい|Thermometer
れいぼうびょう|Klimaanlagenkrankheit
ねっちゅうしょうよぼう|Vorbeugung gegen Hitzschlag
あまやどり|Schutz vor dem Regen suchen
きせつのうつりかわり|Wechsel der Jahreszeiten
しゅうかくじき|Erntezeit
はるさき|Frühjahr

しゅうかんづける|zur Gewohnheit machen
こころがけ|bewusste Bemühung
ふりかえり|Rückblick
じこかんり|Selbstmanagement
もくひょうたっせい|Zielerreichung
けいかくをたてる|einen Plan aufstellen
けいかくをみなおす|einen Plan überprüfen
じかんをかくほする|Zeit freihalten
ゆうせんじゅんい|Priorität
じゅうなんなたいおう|flexible Reaktion
じょうきょうをみきわめる|eine Lage richtig einschätzen
せきにんをもつ|Verantwortung übernehmen
やくそくをまもる|ein Versprechen halten
しっぱいをいかす|aus einem Fehler lernen
こうどうをかえる|das Verhalten ändern
どりょくをかさねる|sich weiter bemühen
けいけんをつむ|Erfahrung sammeln
しんらいをえる|Vertrauen gewinnen
きょうりょくをもとめる|um Unterstützung bitten
じぶんでかんがえる|selbst nachdenken
おちついてはんだんする|ruhig urteilen
きもちをきりかえる|die Stimmung wechseln
つよみをいかす|Stärken einsetzen
かだいにとりくむ|eine Aufgabe angehen

ひつようじょうほう|benötigte Information
かんけいしょるい|zugehörige Dokumente
しんせいないよう|Antragsinhalt
しょるいのていしゅつ|Einreichen von Unterlagen
てつづきのながれ|Ablauf eines Verfahrens
まどぐちぎょうむ|Schalterdienst
じゅりょうしょう|Empfangsbestätigung
ていしゅつきげん|Einreichungsfrist
ひつようしょるい|erforderliche Unterlagen
かくにんじこう|zu prüfende Punkte
きさいもれ|fehlende Angabe
きにゅうらん|Ausfüllfeld
ほんにんかくにん|Identitätsprüfung
じゅうしょへんこう|Adressänderung
てんしゅつとどけ|Abmeldung beim Umzug
てんにゅうとどけ|Anmeldung beim Umzug
こせきとうほん|vollständiger Auszug aus dem japanischen Familienregister
しょうめいしょはっこう|Ausstellung einer Bescheinigung
しょめんでのかくにん|schriftliche Bestätigung
ゆうそうしょるい|Postunterlagen
そうふさき|Empfängeradresse
へんしんようふうとう|Rückumschlag
しょるいほかん|Dokumentenaufbewahrung
ほぞんきげん|Aufbewahrungsfrist

こうきょうこうつう|öffentlicher Verkehr
しゅうへんちず|Umgebungskarte
かんこうあんない|Reiseinformation
しゅっぱつじこく|Abfahrtszeit
とうちゃくじこく|Ankunftszeit
よやくへんこう|Reservierungsänderung
よやくとりけし|Reservierungsstornierung
りょこうにっき|Reisetagebuch
みんしゅく|private Pension
しゅくはくしせつ|Unterkunft
へやのあきじょうきょう|Zimmerverfügbarkeit
ちぇっくあうとじこく|Auscheckzeit
しゅくはくりょう|Übernachtungspreis
かんこうきゃく|Tourist/in
りょこうけいかく|Reiseplan
かいがいりょこう|Auslandsreise
こくないりょこう|Inlandsreise
こうくうけん|Flugticket
くうこうびる|Flughafengebäude
にもつあずけ|Gepäckaufgabe
てにもつ|Handgepäck
りょこうほけん|Reiseversicherung
みやげえらび|Souvenirauswahl
みちにまよう|sich verlaufen
あんないひょうしき|Wegweiser / Orientierungsschild

たようせいをみとめる|Vielfalt anerkennen
かちかんのちがい|Unterschied der Wertvorstellungen
たちばをりかいする|eine Position verstehen
こうへいなあつかい|faire Behandlung
ふとうなさべつ|unfaire Diskriminierung
こうどうのせんたく|Verhaltensentscheidung
じゆうなはつげん|freie Meinungsäußerung
せいかつのしつ|Lebensqualität
じぶんらしさ|eigene Persönlichkeit
しゃかいのへんか|gesellschaftlicher Wandel
せだいかんかくさ|Generationengefälle
みらいへのきたい|Hoffnung auf die Zukunft
せいかつのあんてい|Lebensstabilität
しょくぎょうせんたく|Berufswahl
はたらきかた|Arbeitsweise
りょうりつさせる|miteinander vereinbaren
かぞくとのじかん|Zeit mit der Familie
やくわりぶんたん|Aufgabenteilung
じぶんのいけん|eigene Meinung
あいてをそんちょうする|das Gegenüber respektieren
しんせつなたいおう|freundliche Behandlung
むりをしない|sich nicht überfordern
てきせつなきょり|angemessene Distanz
きょうどうのせいかつ|gemeinschaftliches Leben

せいかつしゅうかんびょう|Lebensstilkrankheit
けつあつそくてい|Blutdruckmessung
たいおんちょうせつ|Temperaturregulierung
しんぱくすう|Pulsfrequenz
きんにくつう|Muskelkater
かんせつつう|Gelenkschmerz
こっせつ|Knochenbruch
すりきず|Schürfwunde
ねんざ|Verstauchung
しょくもつあれるぎー|Lebensmittelallergie
しょくじりょう|Essensmenge
あさのたいそう|Morgengymnastik
うんどうしゅうかん|Bewegungsroutine
すいみんぶそく|Schlafmangel
ねむけざまし|Muntermacher / Mittel gegen Schläfrigkeit
けんこうしょくひん|Gesundheitsnahrung
せいかつりずむ|Tagesrhythmus
いしゃのしじ|Anweisung des Arztes
つういんかいすう|Anzahl der Arztbesuche
しょうじょうがつづく|Symptome anhalten
けんこうかんり|Gesundheitsmanagement
しんりょうないよう|Behandlungsinhalt
よぼうせっしゅ|Schutzimpfung
けんさけっか|Untersuchungsergebnis

がくしゅうしえん|Lernförderung
しょうがくきんせいど|Stipendiensystem
がくひめんじょ|Befreiung von Studiengebühren
にゅうがくてつづき|Immatrikulationsverfahren
しんがくさき|weiterführende Schule / Hochschule
せんこうぶんや|Studienfach
がくしゅうけいかく|Lernplan
とくべつこうぎ|Sondervorlesung
こうぎのしりょう|Vorlesungsunterlagen
きょういんめんせつ|Lehrkraftgespräch
せいとしどう|Schülerbetreuung
がくしゅうじょうきょう|Lernstand
にほんごしどう|Japanischunterricht
がくしゅうしょうがい|Lernschwierigkeit
きょういくそうだん|Bildungsberatung
かていきょうし|Nachhilfelehrer/in
じゅくこうし|Lehrkraft einer Nachhilfeschule
しゅうがくりょこう|Klassenfahrt
きょういくしせつ|Bildungseinrichtung
じゅぎょうさんか|Unterrichtsteilnahme
こうこうせいかつ|Oberschulalltag
そつぎょうよてい|voraussichtlicher Abschluss
がくせいしょう|Studierendenausweis
せいせきかいじ|Notenbekanntgabe

まちづくりけいかく|Stadtentwicklungsplan
こうきょうじぎょう|öffentliches Bauprojekt
こうきょうよさん|öffentlicher Haushalt
じゅうみんいけん|Meinung der Anwohner
ちいきかだい|lokale Herausforderung
こうつうもう|Verkehrsnetz
すみやすいまち|lebenswerte Stadt
あんぜんなまち|sichere Stadt
こうえんせいび|Parkanlage pflegen
みどりのほぜん|Erhalt von Grünflächen
ちゅうしんしがいち|Innenstadt
こうがいじゅうたくち|Vorstadtsiedlung
こうきょうしょくぎょう|öffentlicher Dienst
しみんそうだん|Bürgerberatung
せいさくへのさんか|Beteiligung an Politik
せんきょかつどう|Wahlkampf
とうひょうりつ|Wahlbeteiligung
こうほしゃ|Kandidat/in
せいじしきん|politische Mittel
せいとうしじ|Parteienunterstützung
こうきょうせい|Öffentlichkeit
ちいきのじち|lokale Selbstverwaltung
ぎかいしつもん|Anfrage im Parlament
せいさくひょうめい|politische Erklärung

つきあいかた|Art des Umgangs
きんじょへのあいさつ|Gruß an die Nachbarschaft
しょくばのふんいき|Atmosphäre am Arbeitsplatz
あいてのきもち|Gefühle des Gegenübers
しんらいかんけい|Vertrauensverhältnis
いけんこうかん|Meinungsaustausch
きょうりょくたいせい|Kooperationsstruktur
ちょうせいやく|Koordinationsrolle
しんちょうなたいど|vorsichtige Haltung
おだやかなせいかく|ruhiger Charakter
じぶんをみなおす|sich selbst überprüfen
こうどうのりゆう|Grund für ein Verhalten
ことばのうけとりかた|Interpretation einer Aussage
かんじょうのあらわれ|Ausdruck von Gefühlen
きまずいふんいき|unangenehme Stimmung
しぜんなたいおう|natürliche Reaktion
ほうふなけいけん|umfangreiche Erfahrung
はんだんのめやす|Entscheidungsmaßstab
あんしんかん|Gefühl der Sicherheit
ゆうきづける|ermutigen
おもいやりのこころ|Mitgefühl
あやまりをうけいれる|eine Entschuldigung annehmen
かんしゃをあらわす|Dankbarkeit ausdrücken
こうどうにうつす|in die Tat umsetzen

ちょうさほうこく|Untersuchungsbericht
けんきゅうたいしょう|Forschungsgegenstand
ちょうさきかん|Untersuchungszeitraum
しりょうのしゅうしゅう|Materialsammlung
ちょうさほうほう|Untersuchungsmethode
ひかくたいしょう|Vergleichsgruppe
かいとうしゃ|Befragte/r
しゅうけいけっか|Auswertungsergebnis
ひょうじゅんか|Standardisierung
ぶんせきけっか|Analyseergebnis
けんしょうけっか|Prüfungsergebnis
けんきゅうのもくてき|Forschungsziel
かせつをたてる|eine Hypothese aufstellen
ろんぶんこうせい|Aufbau einer wissenschaftlichen Arbeit
しゅってんめいき|Quellenangabe
さんこうぶんけん|Literaturverzeichnis
ちゅうかんほうこく|Zwischenbericht
さいしゅうほうこく|Abschlussbericht
こうひょうけっか|veröffentlichte Ergebnisse
けんきゅうしえん|Forschungsförderung
きょうどうけんきゅう|Gemeinschaftsforschung
けんきゅうひ|Forschungskosten
ちょうさひょう|Fragebogen
かいしゅうりつ|Rücklaufquote

しょくぶつさいばい|Pflanzenanbau
どじょうかいりょう|Bodenverbesserung
みずやりのりょう|Gießmenge
ひりょうぶそく|Düngermangel
しゅしをまく|Samen aussäen
めがでる|keimen
ねをはる|Wurzeln schlagen
しゅうかくりょう|Erntemenge
しゅうかくさぎょう|Erntearbeit
かじゅえん|Obstgarten
やさいばたけ|Gemüsebeet
しゅっかじき|Auslieferungszeit
のうさくぶつ|landwirtschaftliches Erzeugnis
しゅうかくぶつ|Erntegut
むのうやくさいばい|Anbau ohne Pestizide
びにーるはうす|Folientunnel
かんがいすい|Bewässerungswasser
かちくしいく|Nutztierhaltung
しいくかんきょう|Haltungsbedingungen
えさのりょう|Futtermenge
のうぎょうきかい|Landmaschine
のうちほぜん|Erhalt von Ackerland
しゅうかくき|Erntezeit
のうぎょうぎじゅつ|Agrartechnik
ちいきのめいさん|regionale Spezialität

しゅうかつしえん|Unterstützung bei der Jobsuche
しょくむないよう|Aufgabenbereich
しょくばけんがく|Betriebsbesichtigung
しごとをひきつぐ|eine Arbeit übernehmen
ひきつぎしょるい|Übergabedokument
しょくむぶんたん|Aufgabenteilung am Arbeitsplatz
きんむたいせい|Arbeitszeitmodell
ちょくき|Bereitschaftsschicht
こうたいせい|Wechselschicht
しごとのせきにん|berufliche Verantwortung
ぶしょかんれんけい|Zusammenarbeit zwischen Abteilungen
しょくばのあんぜん|Sicherheit am Arbeitsplatz
ろうどうじょうけん|Arbeitsbedingungen
ろうどうじかん|Arbeitszeit
しょくぎょうあんてい|Arbeitsplatzsicherheit
しょくばのいけん|Meinung aus dem Team
ぎょうむかいぜん|Verbesserung von Arbeitsabläufen
かいぎのしんこう|Leitung einer Besprechung
しりょうさくせい|Erstellung von Unterlagen
ていあんないよう|Vorschlagsinhalt
きかくをまとめる|einen Plan ausarbeiten
じむしょり|Büroarbeit
しゅうりょうほうこく|Abschlussbericht
せいかをあげる|Ergebnisse erzielen
しごとにやくだつ|bei der Arbeit nützlich sein

しぜんかんさつ|Naturbeobachtung
こんちゅうさいしゅう|Insektensammeln
やちょうかんさつ|Vogelbeobachtung
ほしぞらかんさつ|Sternenhimmel beobachten
しょくせい|Pflanzenwuchs
みずべのいきもの|Wasserlebewesen
かわのながれ|Flussströmung
うみのしお|Meeresgezeiten
さんちょうのきおん|Temperatur auf dem Gipfel
ちけいのへんか|Geländeveränderung
しぜんのめぐみ|Gaben der Natur
しょくぶつのせいちょう|Pflanzenwachstum
こんちゅうのせいたい|Insektenökologie
どくしょくぶつ|Giftpflanze
ほごく|Schutzgebiet
しぜんかんきょうちょうさ|Umweltuntersuchung
かんさつにっき|Beobachtungstagebuch
いきもののすみか|Lebensraum eines Lebewesens
しょくぶつのしゅうかく|Pflanzenernte
しゅうへんのしぜん|Natur in der Umgebung
しんりんのなか|im Wald
やまみち|Bergpfad
かせんしき|Flussufer
みずうみのほとり|am Seeufer
こうざんしょくぶつ|Alpenpflanze
`.trim();
const vocabFinalB1Candidates=vocabFinalB1Raw.split(/\r?\n/).map(x=>x.split('|')).filter(x=>x.length===2);
const vocabFinalSeen=new Set(units.flatMap(u=>u.items.map(x=>x[0]))),vocabFinalB1Items=[];
for(const x of vocabFinalB1Candidates)if(!vocabFinalSeen.has(x[0])){vocabFinalSeen.add(x[0]);vocabFinalB1Items.push(x);if(vocabFinalB1Items.length===354)break}
if(vocabFinalB1Items.length!==354)throw Error('B1-Paket benötigt exakt 354 neue Einträge');
const vocabKanaMap={あ:'a',い:'i',う:'u',え:'e',お:'o',か:'ka',き:'ki',く:'ku',け:'ke',こ:'ko',さ:'sa',し:'shi',す:'su',せ:'se',そ:'so',た:'ta',ち:'chi',つ:'tsu',て:'te',と:'to',な:'na',に:'ni',ぬ:'nu',ね:'ne',の:'no',は:'ha',ひ:'hi',ふ:'fu',へ:'he',ほ:'ho',ま:'ma',み:'mi',む:'mu',め:'me',も:'mo',や:'ya',ゆ:'yu',よ:'yo',ら:'ra',り:'ri',る:'ru',れ:'re',ろ:'ro',わ:'wa',を:'o',ん:'n',が:'ga',ぎ:'gi',ぐ:'gu',げ:'ge',ご:'go',ざ:'za',じ:'ji',ず:'zu',ぜ:'ze',ぞ:'zo',だ:'da',ぢ:'ji',づ:'zu',で:'de',ど:'do',ば:'ba',び:'bi',ぶ:'bu',べ:'be',ぼ:'bo',ぱ:'pa',ぴ:'pi',ぷ:'pu',ぺ:'pe',ぽ:'po',ぁ:'a',ぃ:'i',ぅ:'u',ぇ:'e',ぉ:'o'};
const vocabYoon={き:{ゃ:'kya',ゅ:'kyu',ょ:'kyo'},ぎ:{ゃ:'gya',ゅ:'gyu',ょ:'gyo'},し:{ゃ:'sha',ゅ:'shu',ょ:'sho'},じ:{ゃ:'ja',ゅ:'ju',ょ:'jo'},ち:{ゃ:'cha',ゅ:'chu',ょ:'cho'},に:{ゃ:'nya',ゅ:'nyu',ょ:'nyo'},ひ:{ゃ:'hya',ゅ:'hyu',ょ:'hyo'},び:{ゃ:'bya',ゅ:'byu',ょ:'byo'},ぴ:{ゃ:'pya',ゅ:'pyu',ょ:'pyo'},み:{ゃ:'mya',ゅ:'myu',ょ:'myo'},り:{ゃ:'rya',ゅ:'ryu',ょ:'ryo'}};
function vocabFinalRomaji(s){let out='';for(let i=0;i<s.length;i++){const c=s[i],n=s[i+1];if(c==='っ'){const next=(vocabKanaMap[n]||'').replace(/^(ch)/,'t$1');if(next)out+=next[0];continue}if(c==='て'&&n==='ぃ'){out+='ti';i++;continue}if(c==='ち'&&n==='ぇ'){out+='che';i++;continue}if(n==='ゃ'||n==='ゅ'||n==='ょ'){const pair=vocabYoon[c]?.[n];if(pair){out+=pair;i++;continue}}if(c==='ー'){const v=out.match(/[aeiou](?!.*[aeiou])/);if(v)out+=v[0];continue}out+=vocabKanaMap[c]??c}return out}
const vocabFinalTitles=['Katastrophenschutz und Gesundheit','Gemeinschaft und Gesellschaft','Arbeit und Beruf','Bildung und Medien','Umwelt und Verkehr','Kunst und Kommunikation','Technik und Wetter','Alltag und Organisation','Reisen und Zusammenleben','Gesundheit und Lernen','Stadt und Beziehungen','Forschung und Landwirtschaft','Beruf und Natur','Beobachtung'];
for(let i=0;i<vocabFinalB1Items.length;i+=25){const n=i/25|0,part=vocabFinalB1Items.slice(i,i+25);units.push({id:'b1final'+String(n+1).padStart(2,'0'),icon:'📘',title:vocabFinalTitles[n]||'B1 Wortschatz',desc:'Erweiterter Wortschatz auf B1-Niveau',items:part.map(([jp,de])=>[jp,de,vocabFinalRomaji(jp)])})}
for(const u of units)for(const item of u.items)if(item[0]==='さいがいへのそなえ')item[2]='saigai e no sonae';
// Temporary B2 vocabulary fragment. Integrate before // Feste Wort-ID.
let vocabFinalB2Raw = `
せいさくけってい|politische Entscheidungsfindung
せいさくじっし|Umsetzung einer Politik
せいさくひょうか|Politikevaluation
せいさくもくひょう|politisches Ziel
せいさくゆうこうせい|Wirksamkeit einer Politik
せいさくひつようせい|Notwendigkeit einer Politik
せいさくひかく|Politikvergleich
せいさくけんきゅう|Politikforschung
せいさくていげん|politischer Vorschlag
ぎょうせいししつ|Verwaltungsqualität
ぎょうせいそしき|Verwaltungsorganisation
ぎょうせいせきにん|Verantwortung der Verwaltung
こうきょうせいさく|öffentliche Politik
こうきょうひよう|öffentliche Ausgaben
せいじてきたいりつ|politischer Gegensatz
せいじてきとうそう|politischer Konflikt
せいじてきしゅどうけん|politische Führungsrolle
せいじてきごうい|politischer Konsens
せいじてきかいかく|politische Reform
せいじてきせいとうせい|politische Legitimität
せいじてきあんてい|politische Stabilität
せいじてきとうめいせい|politische Transparenz
せいじてきさんか|politische Beteiligung
せいじてきこうどう|politisches Handeln
こうきょうしげん|öffentliche Ressource

にこくかんこうしょう|bilaterale Verhandlung
こくさいかいぎ|internationale Konferenz
こくさいきかん|internationale Organisation
こくさいほう|internationales Recht
こくさいじょうやく|internationaler Vertrag
へいわいじかつどう|Friedenssicherungsmission
なんみんうけいれ|Aufnahme von Geflüchteten
こくさいきんちょう|internationale Spannung
がいこうかんけい|diplomatische Beziehungen
たいがいせいさく|Außenpolitik
こくさいもんだい|internationale Angelegenheit
じんどうてききき|humanitäre Krise
なんみんしえん|Flüchtlingshilfe
こくさいしゃかい|internationale Gemeinschaft
こくさいきょうぎ|internationale Beratung
ぼうえききょうてい|Handelsabkommen
こうりゅうじぎょう|Austauschprogramm
ぶんかてきりかい|kulturelles Verständnis
こくさいてきひょうか|internationale Bewertung
きょうつうもくひょう|gemeinsames Ziel
かいはつえんじょ|Entwicklungshilfe
せかいきぼ|weltweite Größenordnung / globaler Umfang
こくさいせきにん|internationale Verantwortung
ちいきあんぜんほしょう|regionale Sicherheit
こくさいてききょうちょう|internationale Abstimmung

ほうてきせきにん|rechtliche Verantwortung
けいやくじょうけん|Vertragsbedingung
けいやくかいじょ|Vertragsauflösung
そんがいばいしょう|Schadensersatz
ほうてきてつづき|rechtliches Verfahren
さいばんけっか|Gerichtsurteil
しょうこしゅうしゅう|Beweissammlung
とうじしゃかん|zwischen den Parteien
べんごしせんにん|Beauftragung einer Anwältin / eines Anwalts
こうそてつづき|Berufungsverfahren
ほうてきこうりょく|rechtliche Wirkung
ほうれいじゅんしゅ|Einhaltung von Vorschriften
きせいかんわ|Deregulierung
きせいきょうか|Verschärfung der Regulierung
ほうりつかいしゃく|Gesetzesauslegung
ほうてきじょげん|Rechtsberatung
けんりのしんがい|Verletzung eines Rechts
こじんのけんり|individuelle / persönliche Rechte
ほうてきほしょう|rechtliche Garantie
さいばんかんのはんだん|richterliche Entscheidung
ほうてきそち|rechtliche Maßnahme
しょうめいせきにん|Beweislast
そしょうひよう|Prozesskosten
けいやくのこうしん|Vertragsverlängerung
ほうてきなかいけつ|rechtliche Beilegung

けいざいせいちょうりつ|Wirtschaftswachstumsrate
こくないそうせいさん|Bruttoinlandsprodukt
しほんしゅうし|Kapitalbilanz
こくさいしゅうし|internationale Zahlungsbilanz
かへいかち|Währungswert
えんやす|schwacher Yen
えんだか|starker Yen
そうばへんどう|Wechselkursschwankung
きんゆうしじょう|Finanzmarkt
しじょうかくちょう|Marktausweitung
しじょうしゅうちゅう|Marktkonzentration
しょうひしゃしんり|Konsumentenverhalten
しょうひしゃしこう|Konsumentenpräferenz
じゅようよそく|Nachfrageprognose
きょうきゅうりょう|Angebotsmenge
こうぞうかいかく|Strukturreform
けいざいかつどう|Wirtschaftstätigkeit
けいきかいふく|Konjunkturerholung
けいきこうたい|Konjunkturabschwung
ぶっかじょうしょう|Preisanstieg
ぶっかあんてい|Preisstabilität
こくさいきょうそう|internationaler Wettbewerb
かんぜいせいど|Zollsystem
ゆしゅつきぼ|Exportumfang
ゆにゅうぞう|Importanstieg
きんりすいじゅん|Zinsniveau
ちょうききんり|langfristiger Zinssatz
こうきょうとうし|öffentliche Investition
せいちょうせんりゃく|Wachstumsstrategie
けいざいしひょう|Wirtschaftsindikator

しきんちょうたつ|Kapitalbeschaffung
とうしかいしゅう|Rückgewinnung / Amortisation einer Investition
じこしほんひりつ|Eigenkapitalquote
ざいむあんぜんせい|finanzielle Stabilität
けっさんしょるい|Abschlussunterlagen
ざいむしょひょう|Finanzübersicht
りえきはいぶん|Gewinnverteilung
じゅんしさん|Nettovermögen
とうしかち|Investitionswert
しさんかち|Vermögenswert
しさんひょうか|Vermögensbewertung
ざいむぶんせき|Finanzanalyse
きぎょうかち|Unternehmenswert
かぶしきひょうか|Aktienbewertung
とうしりすく|Anlagerisiko
りすくぶんさん|Risikostreuung
とうしきん|Investmentfonds
こうさいはっこう|Anleiheemission
さいむふたん|Schuldenlast
へんさいのうりょく|Rückzahlungsfähigkeit
しはらいきげん|Zahlungsfrist
しきんぐり|Liquiditätsplanung
ざいむせいさく|Finanzpolitik
とうしゆうぐう|Investitionsförderung / Investitionsanreiz
きんゆうきせい|Finanzregulierung
しきんじゅよう|Kapitalbedarf

こくさいぶんぎょう|internationale Arbeitsteilung
さんぎょうこうぞう|Industriestruktur
じゅうこうぎょう|Schwerindustrie
ちゅうしょうきぎょう|kleines oder mittleres Unternehmen
きぎょうかんけい|Unternehmensbeziehungen
しじょうしんらい|Marktvertrauen
けいやくじっこう|Vertragserfüllung
はんばいけいかく|Vertriebsplan
しょうひんせんりゃく|Produktstrategie
けいえいはんだん|unternehmerische Entscheidung
ちょうたつせんりゃく|Beschaffungsstrategie
せいさんきょてん|Produktionsstandort
ぶひんちょうたつ|Beschaffung von Komponenten
こくさいぶつりゅう|internationale Logistik
はいそうもう|Versandnetz
ざいこかんり|Lagerverwaltung
しじょうしんにゅうせんりゃく|Markteintrittsstrategie
きょうそうじょうきょう|Wettbewerbssituation
きぎょうていけい|Unternehmensallianz
きぎょうぶんか|Unternehmenskultur
きぎょうかいけい|Unternehmensbuchhaltung
しょうひんぶんせき|Produktanalyse
きぎょうしゅうえき|Unternehmensertrag
じぎょうきぼ|Geschäftsumfang
けいえいしげん|Unternehmensressource

ろうどうせいさんせい|Arbeitsproduktivität
じんざいかいはつ|Personalentwicklung
しょくばかいかく|Arbeitsplatzreform
こうりつてきなうんえい|effizienter Betrieb
そしきこうぞう|Organisationsstruktur
そしきへんかく|Organisationswandel
しょくむけんげん|berufliche Befugnis
しょくいんけんしゅう|Mitarbeiterschulung
じんじひょうか|Personalbeurteilung
しょくいんていちゃく|Mitarbeiterbindung
こうせいなさいよう|faire Einstellung
しょくばのたようせい|Vielfalt am Arbeitsplatz
しょくぎょうりんり|Berufsethik
ぎょうむのがいぶいたく|Auslagerung von Geschäftsaufgaben
ぎょうむてきせい|berufliche Eignung
じんいんはいち|Personaleinsatz
きょうぎのば|Verhandlungsplattform
しゅうえきかくほ|Sicherung von Einnahmen
じぎょうけいかくしょ|Geschäftsplan
ちゅうきけいえい|mittelfristige Unternehmensführung
きぎょうとうち|Unternehmensleitung
しんきじぎょう|neues Geschäftsfeld
かいしゃのほうしん|Unternehmenspolitik
じぎょうけいぞく|Geschäftskontinuität
けいえいかいぜん|Verbesserung der Unternehmensführung

けんきゅうせいか|Forschungsergebnis
じっけんけいかく|Versuchsplan
さいげんせい|Reproduzierbarkeit
けんきゅうりろん|Forschungstheorie
けんきゅうしつもん|Forschungsfrage
けんきゅうぶんや|Forschungsgebiet
ろんぶんしんさ|Begutachtung einer Arbeit
がくじゅつざっし|wissenschaftliche Zeitschrift
ろんぶんしゅう|Sammelband wissenschaftlicher Arbeiten
がくじゅつてきこうりゅう|wissenschaftlicher Austausch
けんきゅうひょうか|Forschungsevaluation
かがくてきしゅほう|wissenschaftliche Methode
けんしょうてきしせい|kritische Haltung
かせつけんしょう|Hypothesenprüfung
ちょうさけっか|Befragungsergebnis
ひかくぶんせき|vergleichende Analyse
ろんりてきけつろん|logische Schlussfolgerung
けんきゅうのしんてん|Forschungsfortschritt
ちょうさたいしょうしゃ|Untersuchungsteilnehmer/in
けんきゅうりんり|Forschungsethik
あんぜんかんり|Sicherheitsmanagement
けんきゅうしりょう|Forschungsmaterial
しゅうしろんぶん|Masterarbeit
はくしろんぶん|Dissertation
がくかいはっぴょう|Vortrag auf einer Fachkonferenz

じんこうちのう|künstliche Intelligenz
きかいがくしゅう|maschinelles Lernen
でーたかいせき|Datenanalyse
じょうほうせいぎょ|Informationssteuerung / Informationskontrolle
つうしんそくど|Übertragungsgeschwindigkeit
でんししんごう|elektronisches Signal
ほうしきへんかん|Formatumwandlung
そうごうせい|Kompatibilität
そうさせい|Bedienbarkeit
じょうほうこうぞう|Datenstruktur
あんごうつうしん|verschlüsselte Kommunikation
ねっとわーくかんり|Netzwerkverwaltung
でーたしゅうせき|Datenerhebung
でーたぶんるい|Datenklassifizierung
じどうかしょり|automatisierte Verarbeitung
しすてむこうちく|Systemaufbau
しすてむしょうがい|Systemausfall
でんししょうめい|digitale Signatur
こじんにんしょう|persönliche Authentifizierung
つうしんひみつ|Kommunikationsgeheimnis
でんしけいやく|elektronischer Vertrag
じょうほうせきにん|Verantwortung für Informationen
ぎじゅつかくしん|technologische Innovation
でじたるか|Digitalisierung
きょうつうきばん|gemeinsame Plattform

でんりょくきょうきゅう|Stromversorgung
さいせいかのうえねるぎー|erneuerbare Energie
たいようこうはつでん|Solarstromerzeugung
ふうりょくはつでん|Windkraft
ちねつはつでん|Geothermie
すいりょくはつでん|Wasserkraft
かりょくはつでん|Wärmekraft
げんしりょくはつでん|Kernkraft
でんりょくしょうひ|Stromverbrauch
しょうえねたいさく|Energiesparmaßnahme
でんりょくこうりつ|Energieeffizienz
ちくでんしすてむ|Speichersystem
でんりょくじゆうか|Liberalisierung des Strommarkts
はつでんせつび|Kraftwerksanlage
そうでんせん|Stromleitung
でんあつへんか|Spannungsänderung
でんりょくふそく|Stromknappheit
えねるぎーしげん|Energiequelle
ねつこうりつ|Wirkungsgrad
かんきょうふか|Umweltbelastung
はいしゅつりょう|Ausstoßmenge
にさんかたんそ|Kohlendioxid
おんしつこうかがす|Treibhausgas
せきたんしげん|Kohlevorkommen
げんゆゆにゅう|Erdölimport

こくさいきょうりょく|internationale Zusammenarbeit
にこくかんこうしょう|bilaterale Verhandlung
こくさいかいぎ|internationale Konferenz
こくさいきかん|internationale Organisation
こくさいほう|internationales Recht
こくさいじょうやく|internationaler Vertrag
へいわいじかつどう|Friedenssicherungsmission
なんみんうけいれ|Aufnahme von Geflüchteten
こくさいきんちょう|internationale Spannung
がいこうかんけい|diplomatische Beziehungen
たいがいせいさく|Außenpolitik
こくさいもんだい|internationale Angelegenheit
じんどうてききき|humanitäre Krise
なんみんしえん|Flüchtlingshilfe
こくさいしゃかい|internationale Gemeinschaft
こくさいきょうぎ|internationale Beratung
ぼうえききょうてい|Handelsabkommen
こうりゅうじぎょう|Austauschprogramm
ぶんかてきりかい|kulturelles Verständnis
こくさいてきひょうか|internationale Bewertung
きょうつうもくひょう|gemeinsames Ziel
かいはつえんじょ|Entwicklungshilfe
せかいきぼ|weltweite Größenordnung / globaler Umfang
こくさいせきにん|internationale Verantwortung
ちいきあんぜんほしょう|regionale Sicherheit

こうきょうせいさく|öffentliche Politik
せいさくけってい|politische Entscheidung
せいさくひょうか|Politikevaluation
せいどせっけい|institutionelle Gestaltung
ぎょうせいかいかく|Verwaltungsreform
せいどかいせい|Systemänderung
しょとくさいぶんぱい|Einkommensumverteilung
こうへいせいのかくほ|Gewährleistung von Fairness
こうきょうのりえき|öffentliches Interesse
せいじてきはんだん|politisches Urteil
せいさくのゆうせん|Priorität einer Politik
せいとうかんきょうそう|Parteienwettbewerb
ぎかいせいど|Parlamentssystem
こうむいんせいど|Beamtensystem
せんきょせいど|Wahlsystem
とうひょうこうどう|Wahlverhalten
せいじさんか|politische Beteiligung
しみんけん|Bürgerrecht
こうきょうせきにん|öffentliche Verantwortung
せいさくほうしん|politische Leitlinie
ちほうざいせい|kommunale Finanzen
こうきょうさーびす|öffentliche Dienstleistung
せいじのとうめいせい|Transparenz in der Politik
せいさくろんそう|politische Debatte
こうきょうしげん|öffentliche Ressource

いりょうけいざい|Gesundheitsökonomie
いりょうしげん|medizinische Ressource
いりょうひふたん|medizinische Kostenbelastung
いりょうほけんせいど|Krankenversicherungssystem
しんりょうひ|Behandlungskosten
いりょうていきょうたいせい|medizinische Versorgungsstruktur
ちいきいりょう|regionale Gesundheitsversorgung
きゅうきゅういりょう|Notfallmedizin
いりょうじんざい|medizinisches Fachpersonal
こうれいしゃいりょう|Altenmedizin
よぼういがく|Präventivmedizin
かんせんしょうたいさく|Infektionsschutzmaßnahme
けんこうかくさ|Gesundheitsgefälle
いりょうぎじゅつ|Medizintechnik
しんりょうがいどらいん|Behandlungsleitlinie
かんじゃのけんり|Patientenrechte
いりょうそうだん|medizinische Beratung
しんりょうきろく|Behandlungsakte
いりょうひせいさく|Gesundheitspolitik
けんこうじょうたい|Gesundheitszustand
いりょうきかん|medizinische Einrichtung
しんさつたいせい|Sprechstundenmodell
ちりょうのせんたく|Behandlungswahl
いりょうひこうじょ|Steuerabzug für Krankheitskosten
かんごたいせい|Pflegeversorgung

ぶんかいさん|Kulturerbe
ぶんかざいほご|Denkmalschutz
でんとうぶんか|traditionelle Kultur
ぶんかてきしゅうかん|kulturelle Gewohnheit
ぶんかこうしょう|kultureller Austausch
げいじゅつせい|künstlerischer Wert
さくひんひょうか|Bewertung eines Werks
ぶんげいひょうげん|literarischer Ausdruck
ものがたりこうぞう|Erzählstruktur
ぶんたい|Schreibstil
ひょうげんのたようせい|Vielfalt des Ausdrucks
しゅっぱんぶんか|Verlagswesen
どくしゃそう|Leserschaft
さくしゃのいと|Absicht des Autors
ぶんがくし|Literaturgeschichte
ひょうろんか|Kritiker/in
ぶんかしせつ|Kultureinrichtung
げいじゅつしじょう|Kunstmarkt
さくひんのしゅっぱん|Veröffentlichung eines Werks
ぶんかてきかち|kultureller Wert
ちいきぶんか|regionale Kultur
むけいぶんかざい|immaterielles Kulturgut
げいじゅつきょういく|Kunstbildung
ぶんかこうりゅうかん|Kulturaustauschzentrum
でんとうのけいしょう|Weitergabe von Tradition

すうがくてきもでる|mathematisches Modell
ぶんせきてきしゅほう|analytische Methode
すうりてきろんしょう|mathematischer Beweis
ろんりてきこうせい|logischer Aufbau
すうちかいせき|numerische Analyse
とうけいもでる|statistisches Modell
かくりつろんてき|wahrscheinlichkeitstheoretisch
ひかくのきじゅん|Vergleichskriterium
けいさんしゅほう|Berechnungsmethode
すうがくてきせいしつ|mathematische Eigenschaft
ろんりてきふごう|logischer Widerspruch
りろんてきはいけい|theoretischer Hintergrund
すうがくてきかんけい|mathematischer Zusammenhang
すうりてきしゅうせい|mathematische Korrektur
すうちけっか|numerisches Ergebnis
へんすうのはんい|Variablenbereich
すうがくてききそ|mathematische Grundlage
かいせきもくてき|Analyseziel
すうりもでる|mathematisches Modell
ろんりてきすいてい|logische Schlussfolgerung
じょうけんせってい|Festlegung der Bedingungen
けいさんりょう|Rechenaufwand
とうけいてきゆうい|statistische Signifikanz
ぶんぷのかたち|Verteilungsform
ひょうほんすう|Stichprobengröße

しゃかいしんり|Sozialpsychologie
にんちしんり|Kognitionspsychologie
しんりてきはんのう|psychische Reaktion
こうどうけいこう|Verhaltenstendenz
にんちのへんよう|Veränderung der Wahrnehmung
しんりてきあんてい|psychische Stabilität
じこにんしき|Selbsterkenntnis
じこひょうか|Selbsteinschätzung
たいじんかんけい|zwischenmenschliche Beziehung
しゃかいてきえいきょう|sozialer Einfluss
しんりてきふたん|psychische Belastung
すとれすたいしょ|Stressbewältigung
かんじょうせいぎょ|Emotionsregulation
しゅうだんしんり|Gruppenpsychologie
たいじんきょり|zwischenmenschliche Distanz
こうどうかんさつ|Verhaltensbeobachtung
しんりてきよういん|psychologischer Faktor
はんだんのかたより|Urteilsverzerrung
にんしきのちがい|Unterschied der Wahrnehmung
たいどへんよう|Einstellungsänderung
しんらいのけいせい|Vertrauensbildung
こうどうりゆう|Verhaltensgrund
しんりてきしえん|psychologische Unterstützung
しゃかいてききたい|soziale Erwartung
こじんさ|individueller Unterschied

ことばのいみ|Bedeutung eines Wortes
いみのへんか|Bedeutungswandel
ごいのせいり|Wortschatzordnung
ぶんぽうこうぞう|grammatische Struktur
ことばのしよう|Sprachgebrauch
はつおんきごう|Lautschrift
おんせいぶんせき|Sprachanalyse
げんごしゅうとく|Spracherwerb
だいにげんご|Zweitsprache
ぼごしゅわ|Gebärdensprache
ちいきげんご|Regionalsprache
ほうげんさ|Dialektunterschied
ことばのきょういく|Sprachbildung
げんごせいさく|Sprachpolitik
こくさいご|internationale Sprache
やくご|übersetzter Ausdruck
ほんやくぶん|Übersetzungstext
ちゅうしょうご|abstrakter Begriff
ごいりょう|Wortschatzumfang
いみぶんるい|Bedeutungsklassifikation
ぶんのこうぞう|Satzstruktur
かいわのながれ|Gesprächsverlauf
ぶんみゃくじょうほう|Kontextinformation
ことばのてきせつさ|Angemessenheit einer Formulierung
げんごのたようせい|sprachliche Vielfalt
`;
vocabFinalB2Raw += `
じんこうこうぞう|Bevölkerungsstruktur
じんこうすいじゅん|Bevölkerungsstand
じんこうとうけい|Bevölkerungsstatistik
しゅっしょうりつ|Geburtenrate
しぼうりつ|Sterberate
へいきんじゅみょう|durchschnittliche Lebenserwartung
せだいこうたい|Generationenwechsel
ろうどうりょくじんこう|Erwerbsbevölkerung
こうれいかりつ|Alterungsrate
じんこうへんどう|Bevölkerungsentwicklung
じんこうよそく|Bevölkerungsprognose
しゃかいほしょう|soziale Sicherung
ねんきんせいど|Rentensystem
かいごほけん|Pflegeversicherung
いりょうほしょう|medizinische Absicherung
しょうがいしゃしえん|Unterstützung für Menschen mit Behinderung
しゃかいてきほうせつ|soziale Inklusion
せいかつほご|Sozialhilfe
しゃかいふくし|Sozialfürsorge
ふくしせいさく|Sozialpolitik
しゃかいふたん|gesellschaftliche Belastung
こようきかい|Beschäftigungschance
ひせいきこよう|prekäre Beschäftigung
ひんこんりつ|Armutsquote
しょとくさい|Einkommensunterschied

としけいかく|Stadtplanung
としこうぞう|Stadtstruktur
としさいせい|Stadterneuerung
とちりよう|Landnutzung
とちかかく|Bodenpreis
じゅうたくじじょう|Wohnungsmarktlage
じゅうきょかんきょう|Wohnumfeld
こうきょうじゅうたく|öffentlicher Wohnungsbau
ちんたいじゅうたく|Mietwohnung
じゅうたくきょうきゅう|Wohnungsangebot
としこうつう|städtischer Verkehr
こうきょうこうつうせいさく|Verkehrspolitik
こうつうけいかく|Verkehrsplanung
こうつうじゅよう|Verkehrsnachfrage
こうつうりょう|Verkehrsaufkommen
どうろもう|Straßennetz
てつどうもう|Schienennetz
こうつうしゅだん|Verkehrsmittel
こうつうあんぜん|Verkehrssicherheit
いどうせい|Mobilität
かそちいき|strukturschwache Region
としきのう|städtische Funktion
ちほうぶんけん|regionale Dezentralisierung
ちいきかっせいか|regionale Belebung
こうがいか|Suburbanisierung

きょういくせいど|Bildungssystem
きょういくかいかく|Bildungsreform
きょういくぎょうせい|Bildungsverwaltung
こうとうきょういく|Hochschulbildung
しょうがいがくしゅう|lebenslanges Lernen
がくじゅつじゆう|akademische Freiheit
だいがくかくさ|Unterschiede zwischen Hochschulen
しんがくりつ|Quote für den Hochschulzugang
だいがくいんせい|Postgraduierte/r
せんこうかもく|Studienfach
がくしゅうしどう|Lernbegleitung
きょういくひょうか|Bildungsbewertung
きょういくけんきゅう|Bildungsforschung
きょういくほうしん|Bildungspolitik
がくせいしえん|Studierendenförderung
しょうがくきん|Stipendium
こうとうせんもんがっこう|technische Hochschule
にゅうがくしゃせんばつ|Auswahl der Studienanfänger
がくしゅうしゃしゅたい|Eigenständigkeit der Lernenden
きょういくきかい|Bildungschance
がくりょくけんさ|Leistungstest
しけんせいど|Prüfungssystem
こうぎけいしき|Vorlesungsformat
がくじゅつてきせいか|akademische Leistung
きょういくかてい|Bildungsgang

のうぎょうせいさく|Agrarpolitik
しょくりょうじきゅう|Selbstversorgung mit Lebensmitteln
しょくりょうあんぜん|Lebensmittelsicherheit
こくないせいさん|Inlandsproduktion
のうぎょうきばん|landwirtschaftliche Grundlage
のうぎょうけいえい|landwirtschaftlicher Betrieb
のうちしゅうせき|Zusammenlegung von Ackerland
こうれいのうか|älterer landwirtschaftlicher Betrieb
のうぎょうじんこう|landwirtschaftliche Bevölkerung
しょくりょうゆにゅう|Lebensmittelimport
しょくりょうじゅきゅう|Lebensmittelangebot und -nachfrage
しゅうかくへんどう|Ernteschwankung
きこうへんどう|Klimaschwankung
のうぎょうぎじゅつかいはつ|Entwicklung landwirtschaftlicher Technik
のうぎょうほじょ|Agrarsubvention
ゆうきのうぎょう|ökologischer Landbau
のうちりよう|Nutzung von Ackerland
ちいきのうぎょう|regionale Landwirtschaft
のうさくぶつひんしゅ|Erntesorte
のうぎょうしゅうにゅう|landwirtschaftliches Einkommen
しょくりょうはいぶん|Lebensmittelzuteilung / -verteilung
しゅっかせいげん|Auslieferungsbeschränkung
ちくさんぎょう|Viehwirtschaft
ぎょぎょうしげん|Fischereibestand
しょくりょうきき|Ernährungskrise

けんちくせっけい|Architekturplanung
けんちくこうぞう|Baukonstruktion
たてもののたいしんせい|Erdbebensicherheit eines Gebäudes
けんちくしざい|Baumaterial
こうきょうけんちく|öffentlicher Bau
じゅうたくせっけい|Wohnungsplanung
けんちくかくにん|Baugenehmigungsprüfung
たてものほぜん|Gebäudeerhaltung
しゅうぜんけいかく|Sanierungsplan
けんちくし|Architekt/in
せっけいししょ|Planungsunterlage
けんちくぶひん|Bauteil
こうぞうけいさん|Strukturberechnung
けんちくきじゅん|Baunorm
けんちくせいげん|Baubeschränkung
まちなみほぞん|Erhalt des Stadtbilds
こうそうけんちく|Hochhausbau
けんちくぶんか|Baukultur
けんちくしゅほう|Baumethode
たてもののようと|Gebäudenutzung
けんちくこうじ|Bauarbeiten
けんちくひよう|Baukosten
けんちくけいかく|Bauplan
けんちくてつづき|Bauverfahren
こうぞうあんぜん|strukturelle Sicherheit

せいぞうぎょう|verarbeitendes Gewerbe
せいさんせつび|Produktionsanlage
せいさんかてい|Produktionsprozess
こうじょうかんり|Fabrikverwaltung
せいさんりょう|Produktionsmenge
せいさんこすと|Produktionskosten
ひんしつかんり|Qualitätsmanagement
ひんしつほしょう|Qualitätssicherung
せいひんけんさ|Produktprüfung
ざいりょうひ|Materialkosten
ぶひんこうぞう|Bauteilstruktur
ぎじゅついどう|Technologietransfer
せいぞうぎじゅつ|Fertigungstechnik
こうぎょうせいひん|Industrieprodukt
こうぎょうちたい|Industriegebiet
さんぎょうさいへん|industrielle Umstrukturierung
こうじょうはいち|Fabrikstandort
せいさんせいこうじょう|Produktivitätssteigerung
せいさんちょうせい|Produktionsanpassung
せいさんよそく|Produktionsprognose
こうじょうじどうか|Fabrikautomatisierung
せいぞうぶつせきにん|Produkthaftung
せいひんきかく|Produktspezifikation
せいひんかいしゅう|Produktrückruf
さんぎょうきょうそうりょく|industrielle Wettbewerbsfähigkeit

さいがいききかんり|Katastrophenmanagement
ききかんりけいかく|Krisenmanagementplan
さいがいきろく|Katastrophenbericht
こうずいはんらん|Überschwemmung
どしゃくずれ|Erdrutsch
ひなんじょのうんえい|Betrieb einer Notunterkunft
きゅうじょかつどう|Rettungseinsatz
きゅうえんたいせい|Hilfsstruktur
さいがいじょうほうもう|Katastropheninformationsnetz
きしょうさいがい|Wetterkatastrophe
しょうぼうかつどう|Feuerwehreinsatz
かさいけいほう|Feueralarm
けむりかんちき|Rauchmelder
ひなんくんれん|Evakuierungsübung
ぼうさいちしき|Katastrophenschutzwissen
きゅうきゅうたいおう|Notfallreaktion
さいがいふっきゅう|Katastrophenwiederherstellung
ひさいしゃしえん|Hilfe für Betroffene
ひさいち|Katastrophengebiet
さいがいよぼう|Katastrophenvorbeugung
きゅうじょぶっし|Rettungsmaterial
ぼうさいせつび|Katastrophenschutzausrüstung
ひなんけいかく|Evakuierungsplan
さいがいじたい|Katastrophensituation
さいがいふっこうけいかく|Wiederaufbauplan nach einer Katastrophe

いでんがくけんきゅう|genetische Forschung
さいせいりょうほう|Regenerationstherapie
かんせんりょく|Ansteckungsfähigkeit
いりょうでーた|medizinische Daten
しんだんせいど|Diagnosesystem
ちりょうせんたくし|Behandlungsoption
びょういんうんえい|Krankenhausbetrieb
かんじゃのあんぜん|Patientensicherheit
いりょうりんり|medizinische Ethik
いりょうのしつ|Qualität der medizinischen Versorgung
けんこうきょういく|Gesundheitsbildung
いりょうかくさ|Unterschiede in der Gesundheitsversorgung
ちいきほけん|kommunales Gesundheitswesen
びょういんかんり|Krankenhausverwaltung
いりょうじゅうじしゃ|medizinisches Personal
しんりょうほうしん|Behandlungsrichtlinie
かんじゃのどうい|Einwilligung des Patienten
しんりょうほうほう|Behandlungsmethode
けんさぎじゅつ|Untersuchungstechnik
いりょうほしょう|medizinische Absicherung
びょういんのきのう|Aufgaben eines Krankenhauses
ちりょうこうか|Behandlungserfolg
びょうきのよぼう|Krankheitsprävention
けんこうのしゃかいてきよういん|soziale Gesundheitsfaktoren
いがくてきしんぽ|medizinischer Fortschritt

じぞくかのうせい|Nachhaltigkeit
かんきょうけいざい|Umweltökonomie
かんきょうぜい|Umweltsteuer
はいしゅつきせい|Emissionsregulierung
かーぼんぷらいしんぐ|CO2-Bepreisung
かんきょうほぜんひ|Kosten des Umweltschutzes
しげんせいさんせい|Ressourcenproduktivität
じゅんかんがたけいざい|Kreislaufwirtschaft
りさいくるりつ|Recyclingquote
しげんじゅんかん|Ressourcenkreislauf
はいきぶつしょり|Abfallbehandlung
さんぎょうはいきぶつ|Industrieabfall
かんきょうきじゅん|Umweltstandard
かんきょうひょうか|Umweltbewertung
かんきょうほうこくしょ|Umweltbericht
かんきょうかいけい|Umweltbilanzierung
しぜんしほん|Naturkapital
せいたいけいさーびす|Ökosystemleistung
かんきょうふかのていげん|Verringerung der Umweltbelastung
こうがいぼうし|Vermeidung von Umweltverschmutzung
だつたんそしゃかい|dekarbonisierte Gesellschaft
おんしつこうかがすさくげん|Reduzierung von Treibhausgasen
かんきょうぎじゅつ|Umwelttechnik
しげんのこうりつりよう|effiziente Ressourcennutzung
かんきょうきょうりょく|Umweltkooperation
`;
vocabFinalB2Raw += `
じんどうしえん|humanitäre Hilfe
こうれいかしゃかい|alternde Gesellschaft
しょうしか|sinkende Geburtenrate
しゅっしょうすう|Zahl der Geburten
しぼうすう|Zahl der Todesfälle
せたいこうせい|Haushaltsstruktur
かぞくせいさく|Familienpolitik
ろうどうさんかりつ|Erwerbsbeteiligung
じょせいしゅうぎょう|Erwerbstätigkeit von Frauen
わかものこよう|Jugendbeschäftigung
しょくぎょうくんれんせいど|Berufsausbildungssystem
しょくばいしき|Arbeitsplatzbewusstsein
しょくぎょうてんかん|Berufswechsel
ろうどういどう|Arbeitsmobilität
ちんぎんすいじゅん|Lohnniveau
ろうどうじょうけん|Arbeitsbedingungen
こうれいしゃふくし|Seniorenfürsorge
しゃかいほしょうひ|Sozialausgaben
ふくしせいど|Sozialsystem
せいかつしゅうかん|Lebensgewohnheit
しゃかいこうぞう|Gesellschaftsstruktur
しゃかいしすてむ|gesellschaftliches System
しゃかいかいそう|soziale Schicht
しゃかいへんどう|gesellschaftlicher Wandel
しゃかいてききょうせい|soziale Koexistenz

こうきょうりえき|öffentliches Interesse
ちいきじゅうみん|Einwohner der Region
ちほうこうきょうだんたい|kommunale Körperschaft
ちほうこうきょうきぎょう|kommunales öffentliches Unternehmen
こうきょうしせつ|öffentliche Einrichtung
こうきょうこうじ|öffentliche Bauarbeiten
こうきょうじゅうたく|öffentlicher Wohnungsbau
こうきょうぶもん|öffentlicher Sektor
こうきょうふたん|öffentliche Belastung
こうきょうざいせい|öffentliche Finanzen
こうきょうしゅうえき|öffentliche Einnahmen
こうきょうさい|Kommunalanleihe
こうきょうほうそう|öffentlich-rechtlicher Rundfunk
こうきょうきょういく|öffentliche Bildung
こうきょういりょう|öffentliche Gesundheitsversorgung
こうきょうあんぜん|öffentliche Sicherheit
こうきょうこうつう|öffentlicher Verkehr
こうきょうせいさく|öffentliche Politik
こうきょうぎょうせい|öffentliche Verwaltung
こうきょうきかん|öffentliche Institution
こうきょうじぎょう|öffentliches Projekt
こうきょうりょうきん|öffentliche Gebühr
こうきょうしげん|öffentliche Ressource
こうきょうせい|Gemeinwohlorientierung
こうきょうせきにん|öffentliche Verantwortung

こうがくぎじゅつ|Ingenieurtechnik
きかいこうがく|Maschinenbau
でんしこうがく|Elektroniktechnik
せいぎょこうがく|Regelungstechnik
じょうほうこうがく|Informationstechnik
せいさんこうがく|Produktionstechnik
せいみつこうがく|Präzisionstechnik
こうがくけいさん|technische Berechnung
こうがくてきせっけい|technische Konstruktion
こうがくしけん|Ingenieurprüfung
こうがくけんきゅう|Ingenieurforschung
こうがくけい|Ingenieurwissenschaften
かいろせっけい|Schaltungsentwurf
でんしぶひん|elektronisches Bauteil
きかいぶひん|Maschinenteil
こうぎょうようろぼっと|Industrieroboter
じどうせいぎょ|automatische Steuerung
せいぎょそうち|Steuergerät
こうがくしすてむ|technisches System
ぎじゅつしよう|technische Spezifikation
しんらいせいこうがく|Zuverlässigkeitstechnik
こうじょうせっけい|Fabrikplanung
せいぞうせつび|Fertigungsanlage
ぎじゅつひょうじゅん|technischer Standard
せっけいしんさ|Konstruktionsprüfung

かんきょうりんり|Umweltethik
どうぶつふくし|Tierschutz
どうぶつじっけん|Tierversuch
いでんしそうさ|Genmanipulation
いでんしじょうほう|genetische Information
せいめいりんり|Bioethik
せいめいかがく|Biowissenschaften
さいせいかのうしげん|erneuerbare Ressource
しぜんほごく|Naturschutzgebiet
しんりんさいせい|Waldregeneration
うみのかんきょう|Meeresumwelt
かいようしげん|Meeresressource
かいようおせん|Meeresverschmutzung
さんごしょうほご|Korallenschutz
せいたいけいほぜん|Erhalt des Ökosystems
しぜんさいせい|Renaturierung
きこうへんどうたいさく|Klimaschutzmaßnahme
かんきょうえいきょうひょうか|Umweltverträglichkeitsprüfung
かんきょうりすく|Umweltrisiko
しぜんかがく|Naturwissenschaft
かがくぎじゅつせいさく|Wissenschafts- und Technologiepolitik
かがくしゃりんり|Wissenschaftsethik
かがくてきこんきょ|wissenschaftliche Grundlage
かがくてきしょうめい|wissenschaftlicher Nachweis
かがくけんきゅうひ|Forschungsausgaben
`;
const vocabFinalB2Candidates=vocabFinalB2Raw.split(/\r?\n/).map(x=>x.split('|')).filter(x=>x.length===2);
const vocabFinalB2Seen=new Set(units.flatMap(u=>u.items.map(x=>x[0]))),vocabFinalB2Items=[];
for(const x of vocabFinalB2Candidates)if(!vocabFinalB2Seen.has(x[0])){vocabFinalB2Seen.add(x[0]);vocabFinalB2Items.push(x);if(vocabFinalB2Items.length===546)break}
if(vocabFinalB2Items.length!==546)throw Error('B2-Paket benötigt exakt 546 neue globale Schreibweisen');
const vocabB2KanaMap={あ:'a',い:'i',う:'u',え:'e',お:'o',か:'ka',き:'ki',く:'ku',け:'ke',こ:'ko',さ:'sa',し:'shi',す:'su',せ:'se',そ:'so',た:'ta',ち:'chi',つ:'tsu',て:'te',と:'to',な:'na',に:'ni',ぬ:'nu',ね:'ne',の:'no',は:'ha',ひ:'hi',ふ:'fu',へ:'he',ほ:'ho',ま:'ma',み:'mi',む:'mu',め:'me',も:'mo',や:'ya',ゆ:'yu',よ:'yo',ら:'ra',り:'ri',る:'ru',れ:'re',ろ:'ro',わ:'wa',を:'o',ん:'n',が:'ga',ぎ:'gi',ぐ:'gu',げ:'ge',ご:'go',ざ:'za',じ:'ji',ず:'zu',ぜ:'ze',ぞ:'zo',だ:'da',ぢ:'ji',づ:'zu',で:'de',ど:'do',ば:'ba',び:'bi',ぶ:'bu',べ:'be',ぼ:'bo',ぱ:'pa',ぴ:'pi',ぷ:'pu',ぺ:'pe',ぽ:'po',ぁ:'a',ぃ:'i',ぅ:'u',ぇ:'e',ぉ:'o'};
const vocabB2Yoon={き:{ゃ:'kya',ゅ:'kyu',ょ:'kyo'},ぎ:{ゃ:'gya',ゅ:'gyu',ょ:'gyo'},し:{ゃ:'sha',ゅ:'shu',ょ:'sho'},じ:{ゃ:'ja',ゅ:'ju',ょ:'jo'},ち:{ゃ:'cha',ゅ:'chu',ょ:'cho'},に:{ゃ:'nya',ゅ:'nyu',ょ:'nyo'},ひ:{ゃ:'hya',ゅ:'hyu',ょ:'hyo'},び:{ゃ:'bya',ゅ:'byu',ょ:'byo'},ぴ:{ゃ:'pya',ゅ:'pyu',ょ:'pyo'},み:{ゃ:'mya',ゅ:'myu',ょ:'myo'},り:{ゃ:'rya',ゅ:'ryu',ょ:'ryo'}};
function vocabB2Romaji(s){let out='';for(let i=0;i<s.length;i++){const c=s[i],n=s[i+1];if(c==='っ'){const next=(vocabB2KanaMap[n]||'').replace(/^(ch)/,'t$1');if(next)out+=next[0];continue}if(c==='て'&&n==='ぃ'){out+='ti';i++;continue}if(c==='ち'&&n==='ぇ'){out+='che';i++;continue}if(n==='ゃ'||n==='ゅ'||n==='ょ'){const pair=vocabB2Yoon[c]?.[n];if(pair){out+=pair;i++;continue}}if(c==='ー'){const v=out.match(/[aeiou](?!.*[aeiou])/);if(v)out+=v[0];continue}out+=vocabB2KanaMap[c]??c}return out}
const vocabFinalB2Titles=['Politik und Verwaltung','Diplomatie','Recht und Institutionen','Wirtschaft','Finanzen','Unternehmen','Arbeit und Organisation','Forschung','Digitaltechnik','Energie','Internationale Beziehungen','Gesundheit','Kultur','Mathematik und Statistik','Psychologie','Sprache','Demografie','Stadtentwicklung','Bildung','Landwirtschaft','Architektur','Industrie'];
for(let i=0;i<vocabFinalB2Items.length;i+=25){const n=i/25|0,part=vocabFinalB2Items.slice(i,i+25);units.push({id:'b2final'+String(n+1).padStart(2,'0'),icon:'📗',title:vocabFinalB2Titles[n]||'B2 Fachwortschatz',desc:'Erweiterter Wortschatz auf B2-Niveau',items:part.map(([jp,de])=>[jp,de,vocabB2Romaji(jp)])})}
// Alltags-Ausgleichspaket: 27 hochfrequente Alltagsthemen (reines Kana)
const everydayPacks=[
 ['everyday_food','🍜','Restaurant & Café',`ちゅうもん|Bestellung|chuumon;おかいけい|Rechnung|okaikei;おすすめ|Empfehlung|osusume;ていくあうと|zum Mitnehmen|teikuauto;おかわり|Nachschlag / Nachfüllen|okawari;おしぼり|feuchtes Handtuch|oshibori;めのまえ|direkt davor|me no mae;ていしょく|Tagesmenü / Set|teishoku;どんぶり|Reisschüsselgericht|donburi;らーめん|Ramen-Nudelsuppe|raamen;うどん|Udon-Nudeln|udon;そば|Soba-Nudeln|soba;おにぎり|Reisball|onigiri;べんとう|Bento-Box|bentou;からあげ|frittiertes Hähnchen|karaage;とんかつ|paniertes Schweineschnitzel|tonkatsu;ぎょうざ|Teigtaschen|gyouza;おこのみやき|japanischer Pfannkuchen|okonomiyaki;たこやき|Oktopusbällchen|takoyaki;みそしる|Misosuppe|misoshiru;からい|scharf|karai;しょっぱい|salzig|shoppai;すっぱい|sauer|suppai;にがい|bitter|nigai;あまい|süß|amai;うまい|lecker (umgangsspr.)|umai;まずい|nicht lecker|mazui;おなかいっぱい|satt sein|onaka ippai;のどがかわく|Durst haben|nodo ga kawaku;あじ|Geschmack|aji;ざいりょう|Zutat|zairyou;あれるぎー|Allergie|arerugii;きつえんせき|Raucherplatz|kitsuenseki;きんえんせき|Nichtraucherplatz|kinenseki;よやくせき|reservierter Platz|yoyakuseki;まんせき|voll besetzt|manseki;まもなく|gleich / bald|mamonaku;すぷーん|Löffel|supuun;ふぉーく|Gabel|fooku;ないふ|Messer|naifu;はしおき|Stäbchenablage|hashioki;しょうゆ|Sojasauce|shoyu;わさび|Wasabi|wasabi;さとう|Zucker|satou;しお|Salz|shio;こしょう|Pfeffer|koshou;びーる|Bier|biiru;あいす|Eis / Eiskaffee|aisu;ほっと|heiß (Getränk)|hotto;べつべつに|getrennt (bezahlen)|betsubetsu ni`],
 ['everyday_digital','📱','Smartphone & Internet',`すまほ|Smartphone|sumaho;じゅうでん|Aufladen|juuden;じゅうでんき|Ladegerät|juudenki;ばってりー|Akku / Batterie|batterii;わいふぁい|WLAN|waifai;あぷり|App|apuri;ぱすわーど|Passwort|pasuwaado;あかうんと|Konto / Account|akaunto;ろぐいん|Anmelden|roguin;ろぐあうと|Abmelden|roguauto;へんしん|Antwort (Nachricht)|henshin;つうち|Benachrichtigung|tsuuchi;すくしょ|Screenshot|sukusho;けんさく|Suche|kensaku;どうが|Video|douga;がぞう|Bild / Grafik|gazo;こめんと|Kommentar|komento;ふぉろー|Folgen|foroo;いいね|Gefällt mir / Like|iine;しゃしんをとる|ein Foto machen|shashin o toru;そうしん|Senden|soushin;じゅしん|Empfangen|jushin;あっぷろーど|Hochladen|appuroodo;だうんろーど|Herunterladen|daunroodo;りんく|Link|rinku;ぶっくまーく|Lesezeichen|bukkumaaku;うぃるす|Virus|wirusu;ばっくあっぷ|Datensicherung|bakkuappu;あっぷでーと|Update|appudeeto;さいきどう|Neustart|saikidou;まなーもーど|Lautlos-Modus|manaamoodo;きないもーど|Flugmodus|kinaimoodo;おんせい|Ton / Audio|onsei;まいく|Mikrofon|maiku;いあほん|Kopfhörer|iahon;すぴーかー|Lautsprecher|supiikaa;がめん|Bildschirm|gamen;きーぼーど|Tastatur|kiiboodo;くりっく|Klick|kurikku;たっぷ|Tippen (Touch)|tappu;すくろーる|Scrollen|sukurooru;しぇあ|Teilen|shea;えらー|Fehler|eraa;せってい|Einstellungen|settei;めもり|Speicherplatz|memori;つうわ|Telefonat|tsuuwa;でんぱ|Empfang / Signal|denpa;けいたい|Handy|keitai;ちゃっと|Chat|chatto;おんらいん|Online|onrain`],
 ['everyday_smalltalk','💬','Smalltalk & Ausdrücke',`すごい|toll / krass|sugoi;やばい|krass / heftig (ugs.)|yabai;かっこいい|cool / gutaussehend|kakkoii;かわいい|niedlich|kawaii;はずかしい|peinlich / schüchtern|hazukashii;なつかしい|nostalgisch|natsukashii;めんどうくさい|lästig / umständlich|mendoukusai;もったいない|zu schade / Verschwendung|mottainai;さすが|typisch / wie erwartet!|sasuga;なるほど|aha / verstehe|naruhodo;たしかに|stimmt / tatsächlich|tashikani;ちなみに|übrigens|chinamini;とりあえず|erstmal|toriaezu;せっかく| extra / da man schon mal|sekkaku;やっぱり|wie gedacht / doch|yappari;まじで|echt jetzt? (ugs.)|majide;ほんとうに|wirklich|hontou ni;うそ|Lüge / echt nicht?|uso;すごいね|wow, toll!|sugoi ne;がんばって|gib dein Bestes!|ganbatte;おつかれ|gute Arbeit (ugs.)|otsukare;おだいじに|gute Besserung|odaiji ni;きをつけて|pass auf dich auf|ki o tsukete;おめでとう|Herzlichen Glückwunsch|omedetou;おかげさまで|dank dir / zum Glück|okagesama de;しょうがない|kann man nichts machen|shouganai;だいじょうぶ|alles okay|daijoubu;ざんねん|schade|zannen;たのしみ|ich freue mich drauf|tanoshimi;びっくり|überrascht|bikkuri;あんしん|erleichtert|anshin;しんぱい|besorgt|shinpai;むり|unmöglich / zu viel|muri;ちょうどいい|genau richtig|choudo ii;べつに|nicht besonders|betsu ni;まあまあ|so lala|maamaa;たぶん|vielleicht / wahrscheinlich|tabun;もちろん|natürlich|mochiron;じつは|ehrlich gesagt / eigentlich|jitsu wa;たとえば|zum Beispiel|tatoeba;やっぱりね|hab ich's doch gedacht|yappari ne;そうそう|ja genau|sousou;なるほどね|ah, verstehe|naruhodo ne;よかった|gut gelaufen / zum Glück|yokatta;たいへん|anstrengend / schwierig|taihen;ひま|nichts zu tun / frei|hima;いそがしい|beschäftigt|isogashii;ねむい|müde / schläfrig|nemui;つかれた|erschöpft|tsukareta;おなかすいた|ich habe Hunger|onaka suita;うらやましい|beneidenswert|urayamashii;やさしい|nett / sanft|yasashii;きびしい|streng|kibishii;おもしろい|lustig / interessant|omoshiroi;つまらない|langweilig|tsumaranai;うるさい|laut / nervig|urusai;しずか|ruhig|shizuka;きれい|hübsch / sauber|kirei;きたない|schmutzig|kitanai;ふしぎ|seltsam / rätselhaft|fushigi`],
 ['everyday_verbs','🏃','Wichtige Alltagsverben',`さがす|suchen|sagasu;みつける|finden|mitsukeru;おもいだす|sich erinnern|omoidasu;きめる|entscheiden|kimeru;かたづける|aufräumen|katazukeru;ならぶ|sich anstellen|narabu;まにあう|rechtzeitig ankommen|maniau;おくれる|zu spät kommen|okureru;のりかえる|umsteigen|norikaeru;あずける|abgeben / verwahren lassen|azukeru;ことわる|ablehnen|kotowaru;さそう|einladen|sasou;すてる|wegwerfen|suteru;ひろう|aufheben|hirou;ふく|abwischen|fuku;みがく|putzen (Zähne/Schuhe)|migaku;かわかす|trocknen|kawakasu;ぬれる|nass werden|nureru;たたむ|falten|tatamu;かける|aufhängen / anrufen|kakeru;とどける|liefern / bringen|todokeru;うけとる|entgegennehmen|uketoru;はらう|bezahlen|harau;かえす|zurückgeben|kaesu;かりる|ausleihen|kariru;かす|verleihen|kasu;なおす|reparieren / korrigieren|naosu;つかう|benutzen|tsukau;えらぶ|auswählen|erabu;くらべる|vergleichen|kuraberu;ためす|ausprobieren|tamesu;まぜる|mischen|mazeru;きる|schneiden|kiru;やく|braten / backen|yaku;にる|köcheln|niru;むす|dämpfen|musu;ひやす|kühlen|hiyasu;あたためる|aufwärmen|atatameru;わかす|aufkochen (Wasser)|wakasu;のる|einsteigen / fahren|noru;おりる|aussteigen|oriru;わたる|überqueren|wataru;まがる|abbiegen|magaru;すすむ|vorangehen|susumu;もどる|zurückkehren|modoru;とまる|stehen bleiben / übernachten|tomaru;あつめる|sammeln|atsumeru;わける|teilen / sortieren|wakeru;つづける|fortsetzen|tsuzukeru;やめる|aufhören / kündigen|yameru;なれる|sich gewöhnen|nareru;おぼえる|sich merken|oboeru;わすれる|vergessen|wasureru;てつだう|helfen|tetsudau;たのむ|bitten|tanomu;まもる|schützen / einhalten|mamoru;おくる|senden / begleiten|okuru;むかえる|abholen / begrüßen|mukaeru;ならう|lernen (von jemandem)|narau;おしえる|lehren / zeigen|oshieru`],
 ['everyday_health','🩺','Apotheke & Befinden',`ねつ|Fieber|netsu;せき|Husten|seki;はなみず|laufende Nase|hanamizu;かたこり|Schulterverspannung|katakori;ずつう|Kopfschmerzen|zutsuu;ふくつう|Bauchschmerzen|fukutsuu;のどのいたみ|Halsschmerzen|nodo no itami;めまい|Schwindel|memai;はきけ|Übelkeit|hakike;やけど|Verbrennung|yakedo;きりきず|Schnittwunde|kirikizu;あざ|blauer Fleck|aza;ばんそうこう|Pflaster|bansoukou;ほうたい|Verband|houtai;たいおんけい|Fieberthermometer|taionkei;かふんしょう|Heuschnupfen|kafunshou;かぜぐすり|Erkältungsmittel|kazegusuri;いたみどめ|Schmerzmittel|itamidome;めぐすり|Augentropfen|megusuri;うがいぐすり|Gurgellösung|ugaigusuri;しっぷ|Schmerzpflaster|shippu;しょほうせん|Rezept (Arzt)|shohousen;やっきょく|Apotheke|yakkyoku;ふつかよい|Kater (Alkohol)|futsukayoi;ねぶそく|Schlafmangel|nebusoku;たいちょう|körperliche Verfassung|taichou;たいちょうふりょう|Unwohlsein|taichou furyou;いんふるえんざ|Grippe|infuruenza;ねんざ|Verstauchung|nenza;こっせつ|Knochenbruch|kossetsu;じんましん|Nesselsucht|jinmashin;かゆい|juckend|kayui;しびれる|taub werden / kribbeln|shibireru;つる|einen Krampf haben|tsuru;くしゃみ|Niesen|kushami;あくび|Gähnen|akubi;いびき|Schnarchen|ibiki;しゃっくり|Schluckauf|shakkuri;おうと|Erbrechen|outo;げり|Durchfall|geri;べんぴ|Verstopfung|benpi;けんさ|Untersuchung|kensa;ちゅうしゃ|Spritze / Impfung|chuusha;わくちん|Impfstoff|wakuchin;しんだい|Krankenbett|shindai`],
 ['everyday_leisure','⚽','Sport, Freizeit & Kultur',`さっかー|Fußball|sakkaa;やきゅう|Baseball|yakyuu;ばすけっと|Basketball|basuketto;てにす|Tennis|tenisu;ばどみんとん|Badminton|badominton;たっきゅう|Tischtennis|takkyuu;じょぎんぐ|Joggen|jogingu;じむ|Fitnessstudio|jimu;とざん|Bergwandern|tozan;きゃんぷ|Camping|kyanpu;ぴくにっく|Picknick|pikunikku;さいくりんぐ|Radfahren|saikuringu;すいえい|Schwimmen|suiei;すきー|Skifahren|sukii;すのぼ|Snowboard|sunobo;まんが|Manga|manga;あにめ|Anime|anime;からおけ|Karaoke|karaoke;どらいぶ|Autofahrt / Ausflug|doraibu;さんぽ|Spaziergang|sanpo;しあい|Spiel / Match|shiai;ちーむ|Team|chiimu;せんしゅ|Sportler/in|senshu;れんしゅう|Training|renshuu;おうえん|Anfeuern|ouen;こうえん|Park|kouen;びじゅつかん|Kunstmuseum|bijutsukan;はくぶつかん|Museum|hakubutsukan;すいぞくかん|Aquarium|suizokukan;どうぶつえん|Zoo|doubutsuen;ゆうえんち|Freizeitpark|yuuenchi;えいがかん|Kino|eigakan;らいぶ|Live-Konzert|raibu;ふぇす|Festival|fesu;げーむ|Spiel / Videospiel|geemu;ぼーどげーむ|Brettspiel|boodogeemu;どくしょ|Lesen (Hobby)|dokusho;つり|Angeln|tsuri;りょこう|Reise|ryokou;おまつり|Volksfest|omatsuri;はなび|Feuerwerk|hanabi;はなみ|Kirschblüten-Schauen|hanami;もみじがり|Herbstlaub-Schauen|momijigari;おんせん|heiße Quelle|onsen;よが|Yoga|yoga`],
 ['everyday_home','🛒','Konbini & Haushalt',`こんびに|Convenience Store|konbini;れじ|Kasse|reji;れしーと|Kassenbon|reshiito;わりびき|Rabatt|waribiki;はんがく|halber Preis|hangaku;うりきれ|ausverkauft|urikire;しちゃく|Anprobe|shichaku;せいさん|Bezahlen / Abrechnung|seisan;ぽいんとかーど|Bonuskarte|pointokaado;えこばっぐ|Stofftasche|ekobaggu;せんたくき|Waschmaschine|sentakuki;そうじき|Staubsauger|soujiki;でんしれんじ|Mikrowelle|denshirenji;れいぞうこ|Kühlschrank|reizouko;すいはんき|Reiskocher|suihanki;えあこん|Klimaanlage|eakon;どらいやー|Föhn|doraiyaa;もえるごみ|brennbarer Müll|moeru gomi;もえないごみ|nicht brennbarer Müll|moenai gomi;しげんごみ|Wertstoffmüll|shigen gomi;たくはいびん|Paketdienst|takuhaibin;さいはいさつ|Neuzustellung|saihaitsu;ぽすと|Briefkasten|posuto;ゆうびんきょく|Postamt|yuubinkyoku;ぎんこう|Bank|ginkou;えーてぃーえむ|Geldautomat|eetiiemu;やちん|Miete|yachin;しききん|Kaution|shikikin;れいきん|Schlüsselgeld|reikin;すいどう|Wasserversorgung|suidou;がすだい|Gasrechnung|gasudai;でんきだい|Stromrechnung|denkidai;せんざい|Wasch-/Spülmittel|senzai;すぽんじ|Schwamm|suponji;てぃっしゅ|Taschentuch / Kosmetiktuch|tisshu;といれっとぺーぱー|Toilettenpapier|toirettopeepaa;しゃんぷー|Shampoo|shanpuu;はぶらし|Zahnbürste|haburashi;はみがきこ|Zahnpasta|hamigakiko;せっけん|Seife|sekken;ごみぶくろ|Müllbeutel|gomibukuro;ふとん|Futon|futon;まくら|Kissen|makura;しーつ|Bettlaken|shiitsu;かーてん|Vorhang|kaaten;こんせんと|Steckdose|konsento;すいっち|Schalter|suitchi;だんぼーる|Karton|danbooru;はさみ|Schere|hasami;のり|Klebstoff|nori`],
 ['everyday_travel','🚄','Bahn, Reisen & Hotel',`かいさつ|Ticketschranke|kaisatsu;しんかんせん|Shinkansen-Schnellzug|shinkansen;とっきゅう|Schnellzug (Limited Express)|tokkyuu;きゅうこう|Eilzug|kyuukou;かくえきていしゃ|Regionalzug (hält überall)|kakuekiteisha;しゅうでん|letzter Zug|shuuden;しはつ|erster Zug|shihatsu;まんいんでんしゃ|überfüllter Zug|man'in densha;じゆうせき|freier Sitzplatz|jiyuuseki;していせき|reservierter Sitzplatz|shiteiseki;ぐりーんしゃ|First-Class-Wagen|guriinsha;こいんろっかー|Münzschließfach|koin rokkaa;ろてんぶろ|Freiluftbad|rotenburo;ゆかた|Yukata (Sommerkimono)|yukata;おみやげ|Souvenir / Mitbringsel|omiyage;あんないじょ|Touristeninformation|annaijo;みちじゅん|Wegbeschreibung|michijun;とほ|zu Fuß|toho;ていきけん|Zeitkarte|teikiken;すいか|Suica / IC-Karte|suika;ちゃーじ|Aufladen (IC-Karte)|chaaji;まどぐち|Schalter|madoguchi;ほーむ|Bahnsteig|hoomu;のりば|Abfahrtsstelle|noriba;でぐち|Ausgang|deguchi;いりぐち|Eingang|iriguchi;りょうがえ|Geldwechsel|ryougae;ぱすぽーと|Reisepass|pasupooto;びざ|Visum|biza;にゅうこく|Einreise|nyuukoku;しゅっこく|Ausreise|shukkoku;ぜいかん|Zoll|zeikan;てにもつ|Handgepäck|tenimotsu;すーつけーす|Koffer|suutsukeesu;ちぇっくいん|Check-in|chekkuin;ちぇっくあうと|Check-out|chekkuauto;ふろんと|Rezeption|furonto;かーどきー|Schlüsselkarte|kaadokii;あめにてぃ|Hotel-Pflegeartikel|ameniti;ちょうしょく|Frühstück|choushoku;ばいきんぐ|Buffet|baikingu;えれべーたー|Aufzug|erebeetaa;えすかれーたー|Rolltreppe|esukareetaa;こうばん|Polizeiposten|kouban;とっきゅうちけっと|Zuschlagticket|tokkyuuchiketto`],
 ['everyday_anime','🎬','Anime & Manga',`しゅじんこう|Hauptfigur / Protagonist|shujinkou;きゃら|Charakter|kyara;せいゆう|Synchronsprecher/in|seiyuu;じまく|Untertitel|jimaku;ふきかえ|Synchronfassung|fukikae;おーぷにんぐ|Opening / Vorspann|oopuningu;えんでぃんぐ|Ending / Abspann|endingu;じかいよこく|Vorschau nächste Folge|jikai yokoku;わ|Folge / Episode|wa;まき|Band (Manga)|maki;さいしゅうかい|letzte Folge / Finale|saishuukai;ぞくへん|Fortsetzung|zokuhen;げきじょうばん|Kinofilm-Version|gekijouban;げんさく|Originalvorlage|gensaku;さくが|Animation / Zeichenstil|sakuga;こま|Panel (Manga)|koma;ふきだし|Sprechblase|fukidashi;おし|Lieblingscharakter / Favorit|oshi;おたく|Fan / Enthusiast|otaku;こすぷれ|Cosplay|kosupure;ぐっず|Merchandise|guzzu;ふぃぎゅあ|Sammelfigur|figyua;ぱろでぃ|Parodie|parodi;ねたばれ|Spoiler|netabare;せりふ|Dialogzeile / Spruch|serifu;めいげん|berühmtes Zitat|meigen;てき|Gegner / Feind|teki;ぼす|Boss / Endgegner|bosu;なかま|Kamerad / Verbündeter|nakama;ゆうじょう|Freundschaft|yuujou;らいばる|Rivale / Rivalin|raibaru;まほう|Magie|mahou;いせかい|andere Welt (Isekai)|isekai;しょうねん|Shōnen (Jungen-Genre)|shounen;しょうじょ|Shōjo (Mädchen-Genre)|shoujo;あいどる|Idol|aidoru;えいがのかんどー|bewegendes Ende|eiga no kandoo;わらえる|zum Lachen|waraeru;こわい|gruselig|kowai;せつない|bittersüß / wehmütig|setsunai;かんどう|tief bewegt|kandou;はまる|süchtig werden / eintauchen|hamaru;いっきみ|Binge-Watching|ikkimi;れんさい|Serie / Fortsetzungsreihe|rensai;かんけつ|abgeschlossen|kanketsu;しんさく|Neuerscheinung|shinsaku;だいほん|Drehbuch|daihon;えほん|Bilderbuch|ehon;まんがきっさ|Manga-Café|manga kissa;いべんと|Event / Convention|ibento`],
 ['everyday_gaming','🎮','Gaming & Esports',`こんとろーらー|Controller|kontorooraa;せーぶ|Speichern|seebu;ろーど|Laden|roodo;りせっと|Zurücksetzen|risetto;くりあ|Geschafft / Durchgespielt|kuria;げーむおーばー|Game Over|geemu oobaa;れべるあっぷ|Level-Up|reberu appu;けいけんち|Erfahrungspunkte (XP)|keikenchi;すきる|Fähigkeit / Skill|sukiru;あいてむ|Item / Gegenstand|aitemu;そうび|Ausrüstung|soubi;ぶき|Waffe|buki;ぼうぐ|Rüstung|bougu;たいりょく|Lebenspunkte (HP)|tairyoku;かいふく|Heilung|kaifuku;こうげき|Angriff|kougeki;ぼうぎょ|Verteidigung|bougyo;かいひ|Ausweichen|kaihi;だめーじ|Schaden|dameeji;だんじょん|Dungeon|danjon;くえすと|Quest / Aufgabe|kuesuto;みっしょん|Mission|misshon;がちゃ|Gacha / Ziehungsmechanik|gacha;れあ|selten (Rare)|rea;かきん|In-App-Kauf|kakin;まるちぷれい|Multiplayer|maruchipurei;そーろぷれい|Singleplayer|sooropurei;こーぷ|Koop-Modus|koopu;らんく|Rang / Rank|ranku;らんきんぐ|Rangliste|rankingu;れーと|Rating / Wertung|reeto;さーばー|Server|saabaa;らぐ|Lag / Verzögerung|ragu;ばぐ|Bug / Programmfehler|bagu;ちーと|Cheat|chiito;ぱっち|Patch / Update|patchi;はいしん|Livestream|haishin;じっきょう|Let's Play / Kommentar|jikkyou;ぷろげーまー|Pro-Gamer|purogeemaa;たーん|Spielzug / Runde|taan;かち|Sieg|kachi;まけ|Niederlage|make;ひきわけ|Unentschieden|hikiwake;ぎるど|Gilde / Clan|girudo;ぱーてぃー|Gruppe / Party|paatii;ぼいすちゃっと|Voice-Chat|boisu chatto;すきん|Skin / Aussehen|sukin;すてーじ|Stage / Level|steeji;すぽーん|Spawn / Erscheinen|supoon;りすぽーん|Respawn / Wiederbelebung|risupoon`],
 ['everyday_friends','🤝','Freunde, Treffen & Gefühle',`まちあわせ|Treffpunkt / Verabredung|machiawase;やくそく|Versprechen / Termin|yakusoku;れんらく|Kontakt / Nachricht|renraku;おつかれさま|gute Arbeit / danke für die Mühe|otsukaresama;おひさしぶり|lange nicht gesehen|ohisashiburi;またあした|bis morgen|mata ashita;またね|bis bald|mata ne;よろしく|freut mich / auf gute Zusammenarbeit|yoroshiku;ほんき|ernst gemeint|honki;じょうだん|Scherz / Witz|joudan;ひみつ|Geheimnis|himitsu;しんゆう|bester Freund / beste Freundin|shinyuu;なかよし|eng befreundet|nakayoshi;けんか|Streit|kenka;なかなおり|Versöhnung|nakanaori;あやまる|sich entschuldigen|ayamaru;ゆるす|verzeihen|yurusu;ほめる|loben|homeru;おこる|wütend werden|okoru;わらい|Lachen|warai;なみだ|Träne|namida;えがお|Lächeln|egao;きもち|Gefühl|kimochi;きぶん|Laune / Stimmung|kibun;ごきげん|gute Laune|gokigen;いじわる|gemein|ijiwaru;しんせつ|freundlich / hilfsbereit|shinsetsu;まじめ|ernst / fleißig|majime;のんき|sorglos|nonki;あかるい|fröhlich / offen|akarui;おとなしい|ruhig / zurückhaltend|otonashii;おもしろい|witzig / interessant|omoshiroi;つまらない|langweilig|tsumaranai;さみしい|einsam|samishii;うれしい|froh|ureshii;かなしい|traurig|kanashii;くやしい|ärgerlich / frustriert|kuyashii;うらやましい|neidisch / beneidenswert|urayamashii;ほっとする|erleichtert sein|hotto suru;あせる|nervös / in Eile sein|aseru;おちつく|sich beruhigen|ochitsuku;なぐさめる|trösten|nagusameru;はげます|aufmuntern|hagemasu;たのしむ|genießen|tanoshimu;よろこぶ|sich freuen|yorokobu;おどろく|staunen|odoroku;なつかしい|erinnert an früher|natsukashii;こいしい|vermissen / sehnsüchtig|koishii;きになる|interessiert sein / im Kopf haben|ki ni naru;すき|mögen|suki`],
 ['everyday_weather','🌦️','Wetter, Natur & Jahreszeiten',`てんきよほう|Wettervorhersage|tenki yohou;はれ|sonnig / klar|hare;くもり|bewölkt|kumori;こさめ|Nieselregen|kosame;おおあめ|Starkregen|ooame;ゆき|Schnee|yuki;ふぶき|Schneesturm|fubuki;かぜ|Wind|kaze;たいふう|Taifun|taifuu;かみなり|Donner / Blitz|kaminari;にじ|Regenbogen|niji;きり|Nebel|kiri;つゆ|Regenzeit|tsuyu;きおん|Temperatur|kion;しつど|Luftfeuchtigkeit|shitsudo;むしあつい|schwül|mushiatsui;すずしい|kühl / angenehm|suzushii;あたたかい|warm|atatakai;さむい|kalt|samui;つめたい|eisig / kalt (Berührung)|tsumetai;あつい|heiß|atsui;ひざし|Sonnenschein|hizashi;かげ|Schatten|kage;たいよう|Sonne|taiyou;つき|Mond|tsuki;ほし|Stern|hoshi;そら|Himmel|sora;くも|Wolke|kumo;うみ|Meer|umi;かわ|Fluss|kawa;みずうみ|See|mizuumi;やま|Berg|yama;もり|Wald|mori;はやし|Wäldchen|hayashi;たに|Tal|tani;しま|Insel|shima;かいがん|Küste / Strand|kaigan;さばく|Wüste|sabaku;たき|Wasserfall|taki;いけ|Teich|ike;はな|Blume|hana;さくら|Kirschblüte|sakura;もみじ|Ahorn / Herbstlaub|momiji;くさ|Gras|kusa;き|Baum|ki;はっぱ|Blatt|happa;いし|Stein|ishi;すな|Sand|suna;つち|Erde|tsuchi;ひかり|Licht|hikari`],
 ['everyday_jp_culture','⛩️','Japan-Urlaub & Kultur',`じんじゃ|Schrein|jinja;おてら|Tempel|otera;とりい|Torii (Schreintor)|torii;おみくじ|Orakelzettel|omikuji;おまもり|Glücksbringer|omamori;おせんこう|Räucherstäbchen|osenkou;ごしゅいんちょう|Stempelbuch (Schrein/Tempel)|goshuinchou;さどう|Teezeremonie|sadou;まっちゃ|Matcha (Grüntee)|matcha;きもの|Kimono|kimono;たたみ|Tatami-Matte|tatami;ふすま|Schiebetür (Papier/Holz)|fusuma;しょうじ|Shoji-Schiebetür|shouji;げんかん|Eingangsbereich|genkan;いざかや|Izakaya (japanische Kneipe)|izakaya;やたい|Straßenstand|yatai;よいち|Nachtmarkt|yoichi;おしろ|Burg|oshiro;ていえん|japanischer Garten|teien;でんとう|Tradition|dentou;まなー|Etikette / Benehmen|manaa;くつをぬぐ|Schuhe ausziehen|kutsu o nugu;おじぎ|Verbeugung|ojigi;ちっぷ|Trinkgeld|chippu;めんぜい|steuerfrei|menzei;おみやげや|Souvenirladen|omiyageya;じどうはんばいき|Getränkeautomat|jidouhanbaiki;がちゃぽん|Kapselspielzeug|gachapon;げーむせんたー|Spielhalle|geemu sentaa;ぷりくら|Fotobox (Purikura)|purikura;ねこかふぇ|Katzencafé|nekokafe;てんぼうだい|Aussichtsplattform|tenboudai;ひがえり|Tagesausflug|higaeri;しゅうゆう|Rundreise|shuuyuu;かんこうち|Sehenswürdigkeit|kankouchi;がいどぶっく|Reiseführer (Buch)|gaidobukku;ぱんふれっと|Prospekt / Flyer|panfuretto;えいぎょうじかん|Öffnungszeiten|eigyou jikan;ていきゅうび|Ruhetag|teikyuubi;にゅうじょうりょう|Eintrittsgeld|nyuujouryou;さつえいきんし|Fotoverbot|satsuei kinshi;ぎょうれつ|Warteschlange|gyouretsu;あなば|Geheimtipp|anaba;すたんぷ|Stempel|sutanpu;ちょうちん|Laterne|chouchin`],
 ['everyday_airport','✈️','Flughafen, Flug & Mietwagen',`くうこう|Flughafen|kuukou;たーみなる|Terminal|taaminaru;こうくうがいしゃ|Fluggesellschaft|koukuugaisha;ちょっこうびん|Direktflug|chokkoubin;のりつぎびん|Umsteigeflug|noritsugibin;びんめい|Flugnummer|binmei;とうじょうけん|Bordkarte|toujouken;とうじょうぐち|Flugsteig / Gate|toujouguchi;ほあんけんさ|Sicherheitskontrolle|hoan kensa;にもつあずけ|Gepäckaufgabe|nimotsu azuke;てにもつうけとりじょ|Gepäckausgabe|tenimotsu uketorijo;ちょうかにもつ|Übergepäck|chouka nimotsu;わすれものじょ|Fundbüro|wasuremonojo;ちえん|Verspätung|chien;けっこう|Flugausfall / Annullierung|kekkou;しゅっぱつ|Abflug / Abfahrt|shuppatsu;とうちゃく|Ankunft|touchaku;りりく|Start (Flugzeug)|ririku;ちゃくりく|Landung|chakuriku;まどがわせき|Fensterplatz|madogawaseki;つうろがわせき|Gangplatz|tsuurogawaseki;しーとべると|Sicherheitsgurt|shiitoberuto;きないしょく|Bordmahlzeit|kinaishoku;きゃくしつ|Flugzeugkabine|kyakushitsu;きゃくしつじょうむいん|Flugbegleiter/in|kyakushitsu joumuin;じさ|Zeitverschiebung|jisa;じさぼけ|Jetlag|jisaboke;めんぜいてん|Duty-Free-Shop|menzeiten;らうんじ|Lounge|raunji;れんたかー|Mietwagen|rentakaa;うんてんめんきょしょう|Führerschein|unten menkyoshou;こくさいめんきょ|internationaler Führerschein|kokusai menkyo;ほけん|Versicherung|hoken;かーなび|Navigationsgerät|kaanabi;がそりんすたんど|Tankstelle|gasorin sutando;まんたん|voller Tank|mantan;こうそくどうろ|Autobahn|kousoku douro;つうこうりょう|Mautgebühr|tsuukouryou;ちゅうしゃじょう|Parkplatz|chuushajou;ちゅうしゃりょう|Parkgebühr|chuusharyou;じゅうたい|Stau|juutai;いっぽうつうこう|Einbahnstraße|ippou tsuukou;ひだりがわつうこう|Linksverkehr|hidarigawa tsuukou;ちゃいるどしーと|Kindersitz|chairudoshiito;へんきゃく|Rückgabe|henkyaku`],
 ['everyday_cooking','🍳','Kochen, Zutaten & Supermarkt',`すーぱー|Supermarkt|suupaa;かーと|Einkaufswagen|kaato;かご|Einkaufskorb|kago;とくばい|Sonderangebot|tokubai;しょうみきげん|Mindesthaltbarkeitsdatum|shoumi kigen;しょうひきげん|Verbrauchsdatum|shouhi kigen;しんせん|frisch|shinsen;れいとうしょくひん|Tiefkühlkost|reitou shokuhin;おそうざい|Fertiggericht / Beilage|osouzai;にく|Fleisch|niku;ぎゅうにく|Rindfleisch|gyuuniku;ぶたにく|Schweinefleisch|butaniku;とりにく|Hähnchenfleisch|toriniku;さかな|Fisch|sakana;えび|Garnele|ebi;たまご|Ei|tamago;ぎゅうにゅう|Milch|gyuunyuu;ちーず|Käse|chiizu;ばたー|Butter|bataa;よーぐると|Joghurt|yooguruto;ぱん|Brot|pan;こめ|Reis (ungekocht)|kome;こむぎこ|Mehl|komugiko;やさい|Gemüse|yasai;たまねぎ|Zwiebel|tamanegi;にんじん|Karotte|ninjin;じゃがいも|Kartoffel|jagaimo;とまと|Tomate|tomato;きゅうり|Gurke|kyuuri;きゃべつ|Kohl|kyabetsu;にんにく|Knoblauch|ninniku;しょうが|Ingwer|shouga;くだもの|Obst|kudamono;りんご|Apfel|ringo;ばなな|Banane|banana;いちご|Erdbeere|ichigo;ふらいぱん|Bratpfanne|furaipan;なべ|Kochtopf|nabe;まないた|Schneidebrett|manaita;ほうちょう|Küchenmesser|houchou;ぼうる|Schüssel|bouru;さらだゆ|Speiseöl|saradayu;す|Essig|su;みそ|Miso-Paste|miso;れしぴ|Rezept|reshipi`],
 ['everyday_style','💈','Mode, Aussehen & Friseur',`びよういん|Friseursalon|biyouin;かっと|Haarschnitt|katto;からー|Haare färben|karaa;ぱーま|Dauerwelle|paama;まえがみ|Pony|maegami;けさきをきる|Spitzen schneiden|kesaki o kiru;しゃんぷー|Haare waschen / Shampoo|shanpuu;ぶろー|Föhnen|buroo;せっと|Styling|setto;かみがた|Frisur|kamigata;しょーと|kurze Haare|shooto;ろんぐ|lange Haare|rongu;すとれーと|glattes Haar|sutoreeto;くせげ|lockiges / welliges Haar|kusege;ひげ|Bart|hige;そる|rasieren|soru;めがね|Brille|megane;こんたくと|Kontaktlinsen|kontakuto;さんぐらす|Sonnenbrille|sangurasu;めいく|Make-up|meiku;くちべに|Lippenstift|kuchibeni;ひやけどめ|Sonnencreme|hiyakedome;こうすい|Parfüm|kousui;すきんけあ|Hautpflege|sukinkea;さいず|Größe|saizu;きつい|eng / zu straff|kitsui;ゆるい|locker / weit|yurui;にあう|gut stehen / passen|niau;おしゃれ|modisch / schick|oshare;かじゅある|lässig / casual|kajuaru;ふぉーまる|formell / elegant|foomaru;てぃーしゃつ|T-Shirt|tiishatsu;しゃつ|Hemd / Bluse|shatsu;せーたー|Pullover|seetaa;じゃけっと|Jacke|jaketto;こーと|Mantel|kooto;ずぼん|Hose|zubon;じーんず|Jeans|jiinzu;すかーと|Rock|sukaato;わんぴーす|Kleid|wanpiisu;すにーかー|Sneaker|suniikaa;ぶーつ|Stiefel|buutsu;かばん|Tasche|kaban;りゅっく|Rucksack|ryukku;あくせさりー|Accessoire|akusesarii`],
 ['everyday_work_uni','💻','Moderner Arbeits- & Uni-Alltag',`りもーとわーく|Homeoffice / Remote-Arbeit|rimooto waaku;てれわーく|Telearbeit|terewaaku;おんらいんかいぎ|Online-Meeting|onrain kaigi;がめんきょうゆう|Bildschirm teilen|gamen kyouyuu;みゅーと|stumm schalten|myuuto;しめきり|Frist / Deadline|shimekiri;たすく|Aufgabe / Task|tasuku;すけじゅーる|Zeitplan|sukejuuru;ぷれぜん|Präsentation|purezen;すらいど|Folien|suraido;ぎじろく|Protokoll|gijiroku;れぽーと|Bericht / Hausarbeit|repooto;そつろん|Abschlussarbeit|sotsuron;こうぎ|Vorlesung|kougi;ぜみ|Seminar|zemi;たんい|Leistungspunkt / Credit|tan'i;じかんわり|Stundenplan|jikanwari;きゅうこう|Vorlesungsausfall|kyuukou;どうきゅうせい|Kommilitone / Mitschüler|doukyuusei;きょうじゅ|Professor/in|kyouju;としょかん|Bibliothek|toshokan;がくしょく|Mensa|gakushoku;がくせいしょう|Studentenausweis|gakuseishou;ばいと|Nebenjob|baito;しふと|Schichtplan|shifuto;じきゅう|Stundenlohn|jikyuu;ざんぎょう|Überstunden|zangyou;ゆうきゅう|bezahlter Urlaub|yuukyuu;びょうけつ|Krankmeldung|byouketsu;きゅうけい|Pause|kyuukei;どうりょう|Kollege / Kollegin|douryou;じょうし|Vorgesetzter / Chef|joushi;いんたーん|Praktikum|intaan;おうぼ|Bewerbung|oubo;りれきしょ|Lebenslauf|rirekisho;めんせつ|Vorstellungsgespräch|mensetsu;ないてい|Jobzusage|naitei;きゅうりょう|Gehalt|kyuuryou;ぷろじぇくと|Projekt|purojekuto;しんちょく|Fortschritt|shinchoku;ふぃーどばっく|Feedback|fiidobakku;ぶれすと|Brainstorming|buresuto;ふぉるだ|Ordner|foruda;ふぁいる|Datei|fairu;てんぷ|Anhang|tenpu`],
 ['everyday_connectors','🔗','Füllwörter, Verbinder & Reaktionen',`えっと|ähm / mal sehen|etto;あのう|entschuldigen Sie / ähm|anou;まあ|naja / also|maa;なんか|irgendwie / so|nanka;ちょっと|kurz / ein bisschen / mal|chotto;つまり|also / mit anderen Worten|tsumari;ようするに|kurz gesagt / im Grunde|yousuru ni;しかも|außerdem / obendrein|shikamo;それに|dazu / überdies|soreni;だから|deshalb / deswegen|dakara;だって|weil / aber (begründend)|datte;それで|und dann / deshalb|sorede;だけど|aber / jedoch|dakedo;ところで|übrigens / à propos|tokorode;そもそも|überhaupt / von Anfang an|somosomo;さすがに|wirklich / wie zu erwarten|sasugani;まさか|unmöglich / doch nicht etwa|masaka;とにかく|jedenfalls / wie auch immer|tonikaku;いちおう|vorsichtshalber / erstmal|ichiou;わざわざ|extra / eigens|wazawaza;なんとなく|irgendwie (aus dem Bauch)|nantonaku;けっこう|ziemlich / nein danke|kekkou;わりと|relativ / ziemlich|warito;めちゃくちゃ|extrem / total (ugs.)|mechakucha;ぜんぜん|überhaupt nicht / total|zenzen;ほとんど|fast / meistens|hotondo;だいたい|ungefähr / größtenteils|daitai;たまに|manchmal / ab und zu|tamani;めったに|selten / kaum|mettani;いつも|immer|itsumo;そろそろ|langsam / bald (Zeit zu gehen)|sorosoro;やっと|endlich (erleichtert)|yatto;とうとう|schließlich / am Ende|toutou;いつのまにか|ehe man sich versieht|itsunomanika;たしか|wenn ich mich recht erinnere|tashika;きっと|bestimmt / sicher|kitto;ぜったい|auf jeden Fall / absolut|zettai;たぶんね|wahrscheinlich wohl|tabun ne;なるほど|aha / leuchtet ein|naruhodo;ほんとに|echt / wirklich|honto ni;そういえば|wo wir gerade davon sprechen|sou ieba;ちなみにね|übrigens noch|chinamini ne;たとえば|zum Beispiel|tatoeba;もちろん|natürlich / klar|mochiron;やっぱり|wie gedacht / doch|yappari`],
 ['everyday_adjectives','✨','Wichtige Alltags-Adjektive',`べんり|praktisch / bequem|benri;ふべん|unpraktisch|fuben;やすい|günstig / billig|yasui;たかい|teuer / hoch|takai;あたらしい|neu|atarashii;ふるい|alt (Dinge)|furui;おおきい|groß|ookii;ちいさい|klein|chiisai;ひろい|weit / geräumig|hiroi;せまい|eng / schmal|semai;おもい|schwer|omoi;かるい|leicht (Gewicht)|karui;はやい|schnell / früh|hayai;おそい|langsam / spät|osoi;ちかい|nah|chikai;とおい|weit entfernt|tooi;あかるい|hell / fröhlich|akarui;くらい|dunkel|kurai;やわらかい|weich|yawarakai;かたい|hart / fest|katai;ふとい|dick / kräftig|futoi;ほそい|dünn / schlank|hosoi;あつい|dick (Buch/Schicht) / heiß|atsui;うすい|dünn / schwach (Geschmack)|usui;ながい|lang|nagai;みじかい|kurz|mijikai;つよい|stark|tsuyoi;よわい|schwach|yowai;あぶない|gefährlich|abunai;あんぜん|sicher|anzen;かんたん|einfach|kantan;むずかしい|schwierig|muzukashii;とくべつ|besonders|tokubetsu;ふつう|normal / gewöhnlich|futsuu;ひつよう|notwendig|hitsuyou;たいせつ|wichtig / wertvoll|taisetsu;じゆう|frei|jiyuu;せいかく|genau / korrekt|seikaku;ていねい|höflich / sorgfältig|teinei;らく|bequem / mühelos|raku;きゅう|plötzlich / steil|kyuu;にぎやか|lebhaft / belebt|nigiyaka;じょうぶ|stabil / robust|joubu;へん|seltsam / komisch|hen;すてき|wunderbar / toll|suteki`],
 ['everyday_time_freq','⏰','Zeit, Häufigkeit & Alltagstermine',`いま|jetzt|ima;さっき|vorhin / gerade eben|sakki;あとで|später / nachher|atode;すぐ|sofort / gleich|sugu;もうすぐ|bald / gleich|mousugu;まえに|vor / bevor|mae ni;あと|nach / später|ato;けさ|heute Morgen|kesa;こんばん|heute Abend|konban;こんしゅう|diese Woche|konshuu;せんしゅう|letzte Woche|senshuu;らいしゅう|nächste Woche|raishuu;こんげつ|diesen Monat|kongetsu;せんげつ|letzten Monat|sengetsu;らいげつ|nächsten Monat|raigetsu;ことし|dieses Jahr|kotoshi;きょねん|letztes Jahr|kyonen;らいねん|nächstes Jahr|rainen;おととい|vorgestern|ototoi;あさって|übermorgen|asatte;まいにち|jeden Tag|mainichi;まいあさ|jeden Morgen|maiasa;まいばん|jeden Abend|maiban;まいしゅう|jede Woche|maishuu;まいつき|jeden Monat|maitsuki;まいとし|jedes Jahr|maitoshi;へいじつ|Werktag|heijitsu;しゅうまつ|Wochenende|shuumatsu;きゅうじつ|freier Tag / Feiertag|kyuujitsu;れんきゅう|verlängertes Wochenende / Ferien|renkyuu;しゅくじつ|gesetzlicher Feiertag|shukujitsu;よてい|Plan / Termin|yotei;ちこく|Verspätung (Erscheinen)|chikoku;そうたい|früher gehen|soutai;えんき|Verschiebung (Termin)|enki;ちゅうし|Absage / Abbruch|chuushi;かいし|Beginn / Start|kaishi;しゅうりょう|Ende / Abschluss|shuuryou;きげん|Frist / Ablaufdatum|kigen;じかんどおり|pünktlich|jikan doori;あさねぼう|Verschlafen|asanebou;よふかし|lange aufbleiben|yofukashi;ひるね|Mittagsschlaf|hirune;てつや|die ganze Nacht durchmachen|tetsuya;あきじかん|freie Zeit / Lücke im Plan|akijikan`],
 ['everyday_city_help','🏙️','Stadt, Orientierung & Notfälle',`こうさてん|Kreuzung|kousaten;しんごう|Ampel|shingou;おうだんほどう|Zebrastreifen|oudanhodou;ほどう|Gehweg / Bürgersteig|hodou;しゃどう|Fahrbahn|shadou;かど|Ecke|kado;つきあたり|Ende der Straße / Sackgasse|tsukiatari;まっすぐ|geradeaus|massugu;みぎ|rechts|migi;ひだり|links|hidari;ちかみち|Abkürzung|chikamichi;まわりみち|Umweg|mawarimichi;みちにまよう|sich verlaufen|michi ni mayou;ちず|Karte / Stadtplan|chizu;じゅうしょ|Adresse|juusho;ばんち|Hausnummer|banchi;ちか|Untergeschoss|chika;ちじょう|oberirdisch|chijou;いっかい|Erdgeschoss / 1. Stock (JP)|ikkai;おくじょう|Dachterrasse / Dach|okujou;きんし|verboten|kinshi;たちいりきんし|Betreten verboten|tachiiri kinshi;ひじょうぐち|Notausgang|hijouguchi;ひなんじょ|Evakuierungsstelle|hinanjo;じしん|Erdbeben|jishin;つなみ|Tsunami|tsunami;かじ|Feuer / Brand|kaji;きゅうきゅうしゃ|Krankenwagen|kyuukyuusha;しょうぼうしゃ|Feuerwehrauto|shoubousha;ぱとかー|Polizeiwagen|patokaa;けいさつしょ|Polizeiwache|keisatsusho;おとしもの|verlorener Gegenstand|otoshimono;ぬすまれる|bestohlen werden|nusumareru;こわれる|kaputtgehen|kowareru;うごかない|funktioniert nicht / bewegt sich nicht|ugokanai;ていでん|Stromausfall|teiden;だんすい|Wasserabschaltung|dansui;たすけて|Hilfe!|tasukete;だいじょうぶですか|Ist alles in Ordnung?|daijoubu desu ka;ちゅうい|Achtung / Vorsicht|chuui;あんない|Auskunft / Führung|annai;うけつけ|Empfang / Rezeption|uketsuke;ろびー|Lobby|robii;ばすてい|Bushaltestelle|basutei;たくしーのりば|Taxistand|takushii noriba`],
 ['everyday_money_shop','💳','Geld, Bezahlen & Online-Shopping',`げんきん|Bargeld|genkin;こぜに|Kleingeld / Münzen|kozeni;おさつ|Geldschein|osatsu;おつり|Wechselgeld|otsuri;りょうしゅうしょ|Quittung|ryoushuusho;くれじっとかーど|Kreditkarte|kurejitto kaado;でびっとかーど|Debitkarte|debitto kaado;でんしまねー|E-Geld|denshi manee;きゅーあーるけっさい|QR-Zahlung|kyuuaaru kessai;きゃっしゅれす|bargeldlos|kyasshuresu;たっちけっさい|kontaktloses Bezahlen|tatchi kessai;あんしょうばんごう|PIN / Geheimzahl|anshou bangou;ざんだか|Kontostand / Guthaben|zandaka;ひきだし|Abhebung|hikidashi;あずけいれ|Einzahlung|azukeire;ふりこみ|Überweisung|furikomi;てすうりょう|Gebühr|tesuuryou;ぜいこみ|inkl. Steuer|zeikomi;ぜいぬき|ohne Steuer|zeinuki;しょうひぜい|Mehrwertsteuer|shouhizei;むりょう|kostenlos|muryou;ゆうりょう|kostenpflichtig|yuuryou;そうりょう|Versandkosten|souryou;そうりょうむりょう|versandkostenfrei|souryou muryou;ねだん|Preis|nedan;ねびき|Preisnachlass|nebiki;せーる|Ausverkauf / Sale|seeru;くーぽん|Gutschein / Coupon|kuupon;ぽいんと|Bonuspunkte|pointo;へんぴん|Rücksendung|henpin;こうかん|Umtausch|koukan;へんきん|Rückerstattung|henkin;きゃんせる|Stornierung|kyanseru;ちゅうもんかくにん|Bestellbestätigung|chuumon kakunin;はっそう|Versand|hassou;はいたつ|Lieferung / Zustellung|haitatsu;とどく|ankommen (Paket)|todoku;おきはい|Ablage vor der Tür|okihai;ざいこあり|auf Lager|zaiko ari;ざいこぎれ|nicht vorrätig|zaiko gire;にゅうか|Wareneingang / wieder da|nyuuka;よやくはんばい|Vorbestellung|yoyaku hanbai;れびゅー|Bewertung / Review|rebyuu;おきにいり|Favorit / Wunschliste|okiniiri;かーとにいれる|in den Warenkorb legen|kaato ni ireru`],
 ['everyday_phrases','🗣️','Alltags-Redewendungen & Satzbausteine',`いらっしゃいませ|Willkommen! (im Laden)|irasshaimase;すみません|Entschuldigung / Danke|sumimasen;しつれいします|Entschuldigen Sie die Störung|shitsurei shimasu;おじゃまします|Störe ich? (beim Eintreten)|ojama shimasu;いただきます|Guten Appetit!|itadakimasu;ごちそうさま|Danke für das Essen!|gochisousama;ただいま|Ich bin wieder da!|tadaima;おかえり|Willkommen zurück!|okaeri;いってきます|Ich gehe los!|ittekimasu;いってらっしゃい|Mach's gut / Bis später!|itterasshai;おやすみ|Gute Nacht|oyasumi;おはよう|Guten Morgen|ohayou;こんにちは|Guten Tag / Hallo|konnichiwa;こんばんは|Guten Abend|konbanwa;ありがとう|Danke|arigatou;どういたしまして|Gern geschehen|douitashimashite;ごめんね|Tut mir leid (locker)|gomen ne;もうしわけありません|Es tut mir aufrichtig leid|moushiwake arimasen;ちょっとまって|Warte kurz|chotto matte;もういちど|Noch einmal bitte|mou ichido;ゆっくりはなして|Sprich bitte langsam|yukkuri hanashite;わかりました|Verstanden!|wakarimashita;わかりません|Ich verstehe nicht|wakarimasen;しりません|Ich weiß es nicht|shirimasen;どういういみ|Was bedeutet das?|dou iu imi;いくらですか|Wie viel kostet das?|ikura desu ka;これください|Das hier bitte|kore kudasai;だいじょうぶです|Es ist okay / Nein danke|daijoubu desu;けっこうです|Nein danke, das reicht|kekkou desu;おねがいします|Bitte sehr (bei Bitten)|onegaishimasu;たすかりました|Das war eine große Hilfe|tasukarimashita;すごいですね|Das ist ja toll!|sugoi desu ne;いいですね|Klingt gut!|ii desu ne;ほんとうですか|Wirklich?|hontou desu ka;そうなんですね|Ach so, das ist ja so|sou nan desu ne;きにしないで|Mach dir nichts draus|ki ni shinaide;がんばります|Ich gebe mein Bestes!|ganbarimasu;おつかれさまでした|Gute Arbeit / Vielen Dank!|otsukaresama deshita;またこんど|Bis zum nächsten Mal|mata kondo;よろしくおねがいします|Auf gute Zusammenarbeit / Freut mich|yoroshiku onegaishimasu;はじめまして|Freut mich, Sie kennenzulernen|hajimemashite;おげんきですか|Wie geht es Ihnen?|ogenki desu ka;おさきにしつれいします|Ich gehe schon mal vor|osaki ni shitsurei shimasu;しつれいしました|Entschuldigung (nachträglich)|shitsurei shimashita;おまたせしました|Danke fürs Warten|omatase shimashita`],
 ['everyday_family_pets','🏠','Familie, Nachbarn & Haustiere',`かぞく|Familie|kazoku;りょうしん|Eltern|ryoushin;ちち|Vater (eigener)|chichi;はは|Mutter (eigene)|haha;おとうさん|Vater (höflich / Papa)|otousan;おかあさん|Mutter (höflich / Mama)|okaasan;あに|älterer Bruder (eigener)|ani;あね|ältere Schwester (eigene)|ane;おとうと|jüngerer Bruder|otouto;いもうと|jüngere Schwester|imouto;おじいちゃん|Opa|ojiichan;おばあちゃん|Oma|obaachan;まご|Enkelkind|mago;しんせき|Verwandte|shinseki;おっと|Ehemann (eigener)|otto;つま|Ehefrau (eigene)|tsuma;こども|Kind|kodomo;あかちゃん|Baby|akachan;ふたご|Zwillinge|futago;ひとりっこ|Einzelkind|hitorikko;すえっこ|Nesthäkchen / Jüngste(r)|suekko;ちょうなん|ältester Sohn|chounan;ちょうじょ|älteste Tochter|choujo;かっぷる|Paar|kappuru;こいびと|Partner/in / Geliebte(r)|koibito;かれし|fester Freund|kareshi;かのじょ|feste Freundin|kanojo;こんやく|Verlobung|konyaku;けっこん|Heirat / Ehe|kekkon;りこん|Scheidung|rikon;となり|Nachbar / nebenan|tonari;ごきんじょ|Nachbarschaft|gokinjo;おおやさん|Vermieter/in|ooyasan;るーむめいと|Mitbewohner/in|ruumumeito;ぺっと|Haustier|petto;いぬ|Hund|inu;ねこ|Katze|neko;こいぬ|Welpe|koinu;こねこ|Kätzchen|koneko;うさぎ|Kaninchen|usagi;はむすたー|Hamster|hamusutaa;とり|Vogel|tori;きんぎょ|Goldfisch|kingyo;えさ|Tierfutter|esa;さんぽにいく|Gassi gehen / spazieren gehen|sanpo ni iku`],
 ['everyday_body_routine','🪥','Körper, Pflege & Tagesablauf',`おきる|aufwachen / aufstehen|okiru;かおをあらう|Gesicht waschen|kao o arau;はをみがく|Zähne putzen|ha o migaku;しゃわーをあびる|duschen|shawaa o abiru;おふろにはいる|baden / in die Wanne gehen|ofuro ni hairu;きがえる|sich umziehen|kigaeru;あさごはん|Frühstück|asagohan;ひるごはん|Mittagessen|hirugohan;ばんごはん|Abendessen|bangohan;しゅっきん|zur Arbeit gehen|shukkin;つうがく|zur Schule/Uni gehen|tsuugaku;きたく|nach Hause kommen|kitaku;せんたく|Wäsche waschen|sentaku;そうじ|Putzen / Saubermachen|souji;かいもの|Einkaufen|kaimono;りょうり|Kochen|ryouri;さらあらい|Geschirr spülen|sara arai;ごみだし|Müll rausbringen|gomidashi;ねる|schlafen / ins Bett gehen|neru;ゆめをみる|träumen|yume o miru;めざまし|Wecker|mezamashi;すぬーず|Schlummerfunktion / Snooze|sunuuzu;あたま|Kopf|atama;かみ|Haare|kami;め|Auge|me;みみ|Ohr|mimi;はな|Nase|hana;くち|Mund|kuchi;は|Zahn|ha;のど|Hals / Kehle|nodo;くび|Nacken / Hals|kubi;かた|Schulter|kata;うで|Arm|ude;て|Hand|te;ゆび|Finger / Zeh|yubi;つめ|Fingernagel|tsume;むね|Brust|mune;おなか|Bauch|onaka;せなか|Rücken|senaka;こし|Hüfte / unterer Rücken|koshi;あし|Bein / Fuß|ashi;ひざ|Knie|hiza;かかと|Ferse|kakato;はだ|Haut|hada;こえ|Stimme|koe`],
 ['everyday_music_media','🎧','Musik, Streaming & Social Media',`おんがく|Musik|ongaku;うた|Lied / Gesang|uta;きょく|Musikstück / Track|kyoku;かし|Liedtext|kashi;めろでぃ|Melodie|merodi;りずむ|Rhythmus|rizumu;ばんど|Band|bando;かしゅ|Sänger/in|kashu;ぼーかる|Gesang / Vocal|bookaru;ぎたー|Gitarre|gitaa;ぴあの|Klavier|piano;どらむ|Schlagzeug|doramu;べーす|Bass|beesu;ぷれいりすと|Playlist|pureirisuto;しゃっふる|Zufallswiedergabe|shaffuru;りぴーと|Wiederholung|ripiito;さいせい|Wiedergabe / Play|saisei;いちじていし|Pause|ichiji teishi;おんりょう|Lautstärke|onryou;いやほん|Ohrhörer|iyahon;へっどほん|Kopfhörer|heddohon;すとりーみんぐ|Streaming|sutoriimingu;さぶすく|Abo-Dienst|sabusuku;ぽっどきゃすと|Podcast|poddokyasuto;らじお|Radio|rajio;どらま|Serie / Drama|dorama;えいが|Film|eiga;どきゅめんたりー|Dokumentation|dokyumentarii;ばらえてぃ|Unterhaltungsshow|baraeti;にゅーす|Nachrichten|nyuusu;ちゃんねる|Kanal|channeru;とうろく|Abonnieren / Registrieren|touroku;つうちおん|Benachrichtigungston|tsuuchion;とうこう|Beitrag / Post|toukou;すとーりー|Story|sutoorii;りーる|Reel / Kurzvideo|riiru;はっしゅたぐ|Hashtag|hasshutagu;とれんど|Trend|torendo;ばずる|viral gehen|bazuru;えんじょう|Shitstorm / Empörung|enjou;ぶろっく|Blockieren|burokku;みゅーとせってい|Stummschaltung|myuuto settei;ぷろふぃーる|Profil|purofiiru;あいこん|Profilbild / Icon|aikon;ふぉろわー|Follower|forowaa`],
 ['everyday_hobbies_diy','🎨','Hobbys, Kreatives & Heimwerken',`しゅみ|Hobby|shumi;えをかく|zeichnen / malen|e o kaku;いらすと|Illustration|irasuto;すけっち|Skizze|suketchi;みずえ|Aquarell / Wasserfarbe|mizue;あくりる|Acrylfarbe|akuriru;ぺん|Stift|pen;えんぴつ|Bleistift|enpitsu;けしごむ|Radiergummi|keshigomu;のーと|Notizbuch|nooto;てちょう|Terminplaner / Taschenkalender|techou;にっき|Tagebuch|nikki;しゃしん|Foto|shashin;かめら|Kamera|kamera;れんず|Objektiv|renzu;さんきゃく|Stativ|sankyaku;ふぃるたー|Filter|firutaa;へんしゅう|Bearbeitung / Schnitt|henshuu;かこう|Bildbearbeitung|kakou;あみもの|Stricken / Häkeln|amimono;さいほう|Nähen|saihou;みしん|Nähmaschine|mishin;ぬの|Stoff|nuno;いと|Faden / Garn|ito;はり|Nadel|hari;ぼたん|Knopf|botan;おりがみ|Origami|origami;こうさく|Basteln|kousaku;もけい|Modellbau|mokei;ぷらもでる|Plastikmodell|puramoderu;がーでにんぐ|Gartenarbeit|gaadeningu;しょくぶつ|Pflanze|shokubutsu;たね|Samen|tane;みずやり|Gießen|mizuyari;はちうえ|Topfpflanze|hachiue;でぃーあいわい|Heimwerken / DIY|dii ai wai;どらいばー|Schraubenzieher|doraibaa;かなづち|Hammer|kanazuchi;くぎ|Nagel|kugi;ねじ|Schraube|neji;めじゃー|Maßband|mejaa;てーぷ|Klebeband|teepu;ぺんき|Farbe / Lack|penki;しゅうり|Reparatur|shuuri;りめいく|Umgestalten / Upcycling|rimeiku`],
 ['everyday_pronouns','👆','Pronomen, Fragen & Zeigewörter',`わたし|ich|watashi;ぼく|ich (männlich, locker)|boku;おれ|ich (männlich, sehr locker)|ore;あなた|du / Sie|anata;かれ|er|kare;わたしたち|wir|watashitachi;みんな|alle|minna;だれ|wer|dare;だれか|jemand|dareka;だれも|niemand (mit Verneinung)|daremo;これ|dieses hier|kore;それ|das da (bei dir)|sore;あれ|jenes dort drüben|are;どれ|welches|dore;この|dieser / diese / dieses (+ Nomen)|kono;その|jener / jene (+ Nomen, bei dir)|sono;あの|jener / jene dort (+ Nomen)|ano;どの|welcher / welche (+ Nomen)|dono;こちら|diese Richtung / diese Person (höflich)|kochira;そちら|dort (bei Ihnen, höflich)|sochira;あちら|dort drüben (höflich)|achira;どちら|welche Richtung / welches von beiden|dochira;こんな|solch ein (hier)|konna;そんな|solch ein (so etwas)|sonna;あんな|solch ein (dort drüben)|anna;どんな|was für ein|donna;なに|was|nani;なん|was (vor bestimmtem Laut/Zählwort)|nan;いつ|wann|itsu;なぜ|warum|naze;どうして|warum / wieso|doushite;いかが|wie (höflich)|ikaga;いくつ|wie viele / wie alt|ikutsu;いくら|wie viel (Preis)|ikura;どのくらい|wie lange / wie viel ungefähr|donokurai;どれくらい|wie viel / wie lange|dorekurai;なんじ|wie viel Uhr|nanji;なんようび|welcher Wochentag|nanyoubi`],
 ['everyday_core_verbs','⚡','Kernverben',`ある|existieren / haben (Dinge)|aru;いる|existieren / da sein (Lebewesen)|iru;なる|werden|naru;いう|sagen|iu;くれる|geben (mir/uns)|kureru;もらう|erhalten / bekommen|morau;はじまる|beginnen / anfangen (intr.)|hajimaru;つづく|andauern / weitergehen (intr.)|tsuzuku;あく|sich öffnen / offen sein|aku;しまる|sich schließen / geschlossen sein|shimaru;つく|angehen (Licht) / ankommen|tsuku;きえる|erlöschen / verschwinden|kieru;いれる|hineintun / einlegen|ireru;でる|hinausgehen / erscheinen|deru;だす|herausholen / abgeben|dasu;とめる|anhalten / stoppen (trans.)|tomeru;あう|treffen / passen|au;おとす|fallen lassen / verlieren|otosu;すむ|wohnen / leben|sumu;ひっこす|umziehen|hikkosu;けっこんする|heiraten|kekkon suru;いのる|beten / wünschen|inoru`],
 ['everyday_core_adj','✨','Kernadjektive',`よい|gut (gehobener als ii)|yoi;わるい|schlecht|warui;ひくい|niedrig / klein (Größe)|hikui;わかい|jung|wakai;おおい|viel / zahlreich|ooi;すくない|wenig|sukunai;たのしい|spaßig / erfreulich|tanoshii;ひどい|schlimm / grausam|hidoi;だいじ|wichtig / wertvoll|daiji;じゅうよう|wichtig / bedeutsam|juuyou;とくい|gut darin / Stärke|tokui;にがて|schlecht darin / nicht mögen|nigate;ゆうめい|berühmt / bekannt|yuumei;おなじ|gleich / derselbe|onaji;いろいろ|verschieden / allerlei|iroiro;さまざま|vielfältig / mannigfaltig|samazama;ふくざつ|kompliziert / komplex|fukuzatsu;だるい|schlapp / matt|darui`],
 ['everyday_core_time','⏰','Kern-Zeitwörter',`まだ|noch / noch nicht|mada;もう|schon / bereits|mou;ようやく|endlich / schließlich|youyaku;たいてい|meistens / in der Regel|taitei;ずっと|die ganze Zeit / viel (Vergleich)|zutto;しばらく|eine Weile|shibaraku;これから|von jetzt an / gleich|korekara;さきほど|vorhin (höflich)|sakihodo;いちど|einmal|ichido;なんども|oftmals / viele Male|nandomo;あいだ|zwischen / Zeitraum|aida;ころ|ungefähr (Zeitpunkt)|koro;ごろ|gegen (Uhrzeit)|goro`],
 ['everyday_core_conn','🔗','Kern-Adverbien & Konjunktionen',`あまり|nicht sehr (mit Verneinung)|amari;ちょうど|genau / punktgenau|choudo;だんだん|allmählich / nach und nach|dandan;ますます|immer mehr / zunehmend|masumasu;ちゃんと|ordentlich / richtig|chanto;きちんと|sorgfältig / ordentlich|kichinto;わざと|absichtlich|wazato;つい|unabsichtlich / aus Versehen|tsui;やはり|wie erwartet / doch|yahari;もしかして|etwa / vielleicht|moshikashite;それとも|oder (bei Fragen)|soretomo;かわりに|anstatt / stattdessen|kawarini;おかげで|dank|okagede;せいで|wegen (negativ)|seide;すべて|alles / sämtlich|subete;めっちゃ|mega / total (ugs.)|metcha;けれど|aber / jedoch|keredo;けれども|aber / obwohl (höflicher)|keredomo;したがって|folglich / daher|shitagatte;または|oder|matawa;あるいは|oder aber / möglicherweise|aruiwa;それなのに|trotzdem / obwohl|sorenanoni;そのうえ|darüber hinaus / obendrein|sonoue`],
 ['everyday_core_family_home','🏠','Kern-Familie & Alltag',`おとこ|Mann / männlich|otoko;おんな|Frau / weiblich|onna;おにいさん|älterer Bruder (höflich)|oniisan;おねえさん|ältere Schwester (höflich)|oneesan;おじいさん|Großvater / älterer Herr|ojiisan;おばあさん|Großmutter / ältere Dame|obaasan;うち|Zuhause / unser(e)|uchi;どあ|Tür|doa;がす|Gas|gasu;よこ|Seite / daneben|yoko;まんなか|Mitte / Zentrum|mannaka;おく|Hintergrund / hinten drin|oku;てまえ|vorne / diesseits|temae;いっこ|ein Stück (klein)|ikko;にこ|zwei Stück (klein)|niko;にかい|zweimal / 2. Stock|nikai;いっぱく|eine Übernachtung|ippaku`],
 ['everyday_core_nouns2','📌','Abstrakte Kern-Nomen',`こと|Sache / Angelegenheit (abstrakt)|koto;もの|Ding / Gegenstand|mono;ところ|Ort / Stelle|tokoro;とき|Zeit / Zeitpunkt|toki;ほう|Seite / Richtung / Vergleich|hou;ため|Zweck / Grund / für|tame;わけ|Grund / Sinn / Bedeutung|wake;はず|begründete Erwartung (sollte)|hazu;つもり|Absicht / Vorhaben|tsumori;ばあい|Fall / Situation|baai;ばしょ|Ort / Platz|basho;ばんごう|Nummer|bangou;とし|Jahr / Alter|toshi;しゅう|Woche|shuu;へんじ|Antwort / Rückmeldung|henji;にんげん|Mensch / Menschheit|ningen;くうき|Luft / Atmosphäre|kuuki;かず|Anzahl / Zahl|kazu;りょう|Menge / Quantität|ryou;きかい|Gelegenheit / Chance|kikai;いのち|Leben (Existenz)|inochi`],
 ['everyday_core_verbs2','⚡','Weitere Kernverben (N4/N3)',`みえる|sichtbar sein / sehen können|mieru;きこえる|hörbar sein / hören können|kikoeru;かんじる|fühlen / spüren|kanjiru;ちがう|anders sein / nicht stimmen|chigau;まちがえる|einen Fehler machen / verwechseln|machigaeru;まちがう|sich irren / falsch sein|machigau;こまる|in Schwierigkeiten sein / ratlos sein|komaru;びっくりする|überrascht sein / erschrecken|bikkuri suru;おす|drücken / schieben|osu;わたす|übergeben / reichen|watasu;さわる|berühren / anfassen|sawaru;かぞえる|zählen|kazoeru;あがる|steigen / hinaufgehen|agaru;さがる|sinken / zurückgehen|sagaru;さげる|senken / herunternehmen|sageru;あつまる|sich versammeln|atsumaru;わかれる|sich trennen / Abschied nehmen|wakareru;きをつける|aufpassen / vorsichtig sein|ki o tsukeru;がまんする|ertragen / durchhalten|gaman suru;えんりょする|sich zurückhalten / verzichten|enryo suru;まかせる|überlassen / anvertrauen|makaseru;おこす|wecken / verursachen|okosu;たおれる|umfallen / zusammenbrechen|taoreru;たおす|umwerfen / besiegen|taosu;こおる|gefrieren|kooru;とける|schmelzen / sich lösen|tokeru;もえる|brennen|moeru;わく|kochen (Wasser, intr.)|waku;ひえる|abkühlen / kalt werden|hieru;よごす|schmutzig machen|yogosu;のびる|wachsen / sich dehnen|nobiru;ひろがる|sich ausbreiten|hirogaru;ひろげる|ausbreiten / erweitern|hirogeru;もどす|zurückbringen / zurücksetzen|modosu;すすめる|voranbringen / empfehlen|susumeru;うらやむ|beneiden|urayamu;つたわる|übermittelt werden / ankommen|tsutawaru;すませる|erledigen / fertig machen|sumaseru`],
 ['everyday_core_places2','🏬','Läden & Orte',`れすとらん|Restaurant|resutoran;かふぇ|Café|kafe;でぱーと|Kaufhaus|depaato;しょっぴんぐもーる|Einkaufszentrum|shoppingu mooru;ぱんや|Bäckerei|panya;はなや|Blumenladen|hanaya;やおや|Gemüseladen|yaoya;にくや|Metzgerei|nikuya;さかなや|Fischladen|sakanaya;べんとうや|Bento-Laden|bentouya;くりーにんぐ|Textilreinigung|kuriiningu;きょうかい|Kirche|kyoukai;たいしかん|Botschaft|taishikan;ひろば|öffentlicher Platz|hiroba;とおり|Straße / Allee|toori;ろじ|Gasse / Seitengasse|roji;ちゅうしん|Zentrum / Mittelpunkt|chuushin`],
 ['everyday_core_adj2','✨','Weitere Adjektive & Ausdrücke',`おかしい|seltsam / lustig|okashii;めずらしい|selten / ungewöhnlich|mezurashii;しかたない|lässt sich nicht ändern|shikatanai;ありがたい|dankbar / willkommen|arigatai;もうしわけない|es tut mir sehr leid|moushiwakenai;あやしい|verdächtig / dubios|ayashii;おそろしい|furchtbar / schrecklich|osoroshii;くだらない|albern / sinnlos|kudaranai;くさい|stinkend / übelriechend|kusai;ぬるい|lauwarm|nurui;まぶしい|blendend / grell|mabushii;がっかり|enttäuscht|gakkari;ふわふわ|fluffig / weich|fuwafuwa;もちもち|weich-elastisch (z. B. Mochi)|mochimochi;さくさく|knusprig / flott|sakusaku;かりかり|kross / gereizt|karikari;そっくり|zum Verwechseln ähnlich|sokkuri;ばっちり|perfekt / sitzt genau|batchiri;きっちり|genau / akkurat|kitchiri;うろうろ|ziellos umherirren|urouro`],
 ['everyday_core_home2','🛋️','Alltags-Gegenstände',`そふぁ|Sofa / Couch|sofa;てーぶる|Tisch|teeburu;じゅうたん|Teppich|juutan;かれんだー|Kalender|karendaa;けとる|Wasserkocher|ketoru`],
 ['everyday_core_cloth2','🧥','Weitere Kleidung',`すーつ|Anzug|suutsu;まふらー|Schal|mafuraa;さんだる|Sandalen|sandaru;かっぱ|Regenmantel|kappa`],
 ['everyday_core_basics3','🌐','Weitere Basics',`がいこく|Ausland|gaikoku;がいこくじん|Ausländer/in|gaikokujin;かんじ|Kanji (Schriftzeichen)|kanji;みょうじ|Nachname / Familienname|myouji;ねんれい|Alter|nenrei;せいべつ|Geschlecht|seibetsu;しゅっしん|Herkunft / Geburtsort|shusshin;とくぎ|besondere Fähigkeit / Talent|tokugi;こんや|heute Abend / heute Nacht|konya;よなか|Mitternacht / mitten in der Nacht|yonaka`],
 ['everyday_core_food3','🧃','Weitere Speisen & Getränke',`じゅーす|Saft|juusu;おさけ|Alkohol / Sake|osake;わいん|Wein|wain;めん|Nudeln|men`],
 ['everyday_core_colors3','🎨','Weitere Farben & Maße',`きいろ|Gelb|kiiro;きんいろ|Gold / goldfarben|kiniro;ぎんいろ|Silber / silberfarben|giniro;おもさ|Gewicht|omosa;たかさ|Höhe|takasa;はやさ|Geschwindigkeit / Schnelligkeit|hayasa`],
 ['everyday_core_soc4','🤝','Weitere Sozial- & Alltagswörter',`じぶん|ich selbst / man selbst|jibun;たにん|andere Person / Fremde(r)|tanin;ぶか|Untergebene(r) / Mitarbeiter(in)|buka;きゃく|Gast / Kunde|kyaku;ぼーなす|Bonus / Sonderzahlung|boonasu;おくりもの|Geschenk / Gabe|okurimono;おいわい|Feier / Glückwunschgeschenk|oiwai`],
 ['everyday_core_sport4','🏀','Weitere Sportarten',`ばすけ|Basketball|basuke;ごるふ|Golf|gorufu`],
 ['everyday_core_travel5','🚌','Weitere Verkehrsmittel & Unterkunft',`ばす|Bus|basu;たくしー|Taxi|takushii;みんしゅく|japanische Privatpension|minshuku`],
 ['everyday_core_char5','💭','Weitere Charaktereigenschaften',`ずぼら|schlampig / nachlässig|zubora;わがまま|eigensinnig / egoistisch|wagamama;がんこ|stur / dickköpfig|ganko;すなお|ehrlich / aufrichtig / gefügig|sunao`],
 ['everyday_core_kitchen5','🍳','Weitere Küchen- & Badartikel',`かみそり|Rasierer|kamisori;ごむてぶくろ|Gummihandschuhe|gomu tebukuro;ざる|Sieb / Bambussieb|zaru;へら|Pfannenwender / Spatel|hera;ぴーらー|Sparschäler|piiraa;おわん|Suppen-Schale (Lack)|owan;まぐかっぷ|Becher / Kaffeetasse|magukappu;ゆのみ|japanische Teetasse|yunomi`],
 ['everyday_core_geo5','🏞️','Weitere Landschaftsformen',`すなはま|Sandstrand|sunahama;いわ|Felsen / großer Stein|iwa;へいげん|Ebene / Flachland|heigen;じゃんぐる|Dschungel|janguru`],
 ['everyday_core_off5','📎','Weiteres Büromaterial',`ぼーるぺん|Kugelschreiber|boorupen;ほっちきす|Tacker / Hefter|hotchikisu;くりっぷ|Büroklammer|kurippu`],
 ['everyday_core_food6','🍣','Japanische Gerichte, Fisch & Süßes',`かき|Kaki / Persimone|kaki;ぱいなっぷる|Ananas|painappuru;もやし|Sojasprossen|moyashi;えだまめ|Edamame (junge Sojabohnen)|edamame;ごぼう|Klettenwurzel|gobou;れんこん|Lotuswurzel|renkon;うなぎ|Aal|unagi;さけ|Lachs|sake;まぐろ|Thunfisch|maguro;たい|Meerbrasse|tai;いわし|Sardine|iwashi;さしみ|Sashimi (roher Fisch)|sashimi;てんぷら|Tempura|tenpura;やきとり|Yakitori (Hähnchenspieße)|yakitori;かれー|Curry|karee;ちゃーはん|gebratener Reis|chaahan;もち|Mochi (Reiskuchen)|mochi;だんご|Dango (Reisklößchen)|dango;たいやき|Taiyaki (gefüllte Fischwaffel)|taiyaki;せんべい|Senbei (Reiscracker)|senbei;けーき|Kuchen|keeki;ちょこ|Schokolade|choko;くっきー|Keks|kukkii;ぷりん|Pudding|purin`],
 ['everyday_core_tech6','📺','Weitere Technik',`てれび|Fernseher|terebi;るーたー|Router|ruutaa;ぶるーとぅーす|Bluetooth|buruutuusu;ゆーえすびー|USB|yuuesubii`],
 ['everyday_core_bag6','👜','Weitere Taschen',`はんどばっぐ|Handtasche|handobaggu;とーとばっぐ|Tragetasche / Tote Bag|tootobaggu;ぽーち|Beutel / Kosmetiktasche|poochi`]
];
for(const [id,icon,title,raw] of everydayPacks){
 const cleaned=raw.split(';').map(r=>{const p=r.split('|');p[0]=p[0].replace(/^[^→]+→/,'');return p});
 units.push({id,icon,title,desc:'Hochfrequenter Alltagswortschatz',items:cleaned});
}
// Thematisch doppelte Alltagspakete in Kern-Units zusammenführen & global deduplizieren (kein einziges eindeutiges Wort geht verloren).
const mergeTargets={
 everyday_weather:['nature','Natur, Wetter & Jahreszeiten'],
 everyday_verbs:['verbs2','Wichtige Alltagsverben'],
 everyday_adjectives:['adverbs','Adjektive & Adverbien'],
 everyday_cooking:['kitchen2','Küche, Kochen & Supermarkt'],
 everyday_home:['home','Zuhause, Konbini & Haushalt'],
 everyday_body_routine:['body','Körper, Pflege & Tagesablauf'],
 everyday_family_pets:['family2','Familie, Nachbarn & Haustiere'],
 everyday_friends:['relationships','Freunde, Treffen & Beziehungen'],
 everyday_time_freq:['time2','Zeit, Häufigkeit & Termine'],
 everyday_travel:['travel2','Bahn, Reisen & Hotel'],
 everyday_city_help:['citylife4','Stadt, Orientierung & Notfälle'],
 everyday_leisure:['hobbies','Sport, Freizeit & Hobbys'],
 everyday_hobbies_diy:['hobbies','Sport, Freizeit & Hobbys'],
 everyday_style:['clothing','Kleidung, Mode & Friseur'],
 everyday_health:['health2','Gesundheit, Apotheke & Befinden'],
 everyday_digital:['media','Medien, Musik & Smartphone'],
 everyday_music_media:['media','Medien, Musik & Smartphone'],
 everyday_money_shop:['shopping','Einkaufen, Geld & Online-Shopping'],
 everyday_work_uni:['office','Büro, Arbeit & Uni-Alltag'],
 everyday_core_verbs:['verbs2','Wichtige Alltagsverben'],
 everyday_core_adj:['adverbs','Adjektive & Adverbien'],
 everyday_core_time:['time2','Zeit, Häufigkeit & Termine'],
 everyday_core_conn:['everyday_connectors','Füllwörter, Verbinder & Reaktionen'],
 everyday_core_family_home:['family2','Familie, Nachbarn & Haustiere'],
 everyday_core_nouns2:['words','Vokabeln'],
 everyday_core_verbs2:['verbs2','Wichtige Alltagsverben'],
 everyday_core_places2:['citylife4','Stadt, Orientierung & Notfälle'],
 everyday_core_adj2:['adverbs','Adjektive & Adverbien'],
 everyday_core_home2:['home','Zuhause, Konbini & Haushalt'],
 everyday_core_cloth2:['clothing','Kleidung, Mode & Friseur'],
 everyday_core_basics3:['words','Vokabeln'],
 everyday_core_food3:['food','Essen & Trinken'],
 everyday_core_colors3:['colors','Farben & Formen'],
 everyday_core_soc4:['relationships','Freunde, Treffen & Beziehungen'],
 everyday_core_sport4:['hobbies','Sport, Freizeit & Hobbys'],
 everyday_core_travel5:['travel','Unterwegs'],
 everyday_core_char5:['feelings','Gefühle & Eigenschaften'],
 everyday_core_kitchen5:['kitchen2','Küche, Kochen & Supermarkt'],
 everyday_core_geo5:['nature','Natur, Wetter & Jahreszeiten'],
 everyday_core_off5:['office','Büro, Arbeit & Uni-Alltag'],
 everyday_core_food6:['food','Essen & Trinken'],
 everyday_core_tech6:['media','Medien, Musik & Smartphone'],
 everyday_core_bag6:['clothing','Kleidung, Mode & Friseur']
};
for(const [srcId,[dstId,newTitle]] of Object.entries(mergeTargets)){
 const sIdx=units.findIndex(u=>u.id===srcId),dst=units.find(u=>u.id===dstId);
 if(sIdx>=0&&dst){dst.items.push(...units[sIdx].items);dst.title=newTitle;units.splice(sIdx,1)}
}
const sentencePacks=[
 ['sent_daily','🏡','Alltagssätze: Zuhause & Routine','30 Sätze für den Tagesablauf',[
  ['あさ しちじに おきます','Ich stehe morgens um sieben Uhr auf.','asa shichiji ni okimasu'],
  ['かおを あらって はを みがきます','Ich wasche mein Gesicht und putze die Zähne.','kao o aratte ha o migakimasu'],
  ['あさごはんは ぱんと たまごです','Zum Frühstück gibt es Brot und Ei.','asagohan wa pan to tamago desu'],
  ['こーひーを いっぱい のみます','Ich trinke eine Tasse Kaffee.','koohii o ippai nomimasu'],
  ['しごとに いく まえに しゃわーを あびます','Vor der Arbeit dusche ich.','shigoto ni iku mae ni shawaa o abimasu'],
  ['きょうは どんな ふくを きようかな','Was soll ich heute wohl anziehen?','kyou wa donna fuku o kiyou ka na'],
  ['かぎを わすれないように します','Ich passe auf, den Schlüssel nicht zu vergessen.','kagi o wasurenai you ni shimasu'],
  ['ただいま かえりました','Ich bin wieder zu Hause.','tadaima kaerimashita'],
  ['へやを すこし かたづけます','Ich räume mein Zimmer ein bisschen auf.','heya o sukoshi katazukemasu'],
  ['せんたくきを まわして おきます','Ich stelle schon mal die Waschmaschine an.','sentakuki o mawashite okimasu'],
  ['ごみを だすのを わすれていました','Ich hatte vergessen, den Müll rauszubringen.','gomi o dasu no o wasurete imashita'],
  ['れいぞうこに ぎゅうにゅうが ありません','Im Kühlschrank ist keine Milch mehr.','reizouko ni gyuunyuu ga arimasen'],
  ['こんやは うちで りょうりします','Heute Abend koche ich zu Hause.','konya wa uchi de ryouri shimasu'],
  ['ごぜんちゅうに かいものに いきます','Vormittags gehe ich einkaufen.','gozenchuu ni kaimono ni ikimasu'],
  ['でんきを けして ねます','Ich mache das Licht aus und schlafe.','denki o keshite nemasu'],
  ['めざましを ろくじはんに せっとします','Ich stelle den Wecker auf halb sieben.','mezamashi o rokujihan ni setto shimasu'],
  ['まどを あけて くうきを いれかえます','Ich öffne das Fenster und lüfte.','mado o akete kuuki o irekaemasu'],
  ['おさらは あとで あらいます','Das Geschirr spüle ich später ab.','osara wa ato de araimasu'],
  ['きょうは ゆっくり おふろに はいります','Heute nehme ich in Ruhe ein Bad.','kyou wa yukkuri ofuro ni hairimasu'],
  ['ぱじゃまに きがえます','Ich ziehe meinen Schlafanzug an.','pajama ni kigaemasu'],
  ['あしたの じゅんびを します','Ich bereite alles für morgen vor.','ashita no junbi o shimasu'],
  ['てれびを みながら ごはんを たべます','Ich esse beim Fernsehen.','terebi o minagara gohan o tabemasu'],
  ['いぬと こうえんを さんぽします','Ich gehe mit dem Hund im Park spazieren.','inu to kouen o sanpo shimasu'],
  ['ねむいので もう ねます','Weil ich müde bin, gehe ich schon schlafen.','nemui node mou nemasu'],
  ['さむいので えあこんを つけます','Weil es kalt ist, mache ich die Heizung an.','samui node eakon o tsukemasu'],
  ['あつくて まどを あけました','Es war heiß, also habe ich das Fenster geöffnet.','atsukute mado o akemashita'],
  ['はなみずが でて こまっています','Ich habe Schnupfen, das nervt.','hanamizu ga dete komatte imasu'],
  ['しゅうまつに へやを そうじします','Am Wochenende putze ich die Wohnung.','shuumatsu ni heya o souji shimasu'],
  ['かみを かわかして から ねます','Ich föhne meine Haare, bevor ich schlafe.','kami o kawakashite kara nemasu'],
  ['あしたも いい いちにちに なりますように','Hoffentlich wird morgen auch ein guter Tag.','ashita mo ii ichinichi ni narimasu you ni']
 ]],
 ['sent_out','🚶','Alltagssätze: Unterwegs & Treffen','30 Sätze für Café, Einkaufen & Verabredungen',[
  ['えきの きたぐちで まちましょう','Lass uns am Nordausgang des Bahnhofs warten.','eki no kitaguchi de machimashou'],
  ['つぎの ばすに のりたいです','Ich möchte den nächsten Bus nehmen.','tsugi no basu ni noritai desu'],
  ['かいさつを でたら みぎに あります','Wenn man durch die Schranke geht, ist es rechts.','kaisatsu o detara migi ni arimasu'],
  ['きっぷを なくして しまいました','Ich habe meine Fahrkarte verloren.','kippu o nakushite shimaimashita'],
  ['この せきは あいて いますか','Ist dieser Platz frei?','kono seki wa aite imasu ka'],
  ['おしぼりを もう ひとつ ください','Bitte noch ein feuchtes Handtuch.','oshibori o mou hitotsu kudasai'],
  ['しゃしんを もう いちまい とって ください','Bitte machen Sie noch ein Foto.','shashin o mou ichimai totte kudasai'],
  ['ちょっと といれに いって きます','Ich gehe kurz auf die Toilette.','chotto toire ni itte kimasu'],
  ['おかいけい べつべつで おねがいします','Bitte getrennte Rechnung.','okaikei betsubetsu de onegaishimasu'],
  ['ふくろは ひとつ だけ おねがいします','Bitte nur eine Tüte.','fukuro wa hitotsu dake onegaishimasu'],
  ['きっぷを かうのに ならんで います','Ich stehe an, um eine Fahrkarte zu kaufen.','kippu o kau no ni narande imasu'],
  ['おみやげを さがして います','Ich suche ein Mitbringsel.','omiyage o sagashite imasu'],
  ['この みせは いつも にぎやかです','Dieser Laden ist immer belebt.','kono mise wa itsumo nigiyaka desu'],
  ['ちいさな あめが ふっています','Es nieselt leicht.','chiisana ame ga futte imasu'],
  ['かさを かって おいて よかった','Gut, dass ich vorher einen Schirm gekauft habe.','kasa o katte oite yokatta'],
  ['もうすぐ ごじに なりますよ','Es ist gleich fünf Uhr.','mousugu goji ni narimasu yo'],
  ['ちょっと きゅうけい しませんか','Wollen wir eine kurze Pause machen?','chotto kyuukei shimasen ka'],
  ['ここからの けしきが きれいですね','Die Aussicht von hier ist schön, oder?','koko kara no keshiki ga kirei desu ne'],
  ['ちかくに やすい かふぇが ありますよ','In der Nähe gibt es ein günstiges Café.','chikaku ni yasui kafe ga arimasu yo'],
  ['いま むかって います','Ich bin gerade auf dem Weg.','ima mukatte imasu'],
  ['ごふん くらい おくれそうです','Ich komme wohl etwa fünf Minuten später.','gofun kurai okuresou desu'],
  ['おまたせ して ごめんなさい','Entschuldige, dass du warten musstest.','omatase shite gomennasai'],
  ['しゅうでんに まにあいそうですか','Schaffst du es noch zum letzten Zug?','shuuden ni maniaisou desu ka'],
  ['たくしーで かえった ほうが いいかも','Vielleicht ist es besser, mit dem Taxi heimzufahren.','takushii de kaetta hou ga ii kamo'],
  ['でんしゃが とまって いる みたいです','Der Zug scheint stehen geblieben zu sein.','densha ga tomatte iru mitai desu'],
  ['こいんろっかーが いっぱい でした','Die Schließfächer waren alle voll.','koin rokkaa ga ippai deshita'],
  ['にもつが おもくて あるきにくいです','Das Gepäck ist schwer und schlecht zu tragen.','nimotsu ga omokute arukinikui desu'],
  ['また この みせに きたいですね','Ich möchte bald wiederkommen.','mata kono mise ni kitai desu ne'],
  ['きょうは さそって くれて ありがとう','Danke, dass du mich heute eingeladen hast.','kyou wa sasotte kurete arigatou'],
  ['うちに ついたら れんらくしてね','Schreib mir, wenn du zu Hause bist!','uchi ni tsuitara renraku shite ne']
 ]],
 ['sent_opinions','💭','Alltagssätze: Gefühle & Meinungen','30 Sätze für Wünsche, Gründe & Pläne',[
  ['わたしは こーひーより おちゃが すきです','Ich mag Tee lieber als Kaffee.','watashi wa koohii yori ocha ga suki desu'],
  ['それは とても いい アイデアですね','Das ist eine sehr gute Idee!','sore wa totemo ii aidea desu ne'],
  ['ちょっと むずかしいと おもいます','Ich denke, das ist etwas schwierig.','chotto muzukashii to omoimasu'],
  ['きもちは よく わかります','Ich verstehe das Gefühl sehr gut.','kimochi wa yoku wakarimasu'],
  ['きょうは なんだか つかれました','Heute bin ich irgendwie müde.','kyou wa nandaka tsukaremashita'],
  ['ほんとうに うれしいです','Ich bin wirklich froh!','hontou ni ureshii desu'],
  ['いっしょに いかれなくて ざんねんです','Schade, dass ich nicht mitkommen kann.','issho ni ikarenakute zannen desu'],
  ['あしたの テストが しんぱいです','Ich mache mir Sorgen wegen des Tests morgen.','ashita no tesuto ga shinpai desu'],
  ['うまく いって ほっと しました','Zum Glück hat es geklappt, ich bin erleichtert.','umaku itte hotto shimashita'],
  ['そんな ことは ないですよ','Das stimmt doch gar nicht!','sonna koto wa nai desu yo'],
  ['じつは まだ きめて いません','Ehrlich gesagt habe ich mich noch nicht entschieden.','jitsu wa mada kimete imasen'],
  ['もうすこし かんがえて みても いいですか','Darf ich noch ein bisschen darüber nachdenken?','mou sukoshi kangaete mitemo ii desu ka'],
  ['らいげつから おんらいんで ならいます','Ab nächsten Monat lerne ich online.','raigetsu kara onrain de naraimasu'],
  ['にほんの はるに いって みたいです','Ich möchte im Frühling mal nach Japan reisen.','nihon no haru ni itte mitai desu'],
  ['むり しないで くださいね','Überanstreng dich bitte nicht!','muri shinaide kudasai ne'],
  ['できる だけ はやく やって みます','Ich versuche, es so schnell wie möglich zu machen.','dekiru dake hayaku yatte mimasu'],
  ['じかんが たつのが はやいですね','Die Zeit vergeht so schnell, oder?','jikan ga tatsu no ga hayai desu ne'],
  ['さいきん いそがしすぎて ひまが ありません','In letzter Zeit bin ich zu beschäftigt und habe keine Freizeit.','saikin isogashisugite hima ga arimasen'],
  ['もっと にほんごを はなす ように したいです','Ich möchte versuchen, mehr Japanisch zu sprechen.','motto nihongo o hanasu you ni shitai desu'],
  ['この うたを きくと げんきが でます','Wenn ich dieses Lied höre, bekomme ich gute Laune.','kono uta o kiku to genki ga demasu'],
  ['おなじ きもちで いられて よかったです','Schön, dass wir genauso empfinden.','onaji kimochi de irarete yokatta desu'],
  ['はじめて なので すこし きんちょうします','Weil es das erste Mal ist, bin ich etwas nervös.','hajimete nanode sukoshi kinchou shimasu'],
  ['れんしゅう したら きっと できますよ','Wenn du übst, schaffst du es bestimmt!','renshuu shitara kitto dekimasu yo'],
  ['きょうの けっかは わりと よかったです','Das Ergebnis heute war ziemlich gut.','kyou no kekka wa warito yokatta desu'],
  ['ちがう ほうほうも ためして みましょう','Lass uns auch mal eine andere Methode probieren.','chigau houhou mo tameshite mimashou'],
  ['きぶんを かえるために さんぽします','Für einen Tapetenwechsel gehe ich spazieren.','kibun o kaeru tame ni sanpo shimasu'],
  ['わすれない うちに めもして おきます','Bevor ich es vergesse, schreibe ich es mir auf.','wasureru uchi ni memo shite okimasu'],
  ['どちらでも かまいませんよ','Mir ist beides recht.','dochira demo kamaimasen yo'],
  ['それは きっと たのしみに なりますね','Darauf kann man sich bestimmt freuen!','sore wa kitto tanoshimi ni narimasu ne'],
  ['いろんな ことを けいけんしたいです','Ich möchte viele verschiedene Dinge erleben.','ironna koto o keiken shitai desu']
 ]],
 ['sent_work','💼','Alltagssätze: Arbeit, Chat & Probleme','30 Sätze für Termine, Rückfragen & Lösungen',[
  ['きょうの かいぎは なんじに おわりますか','Wann endet das Meeting heute?','kyou no kaigi wa nanji ni owarimasu ka'],
  ['しりょうは もう おくりましたか','Haben Sie die Unterlagen schon geschickt?','shiryou wa mou okurimashita ka'],
  ['すみません、もういちど かくにんしても いいですか','Entschuldigung, darf ich das noch einmal prüfen?','sumimasen, mou ichido kakunin shitemo ii desu ka'],
  ['あしたの ごぜんちゅうに へんじを します','Ich antworte morgen Vormittag.','ashita no gozenchuu ni henji o shimasu'],
  ['よていが かわったら れんらくします','Wenn sich der Plan ändert, melde ich mich.','yotei ga kawattara renraku shimasu'],
  ['すけじゅーるを ちょうせいできますか','Können wir den Zeitplan anpassen?','sukejuuru o chousei dekimasu ka'],
  ['いま ちょっと てが はなせません','Ich habe gerade keine Hand frei.','ima chotto te ga hanasemasen'],
  ['あとで でんわしなおします','Ich rufe später zurück.','atode denwa shinaoshimasu'],
  ['おてすうを おかけして すみません','Entschuldigung für die Umstände.','otesuu o okakeshite sumimasen'],
  ['てつだって くれて たすかりました','Danke für deine Hilfe, das hat sehr geholfen.','tetsudatte kurete tasukarimashita'],
  ['この ふぁいるが ひらけません','Diese Datei lässt sich nicht öffnen.','kono fairu ga hirakemasen'],
  ['ねっとが つながらなく なりました','Die Internetverbindung ist weg.','netto ga tsunagaranaku narimashita'],
  ['いちど さいきどう して みます','Ich starte es einmal neu.','ichido saikidou shite mimasu'],
  ['がめんが きゅうに とまりました','Der Bildschirm ist plötzlich eingefroren.','gamen ga kyuu ni tomarimashita'],
  ['ばっくあっぷを とって おいて よかったです','Gut, dass ich ein Backup gemacht habe.','bakkuappu o totte oite yokatta desu'],
  ['しめきりに まにあわない かも しれません','Ich schaffe die Frist vielleicht nicht.','shimekiri ni maniawanai kamo shiremasen'],
  ['なにか もんだいが あったら いつでも いってください','Sag jederzeit Bescheid, falls es ein Problem gibt.','nanika mondai ga attara itsudemo itte kudasai'],
  ['つぎの かいぎは らいしゅうの げつようびです','Das nächste Meeting ist nächsten Montag.','tsugi no kaigi wa raishuu no getsuyoubi desu'],
  ['おんらいんで さんか しても いいですか','Darf ich online teilnehmen?','onrain de sanka shitemo ii desu ka'],
  ['じゅんびが できたら おしえて ください','Sag Bescheid, wenn du bereit bist.','junbi ga dekitara oshiete kudasai'],
  ['まず だいじな ところから やりましょう','Fangen wir zuerst mit dem Wichtigen an.','mazu daiji na tokoro kara yarimashou'],
  ['まだ とちゅう なので すこし まって ください','Ich bin noch mittendrin, bitte warte kurz.','mada tochuu nanode sukoshi matte kudasai'],
  ['しごとが おわったら れんらくしますね','Ich melde mich, wenn ich fertig bin mit der Arbeit.','shigoto ga owattara renraku shimasu ne'],
  ['きょうは りもーとで はたらきます','Heute arbeite ich im Homeoffice.','kyou wa rimooto de hatarakimasu'],
  ['こまかい ところは あとで きめましょう','Die Details klären wir später.','komakai tokoro wa ato de kimemashou'],
  ['おくりなおして いただけますか','Könnten Sie es noch einmal schicken?','okurinaoshite itadakemasu ka'],
  ['りょうかいしました、ありがとう ございます','Verstanden, vielen Dank!','ryoukai shimashita, arigatou gozaimasu'],
  ['おつかれさまでした、きをつけて かえって ください','Schönen Feierabend und komm gut heim!','otsukaresama deshita, ki o tsukete kaette kudasai'],
  ['あしたも よろしく おねがいします','Auf gute Zusammenarbeit morgen!','ashita mo yoroshiku onegai shimasu'],
  ['しゅうまつは ゆっくり やすんで くださいね','Erhol dich gut am Wochenende!','shuumatsu wa yukkuri yasunde kudasai ne']
 ]]
];
for(const [id,icon,title,desc,items] of sentencePacks)units.push({id,icon,title,desc,items});
{const seenWords=new Set();for(const u of units){if(u.id==='hira'||u.id==='kata')continue;u.items=u.items.filter(x=>{if(seenWords.has(x[0]))return false;seenWords.add(x[0]);return true})}}
// Feste Wort-ID = Themen-ID + japanische Schreibweise.
function itemId(u,i){const item=u.items[i];return u.id==='customWords'&&typeof item[3]==='string'?'cw->'+item[3]:u.id+':'+item[0]}
function findItem(k){
 if(typeof k!=='string')return null;
 if(k.startsWith('cw->')){
  const customWords=Array.isArray(state.customWords)?state.customWords:[];
  const index=customWords.findIndex(w=>w&&w.id===k.slice(4));
  if(index<0)return null;
  let items=null;
  const unit={id:'customWords',icon:'✍️',title:L('Eigene Wörter','Custom words'),desc:'',get items(){if(!items)items=customWords.map(w=>[w.jp,w.de,w.rom||'',w.id]);return items}};
  return{unit,index};
 }
 const p=k.indexOf(':'),unit=units.find(u=>u.id===k.slice(0,p));if(!unit)return null;const index=unit.items.findIndex(x=>x[0]===k.slice(p+1));return index<0?null:{unit,index}
}
function vocabOverride(key){return(state.vocabOverrides&&state.vocabOverrides[key])||null}
function hasVocabOverride(key){const o=vocabOverride(key);return!!(o&&(o.de||o.en||o.rom))}
function isEn(){return state.uiLang==='en'}
function L(de,en){return isEn()&&en!=null?en:de}
function EN(){return window.NIHONGO_EN||{}}
function syncStaticChromeLang(){
 const en=isEn(),navLbl=(EN().nav)||{home:'Home',learn:'Learn',practice:'Practice',review:'Review',more:'More'};
 document.documentElement.lang=en?'en':'de';
 document.title=en?'Nihongo – Learn Japanese':'Nihongo – Japanisch lernen';
 const nav=document.querySelector('nav.nav');
 if(nav)nav.setAttribute('aria-label',en?'Main navigation':'Hauptnavigation');
 const skip=document.querySelector('.skip-link');if(skip)skip.textContent=en?'Skip to content':'Zum Inhalt springen';
 const sub=document.querySelector('header .sub');if(sub)sub.textContent=en?'Offline-First Japanese Learning':'Offline-First Japanisch lernen';
 const lt=$('#langToggle');if(lt){lt.textContent=en?'EN':'DE';lt.setAttribute('aria-label',en?'Switch language (EN/DE)':'Sprache wechseln (DE/EN)');lt.title=en?'Switch to German':'Auf Englisch umschalten'}
 const ot=$('#openTutorial');if(ot){ot.setAttribute('aria-label',en?'Open app tour':'App-Tour öffnen');ot.title=en?'App tour':'App-Tour'}
 const os=$('#openSearch');if(os){os.setAttribute('aria-label',en?'Open quick search':'Schnellsuche öffnen');os.title=en?'Quick search (/)':'Schnellsuche (/)'}
 const th=$('#theme');if(th)th.setAttribute('aria-label',en?'Toggle theme':'Design wechseln');
 const deNav={home:'Start',learn:'Lernen',practice:'Praxis',review:'Üben',more:'Mehr'};
 const ico={home:'🏠',learn:'📚',practice:'🗣️',review:'🔁',more:'⚙️'};
 document.querySelectorAll('nav.nav button[data-tab]').forEach(b=>{const t=b.dataset.tab;b.innerHTML=`<span class="ni">${ico[t]||''}</span>${en?(navLbl[t]||deNav[t]||t):(deNav[t]||t)}`});
}
function toggleUiLang(nextLang){
 state.uiLang=nextLang?(nextLang==='en'?'en':'de'):(isEn()?'de':'en');
 invalidateVocabCaches();save();
 if(session&&session.selected===null)session.options=null;
 if(lesson&&lesson.stage==='test'&&lesson.selected===null)lesson.options=null;
 syncStaticChromeLang();
 if($('#tutorialModal')){const sel=$('#tutSelect');openTutorial(sel?Number(sel.value):0)}
 render();
}
function unitTitle(u){const m=window.NIHONGO_EN_UNITS;return isEn()&&m&&m[u.id]?m[u.id][0]:u.title}
function unitDesc(u){const m=window.NIHONGO_EN_UNITS;return isEn()&&m&&m[u.id]?m[u.id][1]:u.desc}
function grammarEntry(i){const g=grammarNotes[i];if(!g)return['','','',''];const m=window.NIHONGO_EN_GRAMMAR;if(isEn()&&m&&m[i])return[m[i][0],m[i][1],g[2],m[i][2]];return g}
function scenarioEn(sc){const m=window.NIHONGO_EN_SCENARIOS;if(isEn()&&m&&m[sc.id])return m[sc.id];return null}
function dialogueEn(idx){const m=window.NIHONGO_EN_DIALOGUES;if(isEn()&&m&&m[idx])return m[idx];return null}
function storyEn(i){const m=window.NIHONGO_EN_STORIES;if(isEn()&&m&&m[i])return m[i];return null}
function writingEn(t){const m=window.NIHONGO_EN_WRITING;if(isEn()&&m&&m[t.id])return m[t.id];return null}
function listeningEn(t){const m=window.NIHONGO_EN_LISTENING;if(isEn()&&m&&m[t[0]])return m[t[0]];return null}
function wordMeaning(u,i){
 const k=itemId(u,i),o=vocabOverride(k);
 if(isEn()){
  if(o&&o.en)return o.en;
  const ev=window.NIHONGO_EN_VOCAB;
  if(ev&&ev[k])return ev[k];
  if(ev&&ev[u.items[i][0]])return ev[u.items[i][0]];
  if(typeof factByJp==='function'){const vf=factByJp(u.items[i][0]);if(vf&&vf[3])return vf[3]}
 }
 return(o&&o.de)||u.items[i][1];
}
function wordMeaningEn(u,i){const o=vocabOverride(itemId(u,i));return(o&&o.en)||''}
function wordRomaji(u,i){const o=vocabOverride(itemId(u,i));return(o&&o.rom)||u.items[i][2]}
function invalidateVocabCaches(){if(typeof _dictIdx!=='undefined')_dictIdx=null;if(typeof _parserIdx!=='undefined')_parserIdx=null;if(typeof _scbDict!=='undefined')_scbDict=null;if(typeof _ladWords!=='undefined')_ladWords=null}
function setVocabOverride(key,deVal,enVal,romVal){
 const p=findItem(key);if(!p)return;
 const it=p.unit.items[p.index];
 const de=String(deVal||'').trim().slice(0,200),en=String(enVal||'').trim().slice(0,200),rom=String(romVal||'').trim().slice(0,120);
 state.vocabOverrides=state.vocabOverrides||{};
 const o={};
 if(de&&de!==it[1])o.de=de;
 if(en)o.en=en;
 if(rom&&rom!==(it[2]||''))o.rom=rom;
 if(o.de||o.en||o.rom){o.updatedAt=new Date().toISOString();state.vocabOverrides[key]=o}
 else delete state.vocabOverrides[key];
 invalidateVocabCaches();save();
}
function deleteVocabOverride(key){
 if(state.vocabOverrides&&state.vocabOverrides[key]){delete state.vocabOverrides[key];invalidateVocabCaches();save()}
}
function openVocabEditModal(key,onSaved){
 const p=findItem(key);if(!p)return;
 const old=$('#vocabEditModal');if(old)closeManagedModal(old,false);
 const u=p.unit,idx=p.index,it=u.items[idx],lvl=wordLevel(u,idx),ov=vocabOverride(key);
 const wrap=document.createElement('div');
 wrap.id='vocabEditModal';wrap.className='tut-bg';
 wrap.setAttribute('role','dialog');wrap.setAttribute('aria-modal','true');wrap.setAttribute('aria-labelledby','veTitle');
 const enDefault=(window.NIHONGO_EN_VOCAB&&(window.NIHONGO_EN_VOCAB[key]||window.NIHONGO_EN_VOCAB[it[0]]))||'';
 wrap.innerHTML=`<div class="tut-card" style="max-width:440px"><div class="row" style="gap:8px;align-items:center"><span id="veTitle" class="pill" style="background:var(--accent-soft);color:var(--accent)">${L('✏️ Übersetzung korrigieren','✏️ Edit translation')}</span><button id="veClose" type="button" class="btn secondary" style="min-height:36px;padding:6px 11px" aria-label="${L('Schließen','Close')}">✕</button></div><div class="feedback" style="margin:10px 0;text-align:center"><div lang="ja" style="font-size:26px;font-weight:800">${esc(it[0])}</div><small class="muted">${u.icon} ${esc(unitTitle(u))} · ${esc(levelWithJlpt(lvl))}</small><div class="muted" style="font-size:12px;margin-top:4px">${L('Original:','Original:')} <b>${esc(it[1])}</b>${it[2]?` · ${esc(it[2])}`:''}</div></div><label style="display:block;margin:8px 0">${L('Deutsch (Bedeutung)','German (meaning)')}<br><input id="veDe" type="text" value="${esc((ov&&ov.de)||it[1])}" maxlength="200" style="width:100%;box-sizing:border-box;margin-top:4px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface);color:inherit"></label><label style="display:block;margin:8px 0">${L('Englisch (optional)','English (optional)')}<br><input id="veEn" type="text" value="${esc(wordMeaningEn(u,idx))}" maxlength="200" placeholder="${esc(enDefault||'English meaning…')}" style="width:100%;box-sizing:border-box;margin-top:4px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface);color:inherit"></label><label style="display:block;margin:8px 0">Romaji (optional)<br><input id="veRom" type="text" value="${esc(wordRomaji(u,idx))}" maxlength="120" style="width:100%;box-sizing:border-box;margin-top:4px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface);color:inherit"></label><div style="display:flex;flex-direction:column;gap:8px;margin-top:14px"><button id="veSave" type="button" class="btn wide">${L('💾 Speichern','💾 Save')}</button>${ov?`<button id="veReset" type="button" class="btn danger wide">${L('♻️ Auf Original zurücksetzen','♻️ Reset to original')}</button>`:''}<button id="veCancel" type="button" class="btn secondary wide">${L('Abbrechen','Cancel')}</button></div></div>`;
 const close=()=>closeManagedModal(wrap);
 wrap.addEventListener('click',e=>{if(e.target===wrap)close()});
 wrap.querySelector('#veClose').onclick=close;
 wrap.querySelector('#veCancel').onclick=close;
 wrap.querySelector('#veSave').onclick=()=>{
  setVocabOverride(key,wrap.querySelector('#veDe').value,wrap.querySelector('#veEn').value,wrap.querySelector('#veRom').value);
  close();
  if(typeof onSaved==='function')onSaved();else render();
 };
 if(wrap.querySelector('#veReset'))wrap.querySelector('#veReset').onclick=()=>{
  deleteVocabOverride(key);
  close();
  if(typeof onSaved==='function')onSaved();else render();
 };
 document.body.appendChild(wrap);
 bindModalA11y(wrap,{initialFocus:'#veDe',onClose:close});
 setTimeout(()=>{const inp=wrap.querySelector('#veDe');if(inp){try{inp.select()}catch{}}},25);
}
let ovQuery='';
function renderOverrides(){
 const all=Object.entries(state.vocabOverrides||{}).map(([key,ov])=>{const p=findItem(key);if(!p||!ov||typeof ov!=='object')return null;return{key,ov,u:p.unit,i:p.index,it:p.unit.items[p.index],lvl:wordLevel(p.unit,p.index)}}).filter(Boolean);
 const q=ovQuery.trim().toLowerCase();
 const shown=all.filter(x=>!q||(x.it[0]+' '+x.it[1]+' '+(x.it[2]||'')+' '+(x.ov.de||'')+' '+(x.ov.en||'')+' '+(x.ov.rom||'')+' '+x.u.title).toLowerCase().includes(q));
 view.innerHTML=`${subBackBtn('more','Mehr')}<section class="card hero"><span class="pill">${L('✏️ Korrekturen','✏️ Edits')}</span><h2 style="margin-top:10px">${L('Korrigierte Übersetzungen','Edited Translations')}</h2><p class="muted">${L('Deine eigenen Anpassungen überschreiben die Standard-Übersetzungen überall in der App (Quiz, Karteikarten, Wörterbuch, Mini-Games &amp; Backup).','Your custom edits override the default translations everywhere in the app (quiz, flashcards, dictionary, mini-games &amp; backup).')}</p></section><section class="card"><div class="row" style="margin-bottom:8px"><b>${all.length} ${isEn()?`edit${all.length===1?'':'s'}`:`Anpassung${all.length===1?'':'en'}`}</b>${all.length?`<button id="ovResetAll" type="button" class="btn danger" style="min-height:36px;padding:6px 12px;font-size:13px">${L('🗑️ Alle zurücksetzen','🗑️ Reset all')}</button>`:''}</div>${all.length?`<input id="ovSearch" type="search" value="${esc(ovQuery)}" placeholder="${L('Korrekturen durchsuchen…','Search edits…')}" aria-label="${L('Korrekturen durchsuchen','Search edits')}" style="width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid var(--border);border-radius:12px;background:var(--surface);color:inherit;margin:4px 0 10px">`:''}${shown.length?shown.map((x,n)=>`<div class="feedback" style="margin:8px 0;padding:12px"><div class="row" style="gap:8px;align-items:flex-start"><div style="flex:1;min-width:140px"><b lang="ja" style="font-size:18px">${esc(x.it[0])}</b> <span class="pill" style="font-size:11px;padding:2px 7px">${esc(x.lvl)}</span><small class="muted" style="display:block;margin-top:2px">${x.u.icon} ${esc(unitTitle(x.u))}</small><div style="margin-top:6px;font-size:13px"><span class="muted">${L('Original:','Original:')}</span> <s>${esc(x.it[1])}</s>${x.ov.rom&&x.it[2]?` <small class="muted">(${esc(x.it[2])})</small>`:''}</div><div style="font-size:14px;margin-top:2px"><span class="muted">${L('Korrigiert:','Edited:')}</span> <b>${esc(x.ov.de||x.it[1])}</b>${x.ov.en?`<br><small class="muted">EN: ${esc(x.ov.en)}</small>`:''}${x.ov.rom?`<br><small class="muted">Romaji: ${esc(x.ov.rom)}</small>`:''}</div></div><div style="display:flex;flex-direction:column;gap:6px;flex:0 0 auto"><button type="button" class="btn secondary" style="padding:6px 10px;min-height:36px" data-ov-say="${n}" aria-label="${L('Aussprechen','Speak')}">🔊</button><button type="button" class="btn secondary" style="padding:6px 10px;min-height:36px" data-ov-edit="${n}" aria-label="${L('Korrektur ändern','Edit correction')}">✏️</button><button type="button" class="btn danger" style="padding:6px 10px;min-height:36px" data-ov-del="${n}" aria-label="${L('Auf Original zurücksetzen','Reset to original')}">🗑️</button></div></div></div>`).join(''):all.length?`<p class="muted empty">${L('Keine passenden Korrekturen gefunden.','No matching edits found.')}</p>`:`<p class="muted empty">${L('Noch keine Übersetzungen korrigiert. Tippe im Wörterbuch, Quiz, bei Karteikarten oder in einer Lektion auf <b>✏️</b>, um ein Wort anzupassen.','No translations edited yet. Tap <b>✏️</b> in the dictionary, quiz, flashcards, or a lesson to customize a word.')}</p><button id="ovGoDict" type="button" class="btn secondary wide">${L('🔎 Im Wörterbuch nachschlagen','🔎 Look up in dictionary')}</button>`}</section>`;
 view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{tab=b.dataset.hubBack;render()});
 if($('#ovGoDict'))$('#ovGoDict').onclick=()=>{tab='dict';render()};
 if($('#ovSearch'))$('#ovSearch').oninput=e=>{ovQuery=e.target.value;const pos=e.target.selectionStart;renderOverrides();const ni=$('#ovSearch');if(ni){ni.focus();try{ni.setSelectionRange(pos,pos)}catch{}}};
 if($('#ovResetAll'))$('#ovResetAll').onclick=()=>{if(confirm(L('Wirklich alle korrigierten Übersetzungen auf das Original zurücksetzen?','Really reset all edited translations back to the original?'))){state.vocabOverrides={};invalidateVocabCaches();save();renderOverrides()}};
 view.querySelectorAll('[data-ov-say]').forEach(b=>b.onclick=()=>speakJapanese(shown[Number(b.dataset.ovSay)].it[0]));
 view.querySelectorAll('[data-ov-edit]').forEach(b=>b.onclick=()=>openVocabEditModal(shown[Number(b.dataset.ovEdit)].key,()=>renderOverrides()));
 view.querySelectorAll('[data-ov-del]').forEach(b=>b.onclick=()=>{deleteVocabOverride(shown[Number(b.dataset.ovDel)].key);renderOverrides()});
}
// Kanji-Zusatzhilfe für B1. Schreibweise: {Kanji|Lesung}. Die Kana-Fassung bleibt der Haupttext.
const kanjiLines=`{先月|せんげつ} {新|あたら}しい {町|まち}に {引|ひ}っ{越|こ}しました。{初|はじ}めは {道|みち}が {分|わ}からなくて {困|こま}りました。でも {隣|となり}の {人|ひと}が {親切|しんせつ}に {教|おし}えてくれたので、{今|いま}は {安心|あんしん}して {暮|く}らしています。
{日本語|にほんご}を {勉強|べんきょう}するとき、{言葉|ことば}を {覚|おぼ}えるだけでは {足|た}りません。{毎日|まいにち} {少|すこ}しでも {話|はな}したり、{聞|き}いたり することが {大切|たいせつ}だと {思|おも}います。{間違|まちが}えても {続|つづ}ける つもりです。
この {町|まち}では {車|くるま}を {使|つか}う {人|ひと}が {多|おお}いです。しかし、{電車|でんしゃ}や {自転車|じてんしゃ}を {使|つか}えば、{交通|こうつう}の {問題|もんだい}が {少|すこ}し {減|へ}るかもしれません。わたしは できるだけ {歩|ある}くように しています。
この {仕事|しごと}は いつまでに できますか。
{明日|あした}までに できると {思|おも}います。
なにか {問題|もんだい}が ありますか。
{時間|じかん}が {足|た}りないかもしれません。
どうしたら いいと {思|おも}いますか。
まず {優先順位|ゆうせんじゅんい}を {決|き}めましょう。
{家|いえ}で {働|はたら}くことを どう {思|おも}いますか。
{時間|じかん}を {節約|せつやく}できると {思|おも}います。
でも、{問題|もんだい}も ありますよね。
はい、{人|ひと}と {話|はな}す {機会|きかい}が {減|へ}ります。
どうすれば いいでしょうか。
ときどき みんなで {会|あ}うと いいでしょう。
{電車|でんしゃ}が {遅|おく}れています。
{他|ほか}の {行|い}き{方|かた}を {調|しら}べましょう。
たくしーを {使|つか}うのは どうですか。
それは {高|たか}すぎるかもしれません。
では、{少|すこ}し {待|ま}ちましょう。`.split('\n');
const kanjiMap=new Map(kanjiLines.map(l=>[l.replace(/\{[^|]+\|([^}]+)\}/g,'$1'),l]));
let _b1KanjiRe=null;
function kanjiHelp(text,level='B1-Ziel'){let l='';if(level==='B2-Ziel'){const map={...B2_KANJI,'ひとの せいかく':'{人|ひと}の {性格|せいかく}'};for(const k of ['し','こめ','いも','まめ','むぎ','ぎゃく','こうり','こうせい','こうてい','たいしょう','でんき','ゆえん','こい','とうき','むこう','わじ','こうそ','けいじ','みんじ','そがい','かしつ','しっこう','きそ','ちか','こうじ','かいそう','せこう','せりふ'])delete map[k];const converted=text.replace(new RegExp(Object.keys(map).filter(Boolean).sort((a,b)=>b.length-a.length).join('|'),'g'),k=>map[k]);if(converted!==text)l=converted}else if(state.kanjiHelp){l=kanjiMap.get(text)||'';if(!l){if(!_b1KanjiRe){const ks=Object.keys(B1_KANJI).filter(k=>k.length>=3).sort((a,b)=>b.length-a.length);_b1KanjiRe=ks.length?new RegExp(ks.join('|'),'g'):null}if(_b1KanjiRe){const conv=text.replace(_b1KanjiRe,k=>B1_KANJI[k]);if(conv!==text)l=conv}}}return l?`<div class="feedback" lang="ja" style="font-size:19px;line-height:2.2"><small>${L('Mit Kanji','With Kanji')}</small><br>${esc(l).replace(/\{([^|]+)\|([^}]+)\}/g,'<ruby>$1<rt>$2</rt></ruby>')}</div>`:''}
// Beispielsätze: Themen-ID, dann je Zeile Wort|Satz|Übersetzung.
const EXAMPLE_TEXT={words:`ねこ|ねこが います。|Da ist eine Katze.
いぬ|いぬは かわいいです。|Der Hund ist süß.
みず|みずを ください。|Wasser, bitte.
おちゃ|おちゃを のみます。|Ich trinke Tee.
ほん|ほんを よみます。|Ich lese ein Buch.
やま|やまは たかいです。|Der Berg ist hoch.
そら|そらは あおいです。|Der Himmel ist blau.
ともだち|ともだちと あそびます。|Ich spiele mit Freunden.
ありがとう|てつだってくれて ありがとう。|Danke, dass du mir geholfen hast.
はい|はい、そうです。|Ja, so ist es.
いいえ|いいえ、ちがいます。|Nein, das stimmt nicht.
おはよう|せんせい、おはようございます。|Guten Morgen! (höflich, zur Lehrkraft)
りんご|りんごを たべます。|Ich esse einen Apfel.
みかん|この みかんは あまいです。|Diese Mandarine ist süß.
ごはん|ごはんを つくります。|Ich mache Essen.
さかな|さかなが すきです。|Ich mag Fisch.
にく|にくは たべません。|Ich esse kein Fleisch.
たまご|たまごを ふたつ ください。|Zwei Eier, bitte.
やさい|まいにち やさいを たべます。|Ich esse jeden Tag Gemüse.
くだもの|くだものを かいます。|Ich kaufe Obst.
ぎゅうにゅう|あさ ぎゅうにゅうを のみます。|Morgens trinke ich Milch.
くるま|くるまで いきます。|Ich fahre mit dem Auto.
でんしゃ|でんしゃに のります。|Ich steige in den Zug.
えき|えきは ちかいです。|Der Bahnhof ist nah.
いえ|いえに かえります。|Ich gehe nach Hause.
へや|わたしの へやは ちいさいです。|Mein Zimmer ist klein.
がっこう|がっこうへ いきます。|Ich gehe zur Schule.
せんせい|せんせいに ききます。|Ich frage die Lehrkraft.
がくせい|あには がくせいです。|Mein älterer Bruder studiert.
かぞく|かぞくは よにんです。|Wir sind eine vierköpfige Familie.
はは|ははは りょうりが じょうずです。|Meine Mutter kocht gut.
ちち|ちちは かいしゃに います。|Mein Vater ist in der Firma.
あに|あには おおさかに います。|Mein älterer Bruder ist in Osaka.
あね|あねは うたが すきです。|Meine ältere Schwester mag Lieder.
おとうと|おとうとは ごさいです。|Mein jüngerer Bruder ist fünf.
いもうと|いもうとと あそびます。|Ich spiele mit meiner jüngeren Schwester.
あさ|あさ ろくじに おきます。|Ich stehe morgens um sechs auf.
ひる|ひるに うどんを たべます。|Mittags esse ich Udon.
よる|よる ほんを よみます。|Abends lese ich ein Buch.
きょう|きょうは あついです。|Heute ist es heiß.
あした|あした また きます。|Morgen komme ich wieder.
きのう|きのうは あめでした。|Gestern hat es geregnet.
いま|いま なんじですか。|Wie spät ist es jetzt?
とけい|あたらしい とけいを かいました。|Ich habe eine neue Uhr gekauft.
あか|わたしは あかが すきです。|Ich mag Rot.
あお|しんごうは あおです。|Die Ampel ist grün (japanisch: „ao“).
しろ|しろの しゃつを きます。|Ich ziehe ein weißes Hemd an.
くろ|かばんの いろは くろです。|Die Farbe der Tasche ist Schwarz.
おおきい|ぞうは おおきいです。|Elefanten sind groß.
ちいさい|この ねこは ちいさいです。|Diese Katze ist klein.
あたらしい|あたらしい くつです。|Das sind neue Schuhe.
ふるい|この いえは ふるいです。|Dieses Haus ist alt.
たかい|この ほんは たかいです。|Dieses Buch ist teuer.
やすい|この みせは やすいです。|Dieser Laden ist günstig.
あつい|なつは あついです。|Im Sommer ist es heiß.
さむい|ふゆは さむいです。|Im Winter ist es kalt.
おいしい|この すしは おいしいです。|Dieses Sushi ist lecker.
はやい|しんかんせんは はやいです。|Der Shinkansen ist schnell.
おそい|この ばすは おそいです。|Dieser Bus ist langsam.
たべる|ぱんを たべます。|Ich esse Brot.
のむ|こーひーを のみます。|Ich trinke Kaffee.
みる|えいがを みます。|Ich sehe einen Film.
きく|おんがくを ききます。|Ich höre Musik.
よむ|しんぶんを よみます。|Ich lese Zeitung.
かく|てがみを かきます。|Ich schreibe einen Brief.
はなす|にほんごで はなします。|Ich spreche auf Japanisch.
いく|こうえんへ いきます。|Ich gehe in den Park.
くる|ともだちが きます。|Ein Freund kommt.
かえる|ごじに かえります。|Ich gehe um fünf Uhr zurück.
ねる|じゅういちじに ねます。|Ich gehe um elf schlafen.
おきる|まいあさ しちじに おきます。|Ich stehe jeden Morgen um sieben auf.
かう|きっぷを かいます。|Ich kaufe eine Fahrkarte.
あるく|えきまで あるきます。|Ich gehe zu Fuß zum Bahnhof.
はしる|こうえんで はしります。|Ich renne im Park.
あそぶ|こどもが そとで あそびます。|Die Kinder spielen draußen.
べんきょうする|まいにち にほんごを べんきょうします。|Ich lerne jeden Tag Japanisch.
しごと|しごとは くじからです。|Die Arbeit beginnt um neun.
やすみ|あしたは やすみです。|Morgen habe ich frei.
てんき|きょうは いい てんきです。|Heute ist schönes Wetter.
あめ|あめが ふります。|Es regnet.
ゆき|ゆきが ふっています。|Es schneit gerade.
かぜ|かぜが つよいです。|Der Wind ist stark.
はな|きれいな はなですね。|Was für eine schöne Blume.
き|おおきい きが あります。|Da steht ein großer Baum.
うみ|なつに うみへ いきます。|Im Sommer fahre ich ans Meer.
かわ|かわで およぎます。|Ich schwimme im Fluss.
みち|この みちを まっすぐ いきます。|Gehen Sie diese Straße geradeaus.
まち|この まちは しずかです。|Diese Stadt ist ruhig.
みせ|あの みせに はいります。|Ich gehe in den Laden dort.
あたま|あたまが いたいです。|Ich habe Kopfschmerzen.
め|めが おおきいです。|Die Augen sind groß.
みみ|うさぎの みみは ながいです。|Hasen haben lange Ohren.
て|てを あらいます。|Ich wasche mir die Hände.
あし|あしが いたいです。|Mein Bein tut weh.
なまえ|なまえを かいてください。|Bitte schreib deinen Namen.
ことば|この ことばは むずかしいです。|Dieses Wort ist schwierig.
にほん|にほんへ いきたいです。|Ich möchte nach Japan reisen.
にほんご|にほんごは おもしろいです。|Japanisch ist interessant.
えいご|えいごが すこし わかります。|Ich verstehe ein wenig Englisch.
ひと|あの ひとは だれですか。|Wer ist die Person dort?
こども|こどもが ふたり います。|Ich habe zwei Kinder.
おかね|おかねが ありません。|Ich habe kein Geld.
かばん|かばんの なかに ほんが あります。|In der Tasche ist ein Buch.
くつ|くつを ぬいでください。|Bitte zieh die Schuhe aus.
ふく|ふくを せんたくします。|Ich wasche Kleidung.
かさ|かさを わすれました。|Ich habe den Schirm vergessen.
でんわ|ともだちに でんわを します。|Ich rufe einen Freund an.
しゃしん|しゃしんを とります。|Ich mache ein Foto.
おんがく|おんがくが だいすきです。|Ich liebe Musik.
えいが|この えいがは ながいです。|Dieser Film ist lang.
ゆうがた|ゆうがたに いえへ かえります。|Am frühen Abend gehe ich nach Hause.
まいにち|まいにち にほんごを べんきょうします。|Ich lerne jeden Tag Japanisch.
まいあさ|まいあさ みずを のみます。|Jeden Morgen trinke ich Wasser.
まいばん|まいばん ほんを よみます。|Jeden Abend lese ich ein Buch.
あさって|あさって ともだちに あいます。|Übermorgen treffe ich einen Freund.
おととい|おととい えいがを みました。|Vorgestern habe ich einen Film gesehen.
ひるやすみ|ひるやすみに ごはんを たべます。|In der Mittagspause esse ich.
おやつ|こどもは おやつを たべます。|Das Kind isst einen Snack.
ちかく|えきの ちかくに すんでいます。|Ich wohne in der Nähe des Bahnhofs.
となり|となりに ともだちが います。|Neben mir ist ein Freund.
まえ|いえの まえに くるまが あります。|Vor dem Haus steht ein Auto.
うしろ|いすの うしろに かばんが あります。|Hinter dem Stuhl steht eine Tasche.
うえ|つくえの うえに ほんが あります。|Auf dem Tisch liegt ein Buch.
した|つくえの したに ねこが います。|Unter dem Tisch ist eine Katze.
なか|かばんの なかに さいふが あります。|In der Tasche ist eine Geldbörse.
そと|そとで ともだちと あそびます。|Draußen spiele ich mit Freunden.
つぎ|つぎの でんしゃに のります。|Ich nehme den nächsten Zug.
さいしょ|さいしょに なまえを かきます。|Zuerst schreibe ich meinen Namen.
さいご|さいごに おちゃを のみます。|Zum Schluss trinke ich Tee.
ひるごろ|ひるごろ がっこうへ いきます。|Gegen Mittag gehe ich zur Schule.
よるごろ|よるごろ いえに かえります。|Gegen Abend gehe ich nach Hause.
しずか|この へやは しずかです。|Dieses Zimmer ist ruhig.
たいせつ|かぞくは たいせつです。|Die Familie ist wichtig.
あかるい|この へやは あかるいです。|Dieses Zimmer ist hell.
くらい|そとは もう くらいです。|Draußen ist es schon dunkel.
はこ|この はこに ほんを いれます。|Ich lege das Buch in diese Schachtel.
しんぶん|あさ、しんぶんを よみます。|Morgens lese ich die Zeitung.
ざっし|ざっしを かいました。|Ich habe eine Zeitschrift gekauft.
かみぶくろ|かみぶくろを ください。|Eine Papiertüte, bitte.
えんぴつ|えんぴつで なまえを かきます。|Ich schreibe meinen Namen mit Bleistift.
けしごむ|けしごむを つかいます。|Ich benutze einen Radiergummi.
のーと|のーとに ことばを かきます。|Ich schreibe Wörter in mein Heft.
はさみ|はさみで かみを きります。|Ich schneide Papier mit der Schere.
じょうぎ|じょうぎで せんを ひきます。|Ich ziehe mit dem Lineal eine Linie.
いろえんぴつ|いろえんぴつで はなを かきます。|Ich zeichne eine Blume mit Buntstiften.
といれ|といれは あそこです。|Die Toilette ist dort drüben.
せんめんじょ|せんめんじょで かおを あらいます。|Ich wasche mein Gesicht im Waschraum.
すりっぱ|すりっぱを はきます。|Ich ziehe Hausschuhe an.
くし|くしで かみを とかします。|Ich kämme meine Haare.
かがみ|かがみを みます。|Ich sehe in den Spiegel.
かぎ|かぎを かばんに いれます。|Ich stecke den Schlüssel in die Tasche.
まど|まどを あけます。|Ich öffne das Fenster.
いす|いすに すわります。|Ich setze mich auf den Stuhl.
でんき|へやの でんきを つけます。|Ich schalte das Licht im Zimmer an.
でんとう|でんとうを けしてください。|Bitte schalte die Lampe aus.
いりぐち|いりぐちは こちらです。|Der Eingang ist hier.
でぐち|でぐちは あそこです。|Der Ausgang ist dort drüben.
くつべら|くつべらを つかいます。|Ich benutze einen Schuhlöffel.
せっけん|せっけんで てを あらいます。|Ich wasche meine Hände mit Seife.
ぞうきん|ぞうきんで つくえを ふきます。|Ich wische den Tisch mit einem Putztuch.
てぬぐい|てぬぐいで てを ふきます。|Ich trockne meine Hände mit einem Handtuch.
ふくろ|ふくろに りんごを いれます。|Ich lege Äpfel in den Beutel.
たおる|たおるを つかいます。|Ich benutze ein Handtuch.
こうちゃ|こうちゃを のみます。|Ich trinke schwarzen Tee.
こめ|こめを あらいます。|Ich wasche den Reis.
としょかん|としょかんで ほんを よみます。|Ich lese ein Buch in der Bibliothek.
ぎんこう|ぎんこうへ いきます。|Ich gehe zur Bank.
ゆうびんきょく|ゆうびんきょくで きってを かいます。|Ich kaufe Briefmarken bei der Post.`,
numbers:`いち|いちから はじめます。|Wir fangen bei eins an.
に|こたえは にです。|Die Antwort ist zwei.
さん|さんばんの ばすです。|Es ist Bus Nummer drei.
よん|よんかいに すんでいます。|Ich wohne im dritten Stock (japanisch: 4. Etage).
ご|ごふん まってください。|Bitte warte fünf Minuten.
ろく|さいころは ろくです。|Der Würfel zeigt eine Sechs.
なな|ななかいへ いきます。|Ich fahre in den sechsten Stock (japanisch: 7. Etage).
はち|はちばんの へやです。|Es ist Zimmer Nummer acht.
きゅう|きゅうにんで あそびます。|Wir spielen zu neunt.
じゅう|じゅうまで かぞえます。|Ich zähle bis zehn.
じゅういち|じゅういちにん います。|Es sind elf Personen.
じゅうに|たまごが じゅうに あります。|Es sind zwölf Eier da.
にじゅう|いもうとは にじゅっさいです。|Meine jüngere Schwester ist zwanzig.
さんじゅう|さんじゅっぷん かかります。|Es dauert dreißig Minuten.
ひゃく|ひゃくえんです。|Das kostet hundert Yen.
せん|せんえんを はらいます。|Ich bezahle tausend Yen.
いちじ|いちじに あいましょう。|Treffen wir uns um eins.
にじ|いま にじです。|Es ist jetzt zwei Uhr.
さんじ|さんじに おちゃを のみます。|Um drei trinke ich Tee.
よじ|よじに かえります。|Um vier gehe ich zurück.
ごじ|ごじに しごとが おわります。|Um fünf endet die Arbeit.
ろくじ|ろくじに おきます。|Ich stehe um sechs auf.
しちじ|しちじに あさごはんを たべます。|Um sieben frühstücke ich.
はちじ|はちじに いえを でます。|Um acht gehe ich aus dem Haus.
くじ|みせは くじに あきます。|Der Laden öffnet um neun.
じゅうじ|じゅうじに ねます。|Um zehn gehe ich schlafen.
いちがつ|いちがつは さむいです。|Im Januar ist es kalt.
にがつ|たんじょうびは にがつです。|Mein Geburtstag ist im Februar.
さんがつ|さんがつに そつぎょうします。|Im März mache ich meinen Abschluss.
しがつ|しがつに さくらが さきます。|Im April blühen die Kirschbäume.
ごがつ|ごがつは あたたかいです。|Im Mai ist es warm.
ろくがつ|ろくがつは あめが おおいです。|Im Juni regnet es viel.
しちがつ|しちがつに まつりが あります。|Im Juli gibt es ein Fest.
はちがつ|はちがつは とても あついです。|Im August ist es sehr heiß.
くがつ|くがつに がっこうが はじまります。|Im September beginnt die Schule.
じゅうがつ|じゅうがつに りょこうします。|Im Oktober verreise ich.
じゅういちがつ|じゅういちがつは すずしいです。|Im November ist es kühl.
じゅうにがつ|じゅうにがつに ゆきが ふります。|Im Dezember schneit es.`,
travel:`ひこうき|ひこうきで にほんへ いきます。|Ich fliege nach Japan.
くうこう|くうこうまで でんしゃで いきます。|Ich fahre mit dem Zug zum Flughafen.
ちかてつ|ちかてつは べんりです。|Die U-Bahn ist praktisch.
じてんしゃ|じてんしゃで がっこうへ いきます。|Ich fahre mit dem Rad zur Schule.
きっぷ|きっぷは どこで かいますか。|Wo kauft man die Fahrkarte?
ちず|ちずを みせてください。|Bitte zeig mir die Karte.
みぎ|つぎを みぎに まがってください。|Bitte biegen Sie als Nächstes rechts ab.
ひだり|ぎんこうは ひだりに あります。|Die Bank ist links.
まっすぐ|まっすぐ いってください。|Bitte gehen Sie geradeaus.
ここ|ここに すわります。|Ich setze mich hierher.
そこ|そこに かぎが あります。|Da bei dir liegt der Schlüssel.
あそこ|あそこは えきです。|Das da drüben ist der Bahnhof.
どこ|といれは どこですか。|Wo ist die Toilette?
ちかい|みせは ここから ちかいです。|Der Laden ist nah von hier.
とおい|がっこうは とおいです。|Die Schule ist weit weg.
はやく|はやく おきます。|Ich stehe früh auf.
ゆっくり|ゆっくり あるきます。|Ich gehe langsam.
のる|ばすに のります。|Ich steige in den Bus.
りょこう|りょこうが すきです。|Ich reise gern.
ほてる|ほてるは えきの まえです。|Das Hotel ist vor dem Bahnhof.`,
food:`あさごはん|あさごはんに ぱんを たべます。|Zum Frühstück esse ich Brot.
ひるごはん|ひるごはんは なんですか。|Was gibt es zu Mittag?
ばんごはん|ばんごはんを つくります。|Ich koche das Abendessen.
りょうり|にほんの りょうりが すきです。|Ich mag japanisches Essen.
すし|すしを たべたいです。|Ich möchte Sushi essen.
らーめん|らーめんは あついです。|Die Ramen sind heiß.
うどん|うどんを ひとつ ください。|Einmal Udon, bitte.
そば|ひるは そばに します。|Mittags nehme ich Soba.
みそしる|まいあさ みそしるを のみます。|Jeden Morgen esse ich Misosuppe.
とうふ|とうふは からだに いいです。|Tofu ist gesund.
とりにく|とりにくを やきます。|Ich brate Hühnerfleisch.
ぶたにく|ぶたにくの りょうりです。|Das ist ein Gericht mit Schweinefleisch.
ぎゅうにく|ぎゅうにくは たかいです。|Rindfleisch ist teuer.
しお|しおを すこし いれます。|Ich gebe etwas Salz dazu.
さとう|こーひーに さとうを いれます。|Ich tue Zucker in den Kaffee.
しょうゆ|しょうゆを とってください。|Reich mir bitte die Sojasoße.
からい|この かれーは からいです。|Dieses Curry ist scharf.
あまい|けーきは あまいです。|Kuchen ist süß.
すっぱい|れもんは すっぱいです。|Zitronen sind sauer.
にがい|この おちゃは にがいです。|Dieser Tee ist bitter.
おなか|おなかが いたいです。|Ich habe Bauchschmerzen.
おなかが すきました|おなかが すきましたね。なにか たべましょう。|Ich habe Hunger. Lass uns etwas essen.
のどが かわきました|のどが かわきました。みずを ください。|Ich habe Durst. Wasser, bitte.
おいしいです|この らーめんは おいしいです。|Diese Ramen schmecken gut.
おかいけい おねがいします|すみません、おかいけい おねがいします。|Entschuldigung, die Rechnung bitte.
もも|ももを ひとつ ください。|Einen Pfirsich, bitte.
なし|なしを たべます。|Ich esse eine Birne.
ぶどう|ぶどうが あまいです。|Die Trauben sind süß.
いちご|いちごが すきです。|Ich mag Erdbeeren.
すいか|すいかを たべましょう。|Lass uns Wassermelone essen.
れもん|れもんを みずに いれます。|Ich gebe Zitrone ins Wasser.
ばなな|あさごはんに ばななを たべます。|Zum Frühstück esse ich eine Banane.
ぱん|ぱんと たまごを たべます。|Ich esse Brot und Ei.
ちーず|ちーずを すこし ください。|Etwas Käse, bitte.
こーひー|あさ こーひーを のみます。|Morgens trinke ich Kaffee.
にんじん|にんじんを きります。|Ich schneide eine Karotte.
きゅうり|きゅうりを ふたつ かいました。|Ich habe zwei Gurken gekauft.
とまと|とまとを たべます。|Ich esse eine Tomate.
おにぎり|おにぎりを ふたつ かいました。|Ich habe zwei Reisbällchen gekauft.
やきそば|ひるごはんに やきそばを たべます。|Zum Mittagessen esse ich gebratene Nudeln.`,
daily:`あらう|てを あらいます。|Ich wasche mir die Hände.
りょうりする|まいばん りょうりします。|Ich koche jeden Abend.
はたらく|ちちは ぎんこうで はたらいています。|Mein Vater arbeitet bei einer Bank.
やすむ|すこし やすみましょう。|Ruhen wir uns kurz aus.
あける|まどを あけてください。|Bitte mach das Fenster auf.
しめる|どあを しめます。|Ich schließe die Tür.
つける|でんきを つけます。|Ich mache das Licht an.
けす|てれびを けしてください。|Bitte mach den Fernseher aus.
すわる|いすに すわります。|Ich setze mich auf den Stuhl.
たつ|せきを たちます。|Ich stehe von meinem Platz auf.
まつ|えきで ともだちを まちます。|Ich warte am Bahnhof auf einen Freund.
つかう|ぱそこんを つかいます。|Ich benutze den Computer.
つくる|けーきを つくります。|Ich backe einen Kuchen.
おしえる|にほんごを おしえてください。|Bitte bring mir Japanisch bei.
わすれる|なまえを わすれました。|Ich habe den Namen vergessen.
おぼえる|ことばを おぼえます。|Ich lerne Wörter auswendig.
しる|その ひとを しっていますか。|Kennst du die Person?
わかる|にほんごが すこし わかります。|Ich verstehe etwas Japanisch.
すき|いぬが すきです。|Ich mag Hunde.
きらい|むしが きらいです。|Ich mag keine Insekten.`,
sentences:`こんにちは|こんにちは、たなかさん。|Guten Tag, Herr/Frau Tanaka.
こんばんは|こんばんは。|Guten Abend.
おやすみなさい|もう おそいです。おやすみなさい。|Es ist schon spät. Gute Nacht.
おげんきですか|おげんきですか。|Wie geht es Ihnen?
げんきです|はい、げんきです。|Ja, mir geht es gut.
すみません|すみません、えきは どこですか。|Entschuldigung, wo ist der Bahnhof?
おねがいします|みずを おねがいします。|Wasser, bitte.
またね|またね、あした。|Bis bald, bis morgen.
わかりません|すみません、わかりません。|Entschuldigung, ich verstehe es nicht.
だいじょうぶです|はい、だいじょうぶです。|Ja, alles in Ordnung.
おなまえは なんですか|おなまえは なんですか。|Wie heißen Sie?
わたしは げんきです|わたしは げんきです。|Mir geht es gut.
これは いくらですか|この りんごは いくらですか。|Wie viel kostet dieser Apfel?
えきは どこですか|すみません、えきは どこですか。|Entschuldigung, wo ist der Bahnhof?
もういちど おねがいします|もういちど おねがいします。|Noch einmal, bitte.
ゆっくり はなしてください|ゆっくり はなしてください。|Bitte sprechen Sie langsam.
にほんごは すこし わかります|にほんごは すこし わかります。|Ich verstehe ein wenig Japanisch.
これを ください|これを ください。|Das hier, bitte.
みずを ください|みずを ください。|Wasser, bitte.
おてあらいは どこですか|おてあらいは どこですか。|Wo ist die Toilette?
いってきます|いってきます。|Ich gehe jetzt und komme wieder.
いってらっしゃい|いってらっしゃい。|Bis später! (zu jemandem, der geht)
ただいま|ただいま。|Ich bin wieder da.
おかえりなさい|おかえりなさい。|Willkommen zurück.
いただきます|いただきます。|Guten Appetit! (vor dem Essen)
ごちそうさまでした|ごちそうさまでした。|Danke für das Essen. (danach)
はじめまして|はじめまして、すずきです。|Freut mich, ich heiße Suzuki.
よろしく おねがいします|どうぞ よろしく おねがいします。|Ich freue mich auf gute Zusammenarbeit.
おつかれさまです|きょうも おつかれさまです。|Danke für deine Arbeit heute.
ちょっと まってください|ちょっと まってください。|Bitte warten Sie kurz.`,
grammar:`わたしは がくせいです|わたしは がくせいです。|Ich bin Student/in.
これは ほんです|これは にほんごの ほんです。|Das ist ein Japanischbuch.
これは なんですか|これは なんですか。|Was ist das?
ねこが います|にわに ねこが います。|Im Garten ist eine Katze.
みずを のみます|まいあさ みずを のみます。|Jeden Morgen trinke ich Wasser.
にほんごを べんきょうします|まいにち にほんごを べんきょうします。|Ich lerne jeden Tag Japanisch.
これは わたしの ほんです|これは わたしの ほんです。|Das ist mein Buch.
おちゃが すきです|わたしは おちゃが すきです。|Ich mag Tee.
わたしは みずを のみます|わたしは みずを のみます。|Ich trinke Wasser.
きょうは あついです|きょうは とても あついです。|Heute ist es sehr heiß.
あした がっこうへ いきます|あした がっこうへ いきます。|Morgen gehe ich zur Schule.
きのう えいがを みました|きのう えいがを みました。|Gestern habe ich einen Film gesehen.
ねこは かわいいです|この ねこは かわいいです。|Diese Katze ist süß.
この ほんは おもしろいです|この ほんは おもしろいです。|Dieses Buch ist interessant.
あの ひとは せんせいです|あの ひとは にほんごの せんせいです。|Jene Person ist Japanischlehrer/in.
わたしも いきます|わたしも ともだちと いきます。|Ich gehe auch mit Freunden.
おちゃと みず|おちゃと みずを ください。|Tee und Wasser, bitte.
ここに いぬが います|ここに いぬが います。|Hier ist ein Hund.
つくえの うえに ほんが あります|つくえの うえに ほんが あります。|Auf dem Schreibtisch liegt ein Buch.
まいにち にほんごを べんきょうします|まいにち にほんごを べんきょうします。|Ich lerne jeden Tag Japanisch.
なにを たべますか|ひるごはんに なにを たべますか。|Was isst du zum Mittagessen?
どこへ いきますか|にちようびに どこへ いきますか。|Wohin gehst du am Sonntag?
なんじですか|いま なんじですか。|Wie spät ist es jetzt?
いっしょに いきませんか|いっしょに えいがを みませんか。|Möchtest du mit mir einen Film sehen?
わたしは いきません|きょうは がっこうへ いきません。|Heute gehe ich nicht zur Schule.
おいしかったです|きのうの りょうりは おいしかったです。|Das Essen gestern war lecker.
きょうは さむくないです|きょうは さむくないです。|Heute ist es nicht kalt.
えいがを みたいです|にほんの えいがを みたいです。|Ich möchte einen japanischen Film sehen.`,
colors:`あかい|あかい くるまが あります。|Es gibt ein rotes Auto.
あおい|あおい そらが きれいです。|Der blaue Himmel ist schön.
しろい|しろい ねこが います。|Da ist eine weiße Katze.
くろい|くろい かばんを かいました。|Ich habe eine schwarze Tasche gekauft.
きいろい|きいろい はなが さいています。|Eine gelbe Blume blüht.
みどり|みどりが おおい こうえんです。|Das ist ein grüner Park.
むらさき|むらさきの はなが すきです。|Ich mag violette Blumen.
ちゃいろ|ちゃいろの いぬが います。|Da ist ein brauner Hund.
はいいろ|はいいろの そらです。|Der Himmel ist grau.
ぴんく|ぴんくの ぼうしを かいました。|Ich habe einen rosa Hut gekauft.
おれんじ|おれんじの くだものを たべます。|Ich esse orangefarbenes Obst.
いろ|この いろが すきです。|Ich mag diese Farbe.
かたち|この かたちは おもしろいです。|Diese Form ist interessant.
まる|かみに まるを かきます。|Ich zeichne einen Kreis auf das Papier.
しかく|ここに しかくを かいてください。|Bitte zeichne hier ein Viereck.
さんかく|さんかくを ふたつ かきます。|Ich zeichne zwei Dreiecke.
せん|ながい せんを ひいてください。|Bitte ziehe eine lange Linie.
てん|この てんを みてください。|Bitte sieh dir diesen Punkt an.
おおきさ|この はこの おおきさは どうですか。|Wie groß ist diese Schachtel?
ながさ|この みちの ながさを はかります。|Ich messe die Länge dieses Weges.
ふとい|ふとい えんぴつを つかいます。|Ich benutze einen dicken Bleistift.
ほそい|ほそい みちを あるきます。|Ich gehe eine schmale Straße entlang.
ながい|ながい えいがを みました。|Ich habe einen langen Film gesehen.
みじかい|みじかい えいがが すきです。|Ich mag kurze Filme.
ひろい|ひろい へやに すんでいます。|Ich wohne in einem geräumigen Zimmer.
せまい|この へやは せまいです。|Dieses Zimmer ist eng.
おもい|おもい にもつを はこびます。|Ich trage schweres Gepäck.
かるい|この かばんは かるいです。|Diese Tasche ist leicht.
かたい|この ぱんは かたいです。|Dieses Brot ist hart.
やわらかい|この いすは やわらかいです。|Dieser Stuhl ist weich.`,
weekdays:`げつようび|げつようびに がっこうへ いきます。|Am Montag gehe ich zur Schule.
かようび|かようびに ともだちに あいます。|Am Dienstag treffe ich einen Freund.
すいようび|すいようびは しごとが あります。|Am Mittwoch muss ich arbeiten.
もくようび|もくようびに にほんごを べんきょうします。|Am Donnerstag lerne ich Japanisch.
きんようび|きんようびの よるに えいがを みます。|Am Freitagabend sehe ich einen Film.
どようび|どようびに かいものを します。|Am Samstag gehe ich einkaufen.
にちようび|にちようびは いえで やすみます。|Am Sonntag erhole ich mich zu Hause.
しゅうまつ|しゅうまつに ともだちと あそびます。|Am Wochenende treffe ich Freunde.
へいじつ|へいじつは まいあさ はやく おきます。|An Werktagen stehe ich jeden Morgen früh auf.
きゅうじつ|きゅうじつに こうえんへ いきます。|An einem freien Tag gehe ich in den Park.
しゅくじつ|しゅくじつは かぞくと すごします。|Den Feiertag verbringe ich mit meiner Familie.
たんじょうび|きょうは ははの たんじょうびです。|Heute ist der Geburtstag meiner Mutter.
きねんび|きょうは けっこんきねんびです。|Heute ist unser Hochzeitstag.
ひづけ|この てがみに ひづけを かきます。|Ich schreibe das Datum auf diesen Brief.
こよみ|こよみで やすみの ひを しらべます。|Ich schaue im Kalender nach freien Tagen.
よていひょう|よていひょうに じかんを かきます。|Ich trage die Uhrzeit in den Terminplan ein.
いちにち|いちにちに さんかい ごはんを たべます。|Ich esse dreimal am Tag.
ふつか|ふつかかん りょこうします。|Ich reise zwei Tage lang.
みっか|みっかかん ここに います。|Ich bin drei Tage hier.
よっか|よっかに まちへ いきます。|Am vierten Tag gehe ich in die Stadt.
いつか|ごがつ いつかに にほんへ いきます。|Am fünften Mai fahre ich nach Japan.
むいか|むいか やすみます。|Ich mache sechs Tage frei.
なのか|なのかかん かぞくと りょこうします。|Ich verreise sieben Tage lang mit meiner Familie.
ようか|ようかかん とうきょうに います。|Ich bin acht Tage lang in Tokio.
ここのか|ここのかかん ほてるに とまります。|Ich übernachte neun Tage lang im Hotel.
とおか|とおかかん にほんごを べんきょうしました。|Ich habe zehn Tage lang Japanisch gelernt.
はつか|はつかに しけんが あります。|Am 20. ist eine Prüfung.
ついたち|ついたちに あたらしい しごとを はじめます。|Am Ersten fange ich eine neue Arbeit an.
つき|この つきは あめが おおいです。|In diesem Monat regnet es viel.
ねん|らいねん にほんへ いきます。|Nächstes Jahr fahre ich nach Japan.`,
nature:`はる|はるに さくらが さきます。|Im Frühling blühen die Kirschblüten.
なつ|なつは とても あついです。|Im Sommer ist es sehr heiß.
あき|あきに こうえんを さんぽします。|Im Herbst mache ich einen Spaziergang im Park.
ふゆ|ふゆは ゆきが ふります。|Im Winter schneit es.
とり|きの うえに とりが います。|Auf dem Baum sitzt ein Vogel.`,
home:`まど|まどを あけてください。|Bitte öffne das Fenster.
いす|いすに すわります。|Ich setze mich auf den Stuhl.
つくえ|つくえの うえに ほんが あります。|Auf dem Schreibtisch liegt ein Buch.
べっど|べっどで ねます。|Ich schlafe im Bett.
さら|さらを あらいます。|Ich wasche den Teller.
こっぷ|こっぷに みずを いれます。|Ich fülle Wasser in das Glas.
はし|はしで ごはんを たべます。|Ich esse Reis mit Stäbchen.`,
body:`かお|あさ、かおを あらいます。|Morgens wasche ich mein Gesicht.
はな|はなが きれいです。|Die Blumen sind schön.
くち|くちを あけてください。|Bitte öffne den Mund.
げんき|きょうも げんきです。|Heute bin ich auch fit.
いしゃ|いしゃに みてもらいます。|Ich lasse mich von einem Arzt untersuchen.`,
feelings:`うれしい|ともだちに あえて うれしいです。|Ich freue mich, meinen Freund zu sehen.
かなしい|その はなしを きいて かなしいです。|Ich bin traurig, diese Geschichte zu hören.
しずか|この へやは しずかです。|Dieses Zimmer ist ruhig.
べんり|でんしゃは べんりです。|Der Zug ist praktisch.`,
adverbs:`とても|この ほんは とても おもしろいです。|Dieses Buch ist sehr interessant.
すこし|にほんごが すこし わかります。|Ich verstehe ein wenig Japanisch.
ちょっと|ちょっと まってください。|Bitte warte kurz.
たくさん|みずを たくさん のみました。|Ich habe viel Wasser getrunken.
でも|いきたいです。でも、きょうは いそがしいです。|Ich möchte gehen. Aber heute bin ich beschäftigt.
そして|あさごはんを たべました。そして、がっこうへ いきました。|Ich habe gefrühstückt und bin dann zur Schule gegangen.`};
const exampleMap=new Map(Object.entries(EXAMPLE_TEXT).flatMap(([id,t])=>t.split('\n').map(l=>{const [w,jp,de]=l.split('|');return [id+':'+w,[jp,de]]})));
function getExample(key){const x=exampleMap.get(key);if(!x)return null;const en=isEn()&&window.NIHONGO_EN_EXAMPLES&&window.NIHONGO_EN_EXAMPLES[key];return [x[0],en||x[1]]}
function exampleHtml(u,i){const x=getExample(itemId(u,i));return x?`<div class="feedback"><small>${L('Beispiel','Example')}</small><br><b lang="ja">${esc(x[0])}</b><br><small>${esc(x[1])}</small></div>`:''}
const defaults={v:2,uiLang:'de',kanjiHelp:false,enabledLevels:{A1:true,A2:true,B1:true,B2:true},xp:0,done:{},miss:{},total:0,correct:0,streak:0,bestStreak:0,lastDay:'',romaji:true,dark:false,difficulty:'normal',speed:0.85,voiceURI:'',mode:'mixed',startDate:'',weeks:{},journal:{},lessonDone:{},readDone:{},reviewSchedule:{},examResults:{},examDetails:{},examWriting:{},dialogDone:{},listenDone:{},writingDone:{},journalMeta:{},dailyGoal:20,dailyLog:{},weekActivity:{},weekBonus:{},adaptiveDifficulty:true,recentResults:[],bookmarks:{},autoBackupOnLeave:false,lastBackupAt:'',lastAutoBackupDay:'',lastManualBackupAt:'',backupRemindDays:14,backupRemindSnoozeUntil:'',customWords:[],vocabOverrides:{},streakFreezeWeek:'',imeEnabled:false,blitzBest:{},fontScale:1,highContrast:false,colorTheme:'sakura',appIcon:'default',appIconColor:'#f6bfca',seasonFx:'auto',easterEggs:{},neonUnlocked:false,holidayAppliedDay:'',preHolidayTheme:'',randomThemeDay:'',randomThemeId:'',installDismissed:false,setupHintDismissed:false,tutorialSeen:false,soundFx:true,haptics:true,scenarioDone:{},dailyQuests:{},gamePool:'all',gameHighs:{shiritori:0,memory:0,fall:0,tf:0,match5:0,sakura:0,anagram:0,wordle:0,snake:0,scrabble:0,suchsel:0,wabe:0,conn:0,cross:0,sushi:0,bombe:0,audioMem:0,ladder:0},customDecks:[],confusions:{},studyPlans:{},signsDone:{},simDone:{},flickBest:0,vacationMode:false,vacationSince:'',catchupLimit:0,focusSessions:0,homeCompact:true,practiceFavs:[],practiceRecent:[],practiceCollapsed:{},moreCollapsed:{},learnCollapsed:{},gamesCollapsed:{}};let state=structuredClone(defaults);const ALL_LEVELS=['A1','A2','B1','B2'];function normLevelCode(lv){const s=String(lv||'').toUpperCase();if(s.startsWith('A1'))return'A1';if(s.startsWith('A2'))return'A2';if(s.startsWith('B1'))return'B1';if(s.startsWith('B2'))return'B2';return''}function enabledLevelsMap(){const raw=state&&state.enabledLevels&&typeof state.enabledLevels==='object'?state.enabledLevels:{};const m={A1:raw.A1!==false,A2:raw.A2!==false,B1:raw.B1!==false,B2:raw.B2!==false};if(!m.A1&&!m.A2&&!m.B1&&!m.B2)return{A1:true,A2:true,B1:true,B2:true};return m}function enabledLevelList(){const m=enabledLevelsMap();return ALL_LEVELS.filter(l=>m[l])}function isAllLevelsEnabled(){return enabledLevelList().length===4}function activeLevelsLabel(){return isAllLevelsEnabled()?'A1–B2':enabledLevelList().join(' · ')}function isLevelEnabled(lv){const c=normLevelCode(lv);return c?!!enabledLevelsMap()[c]:true}function enabledItemIndices(u){if(!u||!Array.isArray(u.items))return[];if(u.id==='hira'||u.id==='kata')return u.items.map((_,i)=>i);return u.items.map((_,i)=>i).filter(i=>isLevelEnabled(wordLevel(u,i)))}function isUnitEnabled(u){if(!u)return false;if(u.id==='hira'||u.id==='kata')return true;return enabledItemIndices(u).length>0}function enabledUnits(){return units.filter(isUnitEnabled)}const DB_NAME='nihongo_db',DB_STORE='kv',BACKUP_SNAP_KEY='nihongo_backup_latest';let _dbP=null,dirtySinceBackup=false,lastAutoBackupMs=0,storagePersisted='checking',deferredInstallPrompt=null,idbAvailable=true;// Niveaus sind eine eigene Einschätzung (keine offizielle Liste): Themen-Niveau plus Ausnahmen.
const UNIT_LEVEL={"everyday_pronouns":"A1","everyday_phrases":"A1","everyday_connectors":"A2","everyday_jp_culture":"A2","everyday_airport":"A2","everyday_anime":"A2","everyday_gaming":"A2","everyday_food":"A1","everyday_smalltalk":"A2","hira":"A1","kata":"A1","words":"A1","numbers":"A1","travel":"A1","food":"A1","daily":"A1","sentences":"A1","grammar":"A1","colors":"A1","weekdays":"A1","nature":"A2","home":"A2","body":"A2","feelings":"A2","clothing":"A2","transport":"A2","hobbies":"A2","shopping":"A2","time2":"A2","verbs2":"A2","adverbs":"A2","school2":"A2","quantities":"A2","kitchen2":"A2","jobs":"A2","animals2":"A2","housework":"A2","family2":"A2","travel2":"A2","media":"A2","relationships":"A2","appliances3":"A2","cityservices3":"A2","materials3":"A2","digital3":"B1","work":"B1","thinking":"B1","society":"B1","geography":"B1","cooking":"B1","office":"B1","emotions2":"B1","environment2":"B1","technology2":"B1","plants":"B1","health2":"B1","arts":"B1","weather2":"B1","language2":"B1","music2":"B1","community2":"B1","emergency":"B1","education3":"B1","relationships3":"B1","abstract":"B1","communication2":"B2","economy2":"B2","science2":"B2","politics2":"B2","legal":"B2","psychology":"B2","business":"B2","architecture":"B2","agriculture":"B2","literature":"B2","logic":"B2"};
const WORD_LEVEL={"words":{"A2":["びょういん","くすり","からだ","すうじ","おとな"]},"sentences":{"A2":["おつかれさまです","いってらっしゃい","ごちそうさまでした","にほんごは すこし わかります"]},"grammar":{"A2":["きのう えいがを みました","いっしょに いきませんか","おいしかったです","きょうは さむくないです","えいがを みたいです"]},"nature":{"A1":["はる","なつ","あき","ふゆ","とり"],"B1":["そよかぜ","いなずま","むしあつい"]},"home":{"A1":["まど","いす","つくえ","べっど","さら","こっぷ","はし"]},"body":{"A1":["かお","はな","くち","げんき","いしゃ"]},"feelings":{"A1":["うれしい","かなしい","しずか","べんり"],"B1":["きんちょう","ふあん","たいくつ","ふしぎ","ざんねん"]},"colors":{"A2":["むらさき","はいいろ","さんかく","しかく","せん","てん","おおきさ","ながさ","ふとい","ほそい","ひろい","せまい","かたい","やわらかい"]},"travel":{"A2":["りょかん","よやく","にもつ","とまる","おりる"]},"daily":{"A2":["そうじする","ならう","じょうず","へた","たいへん"]},"school2":{"B1":["せんこう","ろんぶん","はっぴょう","よしゅう","あんき","せいせき","ごうかく","ふごうかく"]},"transport":{"B1":["こうそくどうろ","じゅうたい","じょうきゃく","はこぶ","くだる"]},"verbs2":{"B1":["そだてる","そだつ","ふやす","へらす","たしかめる","つたえる"]},"adverbs":{"A1":["とても","すこし","ちょっと","たくさん","でも","そして"],"B1":["おそらく","それで","しかし","さらに","ところで","じつは"]},"shopping":{"B1":["かかく","ひんしつ","ざいこ","りょうしゅうしょ","しょうひぜい"]},"work":{"A2":["かいしゃ","しつもん","こたえ","しけん","しゅくだい","じゅぎょう","きょうかしょ","じしょ","れんしゅう","よてい"]},"media":{"B1":["こうしん","ほうそう","ろくおん","ほぞん","さくじょ","つながる"]},"society":{"A2":["まつり","こうえん","としょかん","はくぶつかん","びじゅつかん","ゆうびんきょく","ぎんこう","けいさつ"],"B2":["せいふ","しみん","じんこう","ほうりつ","けんり","びょうどう"]},"thinking":{"A2":["かんがえる","おもう","えらぶ","もんだい","たぶん","もちろん","たとえば"],"B2":["うたがう","みとめる","きょうつう"]},"abstract":{"A2":["ゆめ","せかい"],"B2":["げんざい","じだい","しげん","しょうひ","せいさん","ちょうせん","りそう"]}};
Object.assign(UNIT_LEVEL,{crafttools3:'A2',farming3:'A2',postal3:'A2',weatherobs3:'B1',household4:'A2',citylife4:'A2',dailyactions4:'A2',communitylife4:'A2'});
Object.assign(UNIT_LEVEL,{b1final01:'B1',b1final02:'B1',b1final03:'B1',b1final04:'B1',b1final05:'B1',b1final06:'B1',b1final07:'B1',b1final08:'B1',b1final09:'B1',b1final10:'B1',b1final11:'B1',b1final12:'B1',b1final13:'B1',b1final14:'B1',b1final15:'B1'});
Object.assign(UNIT_LEVEL,{b2final01:'B2',b2final02:'B2',b2final03:'B2',b2final04:'B2',b2final05:'B2',b2final06:'B2',b2final07:'B2',b2final08:'B2',b2final09:'B2',b2final10:'B2',b2final11:'B2',b2final12:'B2',b2final13:'B2',b2final14:'B2',b2final15:'B2',b2final16:'B2',b2final17:'B2',b2final18:'B2',b2final19:'B2',b2final20:'B2',b2final21:'B2',b2final22:'B2',sent_daily:'A1',sent_out:'A1',sent_opinions:'A2',sent_work:'B1'});
function wordLevel(u,i){const word=u.items[i][0],o=WORD_LEVEL[u.id]||{};return Object.keys(o).find(l=>o[l].includes(word))||UNIT_LEVEL[u.id]||'A1'}// B1-Wortschatz: Kana-Schreibweise -> Kanji-Form mit Lesung.
// Werte nutzen dieselbe {Kanji|かな}-Syntax wie kanjiMap.
const B1_KANJI={
  'そよかぜ':'{そよ風|そよかぜ}','いなずま':'{稲妻|いなずま}','むしあつい':'{蒸|む}し{暑|あつ}い',
  'きんちょう':'{緊張|きんちょう}','ふあん':'{不安|ふあん}','たいくつ':'{退屈|たいくつ}','ふしぎ':'{不思議|ふしぎ}','ざんねん':'{残念|ざんねん}',
  'しゃかい':'{社会|しゃかい}','ぶんか':'{文化|ぶんか}','れきし':'{歴史|れきし}','でんとう':'{伝統|でんとう}','ぎょうじ':'{行事|ぎょうじ}','しゅうかん':'{習慣|しゅうかん}','きそく':'{規則|きそく}','せきにん':'{責任|せきにん}','じゆう':'{自由|じゆう}','あんぜん':'{安全|あんぜん}','きけん':'{危険|きけん}','じけん':'{事件|じけん}','じこ':'{事故|じこ}','こうつう':'{交通|こうつう}','しょうぼうしょ':'{消防署|しょうぼうしょ}','こうじょう':'{工場|こうじょう}','こくみん':'{国民|こくみん}','せんきょけん':'{選挙権|せんきょけん}','ひょうけつ':'{表決|ひょうけつ}','ぎあん':'{議案|ぎあん}','かいせい':'{改正|かいせい}','じょうれい':'{条例|じょうれい}','こうむいん':'{公務員|こうむいん}','しょくいん':'{職員|しょくいん}','ちほう':'{地方|ちほう}','ちほうじち':'{地方自治|ちほうじち}','しゅうぜい':'{収税|しゅうぜい}','ふくし':'{福祉|ふくし}','しゃかいほしょう':'{社会保障|しゃかいほしょう}','ねんきん':'{年金|ねんきん}','ほいく':'{保育|ほいく}','がくどうほいく':'{学童保育|がくどうほいく}','こうれいか':'{高齢化|こうれいか}','しょうしか':'{少子化|しょうしか}','しょうがいしゃ':'{障害者|しょうがいしゃ}','しゃかいふっき':'{社会復帰|しゃかいふっき}','ぼうりょく':'{暴力|ぼうりょく}','ぎゃくたい':'{虐待|ぎゃくたい}','さいばん':'{裁判|さいばん}','こくさいしゃかい':'{国際社会|こくさいしゃかい}','じんどうしえん':'{人道支援|じんどうしえん}',
  'しゃいん':'{社員|しゃいん}','じょうし':'{上司|じょうし}','どうりょう':'{同僚|どうりょう}','かいぎ':'{会議|かいぎ}','しめきり':'{締|し}め{切|き}り','しりょう':'{資料|しりょう}','ほうこく':'{報告|ほうこく}','れんらく':'{連絡|れんらく}','そうだん':'{相談|そうだん}','せつめい':'{説明|せつめい}','いけん':'{意見|いけん}','りゆう':'{理由|りゆう}','もくてき':'{目的|もくてき}','けっか':'{結果|けっか}','せいこう':'{成功|せいこう}','しっぱい':'{失敗|しっぱい}','けいけん':'{経験|けいけん}','ぎじゅつ':'{技術|ぎじゅつ}','ちしき':'{知識|ちしき}','そつぎょう':'{卒業|そつぎょう}','しょくば':'{職場|しょくば}','しょくしゅ':'{職種|しょくしゅ}','しょくれき':'{職歴|しょくれき}','しかく':'{資格|しかく}','のうりょく':'{能力|のうりょく}','せんもんせい':'{専門性|せんもんせい}','じっせき':'{実績|じっせき}','きゅうよ':'{給与|きゅうよ}','しょうよ':'{賞与|しょうよ}','ろうどうじかん':'{労働時間|ろうどうじかん}','きんむ':'{勤務|きんむ}','ふくぎょう':'{副業|ふくぎょう}','ざいたくきんむ':'{在宅勤務|ざいたくきんむ}','しょくばかんきょう':'{職場環境|しょくばかんきょう}','ろうどうじょうけん':'{労働条件|ろうどうじょうけん}','さいようめんせつ':'{採用面接|さいようめんせつ}','おうぼ':'{応募|おうぼ}','ぼしゅう':'{募集|ぼしゅう}','こうしん':'{更新|こうしん}','かいこ':'{解雇|かいこ}','しゃないけんしゅう':'{社内研修|しゃないけんしゅう}','じこしょうかい':'{自己紹介|じこしょうかい}','めんだん':'{面談|めんだん}','しょくむ':'{職務|しょくむ}','ひきつぎ':'{引|ひ}き{継|つ}ぎ',
  'ほうそう':'{放送|ほうそう}','ろくおん':'{録音|ろくおん}','ほぞん':'{保存|ほぞん}','さくじょ':'{削除|さくじょ}','つながる':'{繋|つな}がる',
  'しんじる':'{信|しん}じる','きめる':'{決|き}める','くらべる':'{比|くら}べる','たしかめる':'{確|たし}かめる','しらべる':'{調|しら}べる','ことわる':'{断|ことわ}る','さんせい':'{賛成|さんせい}','はんたい':'{反対|はんたい}','ぎろん':'{議論|ぎろん}','かいけつ':'{解決|かいけつ}','げんいん':'{原因|げんいん}','えいきょう':'{影響|えいきょう}','へんか':'{変化|へんか}','ちがい':'{違|ちが}い','りてん':'{利点|りてん}','けってん':'{欠点|けってん}','かのう':'{可能|かのう}','ふかのう':'{不可能|ふかのう}','たしかに':'{確|たし}かに','つまり':'{詰|つ}まり',
  'みらい':'{未来|みらい}','かこ':'{過去|かこ}','へいわ':'{平和|へいわ}','せんそう':'{戦争|せんそう}','かんきょう':'{環境|かんきょう}','しぜん':'{自然|しぜん}','えねるぎー':'{エネルギー|えねるぎー}','むだ':'{無駄|むだ}','せつやく':'{節約|せつやく}','けいざい':'{経済|けいざい}','かがく':'{科学|かがく}','けんきゅう':'{研究|けんきゅう}','はっけん':'{発見|はっけん}','はつめい':'{発明|はつめい}','はってん':'{発展|はってん}','きょうりょく':'{協力|きょうりょく}','どりょく':'{努力|どりょく}','きぼう':'{希望|きぼう}','げんじつ':'{現実|げんじつ}','かち':'{価値|かち}','いみ':'{意味|いみ}',
  'こうそくどうろ':'{高速道路|こうそくどうろ}','じゅうたい':'{渋滞|じゅうたい}','じょうきゃく':'{乗客|じょうきゃく}','はこぶ':'{運|はこ}ぶ','くだる':'{下|くだ}る','かかく':'{価格|かかく}','ひんしつ':'{品質|ひんしつ}','ざいこ':'{在庫|ざいこ}','りょうしゅうしょ':'{領収書|りょうしゅうしょ}','しょうひぜい':'{消費税|しょうひぜい}',
  'ふやす':'{増|ふ}やす','へらす':'{減|へ}らす','そだてる':'{育|そだ}てる','そだつ':'{育|そだ}つ','つたえる':'{伝|つた}える','おそらく':'{恐|おそ}らく','じつは':'{実|じつ}は'
};
// Additional B1 word Kanji mappings. Values use {Kanji|reading} ruby markers.
Object.assign(B1_KANJI,{
  'さいがいへのそなえ':'{災害|さいがい}への{備|そな}え',
  'こうずいよそく':'{洪水予測|こうずいよそく}',
  'つなみけいほう':'{津波警報|つなみけいほう}',
  'ぼうさいたいさく':'{防災対策|ぼうさいたいさく}',
  'じしんそくほう':'{地震速報|じしんそくほう}',
  'さいがいふっこう':'{災害復興|さいがいふっこう}',
  'きゅうえんぶっし':'{救援物資|きゅうえんぶっし}',
  'しょきしょうじょう':'{初期症状|しょきしょうじょう}',
  'たいりょくづくり':'{体力|たいりょく}づくり',
  'しょくせいかつ':'{食生活|しょくせいかつ}',
  'すいぶんほきゅう':'{水分補給|すいぶんほきゅう}',
  'えいようそ':'{栄養素|えいようそ}',
  'しんたいそくてい':'{身体測定|しんたいそくてい}',
  'きゅうようじかん':'{休養時間|きゅうようじかん}',
  'せいかつしゅうかん':'{生活習慣|せいかつしゅうかん}',
  'はつねつ':'{発熱|はつねつ}',
  'せきこむ':'{咳|せき}{込|こ}む',
  'ねつさまし':'{熱冷|ねつさ}まし',
  'かふんしょう':'{花粉症|かふんしょう}',
  'せいかつしえん':'{生活支援|せいかつしえん}',
  'こうれいかしゃかい':'{高齢化社会|こうれいかしゃかい}',
  'かぞくこうせい':'{家族構成|かぞくこうせい}',
  'せたいぬし':'{世帯主|せたいぬし}',
  'ひとりぐらし':'{一人暮|ひとりぐ}らし',
  'いくじきゅうぎょう':'{育児休業|いくじきゅうぎょう}',
  'せいかつひ':'{生活費|せいかつひ}',
  'しゅうにゅうげん':'{収入源|しゅうにゅうげん}',
  'きんきゅうれんらくさき':'{緊急連絡先|きんきゅうれんらくさき}',
  'あんぜんかくにん':'{安全確認|あんぜんかくにん}',
  'きんむじかん':'{勤務時間|きんむじかん}',
  'ざんぎょうじかん':'{残業時間|ざんぎょうじかん}',
  'ゆうきゅうきゅうか':'{有給休暇|ゆうきゅうきゅうか}',
  'きゅうけいしつ':'{休憩室|きゅうけいしつ}',
  'おうぼしょるい':'{応募書類|おうぼしょるい}',
  'こうしんけいやく':'{更新契約|こうしんけいやく}',
  'たんとうしゃ':'{担当者|たんとうしゃ}',
  'れんらくたいせい':'{連絡体制|れんらくたいせい}',
  'しごとのてじゅん':'{仕事|しごと}の{手順|てじゅん}',
  'さぎょうこうりつ':'{作業効率|さぎょうこうりつ}',
  'きょうどうさぎょう':'{共同作業|きょうどうさぎょう}',
  'じゅぎょうないよう':'{授業内容|じゅぎょうないよう}',
  'がくしゅうもくひょう':'{学習目標|がくしゅうもくひょう}',
  'じしゅがくしゅう':'{自主学習|じしゅがくしゅう}',
  'がくしゅうけっか':'{学習結果|がくしゅうけっか}',
  'しゅくだいりょう':'{宿題量|しゅくだいりょう}',
  'しけんきかん':'{試験期間|しけんきかん}',
  'たんいしゅうとく':'{単位取得|たんいしゅうとく}',
  'にゅうがくしけん':'{入学試験|にゅうがくしけん}',
  'そつぎょうけんきゅう':'{卒業研究|そつぎょうけんきゅう}',
  'がくねんべつ':'{学年別|がくねんべつ}',
  'きょういくひ':'{教育費|きょういくひ}',
  'せんたくかもく':'{選択科目|せんたくかもく}',
  'ひっすかもく':'{必須科目|ひっすかもく}',
  'こうぎしつ':'{講義室|こうぎしつ}',
  'けんきゅうしつ':'{研究室|けんきゅうしつ}',
  'がくない':'{学内|がくない}',
  'ほしゅうじゅぎょう':'{補習授業|ほしゅうじゅぎょう}',
  'がくしゅうしゃ':'{学習者|がくしゅうしゃ}',
  'じゅこうしゃ':'{受講者|じゅこうしゃ}',
  'こうしゅうかい':'{講習会|こうしゅうかい}',
  'とうこうきじ':'{投稿記事|とうこうきじ}',
  'ばんぐみこうせい':'{番組構成|ばんぐみこうせい}',
  'しゅうろくずみ':'{収録済|しゅうろくず}み',
  'ほうそうじこく':'{放送時刻|ほうそうじこく}',
  'ちゅうけいほうそう':'{中継放送|ちゅうけいほうそう}',
  'しちょうしゃすう':'{視聴者数|しちょうしゃすう}',
  'とうこうしゃ':'{投稿者|とうこうしゃ}',
  'えつらんかいすう':'{閲覧回数|えつらんかいすう}',
  'はっしんもと':'{発信元|はっしんもと}',
  'じょうほうげん':'{情報源|じょうほうげん}',
  'ないようをかくにん':'{内容|ないよう}を{確認|かくにん}',
  'うわさばなし':'{噂話|うわさばなし}',
  'しゃかいのはんのう':'{社会|しゃかい}の{反応|はんのう}',
  'しげんのさいりよう':'{資源|しげん}の{再利用|さいりよう}',
  'ごみげんりょう':'ごみ{減量|げんりょう}',
  'ちきゅうおんだんか':'{地球温暖化|ちきゅうおんだんか}',
  'すいしつおせん':'{水質汚染|すいしつおせん}',
  'しょくぶつのしゅるい':'{植物|しょくぶつ}の{種類|しゅるい}',
  'どうぶつのせいそくち':'{動物|どうぶつ}の{生息地|せいそくち}',
  'やせいどうぶつ':'{野生動物|やせいどうぶつ}',
  'ぜつめつきぐしゅ':'{絶滅危惧種|ぜつめつきぐしゅ}',
  'せいぶつたようせい':'{生物多様性|せいぶつたようせい}',
  'かんばつ':'{干|かん}ばつ',
  'ごうう':'{豪雨|ごうう}',
  'かんきょうへのえいきょう':'{環境|かんきょう}への{影響|えいきょう}',
  'しげんをまもる':'{資源|しげん}を{守|まも}る',
  'しぜんときょうぞん':'{自然|しぜん}と{共存|きょうぞん}',
  'こうがいひがい':'{公害被害|こうがいひがい}',
  'いどうしゅだん':'{移動手段|いどうしゅだん}',
  'のりかえじかん':'{乗換時間|のりかえじかん}',
  'うんこうじょうきょう':'{運行状況|うんこうじょうきょう}',
  'ていきけんうりば':'{定期券売|ていきけんう}り{場|ば}',
  'しゅうてんえき':'{終点駅|しゅうてんえき}',
  'しはつでんしゃ':'{始発電車|しはつでんしゃ}',
  'さいしゅうでんしゃ':'{最終電車|さいしゅうでんしゃ}',
  'でんしゃのまどぐち':'{電車|でんしゃ}の{窓口|まどぐち}',
  'きっぷうりば':'{切符売|きっぷう}り{場|ば}',
  'うんちんひょう':'{運賃表|うんちんひょう}',
  'おくれじかん':'{遅|おく}れ{時間|じかん}',
  'きゅうこうでんしゃ':'{急行電車|きゅうこうでんしゃ}',
  'ゆうせんせき':'{優先席|ゆうせんせき}',
  'しゃないほうそう':'{車内放送|しゃないほうそう}',
  'むじんえき':'{無人駅|むじんえき}',
  'おりば':'{降|お}り{場|ば}',
  'のりばばんごう':'{乗|の}り{場番号|ばばんごう}',
  'こうつうじじょう':'{交通事情|こうつうじじょう}',
  'つうきんけいろ':'{通勤経路|つうきんけいろ}',
  'じゅうたいじょうほう':'{渋滞情報|じゅうたいじょうほう}',
  'どうろこうじ':'{道路工事|どうろこうじ}',
  'あんぜんうんてん':'{安全運転|あんぜんうんてん}',
  'ぶたいげいじゅつ':'{舞台芸術|ぶたいげいじゅつ}',
  'しゅえんしゃ':'{主演者|しゅえんしゃ}',
  'えんしゅつか':'{演出家|えんしゅつか}',
  'こうえんかいじょう':'{公演会場|こうえんかいじょう}',
  'はっぴょうかい':'{発表会|はっぴょうかい}',
  'さくひんてん':'{作品展|さくひんてん}',
  'おんがくきごう':'{音楽記号|おんがくきごう}',
  'がっそう':'{合奏|がっそう}',
  'ちょうこくか':'{彫刻家|ちょうこくか}',
  'すいさいが':'{水彩画|すいさいが}',
  'げいじゅつぶんや':'{芸術分野|げいじゅつぶんや}',
  'そうさくかつどう':'{創作活動|そうさくかつどう}',
  'ひょうげんぎほう':'{表現技法|ひょうげんぎほう}',
  'かんしょうかい':'{鑑賞会|かんしょうかい}',
  'げいじゅつてき':'{芸術的|げいじゅつてき}',
  'ぶんかこうりゅう':'{文化交流|ぶんかこうりゅう}',
  'でんとうげいのう':'{伝統芸能|でんとうげいのう}',
  'げいじゅつさい':'{芸術祭|げいじゅつさい}',
  'かいがてん':'{絵画展|かいがてん}',
  'いしのそつう':'{意思|いし}の{疎通|そつう}',
  'いけんをつたえる':'{意見|いけん}を{伝|つた}える',
  'あいてのたちば':'{相手|あいて}の{立場|たちば}',
  'せつめいをくわえる':'{説明|せつめい}を{加|くわ}える',
  'ごかいをまねく':'{誤解|ごかい}を{招|まね}く',
  'はなしあいのば':'{話合|はなしあ}いの{場|ば}',
  'はなしをすすめる':'{話|はなし}を{進|すす}める',
  'あいてのはなしをきく':'{相手|あいて}の{話|はなし}を{聞|き}く',
  'しつもんにこたえる':'{質問|しつもん}に{答|こた}える',
  'おたがいにゆずる':'お{互|たが}いに{譲|ゆず}る',
  'ことばをえらぶ':'{言葉|ことば}を{選|えら}ぶ',
  'あんごうかぎ':'{暗号鍵|あんごうかぎ}',
  'あんぜんせってい':'{安全設定|あんぜんせってい}',
  'せきゅりてぃたいさく':'{セキュリティ対策|せきゅりてぃたいさく}',
  'あくせすけんげん':'{アクセス権限|あくせすけんげん}',
  'でーたのほぞん':'データの{保存|ほぞん}',
  'でーたをふくげん':'データを{復元|ふくげん}',
  'こしょうのげんいん':'{故障|こしょう}の{原因|げんいん}',
  'しすてむのこうしん':'システムの{更新|こうしん}',
  'うんようじょうきょう':'{運用状況|うんようじょうきょう}',
  'りようきろく':'{利用記録|りようきろく}',
  'せつぞくさき':'{接続先|せつぞくさき}',
  'こうしんつうち':'{更新通知|こうしんつうち}',
  'ひょうじせってい':'{表示設定|ひょうじせってい}',
  'にゅうりょくらん':'{入力欄|にゅうりょくらん}',
  'がめんをきりかえる':'{画面|がめん}を{切|き}り{替|か}える',
  'そうさほうほう':'{操作方法|そうさほうほう}',
  'でんししょるい':'{電子書類|でんししょるい}',
  'きしょうかんそく':'{気象観測|きしょうかんそく}',
  'きおんへんか':'{気温変化|きおんへんか}',
  'かんそうちゅういほう':'{乾燥注意報|かんそうちゅういほう}',
  'てんきのかいふく':'{天気|てんき}の{回復|かいふく}',
  'くもりぞら':'{曇|くも}り{空|ぞら}',
  'あめもよう':'{雨模様|あめもよう}',
  'ゆきどけ':'{雪解|ゆきど}け',
  'ひょうがふる':'{雹|ひょう}が{降|ふ}る',
  'にじがかかる':'{虹|にじ}がかかる',
  'たいふうのしんろ':'{台風|たいふう}の{進路|しんろ}',
  'きしょうよほう':'{気象予報|きしょうよほう}',
  'れいぼうびょう':'{冷房病|れいぼうびょう}',
  'ねっちゅうしょうよぼう':'{熱中症予防|ねっちゅうしょうよぼう}',
  'あまやどり':'{雨宿|あまやど}り',
  'きせつのうつりかわり':'{季節|きせつ}の{移|うつ}り{変|か}わり',
  'しゅうかくじき':'{収穫時期|しゅうかくじき}',
  'はるさき':'{春先|はるさき}',
  'しゅうかんづける':'{習慣|しゅうかん}づける',
  'こころがけ':'{心|こころ}がけ',
  'ふりかえり':'{振|ふ}り{返|かえ}り',
  'じこかんり':'{自己管理|じこかんり}',
  'もくひょうたっせい':'{目標達成|もくひょうたっせい}',
  'けいかくをたてる':'{計画|けいかく}を{立|た}てる',
  'けいかくをみなおす':'{計画|けいかく}を{見直|みなお}す',
  'じかんをかくほする':'{時間|じかん}を{確保|かくほ}する',
  'ゆうせんじゅんい':'{優先順位|ゆうせんじゅんい}',
  'じゅうなんなたいおう':'{柔軟|じゅうなん}な{対応|たいおう}',
  'じょうきょうをみきわめる':'{状況|じょうきょう}を{見極|みきわ}める',
  'せきにんをもつ':'{責任|せきにん}を{持|も}つ',
  'やくそくをまもる':'{約束|やくそく}を{守|まも}る',
  'しっぱいをいかす':'{失敗|しっぱい}を{生|い}かす',
  'こうどうをかえる':'{行動|こうどう}を{変|か}える',
  'どりょくをかさねる':'{努力|どりょく}を{重|かさ}ねる',
  'けいけんをつむ':'{経験|けいけん}を{積|つ}む',
  'しんらいをえる':'{信頼|しんらい}を{得|え}る',
  'きょうりょくをもとめる':'{協力|きょうりょく}を{求|もと}める',
  'じぶんでかんがえる':'{自分|じぶん}で{考|かんが}える',
  'おちついてはんだんする':'{落|お}ち{着|つ}いて{判断|はんだん}する',
  'きもちをきりかえる':'{気持|きも}ちを{切|き}り{替|か}える',
  'つよみをいかす':'{強|つよ}みを{生|い}かす',
  'かだいにとりくむ':'{課題|かだい}に{取|と}り{組|く}む',
  'ひつようじょうほう':'{必要情報|ひつようじょうほう}',
  'かんけいしょるい':'{関係書類|かんけいしょるい}',
  'しんせいないよう':'{申請内容|しんせいないよう}',
  'しょるいのていしゅつ':'{書類|しょるい}の{提出|ていしゅつ}',
  'てつづきのながれ':'{手続|てつづ}きの{流|なが}れ',
  'まどぐちぎょうむ':'{窓口業務|まどぐちぎょうむ}',
  'じゅりょうしょう':'{受領証|じゅりょうしょう}',
  'ていしゅつきげん':'{提出期限|ていしゅつきげん}',
  'ひつようしょるい':'{必要書類|ひつようしょるい}',
  'かくにんじこう':'{確認事項|かくにんじこう}',
  'きさいもれ':'{記載漏|きさいも}れ',
  'きにゅうらん':'{記入欄|きにゅうらん}',
  'ほんにんかくにん':'{本人確認|ほんにんかくにん}',
  'じゅうしょへんこう':'{住所変更|じゅうしょへんこう}',
  'てんしゅつとどけ':'{転出届|てんしゅつとどけ}',
  'てんにゅうとどけ':'{転入届|てんにゅうとどけ}',
  'こせきとうほん':'{戸籍謄本|こせきとうほん}',
  'しょうめいしょはっこう':'{証明書発行|しょうめいしょはっこう}',
  'しょめんでのかくにん':'{書面|しょめん}での{確認|かくにん}',
  'ゆうそうしょるい':'{郵送書類|ゆうそうしょるい}',
  'そうふさき':'{送付先|そうふさき}',
  'へんしんようふうとう':'{返信用封筒|へんしんようふうとう}',
  'しょるいほかん':'{書類保管|しょるいほかん}',
  'ほぞんきげん':'{保存期限|ほぞんきげん}',
  'しゅうへんちず':'{周辺地図|しゅうへんちず}',
  'よやくへんこう':'{予約変更|よやくへんこう}',
  'よやくとりけし':'{予約取消|よやくとりけし}',
  'りょこうにっき':'{旅行日記|りょこうにっき}',
  'みんしゅく':'{民宿|みんしゅく}',
  'へやのあきじょうきょう':'{部屋|へや}の{空|あ}き{状況|じょうきょう}',
  'ちぇっくあうとじこく':'チェックアウト{時刻|じこく}',
  'しゅくはくりょう':'{宿泊料|しゅくはくりょう}',
  'りょこうけいかく':'{旅行計画|りょこうけいかく}',
  'かいがいりょこう':'{海外旅行|かいがいりょこう}',
  'こくないりょこう':'{国内旅行|こくないりょこう}',
  'こうくうけん':'{航空券|こうくうけん}',
  'くうこうびる':'{空港|くうこう}ビル',
  'にもつあずけ':'{荷物預|にもつあず}け',
  'りょこうほけん':'{旅行保険|りょこうほけん}',
  'みやげえらび':'{土産選|みやげえら}び',
  'みちにまよう':'{道|みち}に{迷|まよ}う',
  'あんないひょうしき':'{案内標識|あんないひょうしき}',
  'たようせいをみとめる':'{多様性|たようせい}を{認|みと}める',
  'かちかんのちがい':'{価値観|かちかん}の{違|ちが}い',
  'たちばをりかいする':'{立場|たちば}を{理解|りかい}する',
  'こうへいなあつかい':'{公平|こうへい}な{扱|あつか}い',
  'ふとうなさべつ':'{不当|ふとう}な{差別|さべつ}',
  'こうどうのせんたく':'{行動|こうどう}の{選択|せんたく}',
  'じゆうなはつげん':'{自由|じゆう}な{発言|はつげん}',
  'せいかつのしつ':'{生活|せいかつ}の{質|しつ}',
  'じぶんらしさ':'{自分|じぶん}らしさ',
  'しゃかいのへんか':'{社会|しゃかい}の{変化|へんか}',
  'せだいかんかくさ':'{世代間格差|せだいかんかくさ}',
  'みらいへのきたい':'{未来|みらい}への{期待|きたい}',
  'せいかつのあんてい':'{生活|せいかつ}の{安定|あんてい}',
  'はたらきかた':'{働|はたら}き{方|かた}',
  'りょうりつさせる':'{両立|りょうりつ}させる',
  'かぞくとのじかん':'{家族|かぞく}との{時間|じかん}',
  'やくわりぶんたん':'{役割分担|やくわりぶんたん}',
  'じぶんのいけん':'{自分|じぶん}の{意見|いけん}',
  'あいてをそんちょうする':'{相手|あいて}を{尊重|そんちょう}する',
  'しんせつなたいおう':'{親切|しんせつ}な{対応|たいおう}',
  'むりをしない':'{無理|むり}をしない',
  'てきせつなきょり':'{適切|てきせつ}な{距離|きょり}',
  'きょうどうのせいかつ':'{共同|きょうどう}の{生活|せいかつ}',
  'せいかつしゅうかんびょう':'{生活習慣病|せいかつしゅうかんびょう}',
  'けつあつそくてい':'{血圧測定|けつあつそくてい}',
  'たいおんちょうせつ':'{体温調節|たいおんちょうせつ}',
  'しんぱくすう':'{心拍数|しんぱくすう}',
  'きんにくつう':'{筋肉痛|きんにくつう}',
  'かんせつつう':'{関節痛|かんせつつう}',
  'こっせつ':'{骨折|こっせつ}',
  'すりきず':'{擦|す}り{傷|きず}',
  'ねんざ':'{捻挫|ねんざ}',
  'しょくもつあれるぎー':'{食物|しょくもつ}アレルギー',
  'しょくじりょう':'{食事量|しょくじりょう}',
  'あさのたいそう':'{朝|あさ}の{体操|たいそう}',
  'うんどうしゅうかん':'{運動習慣|うんどうしゅうかん}',
  'すいみんぶそく':'{睡眠不足|すいみんぶそく}',
  'ねむけざまし':'{眠気覚|ねむけざ}まし',
  'けんこうしょくひん':'{健康食品|けんこうしょくひん}',
  'せいかつりずむ':'{生活|せいかつ}リズム',
  'いしゃのしじ':'{医者|いしゃ}の{指示|しじ}',
  'つういんかいすう':'{通院回数|つういんかいすう}',
  'しょうじょうがつづく':'{症状|しょうじょう}が{続|つづ}く',
  'しんりょうないよう':'{診療内容|しんりょうないよう}',
  'けんさけっか':'{検査結果|けんさけっか}',
  'がくしゅうしえん':'{学習支援|がくしゅうしえん}',
  'しょうがくきんせいど':'{奨学金制度|しょうがくきんせいど}',
  'がくひめんじょ':'{学費免除|がくひめんじょ}',
  'にゅうがくてつづき':'{入学手続|にゅうがくてつづ}き',
  'しんがくさき':'{進学先|しんがくさき}',
  'せんこうぶんや':'{専攻分野|せんこうぶんや}',
  'がくしゅうけいかく':'{学習計画|がくしゅうけいかく}',
  'とくべつこうぎ':'{特別講義|とくべつこうぎ}',
  'こうぎのしりょう':'{講義|こうぎ}の{資料|しりょう}',
  'きょういんめんせつ':'{教員面接|きょういんめんせつ}',
  'せいとしどう':'{生徒指導|せいとしどう}',
  'がくしゅうじょうきょう':'{学習状況|がくしゅうじょうきょう}',
  'にほんごしどう':'{日本語指導|にほんごしどう}',
  'がくしゅうしょうがい':'{学習障害|がくしゅうしょうがい}',
  'きょういくそうだん':'{教育相談|きょういくそうだん}'
});
// B1 Kanji package 3: new mappings sourced from the B1 vocabulary set.
Object.assign(B1_KANJI,{
  'ひなんけいろ':'{避難経路|ひなんけいろ}',
  'きしょうじょうほう':'{気象情報|きしょうじょうほう}',
  'おうきゅうしょち':'{応急処置|おうきゅうしょち}',
  'けんこうしんだん':'{健康診断|けんこうしんだん}',
  'しんさつけん':'{診察券|しんさつけん}',
  'こうきょうしせつ':'{公共施設|こうきょうしせつ}',
  'しみんだんたい':'{市民団体|しみんだんたい}',
  'ちいきかつどう':'{地域活動|ちいきかつどう}',
  'せいねんかい':'{青年会|せいねんかい}',
  'ろうじんくらぶ':'{老人クラブ|ろうじんくらぶ}',
  'しゃかいさんか':'{社会参加|しゃかいさんか}',
  'こどもしょくどう':'{子供食堂|こどもしょくどう}',
  'ぼらんてぃあかつどう':'{ボランティア活動|ぼらんてぃあかつどう}',
  'きふきん':'{寄付金|きふきん}',
  'しえんきん':'{支援金|しえんきん}',
  'こそだてしえん':'{子育て支援|こそだてしえん}',
  'みまもりたい':'{見守り隊|みまもりたい}',
  'ちいきこうりゅう':'{地域交流|ちいきこうりゅう}',
  'しゅうぎょうきそく':'{就業規則|しゅうぎょうきそく}',
  'しょくむけいれき':'{職務経歴|しょくむけいれき}',
  'しゅうしょくかつどう':'{就職活動|しゅうしょくかつどう}',
  'しょくぎょうくんれん':'{職業訓練|しょくぎょうくんれん}',
  'けんしゅうせいど':'{研修制度|けんしゅうせいど}',
  'しゅうちゅうりょく':'{集中力|しゅうちゅうりょく}',
  'しんちょくじょうきょう':'{進捗状況|しんちょくじょうきょう}',
  'しめきりび':'{締め切り日|しめきりび}',
  'しょるいせいり':'{書類整理|しょるいせいり}',
  'しゅっきんりつ':'{出勤率|しゅっきんりつ}',
  'きゅうよめいさい':'{給与明細|きゅうよめいさい}',
  'きょうざいけんきゅう':'{教材研究|きょうざいけんきゅう}',
  'せいせきひょう':'{成績表|せいせきひょう}',
  'きょういくかてい':'{教育課程|きょういくかてい}',
  'りゅうがくせい':'{留学生|りゅうがくせい}',
  'ほうどうきかん':'{報道機関|ほうどうきかん}',
  'しゅざいかつどう':'{取材活動|しゅざいかつどう}',
  'しゅざいげんば':'{取材現場|しゅざいげんば}',
  'きしゃかいけん':'{記者会見|きしゃかいけん}',
  'ほうどうないよう':'{報道内容|ほうどうないよう}',
  'しゃしんきしゃ':'{写真記者|しゃしんきしゃ}',
  'しんぶんこうこく':'{新聞広告|しんぶんこうこく}',
  'きじのないよう':'{記事の内容|きじのないよう}',
  'しゃせつらん':'{社説欄|しゃせつらん}',
  'しんらいできる':'{信頼|しんらい}できる',
  'ひょうげんのしかた':'{表現の仕方|ひょうげんのしかた}',
  'しぜんほご':'{自然保護|しぜんほご}',
  'せいたいけい':'{生態系|せいたいけい}',
  'しぜんかんきょう':'{自然環境|しぜんかんきょう}',
  'かんきょうきょういく':'{環境教育|かんきょうきょういく}',
  'かんきょうほぜん':'{環境保全|かんきょうほぜん}',
  'たいきおせん':'{大気汚染|たいきおせん}',
  'しんりんほぜん':'{森林保全|しんりんほぜん}',
  'しぜんさいがい':'{自然災害|しぜんさいがい}',
  'かんきょうほう':'{環境法|かんきょうほう}',
  'じこくひょう':'{時刻表|じこくひょう}',
  'かくえきていしゃ':'{各駅停車|かくえきていしゃ}',
  'うんてんしゅ':'{運転手|うんてんしゅ}',
  'えんげきぶ':'{演劇部|えんげきぶ}',
  'しきしゃ':'{指揮者|しきしゃ}',
  'びじゅつさくひん':'{美術作品|びじゅつさくひん}',
  'えんそうかい':'{演奏会|えんそうかい}',
  'さくひんのてーま':'{作品のテーマ|さくひんのてーま}',
  'しゅうろくさくひん':'{収録作品|しゅうろくさくひん}',
  'ていねいなことばづかい':'{丁寧な言葉遣い|ていねいなことばづかい}',
  'いらいをうけいれる':'{依頼|いらい}を{受|う}け{入|い}れる',
  'いらいをことわる':'{依頼|いらい}を{断|ことわ}る',
  'ほうこくをまとめる':'{報告|ほうこく}をまとめる',
  'れんらくをとりあう':'{連絡|れんらく}を{取|と}り{合|あ}う',
  'しゅちょうをのべる':'{主張|しゅちょう}を{述|の}べる',
  'はつげんのきかい':'{発言|はつげん}の{機会|きかい}',
  'はなしのないよう':'{話|はなし}の{内容|ないよう}',
  'はなしあいのけっか':'{話|はな}し{合|あ}いの{結果|けっか}',
  'ちゅういをうながす':'{注意|ちゅうい}を{促|うなが}す',
  'ごいりょく':'{語彙力|ごいりょく}',
  'いいかえひょうげん':'{言|い}い{換|か}え{表現|ひょうげん}',
  'しゅうしょくご':'{修飾語|しゅうしょくご}',
  'じょうほうつうしん':'{情報通信|じょうほうつうしん}',
  'むせんつうしん':'{無線通信|むせんつうしん}',
  'つうしんきろく':'{通信記録|つうしんきろく}',
  'でんぱじょうきょう':'{電波状況|でんぱじょうきょう}',
  'でんししょせき':'{電子書籍|でんししょせき}',
  'でんししゅっせき':'{電子出席|でんししゅっせき}',
  'こじんじょうほう':'{個人情報|こじんじょうほう}',
  'しつどけい':'{湿度計|しつどけい}',
  'こうすいりょう':'{降水量|こうすいりょう}',
  'ふうそく':'{風速|ふうそく}',
  'かぜむき':'{風向き|かぜむき}',
  'かみなりぐも':'{雷雲|かみなりぐも}',
  'かんそくきろく':'{観測記録|かんそくきろく}',
  'きおんけい':'{気温計|きおんけい}',
  'こうきょうこうつう':'{公共交通|こうきょうこうつう}',
  'かんこうあんない':'{観光案内|かんこうあんない}',
  'しゅっぱつじこく':'{出発時刻|しゅっぱつじこく}',
  'とうちゃくじこく':'{到着時刻|とうちゃくじこく}',
  'しゅくはくしせつ':'{宿泊施設|しゅくはくしせつ}',
  'かんこうきゃく':'{観光客|かんこうきゃく}',
  'てにもつ':'{手荷物|てにもつ}',
  'しょくぎょうせんたく':'{職業選択|しょくぎょうせんたく}',
  'けんこうかんり':'{健康管理|けんこうかんり}',
  'よぼうせっしゅ':'{予防接種|よぼうせっしゅ}',
  'かていきょうし':'{家庭教師|かていきょうし}',
  'じゅくこうし':'{塾講師|じゅくこうし}',
  'しゅうがくりょこう':'{修学旅行|しゅうがくりょこう}',
  'きょういくしせつ':'{教育施設|きょういくしせつ}',
  'じゅぎょうさんか':'{授業参加|じゅぎょうさんか}',
  'こうこうせいかつ':'{高校生活|こうこうせいかつ}',
  'そつぎょうよてい':'{卒業予定|そつぎょうよてい}',
  'がくせいしょう':'{学生証|がくせいしょう}',
  'せいせきかいじ':'{成績開示|せいせきかいじ}',
  'まちづくりけいかく':'{町作り計画|まちづくりけいかく}',
  'こうきょうじぎょう':'{公共事業|こうきょうじぎょう}',
  'こうきょうよさん':'{公共予算|こうきょうよさん}',
  'じゅうみんいけん':'{住民意見|じゅうみんいけん}',
  'ちいきかだい':'{地域課題|ちいきかだい}',
  'こうつうもう':'{交通網|こうつうもう}',
  'すみやすいまち':'{住みやすい町|すみやすいまち}',
  'あんぜんなまち':'{安全な町|あんぜんなまち}',
  'こうえんせいび':'{公園整備|こうえんせいび}',
  'みどりのほぜん':'{緑の保全|みどりのほぜん}',
  'ちゅうしんしがいち':'{中心市街地|ちゅうしんしがいち}',
  'こうがいじゅうたくち':'{郊外住宅地|こうがいじゅうたくち}',
  'こうきょうしょくぎょう':'{公共職業|こうきょうしょくぎょう}',
  'しみんそうだん':'{市民相談|しみんそうだん}',
  'せいさくへのさんか':'{政策|せいさく}への{参加|さんか}',
  'せんきょかつどう':'{選挙活動|せんきょかつどう}',
  'とうひょうりつ':'{投票率|とうひょうりつ}',
  'こうほしゃ':'{候補者|こうほしゃ}',
  'せいじしきん':'{政治資金|せいじしきん}',
  'せいとうしじ':'{政党支持|せいとうしじ}',
  'こうきょうせい':'{公共性|こうきょうせい}',
  'ちいきのじち':'{地域|ちいき}の{自治|じち}',
  'ぎかいしつもん':'{議会質問|ぎかいしつもん}',
  'せいさくひょうめい':'{政策表明|せいさくひょうめい}',
  'つきあいかた':'{付き合い方|つきあいかた}',
  'きんじょへのあいさつ':'{近所|きんじょ}への{挨拶|あいさつ}',
  'しょくばのふんいき':'{職場|しょくば}の{雰囲気|ふんいき}',
  'あいてのきもち':'{相手|あいて}の{気持|きも}ち',
  'しんらいかんけい':'{信頼関係|しんらいかんけい}',
  'いけんこうかん':'{意見交換|いけんこうかん}',
  'きょうりょくたいせい':'{協力体制|きょうりょくたいせい}',
  'ちょうせいやく':'{調整役|ちょうせいやく}',
  'しんちょうなたいど':'{慎重な態度|しんちょうなたいど}',
  'おだやかなせいかく':'{穏やかな性格|おだやかなせいかく}',
  'じぶんをみなおす':'{自分|じぶん}を{見直|みなお}す',
  'こうどうのりゆう':'{行動|こうどう}の{理由|りゆう}',
  'ことばのうけとりかた':'{言葉|ことば}の{受|う}け{取|と}り{方|かた}',
  'かんじょうのあらわれ':'{感情|かんじょう}の{表|あらわ}れ',
  'きまずいふんいき':'{気|き}まずい{雰囲気|ふんいき}',
  'しぜんなたいおう':'{自然な対応|しぜんなたいおう}',
  'ほうふなけいけん':'{豊富な経験|ほうふなけいけん}',
  'はんだんのめやす':'{判断|はんだん}の{目安|めやす}',
  'あんしんかん':'{安心感|あんしんかん}',
  'ゆうきづける':'{勇気|ゆうき}づける',
  'おもいやりのこころ':'{思|おも}いやりの{心|こころ}',
  'あやまりをうけいれる':'{謝|あやま}りを{受|う}け{入|い}れる',
  'かんしゃをあらわす':'{感謝|かんしゃ}を{表|あらわ}す',
  'こうどうにうつす':'{行動|こうどう}に{移|うつ}す',
  'ちょうさほうこく':'{調査報告|ちょうさほうこく}',
  'けんきゅうたいしょう':'{研究対象|けんきゅうたいしょう}',
  'ちょうさきかん':'{調査機関|ちょうさきかん}',
  'しりょうのしゅうしゅう':'{資料|しりょう}の{収集|しゅうしゅう}',
  'ちょうさほうほう':'{調査方法|ちょうさほうほう}',
  'ひかくたいしょう':'{比較対象|ひかくたいしょう}',
  'かいとうしゃ':'{回答者|かいとうしゃ}',
  'しゅうけいけっか':'{集計結果|しゅうけいけっか}',
  'ひょうじゅんか':'{標準化|ひょうじゅんか}',
  'ぶんせきけっか':'{分析結果|ぶんせきけっか}',
  'けんしょうけっか':'{検証結果|けんしょうけっか}',
  'けんきゅうのもくてき':'{研究|けんきゅう}の{目的|もくてき}',
  'かせつをたてる':'{仮説|かせつ}を{立|た}てる',
  'ろんぶんこうせい':'{論文構成|ろんぶんこうせい}',
  'しゅってんめいき':'{出典明記|しゅってんめいき}',
  'さんこうぶんけん':'{参考文献|さんこうぶんけん}',
  'ちゅうかんほうこく':'{中間報告|ちゅうかんほうこく}',
  'さいしゅうほうこく':'{最終報告|さいしゅうほうこく}',
  'こうひょうけっか':'{公表結果|こうひょうけっか}',
  'けんきゅうしえん':'{研究支援|けんきゅうしえん}',
  'きょうどうけんきゅう':'{共同研究|きょうどうけんきゅう}',
  'けんきゅうひ':'{研究費|けんきゅうひ}',
  'ちょうさひょう':'{調査票|ちょうさひょう}',
  'かいしゅうりつ':'{回収率|かいしゅうりつ}',
  'しょくぶつさいばい':'{植物栽培|しょくぶつさいばい}',
  'どじょうかいりょう':'{土壌改良|どじょうかいりょう}',
  'みずやりのりょう':'{水やりの量|みずやりのりょう}',
  'ひりょうぶそく':'{肥料不足|ひりょうぶそく}',
  'しゅしをまく':'{種子|しゅし}を{蒔|ま}く',
  'めがでる':'{芽|め}が{出|で}る',
  'ねをはる':'{根|ね}を{張|は}る',
  'しゅうかくりょう':'{収穫量|しゅうかくりょう}',
  'しゅうかくさぎょう':'{収穫作業|しゅうかくさぎょう}',
  'かじゅえん':'{果樹園|かじゅえん}',
  'やさいばたけ':'{野菜畑|やさいばたけ}',
  'しゅっかじき':'{出荷時期|しゅっかじき}',
  'のうさくぶつ':'{農作物|のうさくぶつ}',
  'しゅうかくぶつ':'{収穫物|しゅうかくぶつ}',
  'むのうやくさいばい':'{無農薬栽培|むのうやくさいばい}',
  'びにーるはうす':'{ビニールハウス|びにーるはうす}',
  'かんがいすい':'{灌漑水|かんがいすい}',
  'かちくしいく':'{家畜飼育|かちくしいく}',
  'しいくかんきょう':'{飼育環境|しいくかんきょう}',
  'えさのりょう':'{餌|えさ}の{量|りょう}',
  'のうぎょうきかい':'{農業機械|のうぎょうきかい}',
  'のうちほぜん':'{農地保全|のうちほぜん}',
  'しゅうかくき':'{収穫期|しゅうかくき}',
  'のうぎょうぎじゅつ':'{農業技術|のうぎょうぎじゅつ}',
  'ちいきのめいさん':'{地域|ちいき}の{名産|めいさん}',
  'しゅうかつしえん':'{就活支援|しゅうかつしえん}',
  'しょくむないよう':'{職務内容|しょくむないよう}',
  'しょくばけんがく':'{職場見学|しょくばけんがく}',
  'しごとをひきつぐ':'{仕事|しごと}を{引|ひ}き{継|つ}ぐ',
  'ひきつぎしょるい':'{引継書類|ひきつぎしょるい}',
  'しょくむぶんたん':'{職務分担|しょくむぶんたん}',
  'きんむたいせい':'{勤務体制|きんむたいせい}',
  'ちょくき':'{直勤|ちょくき}',
  'こうたいせい':'{交代制|こうたいせい}',
  'しごとのせきにん':'{仕事|しごと}の{責任|せきにん}',
  'ぶしょかんれんけい':'{部署間連携|ぶしょかんれんけい}',
  'しょくばのあんぜん':'{職場|しょくば}の{安全|あんぜん}',
  'しょくぎょうあんてい':'{職業安定|しょくぎょうあんてい}',
  'しょくばのいけん':'{職場|しょくば}の{意見|いけん}',
  'ぎょうむかいぜん':'{業務改善|ぎょうむかいぜん}',
  'かいぎのしんこう':'{会議|かいぎ}の{進行|しんこう}',
  'しりょうさくせい':'{資料作成|しりょうさくせい}',
  'ていあんないよう':'{提案内容|ていあんないよう}',
  'きかくをまとめる':'{企画|きかく}をまとめる',
  'じむしょり':'{事務処理|じむしょり}',
  'しゅうりょうほうこく':'{終了報告|しゅうりょうほうこく}',
  'せいかをあげる':'{成果|せいか}を{上|あ}げる',
  'しごとにやくだつ':'{仕事|しごと}に{役立|やくだ}つ',
  'しぜんかんさつ':'{自然観察|しぜんかんさつ}',
  'こんちゅうさいしゅう':'{昆虫採集|こんちゅうさいしゅう}',
  'やちょうかんさつ':'{野鳥観察|やちょうかんさつ}',
  'ほしぞらかんさつ':'{星空観察|ほしぞらかんさつ}',
  'しょくせい':'{植生|しょくせい}',
  'みずべのいきもの':'{水辺|みずべ}の{生|い}き{物|もの}',
  'かわのながれ':'{川|かわ}の{流|なが}れ',
  'うみのしお':'{海|うみ}の{潮|しお}',
  'さんちょうのきおん':'{山頂|さんちょう}の{気温|きおん}',
  'ちけいのへんか':'{地形|ちけい}の{変化|へんか}',
  'しぜんのめぐみ':'{自然|しぜん}の{恵|めぐ}み',
  'しょくぶつのせいちょう':'{植物|しょくぶつ}の{成長|せいちょう}',
  'こんちゅうのせいたい':'{昆虫|こんちゅう}の{生態|せいたい}',
  'どくしょくぶつ':'{毒植物|どくしょくぶつ}',
  'ほごく':'{保護区|ほごく}',
  'しぜんかんきょうちょうさ':'{自然環境調査|しぜんかんきょうちょうさ}',
  'かんさつにっき':'{観察日記|かんさつにっき}',
  'いきもののすみか':'{生|い}き{物|もの}の{住|す}み{処|か}',
  'しょくぶつのしゅうかく':'{植物|しょくぶつ}の{収穫|しゅうかく}',
  'しゅうへんのしぜん':'{周辺|しゅうへん}の{自然|しぜん}',
  'しんりんのなか':'{森林|しんりん}の{中|なか}',
  'やまみち':'{山道|やまみち}',
  'かせんしき':'{河川敷|かせんしき}',
  'みずうみのほとり':'{湖|みずうみ}の{辺|ほとり}',
  'こうざんしょくぶつ':'{高山植物|こうざんしょくぶつ}',
  'ちけい':'{地形|ちけい}',
  'さんみゃく':'{山脈|さんみゃく}',
  'こうげん':'{高原|こうげん}',
  'ぼんち':'{盆地|ぼんち}',
  'みさき':'{岬|みさき}',
  'わん':'{湾|わん}',
  'ないりく':'{内陸|ないりく}',
  'りくち':'{陸地|りくち}',
  'すいめん':'{水面|すいめん}',
  'しんかい':'{深海|しんかい}',
  'かいこう':'{海溝|かいこう}',
  'さんごしょう':'{珊瑚礁|さんごしょう}',
  'さんちょう':'{山頂|さんちょう}',
  'ふもと':'{麓|ふもと}',
  'しゃめん':'{斜面|しゃめん}',
  'がけ':'{崖|がけ}',
  'いわば':'{岩場|いわば}',
  'すいげん':'{水源|すいげん}',
  'かわぐち':'{川口|かわぐち}',
  'かわぞこ':'{川底|かわぞこ}',
  'こうずい':'{洪水|こうずい}',
  'こうずいげん':'{洪水原|こうずいげん}',
  'ちそう':'{地層|ちそう}',
  'ちひょう':'{地表|ちひょう}',
  'かんそうちたい':'{乾燥地帯|かんそうちたい}',
  'すりおろす':'{擦|す}り{下|お}ろす',
  'きざむ':'{刻|きざ}む',
  'つぶす':'{潰|つぶ}す',
  'こす':'{濾|こ}す',
  'ぬる':'{塗|ぬ}る',
  'つけこむ':'{漬|つ}け{込|こ}む',
  'ねかせる':'{寝|ね}かせる',
  'こねる':'{捏|こ}ねる',
  'のばす':'{伸|の}ばす',
  'かためる':'{固|かた}める',
  'とかす':'{溶|と}かす',
  'あわだてる':'{泡立|あわだ}てる',
  'からめる':'{絡|から}める',
  'ふりかける':'{振|ふ}りかける',
  'まぶす':'{塗|まぶ}す',
  'ひたす':'{浸|ひた}す',
  'しぼる':'{絞|しぼ}る',
  'むく':'{剥|む}く',
  'ほぐす':'{解|ほぐ}す',
  'こまぎれ':'{細切|こまぎ}れ',
  'みじんぎり':'{微塵切|みじんぎ}り',
  'せんぎり':'{千切|せんぎ}り'
});

// Additional B1 word mappings, checked against the remaining B1 vocabulary.
Object.assign(B1_KANJI,{
  'それで':'{其|そ}れで','しかし':'{然|しか}し','さらに':'{更|さら}に','ところで':'{所|ところ}で',
  'せいせき':'{成績|せいせき}','ごうかく':'{合格|ごうかく}','ふごうかく':'{不合格|ふごうかく}','よしゅう':'{予習|よしゅう}','あんき':'{暗記|あんき}','はっぴょう':'{発表|はっぴょう}','ろんぶん':'{論文|ろんぶん}','せんこう':'{専攻|せんこう}',
  'くに':'{国|くに}','ちいき':'{地域|ちいき}','とどうふけん':'{都道府県|とどうふけん}','けん':'{県|けん}','し':'{市|し}','むら':'{村|むら}','いなか':'{田舎|いなか}','とかい':'{都会|とかい}','しゅと':'{首都|しゅと}','こっきょう':'{国境|こっきょう}','たいりく':'{大陸|たいりく}','はんとう':'{半島|はんとう}','かいがん':'{海岸|かいがん}','みなと':'{港|みなと}','たき':'{滝|たき}','たに':'{谷|たに}','おか':'{丘|おか}','へいや':'{平野|へいや}','さばく':'{砂漠|さばく}','どうくつ':'{洞窟|どうくつ}','おんせん':'{温泉|おんせん}','ふんか':'{噴火|ふんか}','かざん':'{火山|かざん}','しまぐに':'{島国|しまぐに}','きた':'{北|きた}','みなみ':'{南|みなみ}','ひがし':'{東|ひがし}','にし':'{西|にし}','ちゅうおう':'{中央|ちゅうおう}',
  'やく':'{焼|や}く','にる':'{煮|に}る','ゆでる':'{茹|ゆ}でる','むす':'{蒸|む}す','あげる':'{揚|あ}げる','いためる':'{炒|いた}める','きる':'{切|き}る','まぜる':'{混|ま}ぜる','そそぐ':'{注|そそ}ぐ','あたためる':'{温|あたた}める','さます':'{冷|さ}ます','こげる':'{焦|こ}げる','あじ':'{味|あじ}','におい':'{匂|にお}い','しょっかん':'{食感|しょっかん}','ざいりょう':'{材料|ざいりょう}','ぶんりょう':'{分量|ぶんりょう}','したごしらえ':'{下|した}ごしらえ','もりつけ':'{盛|も}り{付|つ}け','なま':'{生|なま}','しんせん':'{新鮮|しんせん}','くさる':'{腐|くさ}る','しょうみきげん':'{賞味期限|しょうみきげん}','ほぞんする':'{保存|ほぞん}する','れいとう':'{冷凍|れいとう}','かいとう':'{解凍|かいとう}','あじみ':'{味見|あじみ}','おかわり':'お{代|か}わり','たべのこし':'{食|た}べ{残|のこ}し','うすぎり':'{薄切|うすぎ}り','あつぎり':'{厚切|あつぎ}り','ひとくちだい':'{一口大|ひとくちだい}',
  'じむしょ':'{事務所|じむしょ}','うけつけ':'{受付|うけつけ}','かいぎしつ':'{会議室|かいぎしつ}','せき':'{席|せき}','しょるい':'{書類|しょるい}','けいやく':'{契約|けいやく}','みつもり':'{見積|みつ}もり','せいきゅうしょ':'{請求書|せいきゅうしょ}','りょうしゅう':'{領収|りょうしゅう}','きゅうりょう':'{給料|きゅうりょう}','ざんぎょう':'{残業|ざんぎょう}','しゅっきん':'{出勤|しゅっきん}','たいきん':'{退勤|たいきん}','きゅうけい':'{休憩|きゅうけい}','ゆうきゅう':'{有給|ゆうきゅう}','めんせつ':'{面接|めんせつ}','りれきしょ':'{履歴書|りれきしょ}','さいよう':'{採用|さいよう}','たいしょく':'{退職|たいしょく}','てんしょく':'{転職|てんしょく}','ぶしょ':'{部署|ぶしょ}','たんとう':'{担当|たんとう}','ぎょうむ':'{業務|ぎょうむ}','こうりつ':'{効率|こうりつ}','せいか':'{成果|せいか}','きげん':'{期限|きげん}','しゅうせい':'{修正|しゅうせい}','かくにん':'{確認|かくにん}','しょうにん':'{承認|しょうにん}','ていしゅつ':'{提出|ていしゅつ}','しょくいんしつ':'{職員室|しょくいんしつ}','きんむひょう':'{勤務表|きんむひょう}','しゅうろう':'{就労|しゅうろう}','きゅうしょく':'{求職|きゅうしょく}','さいしゅうめんせつ':'{最終面接|さいしゅうめんせつ}','しょくばたいけん':'{職場体験|しょくばたいけん}','ぎょうむないよう':'{業務内容|ぎょうむないよう}','こうむ':'{公務|こうむ}','ひきつぎしょ':'{引継書|ひきつぎしょ}','しょくばふっき':'{職場復帰|しょくばふっき}','しゅっちょうひ':'{出張費|しゅっちょうひ}','しょくむけんげん':'{職務権限|しょくむけんげん}','こうせいひ':'{厚生費|こうせいひ}','かんりしょく':'{管理職|かんりしょく}','しょくちょう':'{職長|しょくちょう}','ぶちょう':'{部長|ぶちょう}','かちょう':'{課長|かちょう}','しゅにん':'{主任|しゅにん}','しょくばのきまり':'{職場|しょくば}の{決|き}まり','ぎょうむれんらく':'{業務連絡|ぎょうむれんらく}','きゅうかしんせい':'{休暇申請|きゅうかしんせい}','たいしょくきん':'{退職金|たいしょくきん}','じんじひょうか':'{人事評価|じんじひょうか}','しょくいんかいぎ':'{職員会議|しょくいんかいぎ}','きぎょうねんきん':'{企業年金|きぎょうねんきん}','きゅうよたいけい':'{給与体系|きゅうよたいけい}','じんじかんり':'{人事管理|じんじかんり}','じんじいどう':'{人事異動|じんじいどう}','じんじこうか':'{人事考課|じんじこうか}','しょくばけんしゅう':'{職場研修|しょくばけんしゅう}','しょくむけん':'{職務権|しょくむけん}','しゅうぎょうじかん':'{就業時間|しゅうぎょうじかん}','ふれっくすせい':'フレックス{制|せい}','じたんきんむ':'{時短勤務|じたんきんむ}','ざいたくせいど':'{在宅制度|ざいたくせいど}','しょくばふっきしえん':'{職場復帰支援|しょくばふっきしえん}','しょくばない':'{職場内|しょくばない}','しょくばがい':'{職場外|しょくばがい}','ひょうかせいど':'{評価制度|ひょうかせいど}','めんだんきろく':'{面談記録|めんだんきろく}','しょくむぶんせき':'{職務分析|しょくむぶんせき}','しょくぎょうのうりょく':'{職業能力|しょくぎょうのうりょく}','しょくばふうど':'{職場風土|しょくばふうど}','きゅうよかいてい':'{給与改定|きゅうよかいてい}','しょうよせいど':'{賞与制度|しょうよせいど}','ろうどうけいやく':'{労働契約|ろうどうけいやく}','しょくばないかくさ':'{職場内格差|しょくばないかくさ}','ろうさいほけん':'{労災保険|ろうさいほけん}','しょくいんけんしゅう':'{職員研修|しょくいんけんしゅう}','ぎょうむひょうか':'{業務評価|ぎょうむひょうか}','でんわかいぎ':'{電話会議|でんわかいぎ}','びでおかいぎ':'ビデオ{会議|かいぎ}','しゅっせきしゃ':'{出席者|しゅっせきしゃ}','けっせき':'{欠席|けっせき}','ぎだい':'{議題|ぎだい}','しんぎ':'{審議|しんぎ}','けっていじこう':'{決定事項|けっていじこう}','ほうこくしょ':'{報告書|ほうこくしょ}','ていあんしょ':'{提案書|ていあんしょ}','そえじょう':'{添|そ}え{状|じょう}','めいし':'{名刺|めいし}','しゃない':'{社内|しゃない}','しゃがい':'{社外|しゃがい}','ほんしゃ':'{本社|ほんしゃ}','してん':'{支店|してん}','そうむ':'{総務|そうむ}','けいり':'{経理|けいり}','じんじ':'{人事|じんじ}','はっちゅう':'{発注|はっちゅう}','のうひん':'{納品|のうひん}','はっそう':'{発送|はっそう}','ざいむ':'{財務|ざいむ}','けいえい':'{経営|けいえい}',
  'まんぞく':'{満足|まんぞく}','ふまん':'{不満|ふまん}','こうふん':'{興奮|こうふん}','かんどう':'{感動|かんどう}','しつぼう':'{失望|しつぼう}','こうかい':'{後悔|こうかい}','ほこり':'{誇|ほこ}り','じしん':'{自信|じしん}','ゆうき':'{勇気|ゆうき}','おそれ':'{恐|おそ}れ','いらいら':'{苛々|いらいら}','おちつく':'{落|お}ち{着|つ}く','なやむ':'{悩|なや}む','あきらめる':'{諦|あきら}める','がんばる':'{頑張|がんば}る','たえる':'{耐|た}える','こらえる':'{堪|こら}える','あこがれる':'{憧|あこが}れる','うらやましい':'{羨|うらや}ましい','ねたむ':'{妬|ねた}む','おそれる':'{恐|おそ}れる','きたい':'{期待|きたい}','ねがい':'{願|ねが}い','いのり':'{祈|いの}り','あい':'{愛|あい}','にくしみ':'{憎|にく}しみ','よろこび':'{喜|よろこ}び',
  'ごみ':'{塵|ごみ}','ごみばこ':'{塵箱|ごみばこ}','ぶんべつ':'{分別|ぶんべつ}','さいりよう':'{再利用|さいりよう}','おせん':'{汚染|おせん}','たいき':'{大気|たいき}','すいしつ':'{水質|すいしつ}','ちきゅう':'{地球|ちきゅう}','おんだんか':'{温暖化|おんだんか}','きこう':'{気候|きこう}','きおん':'{気温|きおん}','はいきがす':'{排気|はいき}ガス','にさんかたんそ':'{二酸化炭素|にさんかたんそ}','でんりょく':'{電力|でんりょく}','たいようこう':'{太陽光|たいようこう}','ふうりょく':'{風力|ふうりょく}','せきゆ':'{石油|せきゆ}','せきたん':'{石炭|せきたん}','てんねんがす':'{天然|てんねん}ガス','しょうえね':'{省|しょう}エネ','せつでん':'{節電|せつでん}','せっすい':'{節水|せっすい}','ほご':'{保護|ほご}','ほぜん':'{保全|ほぜん}','ぜつめつ':'{絶滅|ぜつめつ}','やせい':'{野生|やせい}','しょくぶつ':'{植物|しょくぶつ}','せいぶつ':'{生物|せいぶつ}','かんきょうふか':'{環境負荷|かんきょうふか}','かんきょうひょうか':'{環境評価|かんきょうひょうか}','かんきょうかんり':'{環境管理|かんきょうかんり}','かんきょうほうしん':'{環境方針|かんきょうほうしん}','かんきょうもくひょう':'{環境目標|かんきょうもくひょう}','かんきょうきょうてい':'{環境協定|かんきょうきょうてい}','かんきょうきょうりょく':'{環境協力|かんきょうきょうりょく}','かんきょうじょうほう':'{環境情報|かんきょうじょうほう}','かんきょうきろく':'{環境記録|かんきょうきろく}','かんきょうかつどう':'{環境活動|かんきょうかつどう}','しぜんしげん':'{自然資源|しぜんしげん}','しげんかつよう':'{資源活用|しげんかつよう}','しげんじゅんかん':'{資源循環|しげんじゅんかん}','こうじょうはいすい':'{工場排水|こうじょうはいすい}','はいきぶつしょり':'{廃棄物処理|はいきぶつしょり}','おせんげん':'{汚染源|おせんげん}','だいきぼかいはつ':'{大規模開発|だいきぼかいはつ}','しぜんさいせい':'{自然再生|しぜんさいせい}','うみのほご':'{海|うみ}の{保護|ほご}','せいたいけいほぜん':'{生態系保全|せいたいけいほぜん}','きこうたいさく':'{気候対策|きこうたいさく}','おんだんかたいさく':'{温暖化対策|おんだんかたいさく}','かんきょうきじゅんち':'{環境基準値|かんきょうきじゅんち}','かんきょうほうれい':'{環境法令|かんきょうほうれい}','かんきょうぜいせい':'{環境税制|かんきょうぜいせい}','こうがいぼうし':'{公害防止|こうがいぼうし}','すいおせん':'{水汚染|すいおせん}','どじょうおせん':'{土壌汚染|どじょうおせん}','おんしつこうか':'{温室効果|おんしつこうか}','こうがい':'{公害|こうがい}','そうおん':'{騒音|そうおん}','しんりんはかい':'{森林破壊|しんりんはかい}','さばくか':'{砂漠化|さばくか}','かんきょうえいきょう':'{環境影響|かんきょうえいきょう}','かんきょうきじゅん':'{環境基準|かんきょうきじゅん}','かんきょうもんだい':'{環境問題|かんきょうもんだい}','しげんごみ':'{資源|しげん}ごみ','ゆうがいぶっしつ':'{有害物質|ゆうがいぶっしつ}','はいすい':'{排水|はいすい}','はいきぶつ':'{廃棄物|はいきぶつ}','しょぶん':'{処分|しょぶん}','しょうきゃく':'{焼却|しょうきゃく}','うめたて':'{埋|う}め{立|た}て','かんきょうぜい':'{環境税|かんきょうぜい}','でんきじどうしゃ':'{電気自動車|でんきじどうしゃ}','ふんじん':'{粉塵|ふんじん}','しぜんえねるぎー':'{自然|しぜん}エネルギー','しょうひでんりょく':'{消費電力|しょうひでんりょく}','つうしん':'{通信|つうしん}','つうち':'{通知|つうち}','きどう':'{起動|きどう}','しゅうりょう':'{終了|しゅうりょう}','さいきどう':'{再起動|さいきどう}','とうろく':'{登録|とうろく}','りようしゃ':'{利用者|りようしゃ}','きのう':'{機能|きのう}'
});
// More B1 mappings for technology, plants, health, arts, and weather.
Object.assign(B1_KANJI,{
  'こうじょうせい':'{向上性|こうじょうせい}','ろぐいん':'ログイン','ろぐあうと':'ログアウト','あかうんと':'アカウント','そうさ':'{操作|そうさ}','しよう':'{仕様|しよう}','しすてむ':'システム','でーた':'データ','ふぁいる':'ファイル','ふぉるだ':'フォルダ','だうんろーど':'ダウンロード','あっぷろーど':'アップロード','いんすとーる':'インストール','あんいんすとーる':'アンインストール','ばっくあっぷ':'バックアップ','ふっきゅう':'{復旧|ふっきゅう}','えらー':'エラー','ばぐ':'バグ','しゅうふく':'{修復|しゅうふく}','せきゅりてぃ':'セキュリティ','あんごう':'{暗号|あんごう}','にんしょう':'{認証|にんしょう}','せつぞく':'{接続|せつぞく}','ぱそこん':'パソコン','たぶれっと':'タブレット','すまーとふぉん':'スマートフォン','へっどほん':'ヘッドホン','まいく':'マイク','かめら':'カメラ','れんず':'レンズ','ばってりー':'バッテリー','じゅうでんき':'{充電器|じゅうでんき}','けーぶる':'ケーブル','さーばー':'サーバー','くらうど':'クラウド','ういるす':'ウイルス','しすてむこうしん':'{システム更新|しすてむこうしん}','そざい':'{素材|そざい}','へんしゅう':'{編集|へんしゅう}','きょうゆう':'{共有|きょうゆう}','じどうほぞん':'{自動保存|じどうほぞん}','あくせす':'アクセス','けんげん':'{権限|けんげん}','ふくごうにんしょう':'{複合認証|ふくごうにんしょう}','じょうほうろうえい':'{情報漏洩|じょうほうろうえい}','しょうひょう':'{商標|しょうひょう}','とくちょう':'{特徴|とくちょう}','ふきゅう':'{普及|ふきゅう}','りようじょうきょう':'{利用状況|りようじょうきょう}','りようきやく':'{利用規約|りようきやく}','たいおうきしゅ':'{対応機種|たいおうきしゅ}','ぷろぐらむげんご':'プログラム{言語|げんご}','げんごしょり':'{言語処理|げんごしょり}','おーぷんそーす':'オープンソース','じっそう':'{実装|じっそう}','かいはつかんきょう':'{開発環境|かいはつかんきょう}','じどうか':'{自動化|じどうか}','せいごうせい':'{整合性|せいごうせい}','そうごうせい':'{総合性|そうごうせい}','しんごう':'{信号|しんごう}','でーたしょり':'データ{処理|しょり}','でーたしゅうしゅう':'データ{収集|しゅうしゅう}','しすてむかんり':'システム{管理|かんり}','そうさせい':'{操作性|そうさせい}','あくせすせい':'アクセス{性|せい}','たいきゅうせい':'{耐久性|たいきゅうせい}','おうとうせい':'{応答性|おうとうせい}','かくちょうせい':'{拡張性|かくちょうせい}','きょうゆうかのう':'{共有可能|きょうゆうかのう}','でんしけんしょう':'{電子検証|でんしけんしょう}','けんさくきのう':'{検索機能|けんさくきのう}','じょうほうか':'{情報化|じょうほうか}','でんしけいさん':'{電子計算|でんしけいさん}','あぷりけーしょん':'アプリケーション','ふごうか':'{符号化|ふごうか}','でんししょり':'{電子処理|でんししょり}','そうごうしすてむ':'{総合|そうごう}システム','じょうほうきょうゆう':'{情報共有|じょうほうきょうゆう}','しすてむこうちく':'システム{構築|こうちく}','でーたれんけい':'データ{連携|れんけい}','じんこうちのう':'{人工知能|じんこうちのう}','きかいがくしゅう':'{機械学習|きかいがくしゅう}','でーたべーす':'データベース','じょうほうせきゅりてぃ':'{情報|じょうほう}セキュリティ','さいばーこうげき':'サイバー{攻撃|こうげき}','ふせいあくせす':'{不正|ふせい}アクセス','でんししょうめい':'{電子証明|でんししょうめい}','こじんにんしょう':'{個人認証|こじんにんしょう}','でんしけいやく':'{電子契約|でんしけいやく}','ぶろっくちぇーん':'ブロックチェーン','つうしんりょう':'{通信量|つうしんりょう}','こうそくつうしん':'{高速通信|こうそくつうしん}','つうしんしょうがい':'{通信障害|つうしんしょうがい}','でんぱ':'{電波|でんぱ}','こうせん':'{光線|こうせん}','おんせいにんしき':'{音声認識|おんせいにんしき}','じどうほんやく':'{自動翻訳|じどうほんやく}','がぞうにんしき':'{画像認識|がぞうにんしき}','あんぜんせい':'{安全性|あんぜんせい}','ふくごうか':'{複合化|ふくごうか}','しんらいせい':'{信頼性|しんらいせい}','かどうりつ':'{稼働率|かどうりつ}',
  'さくら':'{桜|さくら}','うめ':'{梅|うめ}','ばら':'{薔薇|ばら}','ひまわり':'{向日葵|ひまわり}','ちゅーりっぷ':'チューリップ','ゆり':'{百合|ゆり}','きく':'{菊|きく}','たんぽぽ':'{蒲公英|たんぽぽ}','あじさい':'{紫陽花|あじさい}','すみれ':'{菫|すみれ}','たけ':'{竹|たけ}','まつ':'{松|まつ}','すぎ':'{杉|すぎ}','もみじ':'{紅葉|もみじ}','いちょう':'{銀杏|いちょう}','えだ':'{枝|えだ}','はっぱ':'{葉|は}っぱ','ね':'{根|ね}','み':'{実|み}','たね':'{種|たね}','つぼみ':'{蕾|つぼみ}','はなびら':'{花|はな}びら','くき':'{茎|くき}','こけ':'{苔|こけ}','しばふ':'{芝生|しばふ}','はたけ':'{畑|はたけ}','たんぼ':'{田|た}んぼ','みずやり':'{水|みず}やり','うえる':'{植|う}える','さく':'{咲|さ}く','ねっこ':'{根|ね}っこ','しんめ':'{新芽|しんめ}','めばえ':'{芽生|めば}え','おしべ':'{雄蕊|おしべ}','めしべ':'{雌蕊|めしべ}','かふん':'{花粉|かふん}','じゅふん':'{受粉|じゅふん}','おばな':'{雄花|おばな}','ごま':'{胡麻|ごま}','かだん':'{花壇|かだん}','はちうえ':'{鉢植|はちう}え','うえきばち':'{植木鉢|うえきばち}','えんげい':'{園芸|えんげい}','しょくぶつえん':'{植物園|しょくぶつえん}','くさばな':'{草花|くさばな}','まき':'{蒔|ま}き','おちば':'{落|お}ち{葉|ば}','かれは':'{枯|か}れ{葉|は}','しんりん':'{森林|しんりん}','じゅりん':'{樹林|じゅりん}','じょうりょくじゅ':'{常緑樹|じょうりょくじゅ}','しんようじゅ':'{針葉樹|しんようじゅ}','かんようしょくぶつ':'{観葉植物|かんようしょくぶつ}','かんそう':'{乾燥|かんそう}',
  'しょうじょう':'{症状|しょうじょう}','ずつう':'{頭痛|ずつう}','ふくつう':'{腹痛|ふくつう}','はきけ':'{吐|は}き{気|け}','めまい':'{目眩|めまい}','はなみず':'{鼻水|はなみず}','くしゃみ':'{嚔|くしゃみ}','のど':'{喉|のど}','はれる':'{腫|は}れる','ほね':'{骨|ほね}','きんにく':'{筋肉|きんにく}','けつえき':'{血液|けつえき}','しんぞう':'{心臓|しんぞう}','はい':'{肺|はい}','い':'{胃|い}','ちょう':'{腸|ちょう}','ひふ':'{皮膚|ひふ}','めがね':'{眼鏡|めがね}','こんたくと':'コンタクト','しょほうせん':'{処方箋|しょほうせん}','ちゅうしゃ':'{注射|ちゅうしゃ}','てんてき':'{点滴|てんてき}','けんさ':'{検査|けんさ}','しゅじゅつ':'{手術|しゅじゅつ}','にゅういん':'{入院|にゅういん}','たいいん':'{退院|たいいん}','かいふく':'{回復|かいふく}','よぼう':'{予防|よぼう}','えいせい':'{衛生|えいせい}','かんせんしょう':'{感染症|かんせんしょう}','かんせんけいろ':'{感染経路|かんせんけいろ}','しょうどくえき':'{消毒液|しょうどくえき}','たいおうりょく':'{対応力|たいおうりょく}','めんえき':'{免疫|めんえき}','めんえきりょく':'{免疫力|めんえきりょく}','かんせんよぼう':'{感染予防|かんせんよぼう}','しょうじょうかんり':'{症状管理|しょうじょうかんり}','ちりょうほう':'{治療法|ちりょうほう}','しんりょうか':'{診療科|しんりょうか}','けんこうほけん':'{健康保険|けんこうほけん}','ほけんりょう':'{保険料|ほけんりょう}','かんじゃすう':'{患者数|かんじゃすう}','いりょうきかん':'{医療機関|いりょうきかん}','いりょうひ':'{医療費|いりょうひ}','にゅういんひ':'{入院費|にゅういんひ}','かんご':'{看護|かんご}','かんごきろく':'{看護記録|かんごきろく}','しんたいけんさ':'{身体検査|しんたいけんさ}','けつえきけんさ':'{血液検査|けつえきけんさ}','にょうけんさ':'{尿検査|にょうけんさ}','ほうしゃせん':'{放射線|ほうしゃせん}','ほうしゃせんちりょう':'{放射線治療|ほうしゃせんちりょう}','とうつう':'{疼痛|とうつう}','かんわけあ':'{緩和|かんわ}ケア','しょくじりょうほう':'{食事療法|しょくじりょうほう}','りはびり':'リハビリ','こうれいしゃいりょう':'{高齢者医療|こうれいしゃいりょう}','しょうにいりょう':'{小児医療|しょうにいりょう}','いりょうそうだん':'{医療相談|いりょうそうだん}','じゅしん':'{受診|じゅしん}','ないか':'{内科|ないか}','げか':'{外科|げか}','しょうにか':'{小児科|しょうにか}','がんか':'{眼科|がんか}','しか':'{歯科|しか}','せいしんか':'{精神科|せいしんか}','びょうとう':'{病棟|びょうとう}','がいらい':'{外来|がいらい}','しんさつ':'{診察|しんさつ}','しんだん':'{診断|しんだん}','ちりょう':'{治療|ちりょう}','とうやく':'{投薬|とうやく}','ふくさよう':'{副作用|ふくさよう}','かんじゃ':'{患者|かんじゃ}','かんごし':'{看護師|かんごし}','いし':'{医師|いし}','けんおん':'{検温|けんおん}','けつあつ':'{血圧|けつあつ}','たいおん':'{体温|たいおん}','しんぱく':'{心拍|しんぱく}','つういん':'{通院|つういん}','ほうたい':'{包帯|ほうたい}','しょうどく':'{消毒|しょうどく}','まんせい':'{慢性|まんせい}','きゅうせい':'{急性|きゅうせい}',
  'げいじゅつ':'{芸術|げいじゅつ}','さくひん':'{作品|さくひん}','てんらんかい':'{展覧会|てんらんかい}','えんげき':'{演劇|えんげき}','ぶたい':'{舞台|ぶたい}','きゃくせき':'{客席|きゃくせき}','かんきゃく':'{観客|かんきゃく}','こうえん':'{公演|こうえん}','えんそう':'{演奏|えんそう}','おんがくたい':'{音楽隊|おんがくたい}','がっき':'{楽器|がっき}','おんぷ':'{音符|おんぷ}','りずむ':'リズム','めろでぃー':'メロディー','かし':'{歌詞|かし}','さっきょく':'{作曲|さっきょく}','さくし':'{作詞|さくし}','ろくが':'{録画|ろくが}','かんとく':'{監督|かんとく}','きゃくほん':'{脚本|きゃくほん}','ものがたり':'{物語|ものがたり}','しゅじんこう':'{主人公|しゅじんこう}','とうじょうじんぶつ':'{登場人物|とうじょうじんぶつ}','けつまつ':'{結末|けつまつ}','ひょうげん':'{表現|ひょうげん}','そうぞう':'{想像|そうぞう}','そうさく':'{創作|そうさく}','でんせつ':'{伝説|でんせつ}','しんわ':'{神話|しんわ}','すいさい':'{水彩|すいさい}','あぶらえ':'{油絵|あぶらえ}','にほんが':'{日本画|にほんが}','すみえ':'{墨絵|すみえ}','ちょうこく':'{彫刻|ちょうこく}','ぞうけい':'{造形|ぞうけい}','とうげい':'{陶芸|とうげい}','やきもの':'{焼|や}き{物|もの}','しょどう':'{書道|しょどう}','しゃしんてん':'{写真展|しゃしんてん}','がざい':'{画材|がざい}','えのぐ':'{絵|え}の{具|ぐ}','ふで':'{筆|ふで}','すずり':'{硯|すずり}','すみ':'{墨|すみ}','かんしょう':'{鑑賞|かんしょう}','ひょうろん':'{評論|ひょうろん}','がろう':'{画廊|がろう}','そうてい':'{装丁|そうてい}','いしょう':'{衣装|いしょう}','てんじ':'{展示|てんじ}','こうさく':'{工作|こうさく}','はいけい':'{背景|はいけい}','いろづかい':'{色使|いろづか}い',
  'てんきよほう':'{天気予報|てんきよほう}','よほう':'{予報|よほう}','はれ':'{晴|は}れ','くもり':'{曇|くも}り','こさめ':'{小雨|こさめ}','おおあめ':'{大雨|おおあめ}','ゆきぐも':'{雪雲|ゆきぐも}','ふぶき':'{吹雪|ふぶき}','ひょう':'{雹|ひょう}','しも':'{霜|しも}','きり':'{霧|きり}','つゆ':'{梅雨|つゆ}'
});
// Final B1 theme mappings for weather, language, music, community, and safety.
Object.assign(B1_KANJI,{
  'しつど':'{湿度|しつど}','さいこうきおん':'{最高気温|さいこうきおん}','さいていきおん':'{最低気温|さいていきおん}','こうすいかくりつ':'{降水確率|こうすいかくりつ}','きあつ':'{気圧|きあつ}','こうきあつ':'{高気圧|こうきあつ}','ていきあつ':'{低気圧|ていきあつ}','ぜんせん':'{前線|ぜんせん}','ぼうふう':'{暴風|ぼうふう}','どしゃくずれ':'{土砂崩|どしゃくず}れ','ひでり':'{日照|ひで}り','ねったいや':'{熱帯夜|ねったいや}','もうしょ':'{猛暑|もうしょ}','かんぱ':'{寒波|かんぱ}','らいう':'{雷雨|らいう}','らいめい':'{雷鳴|らいめい}','かみなり':'{雷|かみなり}','つむじかぜ':'{旋風|つむじかぜ}','たつまき':'{竜巻|たつまき}','りゅうひょう':'{流氷|りゅうひょう}','かいふう':'{海風|かいふう}','りくふう':'{陸風|りくふう}','むしあつさ':'{蒸|む}し{暑|あつ}さ','しゅうちゅうごうう':'{集中豪雨|しゅうちゅうごうう}','ゆうだち':'{夕立|ゆうだち}','にわかあめ':'にわか{雨|あめ}','あられ':'{霰|あられ}','つらら':'{氷柱|つらら}','こおり':'{氷|こおり}','かんとう':'{寒冬|かんとう}','ねっちゅうしょう':'{熱中症|ねっちゅうしょう}','かんそくき':'{観測器|かんそくき}','こうずいけいほう':'{洪水警報|こうずいけいほう}','ぼうふうけいほう':'{暴風警報|ぼうふうけいほう}','てんこう':'{天候|てんこう}',
  'はつおん':'{発音|はつおん}','あくせんと':'アクセント','いんとねーしょん':'イントネーション','ぶんぽう':'{文法|ぶんぽう}','ごい':'{語彙|ごい}','たんご':'{単語|たんご}','ぶん':'{文|ぶん}','ぶんしょう':'{文章|ぶんしょう}','だんらく':'{段落|だんらく}','もじ':'{文字|もじ}','ひらがな':'{平仮名|ひらがな}','かたかな':'{片仮名|かたかな}','ろーまじ':'{ローマ字|ろーまじ}','おんせつ':'{音節|おんせつ}','どうし':'{動詞|どうし}','けいようし':'{形容詞|けいようし}','じょし':'{助詞|じょし}','じせい':'{時制|じせい}','かこけい':'{過去形|かこけい}','ひてい':'{否定|ひてい}','ぎもん':'{疑問|ぎもん}','めいれい':'{命令|めいれい}','けいご':'{敬語|けいご}','そんけいご':'{尊敬語|そんけいご}','けんじょうご':'{謙譲語|けんじょうご}','ふつうけい':'{普通形|ふつうけい}','ていねいご':'{丁寧語|ていねいご}','れいぶん':'{例文|れいぶん}',
  'おんかい':'{音階|おんかい}','おんてい':'{音程|おんてい}','おんしつ':'{音質|おんしつ}','おんりょう':'{音量|おんりょう}','おんがくかい':'{音楽会|おんがくかい}','がっしょう':'{合唱|がっしょう}','どくしょう':'{独唱|どくしょう}','きょく':'{曲|きょく}','しんきょく':'{新曲|しんきょく}','めいきょく':'{名曲|めいきょく}','こもりうた':'{子守歌|こもりうた}','どうよう':'{童謡|どうよう}','みんよう':'{民謡|みんよう}','こてんおんがく':'{古典音楽|こてんおんがく}','でんしおんがく':'{電子音楽|でんしおんがく}','かんげんがく':'{管弦楽|かんげんがく}','げんがっき':'{弦楽器|げんがっき}','かんがっき':'{管楽器|かんがっき}','だがっき':'{打楽器|だがっき}','ばいおりん':'バイオリン','ふるーと':'フルート','とらんぺっと':'トランペット','ちぇろ':'チェロ','くらりねっと':'クラリネット','おーぼえ':'オーボエ','はーぷ':'ハープ','がくふ':'{楽譜|がくふ}','れんだん':'{連弾|れんだん}','そっきょう':'{即興|そっきょう}','ちょうし':'{調子|ちょうし}','わおん':'{和音|わおん}','ふし':'{節|ふし}','ひびき':'{響|ひび}き','はく':'{拍|はく}','びょうし':'{拍子|びょうし}','てんぽ':'テンポ','きょくちょう':'{曲調|きょくちょう}','ちょうおん':'{長音|ちょうおん}','おんしょく':'{音色|おんしょく}','くちぶえ':'{口笛|くちぶえ}','がくてん':'{楽典|がくてん}','どれみ':'ドレミ','おんさ':'{音叉|おんさ}','めとろのーむ':'メトロノーム','ちゅーなー':'チューナー','ぴっく':'ピック','ばち':'{撥|ばち}','ぺだる':'ペダル','ゆびづかい':'{指使|ゆびづか}い','れんしゅうきょく':'{練習曲|れんしゅうきょく}','おんがくしつ':'{音楽室|おんがくしつ}','えんそうしゃ':'{演奏者|えんそうしゃ}','ひょうげんりょく':'{表現力|ひょうげんりょく}',
  'ちょうないかい':'{町内会|ちょうないかい}','じちかい':'{自治会|じちかい}','ぼらんてぃあ':'ボランティア','ぼきん':'{募金|ぼきん}','きふ':'{寄付|きふ}','かいご':'{介護|かいご}','ほいくえん':'{保育園|ほいくえん}','ようちえん':'{幼稚園|ようちえん}','じどうかん':'{児童館|じどうかん}','こうみんかん':'{公民館|こうみんかん}','しゅうかい':'{集会|しゅうかい}','かいらんばん':'{回覧板|かいらんばん}','おしらせ':'お{知|し}らせ','けいじばん':'{掲示板|けいじばん}','まちづくり':'{町|まち}づくり','ぼうさい':'{防災|ぼうさい}','ひなん':'{避難|ひなん}','ひなんじょ':'{避難所|ひなんじょ}','ひじょうぐち':'{非常口|ひじょうぐち}','きゅうえん':'{救援|きゅうえん}','きゅうじょ':'{救助|きゅうじょ}','さいがい':'{災害|さいがい}','ひさいしゃ':'{被災者|ひさいしゃ}','しえん':'{支援|しえん}','きょうどう':'{共同|きょうどう}','こうりゅう':'{交流|こうりゅう}','さんか':'{参加|さんか}','じゅうみんかつどう':'{住民活動|じゅうみんかつどう}','ちいきじゅうみん':'{地域住民|ちいきじゅうみん}','じゅうみんそうかい':'{住民総会|じゅうみんそうかい}','ちいきしゃかい':'{地域社会|ちいきしゃかい}','ちいきふくし':'{地域福祉|ちいきふくし}','みんせいいいん':'{民生委員|みんせいいいん}','しゃかいふくしし':'{社会福祉士|しゃかいふくしし}','こどもしえん':'{子|こ}ども{支援|しえん}','こうれいしゃふくし':'{高齢者福祉|こうれいしゃふくし}','しょうがいしゃしえん':'{障害者支援|しょうがいしゃしえん}','せいかつそうだん':'{生活相談|せいかつそうだん}','ふくししせつ':'{福祉施設|ふくししせつ}','きょうどうくみあい':'{協同組合|きょうどうくみあい}','ちいきぼらんてぃあ':'{地域|ちいき}ボランティア','じゅうみんさんか':'{住民参加|じゅうみんさんか}','ちいきぎょうせい':'{地域行政|ちいきぎょうせい}','こうみんかんこうざ':'{公民館講座|こうみんかんこうざ}','ちいきかつどうほうこく':'{地域活動報告|ちいきかつどうほうこく}','しみんこうざ':'{市民講座|しみんこうざ}','しみんかつどう':'{市民活動|しみんかつどう}','みんかんだんたい':'{民間団体|みんかんだんたい}','かつどうきょてん':'{活動拠点|かつどうきょてん}','ちいききょういく':'{地域教育|ちいききょういく}','じゅうみんいしき':'{住民意識|じゅうみんいしき}','こうきょうりえき':'{公共利益|こうきょうりえき}','ふくしせいさく':'{福祉政策|ふくしせいさく}','ちいきしげん':'{地域資源|ちいきしげん}','たすけあいかつどう':'{助|たす}け{合|あ}い{活動|かつどう}','こうれいしゃかい':'{高齢社会|こうれいしゃかい}','こうきょうさーびす':'{公共|こうきょう}サービス','ちいきぼうさい':'{地域防災|ちいきぼうさい}','ぼうさいくんれん':'{防災訓練|ぼうさいくんれん}','じゅんかい':'{巡回|じゅんかい}','みまもり':'{見守|みまも}り','せいそうかつどう':'{清掃活動|せいそうかつどう}','ごみひろい':'ごみ{拾|ひろ}い','こうれいしゃしえん':'{高齢者支援|こうれいしゃしえん}','こどもかい':'{子|こ}ども{会|かい}','あいさつうんどう':'{挨拶運動|あいさつうんどう}','こうほうし':'{広報誌|こうほうし}','ちいきほうそう':'{地域放送|ちいきほうそう}','じゅうみんひょう':'{住民票|じゅうみんひょう}','せたい':'{世帯|せたい}','じゅうみん':'{住民|じゅうみん}','かいちょう':'{会長|かいちょう}','やくいん':'{役員|やくいん}','そうかい':'{総会|そうかい}','ぎじろく':'{議事録|ぎじろく}','かいひ':'{会費|かいひ}','こうえき':'{公益|こうえき}','ちいきれんけい':'{地域連携|ちいきれんけい}','たすけあい':'{助|たす}け{合|あ}い',
  'きんきゅう':'{緊急|きんきゅう}','ひじょう':'{非常|ひじょう}','きゅうきゅう':'{救急|きゅうきゅう}','きゅうきゅうたい':'{救急隊|きゅうきゅうたい}','かじ':'{火事|かじ}','かさい':'{火災|かさい}','しょうか':'{消火|しょうか}','けむり':'{煙|けむり}','けいほう':'{警報|けいほう}','けいほうき':'{警報器|けいほうき}','きけんぶつ':'{危険物|きけんぶつ}','ぼうご':'{防護|ぼうご}','あんぜんたいさく':'{安全対策|あんぜんたいさく}','じこぼうし':'{事故防止|じこぼうし}','きゅうじょしゃ':'{救助者|きゅうじょしゃ}','ひがい':'{被害|ひがい}','そんがい':'{損害|そんがい}','ふっこう':'{復興|ふっこう}','しょうぼうたい':'{消防隊|しょうぼうたい}','しょうぼうしゃ':'{消防車|しょうぼうしゃ}','きゅうきゅうしゃ':'{救急車|きゅうきゅうしゃ}','けいさつかん':'{警察官|けいさつかん}','しょうぼうし':'{消防士|しょうぼうし}','さいがいはけん':'{災害派遣|さいがいはけん}','ひさいち':'{被災地|ひさいち}','ひなんじょうほう':'{避難情報|ひなんじょうほう}','ひなんかんこく':'{避難勧告|ひなんかんこく}','ひなんしじ':'{避難指示|ひなんしじ}','ひなんばしょ':'{避難場所|ひなんばしょ}','ひじょうしょく':'{非常食|ひじょうしょく}','ひじょうようひん':'{非常用品|ひじょうようひん}','ぼうさいぐっず':'{防災|ぼうさい}グッズ','きゅうじょぶくろ':'{救助袋|きゅうじょぶくろ}','しょうかき':'{消火器|しょうかき}','かさいほうちき':'{火災報知器|かさいほうちき}','ひじょうでんげん':'{非常電源|ひじょうでんげん}','ていでん':'{停電|ていでん}','だんすい':'{断水|だんすい}','がけくずれ':'{崖崩|がけくず}れ','つなみ':'{津波|つなみ}','よしん':'{余震|よしん}','かんし':'{監視|かんし}','きゅうめい':'{救命|きゅうめい}',
  'きょういく':'{教育|きょういく}','がくしゅう':'{学習|がくしゅう}','しどう':'{指導|しどう}','こうぎ':'{講義|こうぎ}','ぜみ':'ゼミ','けんしゅう':'{研修|けんしゅう}','きょうざい':'{教材|きょうざい}','かだい':'{課題|かだい}','じゅこう':'{受講|じゅこう}','じゅけん':'{受験|じゅけん}','にゅうがく':'{入学|にゅうがく}','しんがく':'{進学|しんがく}','がくひ':'{学費|がくひ}','しょうがくきん':'{奨学金|しょうがくきん}','がくい':'{学位|がくい}','はかせ':'{博士|はかせ}','しゅうし':'{修士|しゅうし}','がくし':'{学士|がくし}','せんもん':'{専門|せんもん}','せんもんか':'{専門家|せんもんか}','こうとうきょういく':'{高等教育|こうとうきょういく}','がくぶ':'{学部|がくぶ}','がっか':'{学科|がっか}','こうざ':'{講座|こうざ}','せんこうかもく':'{専攻科目|せんこうかもく}','ひっしゅうかもく':'{必修科目|ひっしゅうかもく}','たんい':'{単位|たんい}','しゅうしょく':'{就職|しゅうしょく}','きょういん':'{教員|きょういん}','こうし':'{講師|こうし}','がくちょう':'{学長|がくちょう}','こうちょう':'{校長|こうちょう}','としょしつ':'{図書室|としょしつ}','きょうしつ':'{教室|きょうしつ}','こうない':'{校内|こうない}','がくねん':'{学年|がくねん}','りゅうがく':'{留学|りゅうがく}','ひょうかきじゅん':'{評価基準|ひょうかきじゅん}','そつぎょうろんぶん':'{卒業論文|そつぎょうろんぶん}',
  'であい':'{出会|であ}い','わかれ':'{別|わか}れ','さいかい':'{再会|さいかい}','こうさい':'{交際|こうさい}','こうゆう':'{交友|こうゆう}','ゆうじょう':'{友情|ゆうじょう}','しんゆう':'{親友|しんゆう}','なかよくする':'{仲良|なかよ}くする','つきあう':'{付|つ}き{合|あ}う','さそう':'{誘|さそ}う','ことわり':'{断|ことわ}り','れいぎ':'{礼儀|れいぎ}','まなー':'マナー','しつれい':'{失礼|しつれい}','きづかい':'{気遣|きづか}い','おもいやり':'{思|おも}いやり','きずな':'{絆|きずな}','つながり':'{繋|つな}がり','きょうりょくしゃ':'{協力者|きょうりょくしゃ}','ちーむわーく':'チームワーク','おたがい':'{御互|おたが}い','しんみつ':'{親密|しんみつ}','しんこう':'{親交|しんこう}','そっけない':'{素っ気|そっけ}ない','したしい':'{親|した}しい','うちとける':'{打|う}ち{解|と}ける','なれなれしい':'{馴|な}れ{馴|な}れしい','つきあい':'{付|つ}き{合|あ}い','こうりゅうかい':'{交流会|こうりゅうかい}','しんぜんかい':'{親睦会|しんぜんかい}','かんげいかい':'{歓迎会|かんげいかい}','そうべつかい':'{送別会|そうべつかい}','なかだち':'{仲立|なかだ}ち','しょうかいしゃ':'{紹介者|しょうかいしゃ}','しんろう':'{新郎|しんろう}','しんぷ':'{新婦|しんぷ}','こんやく':'{婚約|こんやく}','こんやくしゃ':'{婚約者|こんやくしゃ}','どうきゅうせい':'{同級生|どうきゅうせい}','せんぱい':'{先輩|せんぱい}','こうはい':'{後輩|こうはい}','ゆうじんかんけい':'{友人関係|ゆうじんかんけい}','ふうふかんけい':'{夫婦関係|ふうふかんけい}','かぞくかんけい':'{家族関係|かぞくかんけい}',
  'きーぼーど':'キーボード','まうす':'マウス','もにたー':'モニター','ぷりんたー':'プリンター','すきゃなー':'スキャナー','ふぉるだー':'フォルダー','あぷり':'アプリ','そふとうぇあ':'ソフトウェア','はーどうぇあ':'ハードウェア','ぱすわーど':'パスワード','けんさく':'{検索|けんさく}','けんさくけっか':'{検索結果|けんさくけっか}','りんく':'リンク','さいと':'サイト','ねっとわーく':'ネットワーク','むせん':'{無線|むせん}',
  'きしょう':'{気象|きしょう}','ちじょう':'{地上|ちじょう}','かんそく':'{観測|かんそく}','かんそくじょ':'{観測所|かんそくじょ}','あめりょう':'{雨量|あめりょう}','ひので':'{日|ひ}の{出|で}','ひのいり':'{日|ひ}の{入|い}り','にっしょう':'{日照|にっしょう}','にっこう':'{日光|にっこう}','うんりょう':'{雲量|うんりょう}','くもがた':'{雲形|くもがた}','ふうそくけい':'{風速計|ふうそくけい}','あめんりょうけい':'{雨量計|あめんりょうけい}','きあつけい':'{気圧計|きあつけい}','きしょうだい':'{気象台|きしょうだい}','ねんへいきん':'{年平均|ねんへいきん}','きこうへんどう':'{気候変動|きこうへんどう}'
});
const B2_KANJI={};
Object.assign(B2_KANJI,{
  'せいさくけってい':'{政策決定|せいさくけってい}',
  'せいさくじっし':'{政策実施|せいさくじっし}',
  'せいさくひょうか':'{政策評価|せいさくひょうか}',
  'せいさくもくひょう':'{政策目標|せいさくもくひょう}',
  'せいさくゆうこうせい':'{政策有効性|せいさくゆうこうせい}',
  'せいさくひつようせい':'{政策必要性|せいさくひつようせい}',
  'せいさくひかく':'{政策比較|せいさくひかく}',
  'せいさくけんきゅう':'{政策研究|せいさくけんきゅう}',
  'せいさくていげん':'{政策提言|せいさくていげん}',
  'ぎょうせいししつ':'{行政資質|ぎょうせいししつ}',
  'ぎょうせいそしき':'{行政組織|ぎょうせいそしき}',
  'ぎょうせいせきにん':'{行政責任|ぎょうせいせきにん}',
  'こうきょうせいさく':'{公共政策|こうきょうせいさく}',
  'こうきょうひよう':'{公共費用|こうきょうひよう}',
  'せいじてきたいりつ':'{政治的対立|せいじてきたいりつ}',
  'せいじてきとうそう':'{政治的闘争|せいじてきとうそう}',
  'せいじてきしゅどうけん':'{政治的主導権|せいじてきしゅどうけん}',
  'せいじてきごうい':'{政治的合意|せいじてきごうい}',
  'せいじてきかいかく':'{政治的改革|せいじてきかいかく}',
  'せいじてきせいとうせい':'{政治的正当性|せいじてきせいとうせい}',
  'せいじてきあんてい':'{政治的安定|せいじてきあんてい}',
  'せいじてきとうめいせい':'{政治的透明性|せいじてきとうめいせい}',
  'せいじてきさんか':'{政治的参加|せいじてきさんか}',
  'せいじてきこうどう':'{政治的行動|せいじてきこうどう}',
  'こうきょうしげん':'{公共資源|こうきょうしげん}',
  'にこくかんこうしょう':'{二国間交渉|にこくかんこうしょう}',
  'こくさいかいぎ':'{国際会議|こくさいかいぎ}',
  'こくさいきかん':'{国際機関|こくさいきかん}',
  'こくさいほう':'{国際法|こくさいほう}',
  'こくさいじょうやく':'{国際条約|こくさいじょうやく}',
  'へいわいじかつどう':'{平和維持活動|へいわいじかつどう}',
  'なんみんうけいれ':'{難民受け入れ|なんみんうけいれ}',
  'こくさいきんちょう':'{国際緊張|こくさいきんちょう}',
  'がいこうかんけい':'{外交関係|がいこうかんけい}',
  'たいがいせいさく':'{対外政策|たいがいせいさく}',
  'こくさいもんだい':'{国際問題|こくさいもんだい}',
  'じんどうてききき':'{人道的危機|じんどうてききき}',
  'なんみんしえん':'{難民支援|なんみんしえん}',
  'こくさいしゃかい':'{国際社会|こくさいしゃかい}',
  'こくさいきょうぎ':'{国際協議|こくさいきょうぎ}',
  'ぼうえききょうてい':'{貿易協定|ぼうえききょうてい}',
  'こうりゅうじぎょう':'{交流事業|こうりゅうじぎょう}',
  'ぶんかてきりかい':'{文化的理解|ぶんかてきりかい}',
  'こくさいてきひょうか':'{国際的評価|こくさいてきひょうか}',
  'きょうつうもくひょう':'{共通目標|きょうつうもくひょう}',
  'かいはつえんじょ':'{開発援助|かいはつえんじょ}',
  'せかいきぼ':'{世界規模|せかいきぼ}',
  'こくさいせきにん':'{国際責任|こくさいせきにん}',
  'ちいきあんぜんほしょう':'{地域安全保障|ちいきあんぜんほしょう}',
  'こくさいてききょうちょう':'{国際的協調|こくさいてききょうちょう}',
  'ほうてきせきにん':'{法的責任|ほうてきせきにん}',
  'けいやくじょうけん':'{契約条件|けいやくじょうけん}',
  'けいやくかいじょ':'{契約解除|けいやくかいじょ}',
  'そんがいばいしょう':'{損害賠償|そんがいばいしょう}',
  'ほうてきてつづき':'{法的手続き|ほうてきてつづき}',
  'さいばんけっか':'{裁判結果|さいばんけっか}',
  'しょうこしゅうしゅう':'{証拠収集|しょうこしゅうしゅう}',
  'とうじしゃかん':'{当事者間|とうじしゃかん}',
  'べんごしせんにん':'{弁護士選任|べんごしせんにん}',
  'こうそてつづき':'{控訴手続き|こうそてつづき}',
  'ほうてきこうりょく':'{法的効力|ほうてきこうりょく}',
  'ほうれいじゅんしゅ':'{法令遵守|ほうれいじゅんしゅ}',
  'きせいかんわ':'{規制緩和|きせいかんわ}',
  'きせいきょうか':'{規制強化|きせいきょうか}',
  'ほうりつかいしゃく':'{法律解釈|ほうりつかいしゃく}',
  'ほうてきじょげん':'{法的助言|ほうてきじょげん}',
  'けんりのしんがい':'{権利|けんり}の{侵害|しんがい}',
  'こじんのけんり':'{個人|こじん}の{権利|けんり}',
  'ほうてきほしょう':'{法的保障|ほうてきほしょう}',
  'さいばんかんのはんだん':'{裁判官|さいばんかん}の{判断|はんだん}',
  'ほうてきそち':'{法的措置|ほうてきそち}',
  'しょうめいせきにん':'{証明責任|しょうめいせきにん}',
  'そしょうひよう':'{訴訟費用|そしょうひよう}',
  'けいやくのこうしん':'{契約|けいやく}の{更新|こうしん}',
  'ほうてきなかいけつ':'{法的|ほうてき}な{解決|かいけつ}',
  'けいざいせいちょうりつ':'{経済成長率|けいざいせいちょうりつ}',
  'こくないそうせいさん':'{国内総生産|こくないそうせいさん}',
  'しほんしゅうし':'{資本収支|しほんしゅうし}',
  'こくさいしゅうし':'{国際収支|こくさいしゅうし}',
  'かへいかち':'{貨幣価値|かへいかち}',
  'えんやす':'{円安|えんやす}',
  'えんだか':'{円高|えんだか}',
  'そうばへんどう':'{相場変動|そうばへんどう}',
  'きんゆうしじょう':'{金融市場|きんゆうしじょう}',
  'しじょうかくちょう':'{市場拡張|しじょうかくちょう}',
  'しじょうしゅうちゅう':'{市場集中|しじょうしゅうちゅう}',
  'しょうひしゃしんり':'{消費者心理|しょうひしゃしんり}',
  'しょうひしゃしこう':'{消費者嗜好|しょうひしゃしこう}',
  'じゅようよそく':'{需要予測|じゅようよそく}',
  'きょうきゅうりょう':'{供給量|きょうきゅうりょう}',
  'こうぞうかいかく':'{構造改革|こうぞうかいかく}',
  'けいざいかつどう':'{経済活動|けいざいかつどう}',
  'けいきかいふく':'{景気回復|けいきかいふく}',
  'けいきこうたい':'{景気後退|けいきこうたい}',
  'ぶっかじょうしょう':'{物価上昇|ぶっかじょうしょう}',
  'ぶっかあんてい':'{物価安定|ぶっかあんてい}',
  'こくさいきょうそう':'{国際競争|こくさいきょうそう}',
  'かんぜいせいど':'{関税制度|かんぜいせいど}',
  'ゆしゅつきぼ':'{輸出規模|ゆしゅつきぼ}',
  'ゆにゅうぞう':'{輸入増|ゆにゅうぞう}'
});
Object.assign(B1_KANJI,{'でーたほご':'でーた{保護|ほご}','こうようじゅ':'{広葉樹|こうようじゅ}','ふれっくすせい':'ふれっくす{制|せい}','びでおかいぎ':'びでお{会議|かいぎ}','かんわけあ':'{緩和|かんわ}けあ','ねつ':'{熱|ねつ}','せき':'{咳|せき}','はなみず':'{鼻水|はなみず}','かたこり':'{肩|かた}こり','ずつう':'{頭痛|ずつう}','ふくつう':'{腹痛|ふくつう}','はきけ':'{吐|は}き{気|け}','ばんそうこう':'{絆創膏|ばんそうこう}','ほうたい':'{包帯|ほうたい}','たいおんけい':'{体温計|たいおんけい}','かふんしょう':'{花粉症|かふんしょう}','しょほうせん':'{処方箋|しょほうせん}','やっきょく':'{薬局|やっきょく}','ふつかよい':'{二日酔|ふつかよ}い','ねぶそく':'{寝不足|ねぶそく}','たいちょう':'{体調|たいちょう}','ねんざ':'{捻挫|ねんざ}','こっせつ':'{骨折|こっせつ}','ちゅうしゃ':'{注射|ちゅうしゃ}'});
Object.assign(B1_KANJI,{'おんらいんかいぎ':'おんらいん{会議|かいぎ}','がめんきょうゆう':'{画面共有|がめんきょうゆう}','しめきり':'{締|し}め{切|き}り','ぎじろく':'{議事録|ぎじろく}','そつろん':'{卒論|そつろん}','こうぎ':'{講義|こうぎ}','たんい':'{単位|たんい}','じかんわり':'{時間割|じかんわり}','きゅうこう':'{休講|きゅうこう}','どうきゅうせい':'{同級生|どうきゅうせい}','きょうじゅ':'{教授|きょうじゅ}','としょかん':'{図書館|としょかん}','がくしょく':'{学食|がくしょく}','がくせいしょう':'{学生証|がくせいしょう}','じきゅう':'{時給|じきゅう}','ざんぎょう':'{残業|ざんぎょう}','ゆうきゅう':'{有給|ゆうきゅう}','びょうけつ':'{病欠|びょうけつ}','きゅうけい':'{休憩|きゅうけい}','どうりょう':'{同僚|どうりょう}','じょうし':'{上司|じょうし}','おうぼ':'{応募|おうぼ}','りれきしょ':'{履歴書|りれきしょ}','めんせつ':'{面接|めんせつ}','ないてい':'{内定|ないてい}','きゅうりょう':'{給料|きゅうりょう}','しんちょく':'{進捗|しんちょく}','てんぷ':'{添付|てんぷ}'});
// B2-Kanji Paket 1: Gesellschaft, Denken, Abstraktes, Kommunikation, Wirtschaft
Object.assign(B2_KANJI,{'せいふ':'{政府|せいふ}','しみん':'{市民|しみん}','じんこう':'{人口|じんこう}','ほうりつ':'{法律|ほうりつ}','けんり':'{権利|けんり}','びょうどう':'{平等|びょうどう}','うたがう':'{疑|うたが}う','みとめる':'{認|みと}める','きょうつう':'{共通|きょうつう}','げんざい':'{現在|げんざい}','じだい':'{時代|じだい}','しげん':'{資源|しげん}','しょうひ':'{消費|しょうひ}','せいさん':'{生産|せいさん}','ちょうせん':'{挑戦|ちょうせん}','りそう':'{理想|りそう}','はなしあい':'{話|はな}し{合|あ}い','たいわ':'{対話|たいわ}','こうしょう':'{交渉|こうしょう}','せっとく':'{説得|せっとく}','しゅちょう':'{主張|しゅちょう}','ろんてん':'{論点|ろんてん}','こんきょ':'{根拠|こんきょ}','しょうこ':'{証拠|しょうこ}','じじつ':'{事実|じじつ}','うわさ':'{噂|うわさ}','ごかい':'{誤解|ごかい}','りかい':'{理解|りかい}','きょうかん':'{共感|きょうかん}','はんろん':'{反論|はんろん}','けつろん':'{結論|けつろん}','ようてん':'{要点|ようてん}','がいよう':'{概要|がいよう}','しょうさい':'{詳細|しょうさい}','せいかく':'{正確|せいかく}','あいまい':'{曖昧|あいまい}','めいかく':'{明確|めいかく}','ろんり':'{論理|ろんり}','ごうりてき':'{合理的|ごうりてき}','きゃっかんてき':'{客観的|きゃっかんてき}','しゅかんてき':'{主観的|しゅかんてき}','ひはん':'{批判|ひはん}','ひょうか':'{評価|ひょうか}','ていあん':'{提案|ていあん}','たいあん':'{対案|たいあん}','ごうい':'{合意|ごうい}','いしそつう':'{意思疎通|いしそつう}','いみあい':'{意味合|いみあ}い','ことばづかい':'{言葉遣|ことばづか}い','いいまわし':'{言|い}い{回|まわ}し','たとえ':'{例|たと}え','たとえはなし':'{例|たと}え{話|はなし}','ゆうどう':'{誘導|ゆうどう}','かくにん':'{確認|かくにん}','さいかくにん':'{再確認|さいかくにん}','おうとう':'{応答|おうとう}','はつげん':'{発言|はつげん}','はつげんしゃ':'{発言者|はつげんしゃ}','ちんもく':'{沈黙|ちんもく}','あいづち':'{相槌|あいづち}','はなしことば':'{話|はな}し{言葉|ことば}','かきことば':'{書|か}き{言葉|ことば}','けいご':'{敬語|けいご}','そんけいご':'{尊敬語|そんけいご}','けんじょうご':'{謙譲語|けんじょうご}','ひょうじゅんご':'{標準語|ひょうじゅんご}','ほうげん':'{方言|ほうげん}','つうやく':'{通訳|つうやく}','つうやくしゃ':'{通訳者|つうやくしゃ}','でんたつ':'{伝達|でんたつ}','ないようかくにん':'{内容確認|ないようかくにん}','しゅうにゅう':'{収入|しゅうにゅう}','ししゅつ':'{支出|ししゅつ}','よさん':'{予算|よさん}','ちょきん':'{貯金|ちょきん}','こうざ':'{口座|こうざ}','りそく':'{利息|りそく}','かりいれ':'{借|か}り{入|い}れ','へんさい':'{返済|へんさい}','とうし':'{投資|とうし}','りえき':'{利益|りえき}','そんしつ':'{損失|そんしつ}','うりあげ':'{売|う}り{上|あ}げ','ひよう':'{費用|ひよう}','じゅよう':'{需要|じゅよう}','きょうきゅう':'{供給|きょうきゅう}','ぶっか':'{物価|ぶっか}','ふけいき':'{不景気|ふけいき}','けいき':'{景気|けいき}','こよう':'{雇用|こよう}','しつぎょう':'{失業|しつぎょう}','ろうどう':'{労働|ろうどう}','ちんぎん':'{賃金|ちんぎん}','ぜいきん':'{税金|ぜいきん}','ねあげ':'{値上|ねあ}げ','ねさげ':'{値下|ねさ}げ','ぼうえき':'{貿易|ぼうえき}','ゆしゅつ':'{輸出|ゆしゅつ}','けいざいせいちょう':'{経済成長|けいざいせいちょう}','けいざいきき':'{経済危機|けいざいきき}','けいざいこうぞう':'{経済構造|けいざいこうぞう}','けいざいせいさく':'{経済政策|けいざいせいさく}','こくみんしょとく':'{国民所得|こくみんしょとく}','ぼうえきしゅうし':'{貿易収支|ぼうえきしゅうし}','かわせれーと':'{為替|かわせ}れーと','きんりせいさく':'{金利政策|きんりせいさく}','こうきょうさい':'{公共債|こうきょうさい}','こっこさい':'{国庫債|こっこさい}','しゃさいはっこう':'{社債発行|しゃさいはっこう}','しじょうきんり':'{市場金利|しじょうきんり}','きんゆうきき':'{金融危機|きんゆうきき}','けいきへんどう':'{景気変動|けいきへんどう}','こようしゃすう':'{雇用者数|こようしゃすう}','ろうどうじゅよう':'{労働需要|ろうどうじゅよう}','しょうひしゃぶっか':'{消費者物価|しょうひしゃぶっか}','ぶっかしすう':'{物価指数|ぶっかしすう}','かわせ':'{為替|かわせ}','かわせそうば':'{為替相場|かわせそうば}','てすうりょう':'{手数料|てすうりょう}','ふりこみ':'{振|ふ}り{込|こ}み','ひきだし':'{引|ひ}き{出|だ}し','ざんだか':'{残高|ざんだか}','つうちょう':'{通帳|つうちょう}','きんゆう':'{金融|きんゆう}','きんゆうきかん':'{金融機関|きんゆうきかん}','かぶしき':'{株式|かぶしき}'});
// B2-Kanji Paket 2: Wirtschaft (Rest), Wissenschaft
Object.assign(B2_KANJI,{'かぶか':'{株価|かぶか}','しょうけん':'{証券|しょうけん}','さいけん':'{債権|さいけん}','しさん':'{資産|しさん}','ふさい':'{負債|ふさい}','かいけい':'{会計|かいけい}','けっさん':'{決算|けっさん}','ぼき':'{簿記|ぼき}','げんか':'{原価|げんか}','ぜいりつ':'{税率|ぜいりつ}','かんぜい':'{関税|かんぜい}','ゆにゅう':'{輸入|ゆにゅう}','こくさいとりひき':'{国際取引|こくさいとりひき}','けいやくしゃ':'{契約者|けいやくしゃ}','じっけん':'{実験|じっけん}','かせつ':'{仮説|かせつ}','りろん':'{理論|りろん}','ほうほう':'{方法|ほうほう}','ぶんせき':'{分析|ぶんせき}','かんさつ':'{観察|かんさつ}','そくてい':'{測定|そくてい}','すうち':'{数値|すうち}','けいさん':'{計算|けいさん}','すうしき':'{数式|すうしき}','ぶつり':'{物理|ぶつり}','かがく':'{化学|かがく}','せいぶつがく':'{生物学|せいぶつがく}','ちりがく':'{地理学|ちりがく}','てんもんがく':'{天文学|てんもんがく}','しんりがく':'{心理学|しんりがく}','いがく':'{医学|いがく}','こうがく':'{工学|こうがく}','すうがく':'{数学|すうがく}','げんそ':'{元素|げんそ}','ぶんし':'{分子|ぶんし}','げんし':'{原子|げんし}','さいぼう':'{細胞|さいぼう}','いでんし':'{遺伝子|いでんし}','しんか':'{進化|しんか}','じゅうりょく':'{重力|じゅうりょく}','おんど':'{温度|おんど}','あつりょく':'{圧力|あつりょく}','そくど':'{速度|そくど}','ろんぶんしんさ':'{論文審査|ろんぶんしんさ}','がくじゅつろんぶん':'{学術論文|がくじゅつろんぶん}','けんきゅうせんりゃく':'{研究戦略|けんきゅうせんりゃく}','けんきゅうたいしょう':'{研究対象|けんきゅうたいしょう}','けんきゅうもくてき':'{研究目的|けんきゅうもくてき}','ひかくけんしょう':'{比較検証|ひかくけんしょう}','じっしょうけんきゅう':'{実証研究|じっしょうけんきゅう}','きそけんきゅう':'{基礎研究|きそけんきゅう}','おうようけんきゅう':'{応用研究|おうようけんきゅう}','きょうどうけんきゅう':'{共同研究|きょうどうけんきゅう}','けんきゅうりんり':'{研究倫理|けんきゅうりんり}','けんきゅうしりょう':'{研究資料|けんきゅうしりょう}','さんこうぶんけん':'{参考文献|さんこうぶんけん}','ひょうほんすう':'{標本数|ひょうほんすう}','ちょうさひょう':'{調査票|ちょうさひょう}','かいとうりつ':'{回答率|かいとうりつ}','ゆういけんてい':'{有意検定|ゆういけんてい}','かくにんじっけん':'{確認実験|かくにんじっけん}','さいげんじっけん':'{再現実験|さいげんじっけん}','ぶんけんちょうさ':'{文献調査|ぶんけんちょうさ}','かせつけんしょう':'{仮説検証|かせつけんしょう}','けんきゅうせいか':'{研究成果|けんきゅうせいか}','がくじゅつてき':'{学術的|がくじゅつてき}','かがくてきせつめい':'{科学的説明|かがくてきせつめい}','けんきゅうはっぴょう':'{研究発表|けんきゅうはっぴょう}','じっけんけいかく':'{実験計画|じっけんけいかく}','けんきゅうかだい':'{研究課題|けんきゅうかだい}','けんきゅうせつび':'{研究設備|けんきゅうせつび}','けんきゅうしつない':'{研究室内|けんきゅうしつない}','けんきゅうぶんや':'{研究分野|けんきゅうぶんや}','ぶんけんひょう':'{文献表|ぶんけんひょう}','しりょうしゅうしゅう':'{資料収集|しりょうしゅうしゅう}','ちょうさしゅほう':'{調査手法|ちょうさしゅほう}','かいせきしゅほう':'{解析手法|かいせきしゅほう}','じっけんじょうけん':'{実験条件|じっけんじょうけん}','けんきゅうかんきょう':'{研究環境|けんきゅうかんきょう}','じっけんけっか':'{実験結果|じっけんけっか}','かせつせってい':'{仮説設定|かせつせってい}','けんきゅうろんり':'{研究論理|けんきゅうろんり}','とうけいぶんせき':'{統計分析|とうけいぶんせき}','ひょうじゅんへんさ':'{標準偏差|ひょうじゅんへんさ}','そうかんかんけい':'{相関関係|そうかんかんけい}','いんがかんけい':'{因果関係|いんがかんけい}','けんきゅうしつもん':'{研究質問|けんきゅうしつもん}','ぶんせきたいしょう':'{分析対象|ぶんせきたいしょう}','こうぞうかいせき':'{構造解析|こうぞうかいせき}','かがくてきほうほう':'{科学的方法|かがくてきほうほう}','けんきゅうりろん':'{研究理論|けんきゅうりろん}','じっしょうてき':'{実証的|じっしょうてき}','けんきゅうせいかく':'{研究正確|けんきゅうせいかく}','けんきゅうしゃ':'{研究者|けんきゅうしゃ}','けんきゅうきばん':'{研究基盤|けんきゅうきばん}','けんきゅうひ':'{研究費|けんきゅうひ}','けんきゅうかい':'{研究会|けんきゅうかい}','じっけんしつ':'{実験室|じっけんしつ}','しけんかん':'{試験管|しけんかん}','けんびきょう':'{顕微鏡|けんびきょう}','ぼうえんきょう':'{望遠鏡|ぼうえんきょう}','てんびん':'{天秤|てんびん}','おんどけい':'{温度計|おんどけい}','でんりゅう':'{電流|でんりゅう}','でんあつ':'{電圧|でんあつ}','じしゃく':'{磁石|じしゃく}','はんのう':'{反応|はんのう}','しつりょう':'{質量|しつりょう}','たいせき':'{体積|たいせき}','ひょうほん':'{標本|ひょうほん}','さいしゅう':'{採集|さいしゅう}','けんしょう':'{検証|けんしょう}','さいげんせい':'{再現性|さいげんせい}','ゆういさ':'{有意差|ゆういさ}','ちょうさけっか':'{調査結果|ちょうさけっか}','ぶんけい':'{文系|ぶんけい}','りけい':'{理系|りけい}','かがくぎじゅつ':'{科学技術|かがくぎじゅつ}','せんたんぎじゅつ':'{先端技術|せんたんぎじゅつ}','かがくてきこんきょ':'{科学的根拠|かがくてきこんきょ}','けんしょうほうほう':'{検証方法|けんしょうほうほう}','さいしゅうけっか':'{最終結果|さいしゅうけっか}','とうけいてき':'{統計的|とうけいてき}','とうけいしょり':'{統計処理|とうけいしょり}','かくりつぶんぷ':'{確率分布|かくりつぶんぷ}','へんすう':'{変数|へんすう}','かんすう':'{関数|かんすう}','ちょくせん':'{直線|ちょくせん}','きょくせん':'{曲線|きょくせん}','ほうていしき':'{方程式|ほうていしき}','びぶん':'{微分|びぶん}','せきぶん':'{積分|せきぶん}','でんじは':'{電磁波|でんじは}','こうし':'{格子|こうし}','ぶっしつ':'{物質|ぶっしつ}','しゅうごう':'{集合|しゅうごう}','かんきょうへんすう':'{環境変数|かんきょうへんすう}','てきおう':'{適応|てきおう}','かんきょうおうとう':'{環境応答|かんきょうおうとう}','けんきゅうろんぶん':'{研究論文|けんきゅうろんぶん}','でーたぶんせき':'でーた{分析|ぶんせき}'});
// B2-Kanji Paket 3: Politik, Recht
Object.assign(B2_KANJI,{'せいじ':'{政治|せいじ}','せいとう':'{政党|せいとう}','ぎかい':'{議会|ぎかい}','ぎいん':'{議員|ぎいん}','せんきょ':'{選挙|せんきょ}','とうひょう':'{投票|とうひょう}','ゆうけんしゃ':'{有権者|ゆうけんしゃ}','こうほ':'{候補|こうほ}','だいひょう':'{代表|だいひょう}','しゅしょう':'{首相|しゅしょう}','だいとうりょう':'{大統領|だいとうりょう}','ちじ':'{知事|ちじ}','しちょう':'{市長|しちょう}','ぎょうせい':'{行政|ぎょうせい}','せいさく':'{政策|せいさく}','かいかく':'{改革|かいかく}','せいど':'{制度|せいど}','こうきょう':'{公共|こうきょう}','こくさい':'{国際|こくさい}','がいこう':'{外交|がいこう}','きょうてい':'{協定|きょうてい}','じょうやく':'{条約|じょうやく}','どうめい':'{同盟|どうめい}','ふんそう':'{紛争|ふんそう}','へいわてき':'{平和的|へいわてき}','みんしゅしゅぎ':'{民主主義|みんしゅしゅぎ}','けんぽう':'{憲法|けんぽう}','しほう':'{司法|しほう}','りっぽう':'{立法|りっぽう}','ぎょうせいきかん':'{行政機関|ぎょうせいきかん}','せいじてきはんだん':'{政治的判断|せいじてきはんだん}','こうきょうとうし':'{公共投資|こうきょうとうし}','せいさくゆうせんじゅんい':'{政策優先順位|せいさくゆうせんじゅんい}','せいさくこうか':'{政策効果|せいさくこうか}','ぎょうせいかいかく':'{行政改革|ぎょうせいかいかく}','こっかせんりゃく':'{国家戦略|こっかせんりゃく}','ちほうせいさく':'{地方政策|ちほうせいさく}','こくさいせいじ':'{国際政治|こくさいせいじ}','せいじしゅたい':'{政治主体|せいじしゅたい}','せいじてきしゅうきょう':'{政治的宗教|せいじてきしゅうきょう}','せいじしんらい':'{政治信頼|せいじしんらい}','せいじさんかりつ':'{政治参加率|せいじさんかりつ}','ぎいんていすう':'{議員定数|ぎいんていすう}','こくさいふんそう':'{国際紛争|こくさいふんそう}','へいわこうしょう':'{平和交渉|へいわこうしょう}','こくさいほうじん':'{国際法人|こくさいほうじん}','こくさいきょうてい':'{国際協定|こくさいきょうてい}','みんしゅてき':'{民主的|みんしゅてき}','せいとうせい':'{正当性|せいとうせい}','せいじてきちゅうりつ':'{政治的中立|せいじてきちゅうりつ}','こっかい':'{国会|こっかい}','さんぎいん':'{参議院|さんぎいん}','しゅうぎいん':'{衆議院|しゅうぎいん}','せんきょく':'{選挙区|せんきょく}','せんきょかつどう':'{選挙活動|せんきょかつどう}','こうやく':'{公約|こうやく}','せいけん':'{政権|せいけん}','よとう':'{与党|よとう}','やとう':'{野党|やとう}','かくぎ':'{閣議|かくぎ}','だいじん':'{大臣|だいじん}','ふくしゅしょう':'{副首相|ふくしゅしょう}','しちょうそん':'{市町村|しちょうそん}','ちょうそん':'{町村|ちょうそん}','しぎかい':'{市議会|しぎかい}','ちほうこうきょうだんたい':'{地方公共団体|ちほうこうきょうだんたい}','こうむ':'{公務|こうむ}','こうぶんしょ':'{公文書|こうぶんしょ}','じょうほうこうかい':'{情報公開|じょうほうこうかい}','せいじかつどう':'{政治活動|せいじかつどう}','ろうどうくみあい':'{労働組合|ろうどうくみあい}','しみんだんたい':'{市民団体|しみんだんたい}','こうほう':'{広報|こうほう}','こくみんとうひょう':'{国民投票|こくみんとうひょう}','せいじしきん':'{政治資金|せいじしきん}','せいじしきんきせいほう':'{政治資金規正法|せいじしきんきせいほう}','こうしょくせんきょほう':'{公職選挙法|こうしょくせんきょほう}','こっかいぎいん':'{国会議員|こっかいぎいん}','ほうあん':'{法案|ほうあん}','りっぽうかつどう':'{立法活動|りっぽうかつどう}','ぎょうせいしどう':'{行政指導|ぎょうせいしどう}','ぎょうせいしょぶん':'{行政処分|ぎょうせいしょぶん}','こうてききかん':'{公的機関|こうてききかん}','どくりつぎょうせいほうじん':'{独立行政法人|どくりつぎょうせいほうじん}','ちほうぶんけん':'{地方分権|ちほうぶんけん}','じゅうみんとうひょう':'{住民投票|じゅうみんとうひょう}','せいさくひょうめい':'{政策表明|せいさくひょうめい}','こくさいきょうりょく':'{国際協力|こくさいきょうりょく}','へいわいじ':'{平和維持|へいわいじ}','がいこうせいさく':'{外交政策|がいこうせいさく}','じんけんほご':'{人権保護|じんけんほご}','こうむいんせいど':'{公務員制度|こうむいんせいど}','せいじさんか':'{政治参加|せいじさんか}','こうきょうせい':'{公共性|こうきょうせい}','さいばん':'{裁判|さいばん}','さいばんしょ':'{裁判所|さいばんしょ}','そしょう':'{訴訟|そしょう}','ひこく':'{被告|ひこく}','げんこく':'{原告|げんこく}','しょうにん':'{証人|しょうにん}','はんけつ':'{判決|はんけつ}','ばっきん':'{罰金|ばっきん}','けいばつ':'{刑罰|けいばつ}','はんざい':'{犯罪|はんざい}','たいほ':'{逮捕|たいほ}','ちょうさ':'{調査|ちょうさ}','しょうこひん':'{証拠品|しょうこひん}','いほう':'{違法|いほう}','ごうほう':'{合法|ごうほう}','きょか':'{許可|きょか}','しんせい':'{申請|しんせい}','てつづき':'{手続|てつづ}き','しょめい':'{署名|しょめい}','どうい':'{同意|どうい}','ほうてきりえき':'{法的利益|ほうてきりえき}','ほうりつしこうき':'{法律施行期|ほうりつしこうき}','けいやくせいび':'{契約整備|けいやくせいび}','けいやくかくにん':'{契約確認|けいやくかくにん}','けいやくてきほしょう':'{契約的保証|けいやくてきほしょう}','けんりしょうとく':'{権利取得|けんりしょうとく}','けんりほうき':'{権利放棄|けんりほうき}','けんりかくにん':'{権利確認|けんりかくにん}','ほうてきせきにんしゃ':'{法的責任者|ほうてきせきにんしゃ}','さいばんしょけんげん':'{裁判所権限|さいばんしょけんげん}','さいばんしょはんだん':'{裁判所判断|さいばんしょはんだん}','ほうてきしょぶん':'{法的処分|ほうてきしょぶん}','ぎょうせいけんげん':'{行政権限|ぎょうせいけんげん}','ほうてききじゅん':'{法的基準|ほうてききじゅん}','けいやくてきこうりょく':'{契約的効力|けいやくてきこうりょく}','ほうてきふりこう':'{法的不履行|ほうてきふりこう}','さいけんしゃほご':'{債権者保護|さいけんしゃほご}','さいむせいり':'{債務整理|さいむせいり}','ほうてきせいび':'{法的整備|ほうてきせいび}','こうしょうけん':'{交渉権|こうしょうけん}','そしょうほう':'{訴訟法|そしょうほう}','こくさいほうてききじゅん':'{国際法的基準|こくさいほうてききじゅん}','しょゆうけんかくにん':'{所有権確認|しょゆうけんかくにん}','ちてきざいさんほご':'{知的財産保護|ちてきざいさんほご}','ほうてきあんぜんせい':'{法的安全性|ほうてきあんぜんせい}','こくさいしほう':'{国際私法|こくさいしほう}','こくさいそしょう':'{国際訴訟|こくさいそしょう}','さいばんかんとく':'{裁判監督|さいばんかんとく}','ほうてきしんぽ':'{法的進歩|ほうてきしんぽ}','こくさいけいやく':'{国際契約|こくさいけいやく}','けいやくじむ':'{契約事務|けいやくじむ}','ぎょうせいけん':'{行政権|ぎょうせいけん}','ぎょうせいそち':'{行政措置|ぎょうせいそち}','ぎょうせいきてい':'{行政規定|ぎょうせいきてい}','ほうりつかいしゃ':'{法律会社|ほうりつかいしゃ}','ほうりつこうい':'{法律行為|ほうりつこうい}','ほうりつかんけい':'{法律関係|ほうりつかんけい}','ほうてきじゅんきょ':'{法的準拠|ほうてきじゅんきょ}','ほうてきぎむ':'{法的義務|ほうてきぎむ}','ほうてきゆうこうせい':'{法的有効性|ほうてきゆうこうせい}','しょゆうけんしゃ':'{所有権者|しょゆうけんしゃ}','けんりしゃ':'{権利者|けんりしゃ}','ふふくもうしたて':'{不服申|ふふくもう}し{立|た}て','ほうりつじょうのぎむ':'{法律上|ほうりつじょう}の{義務|ぎむ}','けいやくじょうのほうこく':'{契約上|けいやくじょう}の{報告|ほうこく}'});
// B2-Kanji Paket 4: Psychologie, Wirtschaftsunternehmen Teil 1
Object.assign(B2_KANJI,{'こうどう':'{行動|こうどう}','たいど':'{態度|たいど}','どうき':'{動機|どうき}','よくぼう':'{欲望|よくぼう}','しゅうちゅう':'{集中|しゅうちゅう}','ちゅうい':'{注意|ちゅうい}','きおく':'{記憶|きおく}','ぼうきゃく':'{忘却|ぼうきゃく}','にんち':'{認知|にんち}','はんだん':'{判断|はんだん}','けってい':'{決定|けってい}','せんたく':'{選択|せんたく}','しげき':'{刺激|しげき}','きゅうそく':'{休息|きゅうそく}','すいみん':'{睡眠|すいみん}','ふみん':'{不眠|ふみん}','じこひょうか':'{自己評価|じこひょうか}','じこけってい':'{自己決定|じこけってい}','じこちょうせい':'{自己調整|じこちょうせい}','しこうけいこう':'{思考傾向|しこうけいこう}','しこうりょく':'{思考力|しこうりょく}','にんちてき':'{認知的|にんちてき}','かんじょうてき':'{感情的|かんじょうてき}','りせいてき':'{理性的|りせいてき}','ちょっかん':'{直感|ちょっかん}','けいけんち':'{経験値|けいけんち}','せんたくし':'{選択肢|せんたくし}','きょうせい':'{強制|きょうせい}','どうちょう':'{同調|どうちょう}','はんどう':'{反動|はんどう}','じこぼうえい':'{自己防衛|じこぼうえい}','しんりてき':'{心理的|しんりてき}','かんじょうはんのう':'{感情反応|かんじょうはんのう}','しんりてきあんてい':'{心理的安定|しんりてきあんてい}','しんりてきふたん':'{心理的負担|しんりてきふたん}','じこかん':'{自己観|じこかん}','たしゃりかい':'{他者理解|たしゃりかい}','かんじょうせいぎょ':'{感情制御|かんじょうせいぎょ}','しこうかいろ':'{思考回路|しこうかいろ}','けつだんりょく':'{決断力|けつだんりょく}','しゅうちゅうりょく':'{集中力|しゅうちゅうりょく}','きおくりょく':'{記憶力|きおくりょく}','かんじょう':'{感情|かんじょう}','きょうふ':'{恐怖|きょうふ}','あんしん':'{安心|あんしん}','こうふん':'{興奮|こうふん}','しっと':'{嫉妬|しっと}','こうかい':'{後悔|こうかい}','まんぞく':'{満足|まんぞく}','ふまん':'{不満|ふまん}','じしん':'{自信|じしん}','じそんしん':'{自尊心|じそんしん}','いしき':'{意識|いしき}','むいしき':'{無意識|むいしき}','しゅうせい':'{習性|しゅうせい}','しゅうかんか':'{習慣化|しゅうかんか}','せんにゅうかん':'{先入観|せんにゅうかん}','きょうか':'{強化|きょうか}','がくしゅうこうか':'{学習効果|がくしゅうこうか}','じこりかい':'{自己理解|じこりかい}','たいじんかんけい':'{対人関係|たいじんかんけい}','はったつ':'{発達|はったつ}','せいしんてき':'{精神的|せいしんてき}','きぎょう':'{企業|きぎょう}','じぎょう':'{事業|じぎょう}','きかく':'{企画|きかく}','せんりゃく':'{戦略|せんりゃく}','もくひょう':'{目標|もくひょう}','たっせい':'{達成|たっせい}','かんり':'{管理|かんり}','うんえい':'{運営|うんえい}','えいぎょう':'{営業|えいぎょう}','こきゃく':'{顧客|こきゃく}','とりひき':'{取引|とりひき}','しょうだん':'{商談|しょうだん}','きょうそう':'{競争|きょうそう}','しじょう':'{市場|しじょう}','しじょうちょうさ':'{市場調査|しじょうちょうさ}','こうこく':'{広告|こうこく}','せんでん':'{宣伝|せんでん}','せいひん':'{製品|せいひん}','けいえいかくしん':'{経営革新|けいえいかくしん}','そしきさいへん':'{組織再編|そしきさいへん}','じぎょうさいせい':'{事業再生|じぎょうさいせい}','しゅうえきこうぞう':'{収益構造|しゅうえきこうぞう}','ひようこうぞう':'{費用構造|ひようこうぞう}','とうしこうりつ':'{投資効率|とうしこうりつ}','ざいむたいしつ':'{財務体質|ざいむたいしつ}','けいえいしひょう':'{経営指標|けいえいしひょう}','しじょうせんりゃく':'{市場戦略|しじょうせんりゃく}','せいちょうせんりゃく':'{成長戦略|せいちょうせんりゃく}','きょうそうせんりゃく':'{競争戦略|きょうそうせんりゃく}','しょうひんせんりゃく':'{商品戦略|しょうひんせんりゃく}','こきゃくまんぞくど':'{顧客満足度|こきゃくまんぞくど}','ちょうきしゅうえき':'{長期収益|ちょうきしゅうえき}','けいえいとうごう':'{経営統合|けいえいとうごう}','きぎょうぶんか':'{企業文化|きぎょうぶんか}','じぎょうけいぞく':'{事業継続|じぎょうけいぞく}','きぎょうかちひょうか':'{企業価値評価|きぎょうかちひょうか}','そうごうけいかく':'{総合計画|そうごうけいかく}','しじょうせいさく':'{市場政策|しじょうせいさく}','しじょうしんらいど':'{市場信頼度|しじょうしんらいど}','きぎょうかんりせきにん':'{企業管理責任|きぎょうかんりせきにん}','けいえいかんさほうこく':'{経営監査報告|けいえいかんさほうこく}','じぎょうせいちょうりつ':'{事業成長率|じぎょうせいちょうりつ}','ざいむあんていせい':'{財務安定性|ざいむあんていせい}','しほんりえきりつ':'{資本利益率|しほんりえきりつ}','けいえいしすう':'{経営指数|けいえいしすう}','しじょうしんちょく':'{市場進捗|しじょうしんちょく}','じぎょうしゅうせい':'{事業修正|じぎょうしゅうせい}','きぎょうさいへんせい':'{企業再編成|きぎょうさいへんせい}','ざいむしゅうせき':'{財務集積|ざいむしゅうせき}','けいえいそくしん':'{経営促進|けいえいそくしん}','こきゃくしんらい':'{顧客信頼|こきゃくしんらい}','しょうひしゃしえん':'{消費者支援|しょうひしゃしえん}','しじょうかいはつ':'{市場開発|しじょうかいはつ}','しょうひしゃかち':'{消費者価値|しょうひしゃかち}','はんばいりょう':'{販売量|はんばいりょう}','ざいこかいてん':'{在庫回転|ざいこかいてん}','かかくきょうそう':'{価格競争|かかくきょうそう}','じぎょうしんらいせい':'{事業信頼性|じぎょうしんらいせい}','けいえいかんれん':'{経営関連|けいえいかんれん}','じぎょうゆうせん':'{事業優先|じぎょうゆうせん}','きぎょうしゃかい':'{企業社会|きぎょうしゃかい}','けいえいせきにんしゃ':'{経営責任者|けいえいせきにんしゃ}','こくさいしじょう':'{国際市場|こくさいしじょう}','きぎょうきょうそう':'{企業競争|きぎょうきょうそう}','ざいむかいぜん':'{財務改善|ざいむかいぜん}','けいえいせいさく':'{経営政策|けいえいせいさく}','きぎょうふうど':'{企業風土|きぎょうふうど}','きぎょうりえき':'{企業利益|きぎょうりえき}','けいえいきかく':'{経営企画|けいえいきかく}','よろこび':'{喜|よろこ}び','いかり':'{怒|いか}り','かなしみ':'{悲|かな}しみ','おもいこみ':'{思|おも}い{込|こ}み','ぶらんどかち':'ぶらんど{価値|かち}','きゃくさきかいはつ':'{客先開発|きゃくさきかいはつ}','りすくかんり':'りすく{管理|かんり}','きょうきゅうちぇーん':'{供給|きょうきゅう}ちぇーん'});
// B2-Kanji Paket 5: Wirtschaft/Unternehmen (Rest)
Object.assign(B2_KANJI,{'しじょうちょうさけっか':'{市場調査結果|しじょうちょうさけっか}','しょうひしゃにんしき':'{消費者認識|しょうひしゃにんしき}','はんばいりえき':'{販売利益|はんばいりえき}','ざいむしゅうえき':'{財務収益|ざいむしゅうえき}','じぎょうりえき':'{事業利益|じぎょうりえき}','しきんかくほ':'{資金確保|しきんかくほ}','けいえいこうりつ':'{経営効率|けいえいこうりつ}','そしきかいかく':'{組織改革|そしきかいかく}','じぎょうけいかくしょ':'{事業計画書|じぎょうけいかくしょ}','しんきじぎょうぶ':'{新規事業部|しんきじぎょうぶ}','かぶぬしほご':'{株主保護|かぶぬしほご}','こきゃくかんり':'{顧客管理|こきゃくかんり}','しょうひしゃたいさく':'{消費者対策|しょうひしゃたいさく}','こうこくこうか':'{広告効果|こうこくこうか}','しじょうきぼ':'{市場規模|しじょうきぼ}','じゅようそくしん':'{需要促進|じゅようそくしん}','はんばいそくしん':'{販売促進|はんばいそくしん}','けいえいしんらい':'{経営信頼|けいえいしんらい}','きぎょうひょうか':'{企業評価|きぎょうひょうか}','ちょうきしさん':'{長期資産|ちょうきしさん}','しきんしゅとく':'{資金取得|しきんしゅとく}','けいえいせいちょう':'{経営成長|けいえいせいちょう}','しじょうちょうさほう':'{市場調査法|しじょうちょうさほう}','しょうひしゃちょうさ':'{消費者調査|しょうひしゃちょうさ}','じゅようかくだい':'{需要拡大|じゅようかくだい}','しじょうさいへん':'{市場再編|しじょうさいへん}','しじょうしんらい':'{市場信頼|しじょうしんらい}','しょうひんぶんるい':'{商品分類|しょうひんぶんるい}','しょうひんかんり':'{商品管理|しょうひんかんり}','きぎょうかんさ':'{企業監査|きぎょうかんさ}','ざいむかんさ':'{財務監査|ざいむかんさ}','けいえいかんさ':'{経営監査|けいえいかんさ}','しほんせいさく':'{資本政策|しほんせいさく}','しほんこうせい':'{資本構成|しほんこうせい}','とうしかち':'{投資価値|とうしかち}','とうしひょうか':'{投資評価|とうしひょうか}','りえきぶんぱい':'{利益分配|りえきぶんぱい}','しきんけいかく':'{資金計画|しきんけいかく}','ざいむほうこく':'{財務報告|ざいむほうこく}','けいえいほうこく':'{経営報告|けいえいほうこく}','しじょうほうこく':'{市場報告|しじょうほうこく}','きぎょうしゃかいせきにん':'{企業社会責任|きぎょうしゃかいせきにん}','しょうひしゃほごせいさく':'{消費者保護政策|しょうひしゃほごせいさく}','こくさいじぎょう':'{国際事業|こくさいじぎょう}','こくさいけいえい':'{国際経営|こくさいけいえい}','きぎょうきょうりょく':'{企業協力|きぎょうきょうりょく}','けいえいかいぜん':'{経営改善|けいえいかいぜん}','しじょうせいちょう':'{市場成長|しじょうせいちょう}','しじょうかくだい':'{市場拡大|しじょうかくだい}','きぎょうしゅうえき':'{企業収益|きぎょうしゅうえき}','りえきりつ':'{利益率|りえきりつ}','ざいむあんぜんせい':'{財務安全性|ざいむあんぜんせい}','けいえいせいか':'{経営成果|けいえいせいか}','そしきこうぞう':'{組織構造|そしきこうぞう}','しんきじぎょうかいはつ':'{新規事業開発|しんきじぎょうかいはつ}','じぎょうかくちょう':'{事業拡張|じぎょうかくちょう}','じぎょうてんかい':'{事業展開|じぎょうてんかい}','きゃくたんか':'{客単価|きゃくたんか}','はんばいそんえき':'{販売損益|はんばいそんえき}','しじょうしゅどうけん':'{市場主導権|しじょうしゅどうけん}','けいえいかだい':'{経営課題|けいえいかだい}','けいえいはんだん':'{経営判断|けいえいはんだん}','こきゃくかくとく':'{顧客獲得|こきゃくかくとく}','しょうひしゃたいおう':'{消費者対応|しょうひしゃたいおう}','はんばいそくしんさく':'{販売促進策|はんばいそくしんさく}','こくさいぶんぎょう':'{国際分業|こくさいぶんぎょう}','ざいむせいせき':'{財務成績|ざいむせいせき}','しきんじゅんび':'{資金準備|しきんじゅんび}','しきんりゅうどうせい':'{資金流動性|しきんりゅうどうせい}','しょうひんかかく':'{商品価格|しょうひんかかく}','しじょうちいき':'{市場地域|しじょうちいき}','こきゃくそう':'{顧客層|こきゃくそう}','しょうひしゃそう':'{消費者層|しょうひしゃそう}','きぎょうかんけい':'{企業関係|きぎょうかんけい}','しんきかいしゃ':'{新規会社|しんきかいしゃ}','きぎょうりえきりつ':'{企業利益率|きぎょうりえきりつ}','ざいむけいかく':'{財務計画|ざいむけいかく}','けいえいかいぎ':'{経営会議|けいえいかいぎ}','しじょうかいせき':'{市場解析|しじょうかいせき}','こきゃくぶんせき':'{顧客分析|こきゃくぶんせき}','しょうひしゃこうどう':'{消費者行動|しょうひしゃこうどう}','はんばいけいかく':'{販売計画|はんばいけいかく}','しじょうきょうそう':'{市場競争|しじょうきょうそう}','しんきさんにゅう':'{新規参入|しんきさんにゅう}','じぎょうてったい':'{事業撤退|じぎょうてったい}','きぎょうれんごう':'{企業連合|きぎょうれんごう}','きぎょうこうどう':'{企業行動|きぎょうこうどう}','けいえいしげん':'{経営資源|けいえいしげん}','しほんこうりつ':'{資本効率|しほんこうりつ}','ざいむしゅうし':'{財務収支|ざいむしゅうし}','きぎょうかち':'{企業価値|きぎょうかち}','ちょうきけいえい':'{長期経営|ちょうきけいえい}','きぎょうかんり':'{企業管理|きぎょうかんり}','けいえいかんり':'{経営管理|けいえいかんり}','とうしけいかく':'{投資計画|とうしけいかく}','とうしりえきりつ':'{投資利益率|とうしりえきりつ}','しさんうんよう':'{資産運用|しさんうんよう}','ざいむせいさく':'{財務政策|ざいむせいさく}','けいえいせんりゃく':'{経営戦略|けいえいせんりゃく}','じぎょうぶんせき':'{事業分析|じぎょうぶんせき}','そんえきぶんきてん':'{損益分岐点|そんえきぶんきてん}','こきゃくかち':'{顧客価値|こきゃくかち}','しょうひんせい':'{商品性|しょうひんせい}','せいさんせい':'{生産性|せいさんせい}','しじょうどうこう':'{市場動向|しじょうどうこう}','はんばいりょく':'{販売力|はんばいりょく}','こうこくせんりゃく':'{広告戦略|こうこくせんりゃく}','こきゃくたいおう':'{顧客対応|こきゃくたいおう}','ちょうたつ':'{調達|ちょうたつ}','ざいこかんり':'{在庫管理|ざいこかんり}','けいやくこうりつ':'{契約効率|けいやくこうりつ}','ぎょうむかいぜん':'{業務改善|ぎょうむかいぜん}','きぎょうれんけい':'{企業連携|きぎょうれんけい}','けいえいきばん':'{経営基盤|けいえいきばん}','かぶぬし':'{株主|かぶぬし}','しほん':'{資本|しほん}','しほんしゅぎ':'{資本主義|しほんしゅぎ}','しゃさい':'{社債|しゃさい}','じょうじょう':'{上場|じょうじょう}','はいとう':'{配当|はいとう}','しゅうえき':'{収益|しゅうえき}','しゅうえきせい':'{収益性|しゅうえきせい}','そんえき':'{損益|そんえき}','そんえきけいさん':'{損益計算|そんえきけいさん}','しきん':'{資金|しきん}','しきんちょうたつ':'{資金調達|しきんちょうたつ}','けいえいしゃ':'{経営者|けいえいしゃ}','とりしまりやく':'{取締役|とりしまりやく}','かぶぬしそうかい':'{株主総会|かぶぬしそうかい}','けいえいほうしん':'{経営方針|けいえいほうしん}','ちゅうきけいかく':'{中期計画|ちゅうきけいかく}','しんきじぎょう':'{新規事業|しんきじぎょう}','じぎょうけいかく':'{事業計画|じぎょうけいかく}','きぎょうしゅうえきせい':'{企業収益性|きぎょうしゅうえきせい}','ざいむしょひょう':'{財務諸表|ざいむしょひょう}','こうこくひ':'{広告費|こうこくひ}','あらりえき':'{粗利益|あらりえき}','けいぞく':'{継続|けいぞく}','けいえいせきにん':'{経営責任|けいえいせきにん}','きぎょうりんり':'{企業倫理|きぎょうりんり}','じょうほうかいじ':'{情報開示|じょうほうかいじ}','かぶぬしりえき':'{株主利益|かぶぬしりえき}','しじょうかかく':'{市場価格|しじょうかかく}','かかくせってい':'{価格設定|かかくせってい}','しょうひんかいはつ':'{商品開発|しょうひんかいはつ}','しじょうしんにゅう':'{市場進入|しじょうしんにゅう}','きょうそうりょく':'{競争力|きょうそうりょく}','はんばいかつどう':'{販売活動|はんばいかつどう}','こくさいてんかい':'{国際展開|こくさいてんかい}','ぎょうむていたい':'{業務停滞|ぎょうむていたい}','きぎょうとうごう':'{企業統合|きぎょうとうごう}','きぎょうばいしゅう':'{企業買収|きぎょうばいしゅう}','しんきじょうじょう':'{新規上場|しんきじょうじょう}','けいえいさいせい':'{経営再生|けいえいさいせい}','ぶんしゃか':'{分社化|ぶんしゃか}','かいしゃほう':'{会社法|かいしゃほう}','こくさいかいけい':'{国際会計|こくさいかいけい}','けいえいじょうほう':'{経営情報|けいえいじょうほう}','きょうきゅうもう':'{供給網|きょうきゅうもう}','かちそうぞう':'{価値創造|かちそうぞう}','きぎょうがっぺい':'{企業合併|きぎょうがっぺい}','しきんぐり':'{資金繰|しきんぐ}り','けいえいげんそく':'{経営原則|けいえいげんそく}','ぶらんどせんりゃく':'ぶらんど{戦略|せんりゃく}','こすとさくげん':'こすと{削減|さくげん}','しじょうしぇあ':'{市場|しじょう}しぇあ','じぎょうりすく':'{事業|じぎょう}りすく','しんようりすく':'{信用|しんよう}りすく','しょうひしゃにーず':'{消費者|しょうひしゃ}にーず','うりあげだか':'{売上高|うりあげだか}','しんきぶんや':'{新規分野|しんきぶんや}'});
// B2-Kanji Paket 6: Landwirtschaft, Literatur, Logik
Object.assign(B2_KANJI,{'のうぎょう':'{農業|のうぎょう}','さくもつ':'{作物|さくもつ}','しゅうかく':'{収穫|しゅうかく}','さいばい':'{栽培|さいばい}','ひりょう':'{肥料|ひりょう}','のうやく':'{農薬|のうやく}','どじょう':'{土壌|どじょう}','かんがい':'{灌漑|かんがい}','はつが':'{発芽|はつが}','のうじょう':'{農場|のうじょう}','ぼくじょう':'{牧場|ぼくじょう}','ちくさん':'{畜産|ちくさん}','かちく':'{家畜|かちく}','ぎゅうにゅうせいひん':'{牛乳製品|ぎゅうにゅうせいひん}','こめ':'{米|こめ}','こむぎ':'{小麦|こむぎ}','だいず':'{大豆|だいず}','しょくりょう':'{食糧|しょくりょう}','こくもつ':'{穀物|こくもつ}','むぎ':'{麦|むぎ}','いも':'{芋|いも}','やまいも':'{山芋|やまいも}','まめ':'{豆|まめ}','あずき':'{小豆|あずき}','はくさい':'{白菜|はくさい}','だいこん':'{大根|だいこん}','にんじん':'{人参|にんじん}','ぶんがく':'{文学|ぶんがく}','し':'{詩|し}','しじん':'{詩人|しじん}','たんか':'{短歌|たんか}','はいく':'{俳句|はいく}','ずいひつ':'{随筆|ずいひつ}','きこうぶん':'{紀行文|きこうぶん}','じでん':'{自伝|じでん}','でんき':'{伝記|でんき}','どうわ':'{童話|どうわ}','みんわ':'{民話|みんわ}','どくしゃ':'{読者|どくしゃ}','しゅっぱん':'{出版|しゅっぱん}','しゅっぱんしゃ':'{出版社|しゅっぱんしゃ}','へんしゅうしゃ':'{編集者|へんしゅうしゃ}','もくじ':'{目次|もくじ}','ひょうし':'{表紙|ひょうし}','いんよう':'{引用|いんよう}','びょうしゃほう':'{描写法|びょうしゃほう}','ぶんたい':'{文体|ぶんたい}','ひっしゃ':'{筆者|ひっしゃ}','さっか':'{作家|さっか}','しゅっぱんぶつ':'{出版物|しゅっぱんぶつ}','しんかん':'{新刊|しんかん}','ふるほん':'{古本|ふるほん}','ぶんこぼん':'{文庫本|ぶんこぼん}','しょせき':'{書籍|しょせき}','げんこう':'{原稿|げんこう}','こうせい':'{校正|こうせい}','こうせいしゃ':'{校正者|こうせいしゃ}','さくしゃ':'{作者|さくしゃ}','ほんやくしゃ':'{翻訳者|ほんやくしゃ}','ほんやく':'{翻訳|ほんやく}','かいせつ':'{解説|かいせつ}','ちゅうしゃく':'{注釈|ちゅうしゃく}','じょせつ':'{序説|じょせつ}','しょうせつか':'{小説家|しょうせつか}','れんさい':'{連載|れんさい}','ぶんしょう':'{文章|ぶんしょう}','どくしょかんそう':'{読書感想|どくしょかんそう}','ぜんてい':'{前提|ぜんてい}','すいろん':'{推論|すいろん}','すいそく':'{推測|すいそく}','かくりつ':'{確率|かくりつ}','ひかく':'{比較|ひかく}','たいしょう':'{対照|たいしょう}','むじゅん':'{矛盾|むじゅん}','いっかんせい':'{一貫性|いっかんせい}','いっぱんか':'{一般化|いっぱんか}','れいがい':'{例外|れいがい}','ぐたいてき':'{具体的|ぐたいてき}','ちゅうしょうてき':'{抽象的|ちゅうしょうてき}','ろんりてき':'{論理的|ろんりてき}','ひろんりてき':'{非論理的|ひろんりてき}','だとう':'{妥当|だとう}','ふせいかく':'{不正確|ふせいかく}','めいりょう':'{明瞭|めいりょう}','こんらん':'{混乱|こんらん}','ろんきょ':'{論拠|ろんきょ}','しょうめい':'{証明|しょうめい}','はんしょう':'{反証|はんしょう}','ろんぱ':'{論破|ろんぱ}','ぎろん':'{議論|ぎろん}','ろんそう':'{論争|ろんそう}','すうがくてきろんり':'{数学的論理|すうがくてきろんり}','きごうろんり':'{記号論理|きごうろんり}','ていり':'{定理|ていり}','こうり':'{公理|こうり}','こうてい':'{肯定|こうてい}','ひてい':'{否定|ひてい}','こうていぶん':'{肯定文|こうていぶん}','じょうけん':'{条件|じょうけん}','ひつようじょうけん':'{必要条件|ひつようじょうけん}','じゅうぶんじょうけん':'{十分条件|じゅうぶんじょうけん}','ゆえん':'{所以|ゆえん}','けつごう':'{結合|けつごう}','せんげん':'{宣言|せんげん}','ぎゃく':'{逆|ぎゃく}','たいぐう':'{対偶|たいぐう}','ろんりしき':'{論理式|ろんりしき}','しんぴょうせい':'{信憑性|しんぴょうせい}','せつめいりょく':'{説明力|せつめいりょく}','たねまき':'{種|たね}まき','たまねぎ':'{玉|たま}ねぎ','かたりて':'{語|かた}り{手|て}','じのぶん':'{地|じ}の{文|ぶん}','よみごたえ':'{読|よ}みごたえ','あとがき':'あと{書|が}き','せいりする':'{整理|せいり}する'});
// B2-Kanji Paket 7: Recht (Rest)
Object.assign(B2_KANJI,{'けいやくじょうむ':'{契約常務|けいやくじょうむ}','さいむふたん':'{債務負担|さいむふたん}','さいけんほぜん':'{債権保全|さいけんほぜん}','そんがいほしょう':'{損害補償|そんがいほしょう}','ちょうていせいりつ':'{調停成立|ちょうていせいりつ}','こうそりゆう':'{控訴理由|こうそりゆう}','しんこくしょ':'{申告書|しんこくしょ}','ほうてきしんさ':'{法的審査|ほうてきしんさ}','こくさいほうむ':'{国際法務|こくさいほうむ}','けいやくこうりょく':'{契約効力|けいやくこうりょく}','ほうてきふび':'{法的不備|ほうてきふび}','そしょうけん':'{訴訟権|そしょうけん}','さいけんしゃ':'{債権者|さいけんしゃ}','さいむしゃ':'{債務者|さいむしゃ}','さいむふりこう':'{債務不履行|さいむふりこう}','ふこうい':'{不行為|ふこうい}','けいやくいはん':'{契約違反|けいやくいはん}','ひみつほご':'{秘密保護|ひみつほご}','ぎょうむいたく':'{業務委託|ぎょうむいたく}','りようきやく':'{利用規約|りようきやく}','こじんじょうほうとりあつかい':'{個人情報取扱|こじんじょうほうとりあつかい}','しょうひしゃけいやく':'{消費者契約|しょうひしゃけいやく}','しょうひしゃそうだん':'{消費者相談|しょうひしゃそうだん}','こうこくひょうじ':'{広告表示|こうこくひょうじ}','ふせいきょうそう':'{不正競争|ふせいきょうそう}','どくせんきんし':'{独占禁止|どくせんきんし}','しょうひんひょうじ':'{商品表示|しょうひんひょうじ}','しょうひんかいしゅう':'{商品回収|しょうひんかいしゅう}','じょうやくてきぎむ':'{条約的義務|じょうやくてきぎむ}','けんりしんがい':'{権利侵害|けんりしんがい}','そがい':'{阻害|そがい}','ほうてきせいり':'{法的整理|ほうてきせいり}','ほうりつしこう':'{法律施行|ほうりつしこう}','きょうせいそち':'{強制措置|きょうせいそち}','ほうてきこうこく':'{法的公告|ほうてきこうこく}','さいばんけん':'{裁判権|さいばんけん}','さいばんかんり':'{裁判管理|さいばんかんり}','じゅんきょほう':'{準拠法|じゅんきょほう}','こくさいさいばん':'{国際裁判|こくさいさいばん}','こくさいほうてききょうりょく':'{国際法的協力|こくさいほうてききょうりょく}','けいやくせきにん':'{契約責任|けいやくせきにん}','ふこういせきにん':'{不行為責任|ふこういせきにん}','けいやくかんり':'{契約管理|けいやくかんり}','ほうむかんさ':'{法務監査|ほうむかんさ}','ほうむたんとう':'{法務担当|ほうむたんとう}','しんさきじゅん':'{審査基準|しんさきじゅん}','しんさせいきゅう':'{審査請求|しんさせいきゅう}','きそくいはん':'{規則違反|きそくいはん}','ぎょうせいそしょう':'{行政訴訟|ぎょうせいそしょう}','こうほうきてい':'{公法規定|こうほうきてい}','こうりょくはんい':'{効力範囲|こうりょくはんい}','しょぶんけん':'{処分権|しょぶんけん}','さいけんかんり':'{債権管理|さいけんかんり}','しんこくぎむ':'{申告義務|しんこくぎむ}','ほうてききせい':'{法的規制|ほうてききせい}','じゅんぽうせい':'{遵法性|じゅんぽうせい}','りえきそうはん':'{利益相反|りえきそうはん}','りえききょうそう':'{利益競争|りえききょうそう}','けんりのうりょく':'{権利能力|けんりのうりょく}','こういせいげん':'{行為制限|こういせいげん}','けいやくせいりつ':'{契約成立|けいやくせいりつ}','けいやくむこう':'{契約無効|けいやくむこう}','けいやくかいじょけん':'{契約解除権|けいやくかいじょけん}','ほうてきこうそくりょく':'{法的拘束力|ほうてきこうそくりょく}','そんがいさんてい':'{損害算定|そんがいさんてい}','そんがいせいきゅう':'{損害請求|そんがいせいきゅう}','さいばんがいかいけつ':'{裁判外解決|さいばんがいかいけつ}','わじあん':'{和解案|わじあん}','さいばんしょちょう':'{裁判所長|さいばんしょちょう}','こうそしん':'{控訴審|こうそしん}','さいこうさいばんしょ':'{最高裁判所|さいこうさいばんしょ}','ほうてきちょうせい':'{法的調整|ほうてきちょうせい}','けんりしょうめい':'{権利証明|けんりしょうめい}','とうきせいど':'{登記制度|とうきせいど}','しょゆうけんいどう':'{所有権移動|しょゆうけんいどう}','ちてきざいさんけん':'{知的財産権|ちてきざいさんけん}','こじんじょうほうかんり':'{個人情報管理|こじんじょうほうかんり}','じょうほうかいじせいきゅう':'{情報開示請求|じょうほうかいじせいきゅう}','こうこくきせい':'{広告規制|こうこくきせい}','しょうひしゃけんり':'{消費者権利|しょうひしゃけんり}','けいやくじょうこう':'{契約条項|けいやくじょうこう}','けいやくきかん':'{契約期間|けいやくきかん}','けいやくてきぎむ':'{契約的義務|けいやくてきぎむ}','けいやくかんけい':'{契約関係|けいやくかんけい}','ほうりつこうどう':'{法律行動|ほうりつこうどう}','ほうりつこうか':'{法律効果|ほうりつこうか}','ほうてきこんきょ':'{法的根拠|ほうてきこんきょ}','ほうてきしゅだん':'{法的手段|ほうてきしゅだん}','ほうりつじょう':'{法律上|ほうりつじょう}','けんりこうし':'{権利行使|けんりこうし}','けんりせいげん':'{権利制限|けんりせいげん}','ほうてきほご':'{法的保護|ほうてきほご}','そんがいせきにん':'{損害責任|そんがいせきにん}','ふほうこうい':'{不法行為|ふほうこうい}','きょうせいしっこう':'{強制執行|きょうせいしっこう}','さいばんてつづき':'{裁判手続|さいばんてつづき}','ほうりつそうだん':'{法律相談|ほうりつそうだん}','べんごしひよう':'{弁護士費用|べんごしひよう}','しんがい':'{侵害|しんがい}','ちょさくけんしんがい':'{著作権侵害|ちょさくけんしんがい}','しようきょだく':'{使用許諾|しようきょだく}','しょゆうしゃ':'{所有者|しょゆうしゃ}','ぎょうむじょう':'{業務上|ぎょうむじょう}','ほうてきこうしょう':'{法的交渉|ほうてきこうしょう}','ほうてい':'{法廷|ほうてい}','べんごし':'{弁護士|べんごし}','けんさつかん':'{検察官|けんさつかん}','さいばんかん':'{裁判官|さいばんかん}','ほうりつか':'{法律家|ほうりつか}','こくせんべんご':'{国選弁護|こくせんべんご}','じゅんびしょめん':'{準備書面|じゅんびしょめん}','こうそ':'{控訴|こうそ}','さいこうさい':'{最高裁|さいこうさい}','みんじ':'{民事|みんじ}','けいじ':'{刑事|けいじ}','わじ':'{和解|わじ}','ちょうてい':'{調停|ちょうてい}','りこんとどけ':'{離婚届|りこんとどけ}','こじんじょうほう':'{個人情報|こじんじょうほう}','ちょさくけん':'{著作権|ちょさくけん}','しょうひしゃ':'{消費者|しょうひしゃ}','しょうひしゃほご':'{消費者保護|しょうひしゃほご}','けいやくしょ':'{契約書|けいやくしょ}','しょるいそうけん':'{書類送検|しょるいそうけん}','むこう':'{無効|むこう}','けんりぎむ':'{権利義務|けんりぎむ}','けいやくこうしょう':'{契約交渉|けいやくこうしょう}','けいやくてきせきにん':'{契約的責任|けいやくてきせきにん}','そんがいがく':'{損害額|そんがいがく}','かしつ':'{過失|かしつ}','こい':'{故意|こい}','ちょさくぶつ':'{著作物|ちょさくぶつ}','ちょさくしゃ':'{著作者|ちょさくしゃ}','しょゆうけん':'{所有権|しょゆうけん}','しようけん':'{使用権|しようけん}','ちてきざいさん':'{知的財産|ちてきざいさん}','ひみつほじ':'{秘密保持|ひみつほじ}','こじんじょうほうほご':'{個人情報保護|こじんじょうほうほご}','ほうてきはんい':'{法的範囲|ほうてきはんい}','ゆうこうきげん':'{有効期限|ゆうこうきげん}','むこうか':'{無効化|むこうか}','しっこう':'{執行|しっこう}','とうき':'{登記|とうき}','こうしょうにん':'{公証人|こうしょうにん}','こうせいしょうしょ':'{公正証書|こうせいしょうしょ}','そしょうてつづき':'{訴訟手続|そしょうてつづき}','しょうこほぜん':'{証拠保全|しょうこほぜん}','ちょうていあん':'{調停案|ちょうていあん}','さいばんひよう':'{裁判費用|さいばんひよう}','ほうてきりすく':'{法的|ほうてき}りすく','やくそくごと':'{約束事|やくそくごと}','さしおさえ':'{差|さ}し{押|おさ}え'});
// B2-Kanji Paket 8: Architektur, Wirtschaft (Ergänzungen)
Object.assign(B2_KANJI,{'けんちく':'{建築|けんちく}','けんせつ':'{建設|けんせつ}','せっけい':'{設計|せっけい}','ずめん':'{図面|ずめん}','こうじ':'{工事|こうじ}','げんば':'{現場|げんば}','きそ':'{基礎|きそ}','はしら':'{柱|はしら}','やね':'{屋根|やね}','かいだん':'{階段|かいだん}','いりぐち':'{入口|いりぐち}','でぐち':'{出口|でぐち}','ろうか':'{廊下|ろうか}','ちか':'{地下|ちか}','おくじょう':'{屋上|おくじょう}','かいそう':'{階層|かいそう}','こうぞう':'{構造|こうぞう}','ざいりょう':'{材料|ざいりょう}','けんちくせっけい':'{建築設計|けんちくせっけい}','けんちくかくにん':'{建築確認|けんちくかくにん}','けんちくきょか':'{建築許可|けんちくきょか}','けんちくきじゅんほう':'{建築基準法|けんちくきじゅんほう}','けんちくし':'{建築士|けんちくし}','こうぞうせっけい':'{構造設計|こうぞうせっけい}','せっけいず':'{設計図|せっけいず}','しようしょ':'{仕様書|しようしょ}','こうじけいかく':'{工事計画|こうじけいかく}','こうじきかん':'{工事期間|こうじきかん}','けんせつひ':'{建設費|けんせつひ}','けんちくひ':'{建築費|けんちくひ}','こうじひ':'{工事費|こうじひ}','かんりひ':'{管理費|かんりひ}','たてものかんり':'{建物管理|たてものかんり}','しゅうぜんひ':'{修繕費|しゅうぜんひ}','たいしんほきょう':'{耐震補強|たいしんほきょう}','かべしん':'{壁芯|かべしん}','こうぞうぶざい':'{構造部材|こうぞうぶざい}','けんせつぎょう':'{建設業|けんせつぎょう}','けんちくようしき':'{建築様式|けんちくようしき}','でんとうけんちく':'{伝統建築|でんとうけんちく}','きんだいけんちく':'{近代建築|きんだいけんちく}','こうきょうけんちく':'{公共建築|こうきょうけんちく}','じゅうたくけんちく':'{住宅建築|じゅうたくけんちく}','けんちくせいげん':'{建築制限|けんちくせいげん}','けんちくきじゅん':'{建築基準|けんちくきじゅん}','たいしんせっけい':'{耐震設計|たいしんせっけい}','ぼうさいせっけい':'{防災設計|ぼうさいせっけい}','かんきょうせっけい':'{環境設計|かんきょうせっけい}','こうぞうぶつ':'{構造物|こうぞうぶつ}','こうぞうざい':'{構造材|こうぞうざい}','けんちくめんせき':'{建築面積|けんちくめんせき}','たてものほぜん':'{建物保全|たてものほぜん}','ほしゅてんけん':'{保守点検|ほしゅてんけん}','かいそうこうじ':'{改装工事|かいそうこうじ}','こうぞうきょうど':'{構造強度|こうぞうきょうど}','じゅうたくせつび':'{住宅設備|じゅうたくせつび}','ぼうかせつび':'{防火設備|ぼうかせつび}','だんねつざい':'{断熱材|だんねつざい}','けつろたいさく':'{結露対策|けつろたいさく}','しょうめいけいかく':'{照明計画|しょうめいけいかく}','はいすいせつび':'{排水設備|はいすいせつび}','たてものしんさ':'{建物審査|たてものしんさ}','へきめん':'{壁面|へきめん}','ゆかめん':'{床面|ゆかめん}','てんじょう':'{天井|てんじょう}','まどわく':'{窓枠|まどわく}','とびら':'{扉|とびら}','かべざい':'{壁材|かべざい}','ゆかざい':'{床材|ゆかざい}','だんねつ':'{断熱|だんねつ}','ぼうおん':'{防音|ぼうおん}','はいかん':'{配管|はいかん}','でんせん':'{電線|でんせん}','てっきん':'{鉄筋|てっきん}','てっこつ':'{鉄骨|てっこつ}','もくぞう':'{木造|もくぞう}','こうぞうけいさん':'{構造計算|こうぞうけいさん}','せこう':'{施工|せこう}','せこうず':'{施工図|せこうず}','けんちくか':'{建築家|けんちくか}','せっけいしゃ':'{設計者|せっけいしゃ}','かんとく':'{監督|かんとく}','たてもの':'{建物|たてもの}','しゅうぜん':'{修繕|しゅうぜん}','かいしゅう':'{改修|かいしゅう}','きんりすいじゅん':'{金利水準|きんりすいじゅん}','ちょうききんり':'{長期金利|ちょうききんり}','けいざいしひょう':'{経済指標|けいざいしひょう}','とうしかいしゅう':'{投資回収|とうしかいしゅう}','じこしほんひりつ':'{自己資本比率|じこしほんひりつ}','けっさんしょるい':'{決算書類|けっさんしょるい}','りえきはいぶん':'{利益配分|りえきはいぶん}','じゅんしさん':'{純資産|じゅんしさん}','しさんかち':'{資産価値|しさんかち}','しさんひょうか':'{資産評価|しさんひょうか}','ざいむぶんせき':'{財務分析|ざいむぶんせき}','かぶしきひょうか':'{株式評価|かぶしきひょうか}','とうしきん':'{投資金|とうしきん}','こうさいはっこう':'{公債発行|こうさいはっこう}','へんさいのうりょく':'{返済能力|へんさいのうりょく}','とうしゆうぐう':'{投資優遇|とうしゆうぐう}','きんゆうきせい':'{金融規制|きんゆうきせい}','しきんじゅよう':'{資金需要|しきんじゅよう}','さんぎょうこうぞう':'{産業構造|さんぎょうこうぞう}','じゅうこうぎょう':'{重工業|じゅうこうぎょう}','ちゅうしょうきぎょう':'{中小企業|ちゅうしょうきぎょう}','けいやくじっこう':'{契約実行|けいやくじっこう}','ちょうたつせんりゃく':'{調達戦略|ちょうたつせんりゃく}','たてかえ':'{建|た}て{替|か}え','のべゆかめんせき':'{延|の}べ{床面積|ゆかめんせき}','とうしりすく':'{投資|とうし}りすく','りすくぶんさん':'りすく{分散|ぶんさん}','せりふ':'{台詞|せりふ}','こうじじょうけん':'{工事条件|こうじじょうけん}'});
// B2-Kanji Paket 9: b2final05-10
Object.assign(B2_KANJI,{'せいさんきょてん':'{生産拠点|せいさんきょてん}','ぶひんちょうたつ':'{部品調達|ぶひんちょうたつ}','こくさいぶつりゅう':'{国際物流|こくさいぶつりゅう}','はいそうもう':'{配送網|はいそうもう}','しじょうしんにゅうせんりゃく':'{市場進入戦略|しじょうしんにゅうせんりゃく}','きょうそうじょうきょう':'{競争状況|きょうそうじょうきょう}','きぎょうていけい':'{企業提携|きぎょうていけい}','きぎょうかいけい':'{企業会計|きぎょうかいけい}','しょうひんぶんせき':'{商品分析|しょうひんぶんせき}','じぎょうきぼ':'{事業規模|じぎょうきぼ}','ろうどうせいさんせい':'{労働生産性|ろうどうせいさんせい}','じんざいかいはつ':'{人材開発|じんざいかいはつ}','しょくばかいかく':'{職場改革|しょくばかいかく}','こうりつてきなうんえい':'{効率的|こうりつてき}な{運営|うんえい}','そしきへんかく':'{組織変革|そしきへんかく}','しょくいんていちゃく':'{職員定着|しょくいんていちゃく}','こうせいなさいよう':'{公正|こうせい}な{採用|さいよう}','しょくばのたようせい':'{職場|しょくば}の{多様性|たようせい}','しょくぎょうりんり':'{職業倫理|しょくぎょうりんり}','ぎょうむのがいぶいたく':'{業務|ぎょうむ}の{外部委託|がいぶいたく}','ぎょうむてきせい':'{業務適性|ぎょうむてきせい}','じんいんはいち':'{人員配置|じんいんはいち}','きょうぎのば':'{協議|きょうぎ}の{場|ば}','しゅうえきかくほ':'{収益確保|しゅうえきかくほ}','ちゅうきけいえい':'{中期経営|ちゅうきけいえい}','きぎょうとうち':'{企業統治|きぎょうとうち}','かいしゃのほうしん':'{会社|かいしゃ}の{方針|ほうしん}','がくじゅつざっし':'{学術雑誌|がくじゅつざっし}','ろんぶんしゅう':'{論文集|ろんぶんしゅう}','がくじゅつてきこうりゅう':'{学術的交流|がくじゅつてきこうりゅう}','けんきゅうひょうか':'{研究評価|けんきゅうひょうか}','かがくてきしゅほう':'{科学的手法|かがくてきしゅほう}','けんしょうてきしせい':'{検証的姿勢|けんしょうてきしせい}','ひかくぶんせき':'{比較分析|ひかくぶんせき}','ろんりてきけつろん':'{論理的結論|ろんりてきけつろん}','けんきゅうのしんてん':'{研究|けんきゅう}の{進展|しんてん}','ちょうさたいしょうしゃ':'{調査対象者|ちょうさたいしょうしゃ}','あんぜんかんり':'{安全管理|あんぜんかんり}','しゅうしろんぶん':'{修士論文|しゅうしろんぶん}','はくしろんぶん':'{博士論文|はくしろんぶん}','がくかいはっぴょう':'{学会発表|がくかいはっぴょう}','でーたかいせき':'でーた{解析|かいせき}','じょうほうせいぎょ':'{情報制御|じょうほうせいぎょ}','つうしんそくど':'{通信速度|つうしんそくど}','でんししんごう':'{電子信号|でんししんごう}','ほうしきへんかん':'{方式変換|ほうしきへんかん}','じょうほうこうぞう':'{情報構造|じょうほうこうぞう}','あんごうつうしん':'{暗号通信|あんごうつうしん}','ねっとわーくかんり':'ねっとわーく{管理|かんり}','でーたしゅうせき':'でーた{集積|しゅうせき}','でーたぶんるい':'でーた{分類|ぶんるい}','じどうかしょり':'{自動化処理|じどうかしょり}','しすてむしょうがい':'しすてむ{障害|しょうがい}','つうしんひみつ':'{通信秘密|つうしんひみつ}','じょうほうせきにん':'{情報責任|じょうほうせきにん}','ぎじゅつかくしん':'{技術革新|ぎじゅつかくしん}','でじたるか':'でじたる{化|か}','きょうつうきばん':'{共通基盤|きょうつうきばん}','でんりょくきょうきゅう':'{電力供給|でんりょくきょうきゅう}','さいせいかのうえねるぎー':'{再生可能|さいせいかのう}えねるぎー','たいようこうはつでん':'{太陽光発電|たいようこうはつでん}','ふうりょくはつでん':'{風力発電|ふうりょくはつでん}','ちねつはつでん':'{地熱発電|ちねつはつでん}','すいりょくはつでん':'{水力発電|すいりょくはつでん}','かりょくはつでん':'{火力発電|かりょくはつでん}','げんしりょくはつでん':'{原子力発電|げんしりょくはつでん}','でんりょくしょうひ':'{電力消費|でんりょくしょうひ}','しょうえねたいさく':'{省|しょう}えね{対策|たいさく}','でんりょくこうりつ':'{電力効率|でんりょくこうりつ}','ちくでんしすてむ':'{蓄電|ちくでん}しすてむ','でんりょくじゆうか':'{電力自由化|でんりょくじゆうか}','はつでんせつび':'{発電設備|はつでんせつび}','そうでんせん':'{送電線|そうでんせん}','でんあつへんか':'{電圧変化|でんあつへんか}','でんりょくふそく':'{電力不足|でんりょくふそく}','えねるぎーしげん':'えねるぎー{資源|しげん}','ねつこうりつ':'{熱効率|ねつこうりつ}','はいしゅつりょう':'{排出量|はいしゅつりょう}','おんしつこうかがす':'{温室効果|おんしつこうか}がす','せきたんしげん':'{石炭資源|せきたんしげん}','げんゆゆにゅう':'{原油輸入|げんゆゆにゅう}','せいどせっけい':'{制度設計|せいどせっけい}','せいどかいせい':'{制度改正|せいどかいせい}','しょとくさいぶんぱい':'{所得再分配|しょとくさいぶんぱい}','こうへいせいのかくほ':'{公平性|こうへいせい}の{確保|かくほ}','こうきょうのりえき':'{公共|こうきょう}の{利益|りえき}','せいさくのゆうせん':'{政策|せいさく}の{優先|ゆうせん}','せいとうかんきょうそう':'{政党間競争|せいとうかんきょうそう}','ぎかいせいど':'{議会制度|ぎかいせいど}','せんきょせいど':'{選挙制度|せんきょせいど}','とうひょうこうどう':'{投票行動|とうひょうこうどう}','しみんけん':'{市民権|しみんけん}','こうきょうせきにん':'{公共責任|こうきょうせきにん}','せいさくほうしん':'{政策方針|せいさくほうしん}','ちほうざいせい':'{地方財政|ちほうざいせい}','せいじのとうめいせい':'{政治|せいじ}の{透明性|とうめいせい}','せいさくろんそう':'{政策論争|せいさくろんそう}','いりょうけいざい':'{医療経済|いりょうけいざい}','いりょうしげん':'{医療資源|いりょうしげん}','いりょうひふたん':'{医療費負担|いりょうひふたん}','いりょうほけんせいど':'{医療保険制度|いりょうほけんせいど}','しんりょうひ':'{診療費|しんりょうひ}','いりょうていきょうたいせい':'{医療提供体制|いりょうていきょうたいせい}','ちいきいりょう':'{地域医療|ちいきいりょう}','きゅうきゅういりょう':'{救急医療|きゅうきゅういりょう}','いりょうじんざい':'{医療人材|いりょうじんざい}','よぼういがく':'{予防医学|よぼういがく}','かんせんしょうたいさく':'{感染症対策|かんせんしょうたいさく}','けんこうかくさ':'{健康格差|けんこうかくさ}','いりょうぎじゅつ':'{医療技術|いりょうぎじゅつ}','しんりょうがいどらいん':'{診療|しんりょう}がいどらいん','かんじゃのけんり':'{患者|かんじゃ}の{権利|けんり}','しんりょうきろく':'{診療記録|しんりょうきろく}','いりょうひせいさく':'{医療費政策|いりょうひせいさく}','けんこうじょうたい':'{健康状態|けんこうじょうたい}','しんさつたいせい':'{診察体制|しんさつたいせい}','ちりょうのせんたく':'{治療|ちりょう}の{選択|せんたく}','いりょうひこうじょ':'{医療費控除|いりょうひこうじょ}','かんごたいせい':'{看護体制|かんごたいせい}','ぶんかいさん':'{文化遺産|ぶんかいさん}','ぶんかざいほご':'{文化財保護|ぶんかざいほご}','でんとうぶんか':'{伝統文化|でんとうぶんか}','ぶんかてきしゅうかん':'{文化的習慣|ぶんかてきしゅうかん}','ぶんかこうしょう':'{文化交渉|ぶんかこうしょう}','げいじゅつせい':'{芸術性|げいじゅつせい}','さくひんひょうか':'{作品評価|さくひんひょうか}','ぶんげいひょうげん':'{文芸表現|ぶんげいひょうげん}','ものがたりこうぞう':'{物語構造|ものがたりこうぞう}','ひょうげんのたようせい':'{表現|ひょうげん}の{多様性|たようせい}','しゅっぱんぶんか':'{出版文化|しゅっぱんぶんか}','どくしゃそう':'{読者層|どくしゃそう}','さくしゃのいと':'{作者|さくしゃ}の{意図|いと}','ぶんがくし':'{文学史|ぶんがくし}','ひょうろんか':'{評論家|ひょうろんか}','ぶんかしせつ':'{文化施設|ぶんかしせつ}','げいじゅつしじょう':'{芸術市場|げいじゅつしじょう}','さくひんのしゅっぱん':'{作品|さくひん}の{出版|しゅっぱん}','ぶんかてきかち':'{文化的価値|ぶんかてきかち}','ちいきぶんか':'{地域文化|ちいきぶんか}','むけいぶんかざい':'{無形文化財|むけいぶんかざい}','げいじゅつきょういく':'{芸術教育|げいじゅつきょういく}','ぶんかこうりゅうかん':'{文化交流館|ぶんかこうりゅうかん}','でんとうのけいしょう':'{伝統|でんとう}の{継承|けいしょう}','すうがくてきもでる':'{数学的|すうがくてき}もでる','ぶんせきてきしゅほう':'{分析的手法|ぶんせきてきしゅほう}','すうりてきろんしょう':'{数理的論証|すうりてきろんしょう}','ろんりてきこうせい':'{論理的構成|ろんりてきこうせい}','すうちかいせき':'{数値解析|すうちかいせき}','とうけいもでる':'{統計|とうけい}もでる','かくりつろんてき':'{確率論的|かくりつろんてき}'});
// B2-Kanji Paket 10: b2final08 (Rest), b2final11-13
Object.assign(B2_KANJI,{'にさんかたんそ':'{二酸化炭素|にさんかたんそ}','てっきんこんくりーと':'{鉄筋|てっきん}こんくりーと','ひかくのきじゅん':'{比較|ひかく}の{基準|きじゅん}','けいさんしゅほう':'{計算手法|けいさんしゅほう}','すうがくてきせいしつ':'{数学的性質|すうがくてきせいしつ}','ろんりてきふごう':'{論理的不合|ろんりてきふごう}','りろんてきはいけい':'{理論的背景|りろんてきはいけい}','すうがくてきかんけい':'{数学的関係|すうがくてきかんけい}','すうりてきしゅうせい':'{数理的修正|すうりてきしゅうせい}','すうちけっか':'{数値結果|すうちけっか}','へんすうのはんい':'{変数|へんすう}の{範囲|はんい}','すうがくてききそ':'{数学的基礎|すうがくてききそ}','かいせきもくてき':'{解析目的|かいせきもくてき}','すうりもでる':'{数理|すうり}もでる','ろんりてきすいてい':'{論理的推定|ろんりてきすいてい}','じょうけんせってい':'{条件設定|じょうけんせってい}','けいさんりょう':'{計算量|けいさんりょう}','とうけいてきゆうい':'{統計的有意|とうけいてきゆうい}','ぶんぷのかたち':'{分布|ぶんぷ}の{形|かたち}','しゃかいしんり':'{社会心理|しゃかいしんり}','にんちしんり':'{認知心理|にんちしんり}','しんりてきはんのう':'{心理的反応|しんりてきはんのう}','こうどうけいこう':'{行動傾向|こうどうけいこう}','にんちのへんよう':'{認知|にんち}の{変容|へんよう}','じこにんしき':'{自己認識|じこにんしき}','しゃかいてきえいきょう':'{社会的影響|しゃかいてきえいきょう}','すとれすたいしょ':'すとれす{対処|たいしょ}','しゅうだんしんり':'{集団心理|しゅうだんしんり}','たいじんきょり':'{対人距離|たいじんきょり}','こうどうかんさつ':'{行動観察|こうどうかんさつ}','しんりてきよういん':'{心理的要因|しんりてきよういん}','はんだんのかたより':'{判断|はんだん}の{偏|かたよ}り','にんしきのちがい':'{認識|にんしき}の{違|ちが}い','たいどへんよう':'{態度変容|たいどへんよう}','しんらいのけいせい':'{信頼|しんらい}の{形成|けいせい}','こうどうりゆう':'{行動理由|こうどうりゆう}','しんりてきしえん':'{心理的支援|しんりてきしえん}','しゃかいてききたい':'{社会的期待|しゃかいてききたい}','こじんさ':'{個人差|こじんさ}','ことばのいみ':'{言葉|ことば}の{意味|いみ}','いみのへんか':'{意味|いみ}の{変化|へんか}','ごいのせいり':'{語彙|ごい}の{整理|せいり}','ぶんぽうこうぞう':'{文法構造|ぶんぽうこうぞう}','ことばのしよう':'{言葉|ことば}の{使用|しよう}','はつおんきごう':'{発音記号|はつおんきごう}','おんせいぶんせき':'{音声分析|おんせいぶんせき}','げんごしゅうとく':'{言語習得|げんごしゅうとく}','だいにげんご':'{第二言語|だいにげんご}','ぼごしゅわ':'{母語手話|ぼごしゅわ}','ちいきげんご':'{地域言語|ちいきげんご}','ほうげんさ':'{方言差|ほうげんさ}','ことばのきょういく':'{言葉|ことば}の{教育|きょういく}','げんごせいさく':'{言語政策|げんごせいさく}','こくさいご':'{国際語|こくさいご}','やくご':'{訳語|やくご}','ほんやくぶん':'{翻訳文|ほんやくぶん}','ちゅうしょうご':'{抽象語|ちゅうしょうご}','ごいりょう':'{語彙量|ごいりょう}','いみぶんるい':'{意味分類|いみぶんるい}','ぶんのこうぞう':'{文|ぶん}の{構造|こうぞう}','かいわのながれ':'{会話|かいわ}の{流|なが}れ','ぶんみゃくじょうほう':'{文脈情報|ぶんみゃくじょうほう}','ことばのてきせつさ':'{言葉|ことば}の{適切|てきせつ}さ','げんごのたようせい':'{言語|げんご}の{多様性|たようせい}','じんこうこうぞう':'{人口構造|じんこうこうぞう}','じんこうすいじゅん':'{人口水準|じんこうすいじゅん}','じんこうとうけい':'{人口統計|じんこうとうけい}','しゅっしょうりつ':'{出生率|しゅっしょうりつ}','しぼうりつ':'{死亡率|しぼうりつ}','へいきんじゅみょう':'{平均寿命|へいきんじゅみょう}','せだいこうたい':'{世代交代|せだいこうたい}','ろうどうりょくじんこう':'{労働力人口|ろうどうりょくじんこう}','こうれいかりつ':'{高齢化率|こうれいかりつ}','じんこうへんどう':'{人口変動|じんこうへんどう}','じんこうよそく':'{人口予測|じんこうよそく}'});
// B2-Kanji Paket 11: b2final14-16
Object.assign(B2_KANJI,{'ねんきんせいど':'{年金制度|ねんきんせいど}','かいごほけん':'{介護保険|かいごほけん}','いりょうほしょう':'{医療保障|いりょうほしょう}','しゃかいてきほうせつ':'{社会的包摂|しゃかいてきほうせつ}','せいかつほご':'{生活保護|せいかつほご}','しゃかいふくし':'{社会福祉|しゃかいふくし}','しゃかいふたん':'{社会負担|しゃかいふたん}','こようきかい':'{雇用機会|こようきかい}','ひせいきこよう':'{非正規雇用|ひせいきこよう}','ひんこんりつ':'{貧困率|ひんこんりつ}','しょとくさい':'{所得差異|しょとくさい}','としけいかく':'{都市計画|としけいかく}','としこうぞう':'{都市構造|としこうぞう}','としさいせい':'{都市再生|としさいせい}','とちりよう':'{土地利用|とちりよう}','とちかかく':'{土地価格|とちかかく}','じゅうたくじじょう':'{住宅事情|じゅうたくじじょう}','じゅうきょかんきょう':'{住居環境|じゅうきょかんきょう}','こうきょうじゅうたく':'{公共住宅|こうきょうじゅうたく}','ちんたいじゅうたく':'{賃貸住宅|ちんたいじゅうたく}','じゅうたくきょうきゅう':'{住宅供給|じゅうたくきょうきゅう}','としこうつう':'{都市交通|としこうつう}','こうきょうこうつうせいさく':'{公共交通政策|こうきょうこうつうせいさく}','こうつうけいかく':'{交通計画|こうつうけいかく}','こうつうじゅよう':'{交通需要|こうつうじゅよう}','こうつうりょう':'{交通量|こうつうりょう}','どうろもう':'{道路網|どうろもう}','てつどうもう':'{鉄道網|てつどうもう}','こうつうしゅだん':'{交通手段|こうつうしゅだん}','こうつうあんぜん':'{交通安全|こうつうあんぜん}','いどうせい':'{移動性|いどうせい}','かそちいき':'{過疎地域|かそちいき}','としきのう':'{都市機能|としきのう}','ちいきかっせいか':'{地域活性化|ちいきかっせいか}','こうがいか':'{郊外化|こうがいか}','きょういくせいど':'{教育制度|きょういくせいど}','きょういくかいかく':'{教育改革|きょういくかいかく}','きょういくぎょうせい':'{教育行政|きょういくぎょうせい}','しょうがいがくしゅう':'{生涯学習|しょうがいがくしゅう}','がくじゅつじゆう':'{学術自由|がくじゅつじゆう}','だいがくかくさ':'{大学格差|だいがくかくさ}','しんがくりつ':'{進学率|しんがくりつ}','だいがくいんせい':'{大学院生|だいがくいんせい}','がくしゅうしどう':'{学習指導|がくしゅうしどう}','きょういくひょうか':'{教育評価|きょういくひょうか}','きょういくけんきゅう':'{教育研究|きょういくけんきゅう}','きょういくほうしん':'{教育方針|きょういくほうしん}','がくせいしえん':'{学生支援|がくせいしえん}','しょうがくきん':'{奨学金|しょうがくきん}','こうとうせんもんがっこう':'{高等専門学校|こうとうせんもんがっこう}','にゅうがくしゃせんばつ':'{入学者選抜|にゅうがくしゃせんばつ}','がくしゅうしゃしゅたい':'{学習者主体|がくしゅうしゃしゅたい}','きょういくきかい':'{教育機会|きょういくきかい}','がくりょくけんさ':'{学力検査|がくりょくけんさ}','しけんせいど':'{試験制度|しけんせいど}','こうぎけいしき':'{講義形式|こうぎけいしき}','がくじゅつてきせいか':'{学術的成果|がくじゅつてきせいか}','のうぎょうせいさく':'{農業政策|のうぎょうせいさく}','しょくりょうじきゅう':'{食料自給|しょくりょうじきゅう}','しょくりょうあんぜん':'{食料安全|しょくりょうあんぜん}','こくないせいさん':'{国内生産|こくないせいさん}','のうぎょうきばん':'{農業基盤|のうぎょうきばん}','のうぎょうけいえい':'{農業経営|のうぎょうけいえい}','のうちしゅうせき':'{農地集積|のうちしゅうせき}','こうれいのうか':'{高齢農家|こうれいのうか}','のうぎょうじんこう':'{農業人口|のうぎょうじんこう}','しょくりょうゆにゅう':'{食料輸入|しょくりょうゆにゅう}','しょくりょうじゅきゅう':'{食料需給|しょくりょうじゅきゅう}','しゅうかくへんどう':'{収穫変動|しゅうかくへんどう}','きこうへんどう':'{気候変動|きこうへんどう}','のうぎょうぎじゅつかいはつ':'{農業技術開発|のうぎょうぎじゅつかいはつ}','のうぎょうほじょ':'{農業補助|のうぎょうほじょ}','ゆうきのうぎょう':'{有機農業|ゆうきのうぎょう}','のうちりよう':'{農地利用|のうちりよう}','ちいきのうぎょう':'{地域農業|ちいきのうぎょう}'});
// B2-Kanji Paket 12: b2final17-19
Object.assign(B2_KANJI,{'のうさくぶつひんしゅ':'{農作物品種|のうさくぶつひんしゅ}','のうぎょうしゅうにゅう':'{農業収入|のうぎょうしゅうにゅう}','しょくりょうはいぶん':'{食料配分|しょくりょうはいぶん}','しゅっかせいげん':'{出荷制限|しゅっかせいげん}','ちくさんぎょう':'{畜産業|ちくさんぎょう}','ぎょぎょうしげん':'{漁業資源|ぎょぎょうしげん}','しょくりょうきき':'{食料危機|しょくりょうきき}','けんちくこうぞう':'{建築構造|けんちくこうぞう}','たてもののたいしんせい':'{建物|たてもの}の{耐震性|たいしんせい}','けんちくしざい':'{建築資材|けんちくしざい}','じゅうたくせっけい':'{住宅設計|じゅうたくせっけい}','しゅうぜんけいかく':'{修繕計画|しゅうぜんけいかく}','せっけいししょ':'{設計図書|せっけいししょ}','けんちくぶひん':'{建築部品|けんちくぶひん}','まちなみほぞん':'{町並|まちな}み{保存|ほぞん}','こうそうけんちく':'{高層建築|こうそうけんちく}','けんちくぶんか':'{建築文化|けんちくぶんか}','けんちくしゅほう':'{建築手法|けんちくしゅほう}','たてもののようと':'{建物|たてもの}の{用途|ようと}','けんちくこうじ':'{建築工事|けんちくこうじ}','けんちくひよう':'{建築費用|けんちくひよう}','けんちくけいかく':'{建築計画|けんちくけいかく}','けんちくてつづき':'{建築手続|けんちくてつづ}き','こうぞうあんぜん':'{構造安全|こうぞうあんぜん}','せいぞうぎょう':'{製造業|せいぞうぎょう}','せいさんせつび':'{生産設備|せいさんせつび}','せいさんかてい':'{生産過程|せいさんかてい}','こうじょうかんり':'{工場管理|こうじょうかんり}','せいさんりょう':'{生産量|せいさんりょう}','せいさんこすと':'{生産|せいさん}こすと','ひんしつかんり':'{品質管理|ひんしつかんり}','ひんしつほしょう':'{品質保証|ひんしつほしょう}','せいひんけんさ':'{製品検査|せいひんけんさ}','ざいりょうひ':'{材料費|ざいりょうひ}','ぶひんこうぞう':'{部品構造|ぶひんこうぞう}','ぎじゅついどう':'{技術移動|ぎじゅついどう}','せいぞうぎじゅつ':'{製造技術|せいぞうぎじゅつ}','こうぎょうせいひん':'{工業製品|こうぎょうせいひん}','こうぎょうちたい':'{工業地帯|こうぎょうちたい}','さんぎょうさいへん':'{産業再編|さんぎょうさいへん}','こうじょうはいち':'{工場配置|こうじょうはいち}','せいさんせいこうじょう':'{生産性向上|せいさんせいこうじょう}','せいさんちょうせい':'{生産調整|せいさんちょうせい}','せいさんよそく':'{生産予測|せいさんよそく}','こうじょうじどうか':'{工場自動化|こうじょうじどうか}','せいぞうぶつせきにん':'{製造物責任|せいぞうぶつせきにん}','せいひんきかく':'{製品規格|せいひんきかく}','せいひんかいしゅう':'{製品回収|せいひんかいしゅう}','さんぎょうきょうそうりょく':'{産業競争力|さんぎょうきょうそうりょく}','さいがいききかんり':'{災害危機管理|さいがいききかんり}','ききかんりけいかく':'{危機管理計画|ききかんりけいかく}','さいがいきろく':'{災害記録|さいがいきろく}','こうずいはんらん':'{洪水氾濫|こうずいはんらん}','どしゃくずれ':'{土砂崩|どしゃくず}れ','ひなんじょのうんえい':'{避難所|ひなんじょ}の{運営|うんえい}','きゅうじょかつどう':'{救助活動|きゅうじょかつどう}','きゅうえんたいせい':'{救援体制|きゅうえんたいせい}','さいがいじょうほうもう':'{災害情報網|さいがいじょうほうもう}','きしょうさいがい':'{気象災害|きしょうさいがい}','しょうぼうかつどう':'{消防活動|しょうぼうかつどう}','かさいけいほう':'{火災警報|かさいけいほう}','けむりかんちき':'{煙感知器|けむりかんちき}','ひなんくんれん':'{避難訓練|ひなんくんれん}','ぼうさいちしき':'{防災知識|ぼうさいちしき}','きゅうきゅうたいおう':'{救急対応|きゅうきゅうたいおう}','さいがいふっきゅう':'{災害復旧|さいがいふっきゅう}','ひさいしゃしえん':'{被災者支援|ひさいしゃしえん}','さいがいよぼう':'{災害予防|さいがいよぼう}','きゅうじょぶっし':'{救助物資|きゅうじょぶっし}','ぼうさいせつび':'{防災設備|ぼうさいせつび}','ひなんけいかく':'{避難計画|ひなんけいかく}','さいがいじたい':'{災害事態|さいがいじたい}','さいがいふっこうけいかく':'{災害復興計画|さいがいふっこうけいかく}','いでんがくけんきゅう':'{遺伝学研究|いでんがくけんきゅう}','さいせいりょうほう':'{再生療法|さいせいりょうほう}'});
// B2-Kanji Paket 13: b2final20-22
Object.assign(B2_KANJI,{'かんせんりょく':'{感染力|かんせんりょく}','いりょうでーた':'{医療|いりょう}でーた','しんだんせいど':'{診断制度|しんだんせいど}','ちりょうせんたくし':'{治療選択肢|ちりょうせんたくし}','びょういんうんえい':'{病院運営|びょういんうんえい}','かんじゃのあんぜん':'{患者|かんじゃ}の{安全|あんぜん}','いりょうりんり':'{医療倫理|いりょうりんり}','いりょうのしつ':'{医療|いりょう}の{質|しつ}','けんこうきょういく':'{健康教育|けんこうきょういく}','いりょうかくさ':'{医療格差|いりょうかくさ}','ちいきほけん':'{地域保健|ちいきほけん}','びょういんかんり':'{病院管理|びょういんかんり}','いりょうじゅうじしゃ':'{医療従事者|いりょうじゅうじしゃ}','しんりょうほうしん':'{診療方針|しんりょうほうしん}','かんじゃのどうい':'{患者|かんじゃ}の{同意|どうい}','しんりょうほうほう':'{診療方法|しんりょうほうほう}','けんさぎじゅつ':'{検査技術|けんさぎじゅつ}','びょういんのきのう':'{病院|びょういん}の{機能|きのう}','ちりょうこうか':'{治療効果|ちりょうこうか}','びょうきのよぼう':'{病気|びょうき}の{予防|よぼう}','けんこうのしゃかいてきよういん':'{健康|けんこう}の{社会的要因|しゃかいてきよういん}','いがくてきしんぽ':'{医学的進歩|いがくてきしんぽ}','じぞくかのうせい':'{持続可能性|じぞくかのうせい}','かんきょうけいざい':'{環境経済|かんきょうけいざい}','はいしゅつきせい':'{排出規制|はいしゅつきせい}','かんきょうほぜんひ':'{環境保全費|かんきょうほぜんひ}','しげんせいさんせい':'{資源生産性|しげんせいさんせい}','じゅんかんがたけいざい':'{循環型経済|じゅんかんがたけいざい}','りさいくるりつ':'りさいくる{率|りつ}','さんぎょうはいきぶつ':'{産業廃棄物|さんぎょうはいきぶつ}','かんきょうほうこくしょ':'{環境報告書|かんきょうほうこくしょ}','かんきょうかいけい':'{環境会計|かんきょうかいけい}','しぜんしほん':'{自然資本|しぜんしほん}','せいたいけいさーびす':'{生態系|せいたいけい}さーびす','かんきょうふかのていげん':'{環境負荷|かんきょうふか}の{低減|ていげん}','だつたんそしゃかい':'{脱炭素社会|だつたんそしゃかい}','おんしつこうかがすさくげん':'{温室効果|おんしつこうか}がす{削減|さくげん}','かんきょうぎじゅつ':'{環境技術|かんきょうぎじゅつ}','しげんのこうりつりよう':'{資源|しげん}の{効率利用|こうりつりよう}','しゅっしょうすう':'{出生数|しゅっしょうすう}','しぼうすう':'{死亡数|しぼうすう}','せたいこうせい':'{世帯構成|せたいこうせい}','かぞくせいさく':'{家族政策|かぞくせいさく}','ろうどうさんかりつ':'{労働参加率|ろうどうさんかりつ}','じょせいしゅうぎょう':'{女性就業|じょせいしゅうぎょう}','わかものこよう':'{若者雇用|わかものこよう}','しょくぎょうくんれんせいど':'{職業訓練制度|しょくぎょうくんれんせいど}','しょくばいしき':'{職場意識|しょくばいしき}','しょくぎょうてんかん':'{職業転換|しょくぎょうてんかん}','ろうどういどう':'{労働移動|ろうどういどう}','ちんぎんすいじゅん':'{賃金水準|ちんぎんすいじゅん}','しゃかいほしょうひ':'{社会保障費|しゃかいほしょうひ}','ふくしせいど':'{福祉制度|ふくしせいど}','しゃかいこうぞう':'{社会構造|しゃかいこうぞう}','しゃかいしすてむ':'{社会|しゃかい}しすてむ','しゃかいかいそう':'{社会階層|しゃかいかいそう}','しゃかいへんどう':'{社会変動|しゃかいへんどう}','しゃかいてききょうせい':'{社会的共生|しゃかいてききょうせい}','ちほうこうきょうきぎょう':'{地方公共企業|ちほうこうきょうきぎょう}','こうきょうこうじ':'{公共工事|こうきょうこうじ}','こうきょうぶもん':'{公共部門|こうきょうぶもん}','こうきょうふたん':'{公共負担|こうきょうふたん}','こうきょうざいせい':'{公共財政|こうきょうざいせい}','こうきょうしゅうえき':'{公共収益|こうきょうしゅうえき}','こうきょうほうそう':'{公共放送|こうきょうほうそう}','こうきょうきょういく':'{公共教育|こうきょうきょういく}','こうきょういりょう':'{公共医療|こうきょういりょう}','こうきょうあんぜん':'{公共安全|こうきょうあんぜん}','こうきょうぎょうせい':'{公共行政|こうきょうぎょうせい}','こうきょうきかん':'{公共機関|こうきょうきかん}'});
function kanjiWordHelp(u,i){let level=wordLevel(u,i);if(level==='B1'&&!state.kanjiHelp)return'';let map=level==='B1'?B1_KANJI:level==='B2'?B2_KANJI:null,text=map&&map[u.items[i][0]];if(level==='B2'&&u.items[i][0]==='せいかく'&&u.items[i][1]==='Persönlichkeit')text='{性格|せいかく}';if(level==='B1'&&u.id==='geography'&&u.items[i][0]==='じしん')text='{地震|じしん}';if(level==='B1'&&u.id==='health2'&&u.items[i][0]==='はれ')text='{腫|は}れ';return text?'<div class="reading" lang="ja">Kanji: '+esc(text).replace(/\{([^|]+)\|([^}]+)\}/g,'<ruby>$1<rt>$2</rt></ruby>')+'</div>':''}
let levelFilter='';
function levelChips(){return `<div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0">${['',...enabledLevelList()].map(l=>`<button class="btn ${l===levelFilter?'':'secondary'}" data-level="${l}" aria-pressed="${l===levelFilter}">${l?levelWithJlpt(l):L('Alle Themen','All topics')}</button>`).join('')}</div>`}
function levelIndices(u){return u.items.map((_,i)=>i).filter(i=>wordLevel(u,i)===levelFilter)}
function renderLevel(){if(levelFilter&&!isLevelEnabled(levelFilter)){levelFilter='';render();return}const list=units.filter(u=>u.id!=='hira'&&u.id!=='kata').map(u=>({u,ix:levelIndices(u)})).filter(x=>x.ix.length);const learned=x=>x.ix.filter(i=>(state.done[x.u.id]||[]).includes(x.u.items[i][0])).length;view.innerHTML=`<section class="card"><h2>${L('📚 Wortschatz','📚 Vocabulary')} ${levelWithJlpt(levelFilter)}</h2>${levelChips()}<p class="muted">${list.reduce((n,x)=>n+x.ix.length,0)} ${L('Einträge. Ein Thema antippen startet eine Übungsrunde. Die Niveaus sind eine Einschätzung.','entries. Tap a topic to start a practice round. Levels are an estimate.')}</p><div class="grid">${list.map(x=>`<button class="lesson" data-practice="${x.u.id}"><span>${x.u.icon}</span><b>${esc(unitTitle(x.u))}</b>${progress(learned(x),x.ix.length)}<small>${learned(x)}/${x.ix.length} ${L('gelernt','learned')}</small></button>`).join('')}</div></section>`}
function practiceLevel(id){const u=units.find(x=>x.id===id),ix=levelIndices(u),open=ix.filter(i=>!(state.done[u.id]||[]).includes(u.items[i][0]));session={pairs:rand(open.length?open:ix).slice(0,10).map(index=>({unit:u,index})),pos:0,score:0,selected:null,review:true,mode:state.mode==='mixed'?'normal':state.mode};quiz()}
