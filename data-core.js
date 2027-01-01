'use strict';const KEY='nihongo_v2';const units=[
{id:'hira',icon:'🌸',title:'Hiragana',desc:'Die ersten Silben',items:[['あ','a','a'],['い','i','i'],['う','u','u'],['え','e','e'],['お','o','o'],['か','ka','ka'],['き','ki','ki'],['く','ku','ku'],['け','ke','ke'],['こ','ko','ko'],['さ','sa','sa'],['し','shi','shi'],['す','su','su'],['せ','se','se'],['そ','so','so']]},
{id:'kata',icon:'🔤',title:'Katakana',desc:'Weitere Silben',items:[['ア','a','a'],['イ','i','i'],['ウ','u','u'],['エ','e','e'],['オ','o','o'],['カ','ka','ka'],['キ','ki','ki'],['ク','ku','ku'],['ケ','ke','ke'],['コ','ko','ko'],['サ','sa','sa'],['シ','shi','shi']]},
{id:'words',icon:'🍡',title:'Vokabeln',desc:'Erste Wörter',items:[['ねこ','Katze','neko'],['いぬ','Hund','inu'],['みず','Wasser','mizu'],['おちゃ','Tee','ocha'],['ほん','Buch','hon'],['やま','Berg','yama'],['そら','Himmel','sora'],['ともだち','Freund / Freundin','tomodachi'],['ありがとう','Danke','arigatou'],['はい','Ja','hai'],['いいえ','Nein','iie'],['おはよう','Guten Morgen','ohayou']]},
{id:'sentences',icon:'💬',title:'Alltagssätze',desc:'Einfach sprechen',items:[['こんにちは','Guten Tag','konnichiwa'],['こんばんは','Guten Abend','konbanwa'],['おやすみなさい','Gute Nacht','oyasuminasai'],['おげんきですか','Wie geht es dir?','ogenki desu ka'],['げんきです','Mir geht es gut','genki desu'],['すみません','Entschuldigung','sumimasen'],['おねがいします','Bitte (bei einer Bitte)','onegaishimasu'],['またね','Bis bald','mata ne'],['わかりません','Ich verstehe nicht','wakarimasen'],['だいじょうぶです','Es ist in Ordnung','daijoubu desu']]},
{id:'grammar',icon:'🧩',title:'Grammatik',desc:'Kleine Satzbausteine',items:[['わたしは がくせいです','Ich bin Schüler/in oder Student/in','watashi wa gakusei desu'],['これは ほんです','Das ist ein Buch','kore wa hon desu'],['これは なんですか','Was ist das?','kore wa nan desu ka'],['ねこが います','Es gibt eine Katze','neko ga imasu'],['みずを のみます','Ich trinke Wasser','mizu o nomimasu'],['にほんごを べんきょうします','Ich lerne Japanisch','nihongo o benkyou shimasu'],['これは わたしの ほんです','Das ist mein Buch','kore wa watashi no hon desu'],['おちゃが すきです','Ich mag Tee','ocha ga suki desu']]}];
// Erweiterte Lernsammlung: bestehende Indizes bleiben erhalten.
const kanaRows=[['たちつてと','ta chi tsu te to'],['なにぬねの','na ni nu ne no'],['はひふへほ','ha hi fu he ho'],['まみむめも','ma mi mu me mo'],['やゆよ','ya yu yo'],['らりるれろ','ra ri ru re ro'],['わをん','wa wo n']];
const kataRows=[['スセソ','su se so'],['タチツテト','ta chi tsu te to'],['ナニヌネノ','na ni nu ne no'],['ハヒフヘホ','ha hi fu he ho'],['マミムメモ','ma mi mu me mo'],['ヤユヨ','ya yu yo'],['ラリルレロ','ra ri ru re ro'],['ワヲン','wa wo n']];
for(const [u,rows] of [[units[0],kanaRows],[units[1],kataRows]])for(const [chars,readings] of rows){const symbols=Array.from(chars),rom=readings.split(' ');symbols.forEach((symbol,i)=>u.items.push([symbol,rom[i],rom[i]]))}
const moreWords=[['りんご','Apfel','ringo'],['みかん','Mandarine','mikan'],['ごはん','Reis / Mahlzeit','gohan'],['さかな','Fisch','sakana'],['にく','Fleisch','niku'],['たまご','Ei','tamago'],['やさい','Gemüse','yasai'],['くだもの','Obst','kudamono'],['ぎゅうにゅう','Milch','gyuunyuu'],['くるま','Auto','kuruma'],['でんしゃ','Zug','densha'],['えき','Bahnhof','eki'],['いえ','Haus','ie'],['へや','Zimmer','heya'],['がっこう','Schule','gakkou'],['せんせい','Lehrkraft','sensei'],['がくせい','Schüler/in oder Student/in','gakusei'],['かぞく','Familie','kazoku'],['はは','(meine) Mutter','haha'],['ちち','(mein) Vater','chichi'],['あに','(mein) älterer Bruder','ani'],['あね','(meine) ältere Schwester','ane'],['おとうと','(mein) jüngerer Bruder','otouto'],['いもうと','(meine) jüngere Schwester','imouto'],['あさ','Morgen (Tageszeit)','asa'],['ひる','Mittag','hiru'],['よる','Abend / Nacht','yoru'],['きょう','heute','kyou'],['あした','morgen (nächster Tag)','ashita'],['きのう','gestern','kinou'],['いま','jetzt','ima'],['とけい','Uhr','tokei'],['あか','Rot','aka'],['あお','Blau','ao'],['しろ','Weiß','shiro'],['くろ','Schwarz','kuro'],['おおきい','groß','ookii'],['ちいさい','klein','chiisai'],['あたらしい','neu','atarashii'],['ふるい','alt (Gegenstand)','furui'],['たかい','teuer / hoch','takai'],['やすい','günstig','yasui'],['あつい','heiß (Wetter)','atsui'],['さむい','kalt (Wetter)','samui'],['おいしい','lecker','oishii'],['はやい','früh / schnell','hayai'],['おそい','spät / langsam','osoi'],['たべる','essen','taberu'],['のむ','trinken','nomu'],['みる','sehen','miru'],['きく','hören / fragen','kiku'],['よむ','lesen','yomu'],['かく','schreiben','kaku'],['はなす','sprechen','hanasu'],['いく','gehen','iku'],['くる','kommen','kuru'],['かえる','zurückkehren','kaeru'],['ねる','schlafen','neru'],['おきる','aufstehen','okiru'],['かう','kaufen','kau'],['あるく','zu Fuß gehen','aruku'],['はしる','rennen','hashiru'],['あそぶ','spielen','asobu'],['べんきょうする','lernen','benkyou suru'],['しごと','Arbeit','shigoto'],['やすみ','Pause / Urlaub','yasumi'],['てんき','Wetter','tenki'],['あめ','Regen','ame'],['ゆき','Schnee','yuki'],['かぜ','Wind','kaze'],['はな','Blume','hana'],['き','Baum','ki'],['うみ','Meer','umi'],['かわ','Fluss','kawa'],['みち','Straße / Weg','michi'],['まち','Stadt','machi'],['みせ','Laden','mise'],['びょういん','Krankenhaus','byouin'],['くすり','Medikament','kusuri'],['からだ','Körper','karada'],['あたま','Kopf','atama'],['め','Auge','me'],['みみ','Ohr','mimi'],['て','Hand','te'],['あし','Fuß / Bein','ashi'],['なまえ','Name','namae'],['ことば','Wort / Sprache','kotoba'],['にほん','Japan','nihon'],['にほんご','Japanisch','nihongo'],['えいご','Englisch','eigo'],['すうじ','Zahl','suuji'],['ひと','Mensch / Person','hito'],['こども','Kind','kodomo'],['おとな','Erwachsene/r','otona'],['おかね','Geld','okane'],['かばん','Tasche','kaban'],['くつ','Schuhe','kutsu'],['ふく','Kleidung','fuku'],['かさ','Regenschirm','kasa'],['でんわ','Telefon','denwa'],['しゃしん','Foto','shashin'],['おんがく','Musik','ongaku'],['えいが','Film','eiga']];
units[2].items.push(...moreWords);
units[3].items.push(...[['おなまえは なんですか','Wie heißt du?','onamae wa nan desu ka'],['わたしは げんきです','Mir geht es gut (mit „watashi wa“)','watashi wa genki desu'],['これは いくらですか','Wie viel kostet das?','kore wa ikura desu ka'],['えきは どこですか','Wo ist der Bahnhof?','eki wa doko desu ka'],['もういちど おねがいします','Noch einmal, bitte','mou ichido onegaishimasu'],['ゆっくり はなしてください','Bitte sprich langsam','yukkuri hanashite kudasai'],['にほんごは すこし わかります','Ich verstehe ein wenig Japanisch','nihongo wa sukoshi wakarimasu'],['これを ください','Das hier bitte','kore o kudasai'],['みずを ください','Wasser bitte','mizu o kudasai'],['おてあらいは どこですか','Wo ist die Toilette?','otearai wa doko desu ka'],['いってきます','Ich gehe jetzt (und komme wieder)','ittekimasu'],['いってらっしゃい','Bis später (zu jemandem, der geht)','itterasshai'],['ただいま','Ich bin wieder da','tadaima'],['おかえりなさい','Willkommen zurück','okaerinasai'],['いただきます','Gesagt vor dem Essen','itadakimasu'],['ごちそうさまでした','Gesagt nach dem Essen','gochisousama deshita'],['はじめまして','Freut mich, dich kennenzulernen','hajimemashite'],['よろしく おねがいします','Ich freue mich auf gute Zusammenarbeit','yoroshiku onegaishimasu'],['おつかれさまです','Danke für deine Mühe','otsukaresama desu'],['ちょっと まってください','Bitte warte kurz','chotto matte kudasai']]);
units[4].items.push(...[['わたしは みずを のみます','Ich trinke Wasser (mit „watashi wa“)','watashi wa mizu o nomimasu'],['きょうは あついです','Heute ist es heiß','kyou wa atsui desu'],['あした がっこうへ いきます','Morgen gehe ich zur Schule','ashita gakkou e ikimasu'],['きのう えいがを みました','Gestern habe ich einen Film gesehen','kinou eiga o mimashita'],['ねこは かわいいです','Die Katze ist süß','neko wa kawaii desu'],['この ほんは おもしろいです','Dieses Buch ist interessant','kono hon wa omoshiroi desu'],['あの ひとは せんせいです','Jene Person ist Lehrkraft','ano hito wa sensei desu'],['わたしも いきます','Ich gehe auch','watashi mo ikimasu'],['おちゃと みず','Tee und Wasser','ocha to mizu'],['ここに いぬが います','Hier ist ein Hund','koko ni inu ga imasu'],['つくえの うえに ほんが あります','Auf dem Tisch liegt ein Buch','tsukue no ue ni hon ga arimasu'],['まいにち にほんごを べんきょうします','Ich lerne jeden Tag Japanisch','mainichi nihongo o benkyou shimasu'],['なにを たべますか','Was isst du?','nani o tabemasu ka'],['どこへ いきますか','Wohin gehst du?','doko e ikimasu ka'],['なんじですか','Wie spät ist es?','nanji desu ka'],['いっしょに いきませんか','Wollen wir zusammen gehen?','issho ni ikimasen ka'],['わたしは いきません','Ich gehe nicht','watashi wa ikimasen'],['おいしかったです','Es war lecker','oishikatta desu'],['きょうは さむくないです','Heute ist es nicht kalt','kyou wa samukunai desu'],['えいがを みたいです','Ich möchte einen Film sehen','eiga o mitai desu']]);
// Zusätzliche Themenpakete ohne Kanji
units.push(
{id:'numbers',icon:'🔢',title:'Zahlen & Zeit',desc:'Zählen, Uhrzeit und Tage',items:[['いち','eins','ichi'],['に','zwei','ni'],['さん','drei','san'],['よん','vier','yon'],['ご','fünf','go'],['ろく','sechs','roku'],['なな','sieben','nana'],['はち','acht','hachi'],['きゅう','neun','kyuu'],['じゅう','zehn','juu'],['じゅういち','elf','juuichi'],['じゅうに','zwölf','juuni'],['にじゅう','zwanzig','nijuu'],['さんじゅう','dreißig','sanjuu'],['ひゃく','hundert','hyaku'],['せん','tausend','sen'],['いちじ','ein Uhr','ichiji'],['にじ','zwei Uhr','niji'],['さんじ','drei Uhr','sanji'],['よじ','vier Uhr','yoji'],['ごじ','fünf Uhr','goji'],['ろくじ','sechs Uhr','rokuji'],['しちじ','sieben Uhr','shichiji'],['はちじ','acht Uhr','hachiji'],['くじ','neun Uhr','kuji'],['じゅうじ','zehn Uhr','juuji'],['いちがつ','Januar','ichigatsu'],['にがつ','Februar','nigatsu'],['さんがつ','März','sangatsu'],['しがつ','April','shigatsu'],['ごがつ','Mai','gogatsu'],['ろくがつ','Juni','rokugatsu'],['しちがつ','Juli','shichigatsu'],['はちがつ','August','hachigatsu'],['くがつ','September','kugatsu'],['じゅうがつ','Oktober','juugatsu'],['じゅういちがつ','November','juuichigatsu'],['じゅうにがつ','Dezember','juunigatsu']]},
{id:'travel',icon:'🚆',title:'Unterwegs',desc:'Reisen und Orientierung',items:[['ひこうき','Flugzeug','hikouki'],['くうこう','Flughafen','kuukou'],['ちかてつ','U-Bahn','chikatetsu'],['じてんしゃ','Fahrrad','jitensha'],['きっぷ','Fahrkarte','kippu'],['ちず','Karte (Landkarte)','chizu'],['みぎ','rechts','migi'],['ひだり','links','hidari'],['まっすぐ','geradeaus','massugu'],['ここ','hier','koko'],['そこ','dort (bei dir)','soko'],['あそこ','dort drüben','asoko'],['どこ','wo','doko'],['ちかい','nah','chikai'],['とおい','weit entfernt','tooi'],['はやく','schnell / früh','hayaku'],['ゆっくり','langsam','yukkuri'],['とまる','anhalten','tomaru'],['のる','einsteigen / fahren','noru'],['おりる','aussteigen','oriru'],['りょこう','Reise','ryokou'],['りょかん','japanisches Gasthaus','ryokan'],['ほてる','Hotel','hoteru'],['よやく','Reservierung','yoyaku'],['にもつ','Gepäck','nimotsu']]},
{id:'food',icon:'🍜',title:'Essen & Trinken',desc:'Im Restaurant',items:[['あさごはん','Frühstück','asagohan'],['ひるごはん','Mittagessen','hirugohan'],['ばんごはん','Abendessen','bangohan'],['りょうり','Gericht / Küche','ryouri'],['すし','Sushi','sushi'],['らーめん','Ramen','raamen'],['うどん','Udon','udon'],['そば','Soba-Nudeln','soba'],['みそしる','Misosuppe','misoshiru'],['とうふ','Tofu','toufu'],['とりにく','Hühnerfleisch','toriniku'],['ぶたにく','Schweinefleisch','butaniku'],['ぎゅうにく','Rindfleisch','gyuuniku'],['しお','Salz','shio'],['さとう','Zucker','satou'],['しょうゆ','Sojasoße','shouyu'],['からい','scharf','karai'],['あまい','süß','amai'],['すっぱい','sauer','suppai'],['にがい','bitter','nigai'],['おなか','Bauch','onaka'],['おなかが すきました','Ich habe Hunger','onaka ga sukimashita'],['のどが かわきました','Ich habe Durst','nodo ga kawakimashita'],['おいしいです','Es schmeckt gut','oishii desu'],['おかいけい おねがいします','Die Rechnung bitte','okaikei onegaishimasu']]},
{id:'daily',icon:'🏡',title:'Alltag',desc:'Zuhause und Freizeit',items:[['あらう','waschen','arau'],['そうじする','putzen','souji suru'],['りょうりする','kochen','ryouri suru'],['はたらく','arbeiten','hataraku'],['やすむ','sich ausruhen','yasumu'],['あける','öffnen','akeru'],['しめる','schließen','shimeru'],['つける','einschalten','tsukeru'],['けす','ausschalten','kesu'],['すわる','sich setzen','suwaru'],['たつ','sich hinstellen / aufstehen','tatsu'],['まつ','warten','matsu'],['つかう','benutzen','tsukau'],['つくる','herstellen / machen','tsukuru'],['おしえる','unterrichten / erklären','oshieru'],['ならう','lernen (von jemandem)','narau'],['わすれる','vergessen','wasureru'],['おぼえる','sich merken','oboeru'],['しる','wissen / erfahren','shiru'],['わかる','verstehen','wakaru'],['すき','mögen','suki'],['きらい','nicht mögen','kirai'],['じょうず','geschickt / gut darin','jouzu'],['へた','ungeschickt / schlecht darin','heta'],['たいへん','anstrengend / schwierig','taihen']]});
const grammarNotes=[['は (wa)','Markiert das Thema eines Satzes.','わたしは がくせいです','Ich bin Schüler/in oder Student/in.'],['です','Höflicher Satzabschluss bei Nomen und Adjektiven.','これは ほんです','Das ist ein Buch.'],['か','Macht einen höflichen Satz zur Frage.','これは なんですか','Was ist das?'],['の','Zeigt Zugehörigkeit oder Verbindung.','わたしの ほん','Mein Buch.'],['を (o)','Markiert das direkte Objekt.','みずを のみます','Ich trinke Wasser.'],['に','Markiert zum Beispiel einen Ort oder Zeitpunkt.','ここに います','Ich bin hier.'],['で','Markiert den Ort einer Handlung.','いえで べんきょうします','Ich lerne zu Hause.'],['が','Markiert häufig das Subjekt oder etwas neu Vorgestelltes.','ねこが います','Da ist eine Katze.'],['も','Bedeutet „auch“.','わたしも いきます','Ich gehe auch.'],['と','Verbindet Nomen im Sinne von „und“.','おちゃと みず','Tee und Wasser.'],['ます / ません','Höfliche Gegenwart bzw. Verneinung bei Verben.','いきます / いきません','Ich gehe / gehe nicht.'],['ました','Höfliche Vergangenheitsform von Verben.','えいがを みました','Ich habe einen Film gesehen.'],['たい','Drückt einen Wunsch aus, etwas zu tun.','みずを のみたいです','Ich möchte Wasser trinken.'],['い-Adjektive','Viele Adjektive enden auf い und stehen direkt vor Nomen.','あたらしい ほん','Ein neues Buch.'],['ありません / いません','Nicht vorhanden: ありません für Dinge, いません für Lebewesen.','ねこは いません','Es ist keine Katze da.']];
grammarNotes.push(
['から','Kann einen Grund mit „weil“ ausdrücken.','あめですから、いきません','Weil es regnet, gehe ich nicht.'],
['けど / けれど','Verbindet Aussagen im Sinne von „aber / obwohl“.','むずかしいけど、たのしいです','Es ist schwierig, aber macht Spaß.'],
['ので','Drückt einen Grund oft etwas weicher aus.','いそがしいので、いけません','Weil ich beschäftigt bin, kann ich nicht gehen.'],
['とき','Bedeutet „wenn / als“ im Sinne eines Zeitpunkts.','ひまな とき、ほんを よみます','Wenn ich Zeit habe, lese ich.'],
['たり〜たりする','Zählt beispielhaft mehrere Handlungen auf.','よんだり、かいたりします','Ich lese und schreibe unter anderem.'],
['てください','Höfliche Aufforderung oder Bitte.','まってください','Bitte warte.'],
['てもいいです','Drückt Erlaubnis aus.','ここに すわってもいいです','Du darfst hier sitzen.'],
['てはいけません','Drückt ein Verbot aus.','ここで たべてはいけません','Hier darf man nicht essen.'],
['なければなりません','Drückt eine Notwendigkeit aus.','べんきょうしなければなりません','Ich muss lernen.'],
['ことができます','Drückt Fähigkeit oder Möglichkeit aus.','にほんごを はなすことができます','Ich kann Japanisch sprechen.'],
['ようにする','Beschreibt eine bewusste Gewohnheit oder Bemühung.','まいにち あるくようにしています','Ich bemühe mich, täglich zu gehen.'],
['かもしれません','Drückt eine Möglichkeit oder Unsicherheit aus.','あした あめかもしれません','Vielleicht regnet es morgen.'],
['と おもいます','Drückt eine Meinung oder einen Gedanken aus.','いいと おもいます','Ich denke, es ist gut.'],
['いっぽうで','Stellt zwei Seiten oder Aspekte gegenüber.','べんりです。いっぽうで、たかいです','Es ist praktisch. Andererseits ist es teuer.'],
['によって','Kann Unterschiede oder Abhängigkeiten ausdrücken.','ひとに よって ちがいます','Es ist je nach Person unterschiedlich.']
);
grammarNotes.push(
['ませんでした','Verneint eine höfliche Handlung in der Vergangenheit.','しゅくだいを しませんでした','Ich habe die Hausaufgaben nicht gemacht.'],
['でしょう','Drückt eine Vermutung oder eine wahrscheinliche Einschätzung aus.','あしたは はれるでしょう','Morgen wird es wahrscheinlich klar sein.'],
['でしょうか','Formuliert eine höfliche, vorsichtige Frage.','この みちは どこへ つづくのでしょうか','Wohin führt dieser Weg wohl?'],
['つもり','Drückt eine feste Absicht aus.','らいねん にほんへ いく つもりです','Ich habe vor, nächstes Jahr nach Japan zu fahren.'],
['予定 (よてい)','Benennt einen geplanten oder angesetzten Termin.','らいしゅう りょこうする よていです','Nächste Woche ist eine Reise geplant.'],
['たことがある','Sagt, dass jemand etwas schon einmal erlebt oder getan hat.','にほんへ いったことが あります','Ich war schon einmal in Japan.'],
['ている: laufende Handlung','Beschreibt eine Handlung, die gerade stattfindet.','いま ほんを よんでいます','Ich lese gerade ein Buch.'],
['てある','Beschreibt einen absichtlich herbeigeführten Zustand.','まどが あけてあります','Das Fenster ist geöffnet worden und steht offen.'],
['ておく','Beschreibt eine Handlung, die vorsorglich erledigt wird.','あしたの ために、よやくしておきます','Ich reserviere vorsorglich für morgen.'],
['てみる','Drückt aus, dass man etwas ausprobiert.','この りょうりを たべてみます','Ich probiere dieses Gericht.'],
['てしまう','Drückt den vollständigen Abschluss oder Bedauern aus.','さいふを わすれてしまいました','Ich habe leider mein Portemonnaie vergessen.'],
['ていく','Beschreibt eine Entwicklung, die von jetzt an weitergeht.','これから ひとが ふえていきます','Von jetzt an werden es immer mehr Menschen.'],
['てくる','Beschreibt eine Entwicklung bis zum gegenwärtigen Zeitpunkt.','この まちは かわってきました','Diese Stadt hat sich verändert.'],
['あげる','Beschreibt, dass man jemand anderem etwas gibt oder für ihn tut.','ともだちに はなを あげました','Ich habe einem Freund Blumen geschenkt.'],
['くれる','Beschreibt, dass jemand dem Sprecher etwas gibt oder für ihn tut.','ともだちが はなを くれました','Ein Freund hat mir Blumen geschenkt.'],
['てもらう','Drückt aus, dass man etwas von jemandem erhält oder sich helfen lässt.','ともだちに にほんごを おしえてもらいました','Ein Freund hat mir Japanisch beigebracht.'],
['てから','Stellt klar, dass eine Handlung nach einer anderen stattfindet.','しごとが おわってから、かえります','Nachdem die Arbeit vorbei ist, gehe ich nach Hause.'],
['まえに','Benennt eine Handlung, die vor einem Zeitpunkt oder Ereignis liegt.','ねるまえに、はを みがきます','Vor dem Schlafengehen putze ich die Zähne.'],
['あとで','Benennt eine Handlung, die später stattfindet.','かえったあとで、でんわします','Nachdem ich zurückgekommen bin, rufe ich an.'],
['ながら','Verbindet zwei Handlungen, die gleichzeitig stattfinden.','おんがくを ききながら、べんきょうします','Ich lerne, während ich Musik höre.'],
['たら','Bildet eine Bedingung im Sinn von „wenn“ oder „sobald“.','ひまが あったら、えいがを みます','Wenn ich Zeit habe, sehe ich einen Film.'],
['なら','Greift ein Thema oder eine genannte Voraussetzung auf.','にほんへ いくなら、はるが いいです','Wenn du nach Japan fährst, ist der Frühling gut.'],
['と: natürliche Folge','Verbindet eine Bedingung mit einer erwartbaren oder regelmäßigen Folge.','はるに なると、さくらが さきます','Wenn der Frühling kommt, blühen die Kirschbäume.'],
['ば','Bildet eine Bedingung, deren Erfüllung eine Folge ermöglicht.','じかんが あれば、てつだいます','Wenn ich Zeit habe, helfe ich.'],
['ても','Sagt, dass eine Handlung trotz eines Umstands stattfindet.','さむくても、さんぽします','Auch wenn es kalt ist, gehe ich spazieren.'],
['しか〜ない','Bedeutet „nur“ und steht mit einer Verneinung.','みずしか のみません','Ich trinke nur Wasser.'],
['だけでなく','Bedeutet „nicht nur …, sondern auch“.','この まちは きれいなだけでなく、しずかです','Diese Stadt ist nicht nur schön, sondern auch ruhig.'],
['ばかり: gerade erst','Sagt, dass etwas erst vor kurzer Zeit geschehen ist.','さっき たべたばかりです','Ich habe gerade erst gegessen.'],
['ほど','Drückt einen ungefähren Umfang oder Grad aus.','えきまで にじゅっぷんほど かかります','Bis zum Bahnhof dauert es ungefähr zwanzig Minuten.'],
['より','Markiert den Vergleichsmaßstab, oft mit „als“.','わたしは きょうとより おおさかが すきです','Ich mag Osaka lieber als Kyoto.'],
['くらい','Benennt einen ungefähren Umfang oder Grad.','あと すこしぐらい まってください','Bitte warten Sie noch ein kleines bisschen.'],
['について','Bedeutet „über“ oder „hinsichtlich“ eines Themas.','この ことばについて せつめいします','Ich erkläre dieses Wort.'],
['による: Grundlage oder Ursache','Zeigt, worauf etwas beruht oder wodurch es verursacht wird.','この けっかは けいけんによるものです','Dieses Ergebnis beruht auf Erfahrung.'],
['として','Bedeutet „als“ im Sinn einer Rolle oder Funktion.','かれは いしゃとして はたらいています','Er arbeitet als Arzt.'],
['にとって','Markiert eine Sichtweise oder Bewertung aus der Perspektive einer Person.','わたしにとって、かぞくが いちばん たいせつです','Für mich ist die Familie am wichtigsten.'],
['し: Gründe aufzählen','Verbindet mehrere Gründe oder Eigenschaften, ohne die Liste abzuschließen.','この みせは やすいし、おいしいです','Dieses Geschäft ist günstig und außerdem lecker.'],
['ために: Zweck','Benennt das Ziel, für das etwas getan wird.','まちを しるために、ちずを みます','Um die Stadt kennenzulernen, schaue ich auf die Karte.'],
['ことにする','Drückt eine eigene Entscheidung aus.','まいにち さんぽすることにしました','Ich habe beschlossen, jeden Tag spazieren zu gehen.'],
['ことになる','Drückt eine Entscheidung oder Entwicklung aus, die sich ergeben hat.','らいげつ ひっこすことになりました','Es hat sich ergeben, dass ich nächsten Monat umziehe.'],
['ところだ: unmittelbar bevorstehend','Beschreibt, dass eine Handlung gleich beginnt.','いま でかけるところです','Ich bin gerade im Begriff, loszugehen.'],
['ようになる','Beschreibt, dass eine Fähigkeit oder Gewohnheit entsteht.','まいにち れんしゅうして、はなせるようになりました','Durch tägliches Üben kann ich jetzt sprechen.'],
['ないで','Beschreibt, dass man etwas tut, ohne eine andere Handlung auszuführen.','あさごはんを たべないで、でかけました','Ich bin losgegangen, ohne zu frühstücken.'],
['なくてもいい','Drückt aus, dass etwas nicht nötig ist.','きょうは こなくても いいです','Du musst heute nicht kommen.'],
['おかげで','Benennt eine positive Ursache oder Hilfe.','せんせいのおかげで、よく わかりました','Dank der Lehrkraft habe ich es gut verstanden.'],
['せいで','Benennt eine negative Ursache oder einen ungünstigen Grund.','みちが こんでいたせいで、おくれました','Wegen des Verkehrsstaus bin ich zu spät gekommen.'],
['という','Führt einen Namen oder eine Bezeichnung ein.','「まつり」という ことばを しっていますか','Kennst du das Wort „Matsuri“?'],
['みたい','Drückt einen lockeren Vergleich oder Eindruck aus.','この くつは かるいみたいです','Diese Schuhe scheinen leicht zu sein.'],
['らしい: Hörensagen','Drückt aus, dass man etwas gehört oder erfahren hat.','あしたは あめらしいです','Anscheinend soll es morgen regnen.'],
['そう: sichtbarer Eindruck','Drückt aus, wie etwas aufgrund des Aussehens wirkt.','この りんごは おいしそうです','Dieser Apfel sieht lecker aus.'],
['はず','Drückt eine begründete Erwartung aus.','もう ついたはずです','Sie müssten schon angekommen sein.']
);
grammarNotes.push(
['につれて: parallele Veränderung','Drückt aus, dass sich etwas gleichzeitig mit einer anderen Entwicklung verändert.','きおんが あがるにつれて、さくらが さきます','Wenn die Temperatur steigt, blühen die Kirschbäume.'],
['にともなって','Benennt eine Veränderung, die mit einer anderen Veränderung einhergeht.','じんこうが ふえるにともなって、みせも ふえました','Mit der wachsenden Bevölkerung nahm auch die Zahl der Geschäfte zu.'],
['におうじて','Sagt, dass etwas an eine Lage, einen Bedarf oder eine Person angepasst wird.','ひつように おうじて、じかんを かえます','Je nach Bedarf ändern wir die Zeit.'],
['にかかわらず','Bedeutet „unabhängig von“ einem bestimmten Umstand.','ねんれいに かかわらず、だれでも さんかできます','Unabhängig vom Alter kann jede Person teilnehmen.'],
['にわたって','Benennt einen Zeitraum oder Bereich, über den etwas andauert oder reicht.','しゅうかんに わたって、ちょうさしました','Die Untersuchung lief über eine Woche.'],
['にもとづいて','Bedeutet, dass etwas auf einer Grundlage oder Regel beruht.','じじつに もとづいて、はんだんします','Ich urteile auf Grundlage der Tatsachen.'],
['をめぐって','Benennt ein Thema, um das eine Diskussion oder ein Konflikt entsteht.','あたらしい けいかくを めぐって、はなしあいました','Wir haben über den neuen Plan diskutiert.'],
['にくわえて','Fügt einen weiteren Umstand oder Punkt hinzu.','あめに くわえて、かぜも つよくなりました','Zusätzlich zum Regen wurde auch der Wind stärker.'],
['をはじめ','Führt ein wichtiges Beispiel an, dem weitere Beispiele folgen.','せんせいを はじめ、みんなが てつだいました','Angefangen bei der Lehrkraft haben alle geholfen.'],
['からして: Schluss aus einem Hinweis','Drückt aus, dass schon ein einzelner Hinweis für eine Einschätzung spricht.','この けっかからして、じゅんびが たりません','Schon an diesem Ergebnis sieht man, dass die Vorbereitung nicht reicht.'],
['にかぎって','Betont, dass etwas ausgerechnet in einem bestimmten Fall geschieht.','いそがしい ひに かぎって、でんしゃが おくれます','Ausgerechnet an einem stressigen Tag hat der Zug Verspätung.'],
['にかぎり','Begrenzt eine Aussage auf eine Person, Zeit oder Bedingung.','きょうに かぎり、にゅうじょうりょうは いりません','Nur heute ist der Eintritt kostenlos.'],
['をとわず','Bedeutet „ohne Rücksicht auf“ oder „unabhängig von“.','けいけんを とわず、もうしこめます','Man kann sich unabhängig von der Erfahrung anmelden.'],
['をちゅうしんに','Benennt etwas, das im Mittelpunkt einer Aktivität oder Entwicklung steht.','えきの まわりを ちゅうしんに、まちが ひろがりました','Die Stadt entwickelte sich vor allem um den Bahnhof herum.'],
['というより','Korrigiert oder präzisiert eine Beschreibung im Sinn von „eher … als“.','かれは しずかというより、おちついています','Er ist eher gelassen als still.'],
['どころではない','Sagt, dass die genannte Handlung wegen der Umstände nicht in Frage kommt.','いそがしくて、りょこうどころではありません','Ich bin so beschäftigt, dass an eine Reise nicht zu denken ist.'],
['にしても','Greift eine Möglichkeit auf und sagt, dass eine Aussage auch dann gilt.','いくにしても、はやく でましょう','Auch wenn wir gehen, sollten wir früh los.'],
['にくらべて','Stellt zwei Dinge oder Situationen vergleichend gegenüber.','きょねんに くらべて、あめが すくないです','Im Vergleich zum letzten Jahr gibt es weniger Regen.'],
['からには','Bedeutet „da nun“ und leitet eine daraus folgende Pflicht oder Absicht ein.','やるからには、さいごまで つづけます','Wenn ich es nun anfange, ziehe ich es bis zum Ende durch.'],
['ないかぎり','Bedeutet „solange nicht“ oder „wenn nicht“.','れんらくが ないかぎり、ここで まちます','Solange keine Nachricht kommt, warte ich hier.'],
['ことなく','Drückt aus, dass etwas ohne eine bestimmte Handlung geschieht.','やすむことなく、れんしゅうを つづけました','Ich habe ohne Pause weitergeübt.']
);

grammarNotes.push(
['B1 · さえ〜ば','さえ plus ば markiert eine einzige ausreichende Voraussetzung: „wenn nur …“.','じかんさえ あれば、てつだえます。','Wenn ich nur Zeit hätte, könnte ich helfen.'],
['B1 · ばかりか','ばかりか bedeutet „nicht nur …, sondern sogar“ und ergänzt einen überraschenden Punkt.','かれは えいごばかりか、にほんごも はなせます。','Er spricht nicht nur Englisch, sondern sogar Japanisch.'],
['B1 · まま','まま beschreibt, dass ein Zustand unverändert bleibt, während etwas anderes geschieht.','でんきを つけたまま ねてしまいました。','Ich bin eingeschlafen, während das Licht noch an war.'],
['B1 · ふりをする','ふりをする bedeutet, so zu tun, als wäre etwas der Fall.','しらない ふりを しました。','Ich tat so, als wüsste ich es nicht.'],
['B1 · ないことには','ないことには sagt, dass etwas erst nach einer Voraussetzung möglich oder beurteilbar ist.','じっさいに つかわないことには、べんりか わかりません。','Solange man es nicht tatsächlich benutzt, weiß man nicht, ob es praktisch ist.'],
['B1 · わけではない','わけではない schränkt eine Aussage ein: „es ist nicht so, dass …“.','にほんの りょうりが きらいな わけではありません。','Es ist nicht so, dass ich japanisches Essen nicht mag.'],
['B1 · わけがない','わけがない drückt starke Überzeugung aus, dass etwas unmöglich ist.','そんな かんたんな もんだいを まちがえる わけがありません。','Es ist ausgeschlossen, dass man so eine einfache Aufgabe falsch löst.'],
['B1 · とは限らない','とはかぎらない sagt, dass eine allgemeine Annahme nicht immer gilt.','たかいものが いつも いいとは かぎりません。','Teure Dinge sind nicht unbedingt immer gut.'],
['B1 · にすぎない','にすぎない relativiert etwas als „nicht mehr als“.','これは ひとつの れいに すぎません。','Das ist nicht mehr als ein Beispiel.'],
['B1 · ざるを得ない','ざるをえない bedeutet, dass man etwas trotz Widerwillens tun muss.','じょうきょうを せつめいせざるを えません。','Ich muss die Situation erklären.'],
['B1 · にほかならない','にほかならない betont, dass etwas genau das Genannte ist.','この せいこうは みんなの どりょくに ほかなりません。','Dieser Erfolg ist nichts anderes als die Anstrengung aller.'],
['B1 · にしては','にしては hebt hervor, dass etwas gemessen an einem Maßstab überraschend ist.','はじめてにしては、とても じょうずです。','Dafür, dass es dein erstes Mal ist, bist du sehr gut.'],
['B1 · に先立って','にさきだって bedeutet „vor“ und leitet eine vorbereitende Handlung ein.','かいぎに さきだって、しりょうを くばりました。','Vor der Besprechung verteilte ich die Unterlagen.'],
['B1 · とたんに','た-Form plus とたんに beschreibt, was unmittelbar nach einer Handlung geschah.','そとに でたとたんに、あめが ふりはじめました。','Kaum war ich draußen, begann es zu regnen.'],
['B1 · 末に','すえに beschreibt ein Ergebnis nach langem Überlegen oder einem längeren Prozess.','なんども かんがえた すえに、けっしんしました。','Nach langem Überlegen habe ich mich entschieden.'],
['B1 · 最中に','さいちゅうに bezeichnet den Höhepunkt einer laufenden Handlung.','しょくじの さいちゅうに、でんわが なりました。','Mitten beim Essen klingelte das Telefon.'],
['B1 · からといって','からといって leitet einen Grund ein, dessen vermeintliche Folge eingeschränkt wird.','やすいからといって、すぐに かう ひつようは ありません。','Nur weil es günstig ist, musst du es nicht sofort kaufen.'],
['B1 · というもの','というもの kann einen allgemeinen Begriff einführen und hervorheben.','しんらいというものは、たいせつです。','Was man Vertrauen nennt, ist wichtig.'],
['B1 · はもちろん','はもちろん markiert etwas Selbstverständliches und ergänzt weitere Punkte.','にほんごは もちろん、えいごも はなせます。','Natürlich kann ich Japanisch, und außerdem spreche ich Englisch.'],
['B1 · ものの','ものの bedeutet „zwar … aber“ und klingt eher schriftlich.','やくそくしたものの、じかんが ありませんでした。','Ich hatte es zwar versprochen, aber keine Zeit.']
);
grammarNotes.push(
['B1 · たびに','たびに bedeutet „jedes Mal, wenn“ und verbindet ein Ereignis mit einer wiederkehrenden Folge.','この うたを きくたびに、がっこうを おもいだします。','Jedes Mal, wenn ich dieses Lied höre, erinnere ich mich an die Schule.'],
['B1 · うちに','うちに bedeutet „solange noch“ und empfiehlt eine Handlung vor einer Veränderung.','あたたかいうちに、たべてください。','Bitte iss es, solange es noch warm ist.'],
['B1 · あげく','あげく beschreibt ein Ergebnis nach langem Aufwand, oft ein unerwünschtes.','なんども まよったあげく、りょこうを やめました。','Nachdem ich lange gezögert hatte, sagte ich die Reise schließlich ab.'],
['B1 · ばかりに','ばかりに betont, dass gerade ein bestimmter Grund eine unerwünschte Folge auslöste.','いそいだばかりに、さいふを わすれました。','Weil ich mich so beeilte, vergaß ich mein Portemonnaie.'],
['B1 · だけに','だけに bedeutet „gerade weil“ und betont eine passende oder erwartbare Folge.','れんしゅうしただけに、いい けっかが でました。','Gerade weil ich geübt hatte, kam ein gutes Ergebnis heraus.'],
['B1 · かねない','ます-Stamm plus かねない warnt, dass etwas Negatives passieren könnte.','むりを すると、からだを こわしかねません。','Wenn du dich überanstrengst, könntest du deiner Gesundheit schaden.'],
['B1 · かねる','ます-Stamm plus かねる ist eine höflich-formelle Wendung für „kann leider nicht“.','その ごそうだんには おこたえしかねます。','Auf diese Anfrage kann ich leider nicht eingehen.'],
['B1 · ものなら','Wörterbuchform plus ものなら drückt eine hypothetische, oft schwer erreichbare Bedingung aus.','できるものなら、むかしに もどりたいです。','Wenn es möglich wäre, würde ich gern in die Vergangenheit zurückkehren.'],
['B1 · ならでは','ならでは bedeutet „typisch für“ und hebt eine besondere Eigenschaft hervor.','これは にほんならではの ぶんかです。','Das ist eine Kultur, die typisch für Japan ist.'],
['B1 · てばかりいる','てばかりいる beschreibt, dass jemand immer wieder oder fast nur eine Handlung tut.','かれは しゅうまつに ゲームを してばかりいます。','Am Wochenende spielt er fast nur Videospiele.'],
['B1 · っぱなし','ます-Stamm plus っぱなし beschreibt, dass etwas in einem Zustand bleibt, oft unerwünscht.','まどを あけっぱなしに しないでください。','Bitte lass das Fenster nicht offen stehen.'],
['B1 · きり','た-Form plus きり bedeutet „seitdem“ und zeigt an, dass etwas danach nicht mehr geschah.','かれとは あのひに あったきりです。','Seit dem Tag habe ich ihn nicht mehr getroffen.'],
['B1 · とともに','とともに bedeutet „zusammen mit“ oder beschreibt zwei gekoppelte Veränderungen.','じだいと ともに、くらしも かわりました。','Mit der Zeit hat sich auch das Leben verändert.'],
['B1 · を通じて','をつうじて bedeutet „durch/mithilfe von“ und nennt ein Mittel oder einen Vermittlungsweg.','インターネットを つうじて、せかいの ニュースを しります。','Über das Internet erfahre ich Nachrichten aus aller Welt.'],
['B1 · をもとに','をもとに bedeutet „auf Grundlage von“ und steht vor dem, was daraus entwickelt wird.','じっさいの できごとを もとに、えいがが つくられました。','Der Film wurde auf Grundlage wahrer Ereignisse gemacht.'],
['B1 · を踏まえて','をふまえて bedeutet „unter Berücksichtigung von/auf Grundlage von“.','みんなの いけんを ふまえて、けっていしました。','Unter Berücksichtigung der Meinungen aller haben wir entschieden.'],
['B1 · に反して','にはんして bedeutet „entgegen“ und markiert einen Gegensatz zu Erwartung oder Regel.','よそうに はんして、てんきは よくなりました。','Entgegen der Vorhersage wurde das Wetter besser.'],
['B1 · に対して','にたいして markiert einen Gegensatz, eine Reaktion oder eine Zielperson.','あには しずかなのに たいして、あねは よく はなします。','Im Gegensatz zu meinem ruhigen Bruder redet meine Schwester viel.'],
['B1 · に関して','にかんして bedeutet „bezüglich“ und klingt sachlicher als について.','この けんに かんして、あとで ごれんらくします。','Bezüglich dieser Angelegenheit melde ich mich später.'],
['B1 · に応えて','にこたえて bedeutet „als Antwort auf“ oder „einer Bitte entsprechend“.','おきゃくさまの ようぼうに こたえて、サービスを かいぜんしました。','Wir verbesserten den Service als Antwort auf die Wünsche der Kundschaft.'],
['B1 · ことから','ことから leitet eine Ursache oder den Anlass einer Schlussfolgerung ein.','あめが つよくなったことから、しあいは ちゅうしに なりました。','Da der Regen stärker wurde, wurde das Spiel abgesagt.'],
['B1 · から見ると','からみると bedeutet „von … aus betrachtet“ und markiert einen Blickwinkel.','せんもんかの たちばから みると、この けっかは ふしぜんです。','Aus Sicht einer Fachperson ist dieses Ergebnis ungewöhnlich.'],
['B1 · からすると','からすると leitet eine Einschätzung aus einem bestimmten Standpunkt oder Hinweis ein.','けいけんからすると、この しごとは むずかしいです。','Meiner Erfahrung nach ist diese Arbeit schwierig.'],
['B1 · に違いない','にちがいない drückt eine starke Vermutung aus: „muss wohl“.','あの ひとは せんせいに ちがいありません。','Diese Person dort muss wohl eine Lehrkraft sein.'],
['B1 · に決まっている','にきまっている drückt eine sehr sichere, oft nachdrückliche Überzeugung aus.','れんしゅうすれば、じょうずに なるに きまっています。','Wenn du übst, wirst du ganz sicher besser.'],
['B1 · というものだ','というものだ bewertet etwas als typisch oder angemessen.','たすけてもらったら、おれいを いうというものです。','Wenn einem geholfen wird, ist es nur richtig, sich zu bedanken.'],
['B1 · わけにはいかない','わけにはいかない bedeutet, dass man etwas aufgrund der Umstände oder Verantwortung nicht tun kann.','やくそくしたので、いかないわけには いきません。','Da ich es versprochen habe, kann ich nicht einfach nicht hingehen.'],
['B1 · ないわけにはいかない','ないわけにはいかない bedeutet, dass man etwas tun muss oder nicht unterlassen kann.','しめきりが ちかいので、きょうは はたらかないわけには いきません。','Da die Frist naht, muss ich heute arbeiten.'],
['B1 · はずだった','はずだった beschreibt etwas, das erwartet oder geplant war, aber anders ausfiel.','でんしゃは ごじに つくはずでした。','Der Zug sollte eigentlich um fünf ankommen.'],
['B1 · べきだった','た-Form plus べきだった drückt rückblickend aus, was man hätte tun sollen.','もっと はやく そうだんするべきでした。','Ich hätte früher um Rat fragen sollen.'],
['B1 · ばよかった','ばよかった drückt Bedauern darüber aus, dass man etwas nicht getan hat.','もっと はやく でれば よかったです。','Ich hätte früher losgehen sollen.'],
['B1 · てもらえる','てもらえる fragt oder sagt, ob man eine Handlung von jemandem erhalten kann.','この もじを おしえてもらえますか。','Kannst du mir dieses Schriftzeichen beibringen?'],
['B1 · ていただけませんか','ていただけませんか ist eine sehr höfliche Bitte um eine Handlung.','もういちど せつめいしていただけませんか。','Könnten Sie es bitte noch einmal erklären?'],
['B1 · だけあって','だけあって bedeutet „wie man es von … erwarten kann“ und führt eine passende Eigenschaft oder Folge an.','ゆうめいな みせだけあって、りょうりが おいしいです。','Wie man es von einem berühmten Restaurant erwarten kann, schmeckt das Essen gut.'],
['B1 · どころか','どころか bedeutet „ganz zu schweigen von“ oder „im Gegenteil“.','やすむどころか、もっと いそがしくなりました。','An Ausruhen war gar nicht zu denken; im Gegenteil wurde es noch geschäftiger.'],
['B1 · もとより','もとより bedeutet „selbstverständlich“ oder „von Anfang an“ und klingt formell.','あんぜんは もとより、つかいやすさも たいせつです。','Selbstverständlich ist Sicherheit wichtig, aber auch Benutzerfreundlichkeit.'],
['B1 · ばそれまで','ばそれまで bedeutet, dass etwas mit Eintritt einer Bedingung vorbei oder sinnlos wäre.','しんらいを うしなえば、それまでです。','Wenn man das Vertrauen verliert, ist alles vorbei.'],
['B1 · といった','といった führt Beispiele an und bedeutet „wie etwa“.','りんごや みかんといった くだものを かいました。','Ich kaufte Früchte wie Äpfel und Mandarinen.'],
['B1 · でさえ','でさえ bedeutet „sogar“ und hebt ein extremes Beispiel hervor.','その もんだいは、せんせいでさえ すぐには とけませんでした。','Selbst die Lehrkraft konnte dieses Problem nicht sofort lösen.']
,['B1 · たところ','た-Form plus ところ beschreibt, was man gerade getan oder herausgefunden hat.','れんらくしたところ、すぐに へんじが きました。','Als ich mich meldete, kam sofort eine Antwort.']
);
grammarNotes.push(
['B1 · たとえ〜ても','たとえ verstärkt ても und bedeutet „selbst wenn“.','たとえ まけても、さいごまで がんばります。','Selbst wenn ich verliere, gebe ich bis zum Schluss mein Bestes.'],
['B1 · いくら〜ても','いくら vor ても bedeutet „egal wie sehr oder wie viel“.','いくら ねても、まだ ねむいです。','Egal wie viel ich schlafe, ich bin immer noch müde.'],
['B1 · どんなに〜ても','どんなに verstärkt ても und bedeutet „wie … auch immer“.','どんなに いそがしくても、れんらくします。','Wie beschäftigt ich auch bin, ich melde mich.'],
['B1 · ところが','ところが leitet ein unerwartetes Ergebnis ein: „doch dann/allerdings“.','はやく でました。ところが、でんしゃは もう いませんでした。','Ich ging früh los. Doch der Zug war bereits weg.'],
['B1 · ところで','ところで wechselt das Gesprächsthema und bedeutet „übrigens“.','ところで、らいしゅうの よていは どうですか。','Übrigens, wie sieht es mit deinen Plänen für nächste Woche aus?'],
['B1 · によれば','によれば nennt eine Quelle und leitet eine Information ein.','しりょうに よれば、りようしゃは ふえています。','Laut den Unterlagen nimmt die Zahl der Nutzenden zu.'],
['B1 · によると','によると bedeutet „laut“ und nennt die Quelle einer Nachricht.','てんきよほうに よると、あしたは はれるそうです。','Laut Wetterbericht soll es morgen aufklaren.'],
['B1 · ということだ','ということだ gibt eine Information oder Schlussfolgerung wieder: „das heißt/demnach“.','でんしゃが とまった。つまり、ちこくするということです。','Der Zug steht. Das heißt, wir kommen zu spät.'],
['B1 · とのことだ','とのことだ gibt eine Nachricht aus zweiter Hand sachlich wieder.','ぶちょうは ごごに もどるとのことです。','Es heißt, der Abteilungsleiter kommt am Nachmittag zurück.'],
['B1 · と見られる','とみられる drückt eine sachliche Einschätzung aus: „es wird angenommen“.','こんごも じんこうは ふえると みられています。','Es wird angenommen, dass die Bevölkerung auch künftig zunimmt.'],
['B1 · かと思うと','かとおもうと beschreibt, dass unmittelbar danach etwas anderes geschieht.','あかちゃんは ないたかと おもうと、すぐ ねました。','Das Baby schlief ein, kaum dass es angefangen hatte zu weinen.'],
['B1 · かと思ったら','かとおもったら beschreibt einen schnellen Wechsel direkt nach einem Ereignis.','そらが くらくなったかと おもったら、あめが ふりだしました。','Kaum war der Himmel dunkel geworden, fing es an zu regnen.'],
['B1 · そばから','そばから beschreibt, dass etwas immer wieder direkt nach einer Handlung geschieht.','ならった そばから、あたらしい ことばを わすれてしまいます。','Kaum habe ich neue Wörter gelernt, vergesse ich sie schon wieder.'],
['B1 · ながらに','ながらに bedeutet „während“ oder beschreibt einen Zustand, der unverändert anhält.','かれは うまれながらに おんがくの さいのうが ありました。','Er hatte von Geburt an musikalisches Talent.'],
['B1 · ものを','ものを leitet einen Gegensatz ein und drückt oft Bedauern oder Vorwurf aus.','はやく そうだんすれば よかったものを、ひとりで なやみました。','Du hättest früher fragen können, aber du hast allein gegrübelt.'],
['B1 · ことに','ことに hebt eine emotionale Reaktion hervor: „erfreulicherweise/überraschenderweise“.','うれしいことに、しけんに ごうかくしました。','Erfreulicherweise habe ich die Prüfung bestanden.'],
['B1 · ことにはならない','ことにはならない sagt, dass etwas nicht automatisch als etwas anderes zählt.','しっているだけでは、できることには なりません。','Etwas nur zu wissen heißt nicht, dass man es auch kann.'],
['B1 · ことにしては','ことにしては bewertet etwas gemessen an einem Fall oder Maßstab als überraschend.','しょしんしゃにしては、はっぴょうが とても じょうずです。','Für einen Anfänger ist die Präsentation sehr gut.'],
['B1 · ところを','ところを kann eine Person in einem bestimmten Moment markieren, besonders in höflichen Bitten.','おいそがしい ところを、ありがとうございます。','Vielen Dank, dass Sie sich trotz Ihrer Beschäftigung Zeit nehmen.'],
['B1 · に先駆けて','にさきがけて bedeutet „im Vorfeld/vor“ und hebt einen früheren Schritt hervor.','ほんばんに さきがけて、れんしゅうを おこないました。','Im Vorfeld der Aufführung haben wir geübt.'],
['B1 · にかけて','にかけて markiert einen ungefähren Zeitraum oder Bereich bis zu einem Endpunkt.','はるから なつに かけて、あめが おおくなります。','Vom Frühling bis in den Sommer hinein regnet es häufiger.'],
['B1 · に関わる','にかかわる bedeutet „mit etwas zu tun haben“ oder „etwas betreffen“.','これは みんなの せいかつに かかわる もんだいです。','Das ist ein Problem, das das Leben aller betrifft.'],
['B1 · に基づく','にもとづく steht vor einem Nomen und bedeutet „auf Grundlage von“.','これは じっけんに もとづく けっかです。','Das ist ein Ergebnis auf Grundlage eines Experiments.'],
['B1 · に沿って','にそって bedeutet „entlang“ oder „entsprechend“ einem Plan oder Verlauf.','けいかくに そって、じゅんびを すすめています。','Wir setzen die Vorbereitungen gemäß dem Plan fort.'],
['B1 · によっては','によっては hebt hervor, dass je nach Fall eine andere Möglichkeit gilt.','ばしょによっては、よる みせが しまっています。','Je nach Ort haben die Geschäfte abends geschlossen.'],
['B1 · を中心として','をちゅうしんとして bedeutet „mit … als Schwerpunkt/Zentrum“.','えきまえを ちゅうしんとして、まちが にぎやかです。','Rund um den Bahnhof ist die Stadt besonders lebhaft.'],
['B1 · をきっかけに','をきっかけに beschreibt etwas, das einen Wandel oder eine Handlung ausgelöst hat.','りょこうを きっかけに、にほんごを ならいはじめました。','Durch die Reise angeregt, begann ich Japanisch zu lernen.'],
['B1 · を通して','をとおして kann „während des gesamten Zeitraums“ oder „durch“ bedeuten.','いちねんを とおして、あたたかい きこうです。','Das Klima ist das ganze Jahr über warm.'],
['B1 · という点で','というてんで bedeutet „in dem Punkt, dass“ und grenzt einen Aspekt ein.','かれは まじめだという てんで、しんらいされています。','Er wird dafür geschätzt, dass er ernsthaft ist.'],
['B1 · という点から','というてんから bedeutet „unter dem Gesichtspunkt, dass“.','じかんが かぎられているという てんから、べつの ほうほうを えらびました。','Da die Zeit begrenzt ist, wählten wir eine andere Methode.'],
['B1 · 何といっても','なんといっても hebt den wichtigsten Grund hervor: „vor allem“.','なんといっても、けんこうが いちばん たいせつです。','Vor allem ist die Gesundheit am wichtigsten.'],
['B1 · まして','まして verstärkt eine Folgerung: „umso mehr/geschweige denn“.','おとなでも むずかしいのだから、こどもなら まして むずかしいでしょう。','Wenn es schon für Erwachsene schwierig ist, ist es für Kinder umso schwieriger.'],
['B1 · もかまわず','もかまわず bedeutet „ohne sich um etwas zu kümmern/ungeachtet“.','かれは あめも かまわず、そとへ でていきました。','Er ging hinaus, ohne sich um den Regen zu kümmern.'],
['B1 · としても','としても bedeutet „selbst wenn“ und setzt eine Annahme für die folgende Aussage.','いまから はじめるとしても、まだ まにあいます。','Selbst wenn wir jetzt anfangen, schaffen wir es noch rechtzeitig.'],
['B1 · すら〜ない','すら mit Verneinung hebt hervor, dass selbst ein Mindestfall nicht zutrifft.','いそがしくて、みずを のむ じかんすら ありませんでした。','Ich war so beschäftigt, dass ich nicht einmal Zeit zum Wassertrinken hatte.'],
['B1 · かぎりでは','かぎりでは begrenzt eine Aussage auf das, was man weiß oder geprüft hat.','わたしが しらべた かぎりでは、まちがいは ありません。','Soweit ich nachgeprüft habe, gibt es keinen Fehler.'],
['B1 · ようとする','Wörterbuchform plus ようとする bedeutet, dass man versucht oder gerade im Begriff ist, etwas zu tun.','そとへ でようとしたら、ゆきが ふっていました。','Als ich gerade hinausgehen wollte, schneite es.'],
['B1 · ものだから','ものだから gibt einen erklärenden Grund an, oft als Rechtfertigung.','でんしゃが おくれたものだから、かいぎに まにあいませんでした。','Da der Zug Verspätung hatte, schaffte ich es nicht rechtzeitig zur Besprechung.'],
['B1 · まい','まい drückt in formeller oder literarischer Sprache eine Absicht oder Vermutung der Verneinung aus.','もう おなじ まちがいは するまいと おもいます。','Ich denke, ich werde denselben Fehler nicht noch einmal machen.']
);
// Wochenplan ohne festen Zeitraum, vier Lernphasen; CEFR-Stufen sind Lernziele, keine Zertifizierung.
const phases=[
 {level:'A1',focus:['Hiragana & Katakana','Begrüßung und Vorstellung','Zahlen und Uhrzeit','Familie und Alltag','Essen und Einkaufen','Orte und Wege','Verben und höfliche Formen','Wiederholung und Selbsttest'],focusEn:['Hiragana & Katakana','Greetings and introductions','Numbers and time','Family and daily life','Food and shopping','Places and directions','Verbs and polite forms','Review and self-test']},
 {level:'A2',focus:['Vergangenheit und Pläne','Reisen und Reservieren','Wünsche und Vorlieben','Bitten und Erlaubnis','Vergleiche und Beschreibungen','Gründe und Meinungen','Einfache Geschichten','Wiederholung und Selbsttest'],focusEn:['Past and plans','Travel and reservations','Wishes and preferences','Requests and permission','Comparisons and descriptions','Reasons and opinions','Simple stories','Review and self-test']},
 {level:'B1-Ziel',focus:['Erfahrungen erzählen','Alltagsprobleme lösen','Gefühle und Absichten','Gespräche fortsetzen','Argumente begründen','Nachrichten zusammenfassen','Unterschiedliche Höflichkeit','Wiederholung und Selbsttest'],focusEn:['Talking about experiences','Solving everyday problems','Feelings and intentions','Keeping conversations going','Giving reasons','Summarising news','Levels of politeness','Review and self-test']},
 {level:'B2-Ziel',focus:['Standpunkte vergleichen','Vor- und Nachteile abwägen','Komplexere Begründungen','Hypothetische Situationen','Zusammenhängend berichten','Gesprächsstrategien','Längere Texte formulieren','Wiederholung und Selbsttest'],focusEn:['Comparing viewpoints','Weighing pros and cons','More complex reasoning','Hypothetical situations','Coherent reporting','Conversation strategies','Writing longer texts','Review and self-test']}
];
const writingPrompts=[
 ['Stelle dich vor: Name, Herkunft, Hobbys.','Introduce yourself: name, origin, hobbies.'],
 ['Beschreibe deinen Tagesablauf mit mindestens fünf Sätzen.','Describe your daily routine in at least five sentences.'],
 ['Schreibe einen kurzen Dialog im Restaurant.','Write a short restaurant dialogue.'],
 ['Erkläre den Weg zum Bahnhof.','Explain the way to the station.'],
 ['Berichte, was du gestern gemacht hast.','Report what you did yesterday.'],
 ['Beschreibe deine Pläne für nächste Woche.','Describe your plans for next week.'],
 ['Vergleiche zwei Orte, die du kennst.','Compare two places you know.'],
 ['Schreibe eine höfliche Nachricht mit einer Bitte.','Write a polite message with a request.'],
 ['Erzähle von einem Erlebnis und erkläre deine Gefühle.','Tell about an experience and explain your feelings.'],
 ['Erkläre eine Schwierigkeit und schlage zwei Lösungen vor.','Explain a difficulty and suggest two solutions.'],
 ['Schreibe deine Meinung zu einer Freizeitaktivität und begründe sie.','Give your opinion on a leisure activity and explain why.'],
 ['Fasse eine kurze Geschichte mit eigenen Worten zusammen.','Summarise a short story in your own words.'],
 ['Vergleiche zwei Standpunkte mit Vor- und Nachteilen.','Compare two viewpoints with pros and cons.'],
 ['Formuliere einen hypothetischen Vorschlag.','Make a hypothetical proposal.'],
 ['Schreibe eine strukturierte Meinung mit Einleitung und Schluss.','Write a structured opinion with an introduction and conclusion.'],
 ['Schreibe einen längeren Erfahrungsbericht mit mehreren Zeitformen.','Write a longer report about an experience using several tenses.']
];
// Ein Thema pro Woche. Nach dem letzten Thema wiederholen sich die B2-Themen.
function weekInfo(w){const all=phases.flatMap(p=>(isEn()?p.focusEn:p.focus).map(topic=>({phase:p,topic}))),last=phases[phases.length-1].focus.length;return all[w<=all.length?w-1:all.length-last+(w-all.length-1)%last]}
// Die Woche läuft nicht nach Kalender: Weiter geht es erst per Knopf.
function weekNumber(){if(!Number.isInteger(state.week)||state.week<1){const start=state.startDate||today();state.week=Math.floor(Math.max(0,Math.floor((new Date(today()+'T12:00:00')-new Date(start+'T12:00:00'))/86400000))/7)+1;save()}return state.week}
function weekProgress(w){return (state.weeks||{})[w]||{}}
// === Feature: Geführte Lernpläne („Roter Faden“) ===
const STUDY_PLANS=[
 {id:'travel14',icon:'✈️',titleDe:'14-Tage-Japan-Crashkurs',titleEn:'14-Day Japan Trip Crash Course',descDe:'Reise- & Alltagswörter, Szenarien & Sprachführer.',descEn:'Travel & everyday words, scenarios & phrasebook.',days:[
  {tDe:'Begrüßungen & Höflichkeit',tEn:'Greetings & Politeness',unit:'everyday_phrases',tab:'travelGuide'},
  {tDe:'Zahlen & Preise (Yen)',tEn:'Numbers & Prices (Yen)',unit:'numbers',tab:'numListen'},
  {tDe:'Essen & Restaurant',tEn:'Food & Restaurant',unit:'food',tab:'scenarios'},
  {tDe:'Im Café bestellen',tEn:'Ordering at a Café',unit:'everyday_food',tab:'scenarios'},
  {tDe:'Einkaufen & Konbini',tEn:'Shopping & Konbini',unit:'shopping',tab:'signs'},
  {tDe:'Wege & Richtungen',tEn:'Directions & Places',unit:'travel2',tab:'dialogue'},
  {tDe:'Bahnhof & Zug fahren',tEn:'Station & Trains',unit:'transport',tab:'scenarios'},
  {tDe:'Hotel & Check-in',tEn:'Hotel & Check-in',unit:'travel',tab:'scenarios'},
  {tDe:'Uhrzeit & Tage',tEn:'Time & Days',unit:'weekdays',tab:'numListen'},
  {tDe:'Wichtige Alltagssätze I',tEn:'Core Everyday Sentences I',unit:'sent_daily',tab:'grammar'},
  {tDe:'Wichtige Alltagssätze II',tEn:'Core Everyday Sentences II',unit:'sent_out',tab:'travelGuide'},
  {tDe:'Schilder & Speisekarten',tEn:'Signs & Menus',unit:'colors',tab:'signs'},
  {tDe:'Notfall & Apotheke',tEn:'Health & Pharmacy',unit:'body',tab:'scenarios'},
  {tDe:'Generalprobe & Hörtest',tEn:'Final Review & Listening',unit:'sent_daily',tab:'exams'}
 ]},
 {id:'a1_30',icon:'🌱',titleDe:'A1-Grundlagen in 30 Tagen',titleEn:'A1 Foundations in 30 Days',descDe:'Vom ersten Kana bis zur A1-Prüfung.',descEn:'From first Kana to A1 exam.',days:[
  {tDe:'Hiragana Teil 1',tEn:'Hiragana Part 1',unit:'hira',tab:'canvas'},
  {tDe:'Katakana Teil 1',tEn:'Katakana Part 1',unit:'kata',tab:'canvas'},
  {tDe:'Begrüßungen',tEn:'Greetings',unit:'everyday_phrases',tab:'flashcards'},
  {tDe:'Zahlen',tEn:'Numbers',unit:'numbers',tab:'numListen'},
  {tDe:'Zeit & Datum',tEn:'Time & Dates',unit:'weekdays',tab:'numListen'},
  {tDe:'Familie & Personen',tEn:'Family & People',unit:'family2',tab:'flashcards'},
  {tDe:'Essen',tEn:'Food',unit:'food',tab:'dialogue'},
  {tDe:'Getränke',tEn:'Drinks',unit:'everyday_food',tab:'scenarios'},
  {tDe:'Farben & Formen',tEn:'Colors & Shapes',unit:'colors',tab:'flashcards'},
  {tDe:'Orte in der Stadt',tEn:'Places in Town',unit:'travel2',tab:'dialogue'},
  {tDe:'Alltagsverben',tEn:'Everyday Verbs',unit:'verbs2',tab:'conjugator'},
  {tDe:'Adjektive',tEn:'Adjectives',unit:'feelings',tab:'conjugator'},
  {tDe:'Kleidung',tEn:'Clothing',unit:'clothing',tab:'flashcards'},
  {tDe:'Verkehr & Wege',tEn:'Transport & Directions',unit:'transport',tab:'scenarios'},
  {tDe:'Hobbys & Sport',tEn:'Hobbies & Sports',unit:'hobbies',tab:'reading'},
  {tDe:'Einkaufen & Geld',tEn:'Shopping & Money',unit:'shopping',tab:'signs'},
  {tDe:'Wetter',tEn:'Weather',unit:'weather2',tab:'dialogue'},
  {tDe:'Haus & Zimmer',tEn:'Home & Rooms',unit:'home',tab:'flashcards'},
  {tDe:'Körper & Gesundheit',tEn:'Body & Health',unit:'body',tab:'scenarios'},
  {tDe:'Schule & Lernen',tEn:'School & Study',unit:'school2',tab:'reading'},
  {tDe:'Alltagssätze I',tEn:'Everyday Sentences I',unit:'sent_daily',tab:'grammar'},
  {tDe:'Alltagssätze II',tEn:'Everyday Sentences II',unit:'sent_out',tab:'grammar'},
  {tDe:'Reise & Urlaub',tEn:'Travel & Holiday',unit:'travel',tab:'travelGuide'},
  {tDe:'Schilder lesen',tEn:'Reading Signs',unit:'food',tab:'signs'},
  {tDe:'Partikeln üben',tEn:'Practice Particles',unit:'sent_daily',tab:'drills'},
  {tDe:'Dialog-Tag',tEn:'Dialogue Day',unit:'everyday_phrases',tab:'dialogue'},
  {tDe:'Lese-Tag',tEn:'Reading Day',unit:'sent_out',tab:'reading'},
  {tDe:'Hör-Diktat',tEn:'Listening Dictation',unit:'verbs2',tab:'dictation'},
  {tDe:'Mini-Games Wiederholung',tEn:'Mini-Games Review',unit:'feelings',tab:'games'},
  {tDe:'A1-Abschlussprüfung',tEn:'A1 Final Exam',unit:'sent_daily',tab:'exams'}
 ]},
 {id:'n5_sprint',icon:'🏁',titleDe:'JLPT N5 / A1–A2 Sprint',titleEn:'JLPT N5 / A1–A2 Sprint',descDe:'14 Tage gezielte Wiederholung & Prüfungsvorbereitung.',descEn:'14 days of focused review & exam prep.',days:[
  {tDe:'Verben & Konjugation',tEn:'Verbs & Conjugation',unit:'verbs2',tab:'conjugator'},
  {tDe:'Adjektive & Formen',tEn:'Adjectives & Forms',unit:'feelings',tab:'drills'},
  {tDe:'Zahlen, Preise & Daten',tEn:'Numbers, Prices & Dates',unit:'numbers',tab:'numListen'},
  {tDe:'Meinungen ausdrücken',tEn:'Expressing Opinions',unit:'sent_opinions',tab:'grammar'},
  {tDe:'Alltagssätze festigen',tEn:'Lock in Everyday Sentences',unit:'sent_daily',tab:'flashcards'},
  {tDe:'Satzbau-Training',tEn:'Sentence Builder Drill',unit:'sent_out',tab:'grammar'},
  {tDe:'Schilder & Katakana',tEn:'Signs & Katakana',unit:'shopping',tab:'signs'},
  {tDe:'Dialoge (A1–A2)',tEn:'Dialogues (A1–A2)',unit:'travel',tab:'dialogue'},
  {tDe:'Lesetexte (A1–A2)',tEn:'Reading Texts (A1–A2)',unit:'travel2',tab:'reading'},
  {tDe:'Hör-Diktat Training',tEn:'Listening Dictation Drill',unit:'transport',tab:'dictation'},
  {tDe:'Schreibstudio A1/A2',tEn:'Writing Studio A1/A2',unit:'sent_daily',tab:'writing'},
  {tDe:'Pendler-Audio-Loop',tEn:'Commuter Audio Loop',unit:'sent_out',tab:'commuter'},
  {tDe:'60s-Blitz & Mini-Games',tEn:'60s Blitz & Mini-Games',unit:'verbs2',tab:'blitz'},
  {tDe:'Prüfungssimulation A1/A2',tEn:'Mock Exam A1/A2',unit:'sent_opinions',tab:'exams'}
 ]}
];
let activeStudyPlanId='travel14';
function getPlanProgress(pid){state.studyPlans=state.studyPlans||{};const p=state.studyPlans[pid];return p&&Array.isArray(p.doneDays)?p:{startedAt:'',doneDays:[]}}
function togglePlanDay(pid,dayNum){
 state.studyPlans=state.studyPlans||{};
 if(!state.studyPlans[pid])state.studyPlans[pid]={startedAt:today(),doneDays:[]};
 const arr=state.studyPlans[pid].doneDays;
 const ix=arr.indexOf(dayNum);
 if(ix>=0)arr.splice(ix,1);else arr.push(dayNum);
 save();
}
function renderStudyPlansHtml(){
 const plan=STUDY_PLANS.find(p=>p.id===activeStudyPlanId)||STUDY_PLANS[0];
 const pp=getPlanProgress(plan.id),doneSet=new Set(pp.doneDays);
 const nextDayIdx=plan.days.findIndex((_,i)=>!doneSet.has(i+1));
 const nextDay=nextDayIdx>=0?plan.days[nextDayIdx]:null;
 const nextNum=nextDayIdx>=0?nextDayIdx+1:plan.days.length;
 const unitExists=uid=>units.some(u=>u.id===uid);
 const pTitle=p=>isEn()?p.titleEn:p.titleDe;
 const pDesc=p=>isEn()?p.descEn:p.descDe;
 const dTitle=d=>isEn()?d.tEn:d.tDe;
 return `<section class="card" id="studyPlansCard"><h2>${L('🧭 Geführte Lernpläne („Roter Faden“)','🧭 Guided Study Plans')}</h2><p class="muted" style="font-size:13px">${L('Wähle einen Plan und arbeite dich Tag für Tag durch fertige Kombinationen aus Vokabeln &amp; Praxis.','Pick a plan and work through ready-made daily combos of vocab &amp; practice.')}</p><div style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0">${STUDY_PLANS.map(p=>`<button type="button" class="btn ${p.id===plan.id?'':'secondary'}" style="min-height:36px;padding:6px 11px;font-size:13px" data-sp-pick="${p.id}">${p.icon} ${esc(pTitle(p))}</button>`).join('')}</div><p style="margin:6px 0 4px;font-size:14px"><b>${plan.icon} ${esc(pTitle(plan))}</b> — <span class="muted">${esc(pDesc(plan))}</span></p><div class="row" style="font-size:13px;margin-bottom:4px"><span>${L('Fortschritt','Progress')}</span><b>${doneSet.size}/${plan.days.length} ${L('Tage','days')}</b></div>${progress(doneSet.size,plan.days.length)}${nextDay?`<div class="feedback" style="margin:10px 0;padding:12px"><span class="pill">${L('Nächster Tag','Next day')}: ${nextNum}</span><h3 style="margin:6px 0 8px">${esc(dTitle(nextDay))}</h3><div style="display:flex;gap:6px;flex-wrap:wrap">${unitExists(nextDay.unit)?`<button type="button" class="btn" style="min-height:38px;padding:6px 12px" data-sp-unit="${esc(nextDay.unit)}">📚 ${L('Lektion starten','Start lesson')}</button>`:''}<button type="button" class="btn secondary" style="min-height:38px;padding:6px 12px" data-sp-tab="${esc(nextDay.tab)}">▶ ${L('Praxis öffnen','Open practice')}</button><button type="button" class="btn secondary" style="min-height:38px;padding:6px 12px" data-sp-done="${nextNum}">✅ ${L('Tag abhaken','Mark done')}</button></div></div>`:`<div class="feedback" style="margin:10px 0;text-align:center"><b>🎉 ${L('Plan komplett geschafft!','Plan completed!')}</b></div>`}<details><summary style="cursor:pointer;font-weight:700;padding:6px 0">${L('Alle Tage anzeigen','Show all days')} (${plan.days.length})</summary>${plan.days.map((d,i)=>{const dn=i+1,isD=doneSet.has(dn);return `<div class="plan-day-row${isD?' done':''}"><button type="button" style="all:unset;cursor:pointer;flex:1;font-size:13.5px" data-sp-done="${dn}">${isD?'✅':'⬜'} <b>${L('Tag','Day')} ${dn}:</b> ${esc(dTitle(d))}</button><button type="button" class="btn secondary" style="min-height:30px;padding:3px 9px;font-size:12px" data-sp-tab="${esc(d.tab)}">›</button></div>`}).join('')}</details></section>`;
}
function renderRoadmap(){const w=weekNumber(),info=weekInfo(w),done=Object.values(state.weeks||{}).filter(v=>v&&v.quiz&&v.write&&v.listen).length,quests=weeklyQuests(w),qDone=quests.filter(q=>q.done).length,lvl=info.phase.level,lvlShort=lvl.startsWith('B2')?'B2':lvl.startsWith('B1')?'B1':lvl;view.innerHTML=`${subBackBtn('more','Mehr')}${renderStudyPlansHtml()}<section class="card hero"><span class="pill">📅 ${L('Woche','Week')} ${w} · ${esc(levelLabel(lvl))}</span><h2 style="margin-top:12px">${esc(info.topic)}</h2><p>${L('Dein Lernpfad in deinem Tempo. Empfehlung: 20 bis 30 Minuten pro Tag.','Your study roadmap at your own pace. Recommendation: 20–30 min per day.')}</p><p class="muted">${done} ${L('vollständig dokumentierte Wochen','fully logged weeks')} · ${qDone}/${quests.length} ${L('Wochenaufgaben erfüllt','weekly quests completed')}</p></section><section class="card"><h2>🎯 ${L('Wochenaufgaben','Weekly Quests')} (${qDone}/${quests.length})</h2>${quests.map(q=>`<div style="margin:9px 0"><div class="row" style="font-size:14px"><span>${q.done?'✅':'⬜'} ${esc(q.label)}</span><b>${Math.min(q.cur,q.target)}/${q.target}</b></div>${progress(q.cur,q.target)}</div>`).join('')}<p class="muted" style="font-size:13px">${(state.weekBonus||{})[w]?L('🏆 Wochenbonus (+50 XP) bereits erhalten!','🏆 Weekly bonus (+50 XP) already claimed!'):L('Erfülle alle 5 Wochenaufgaben für +50 XP Bonus.','Complete all 5 weekly quests for a +50 XP bonus.')}</p></section><section class="card"><h2>${L('Direkt loslegen','Quick start')} (${lvlShort})</h2><div class="grid"><button class="btn secondary" id="rmLearn">📚 ${L('Lernen','Learn')} (${lvlShort})</button><button class="btn secondary" id="rmDialog">🗣️ ${L('Dialoge','Dialogues')} (${lvlShort})</button><button class="btn secondary" id="rmRead">📖 ${L('Lesen','Reading')} (${lvlShort})</button><button class="btn secondary" id="rmWrite">✍️ ${L('Schreiben','Writing')} (${lvlShort})</button></div></section><section class="card"><h2>${L('Diese Woche','This week')}</h2><p>${L('Wähle ein passendes Themenpaket unter „Lernen“ und übe mehrmals.','Pick a matching topic under Learn and practice a few times.')}</p><p><b>🎧 ${L('Hören:','Listening:')}</b> ${L('Höre Wörter und Sätze an und sprich sie nach.','Listen to words and sentences and repeat them aloud.')}</p><p><b>✍️ ${L('Schreiben:','Writing:')}</b> ${esc(L(...writingPrompts[Math.min(writingPrompts.length-1,Math.floor((w-1)/2))]))}</p><div class="grid"><button class="btn secondary" data-mark="quiz">${weekProgress(w).quiz?'✅':'⬜'} ${L('Übungen erledigt','Practice done')}</button><button class="btn secondary" data-mark="listen">${weekProgress(w).listen?'✅':'⬜'} ${L('Hören erledigt','Listening done')}</button><button class="btn secondary" data-mark="write">${weekProgress(w).write?'✅':'⬜'} ${L('Schreiben erledigt','Writing done')}</button><button class="btn secondary" id="journal">📝 ${L('Lernjournal','Learning journal')}</button></div><p class="muted">${L('Markierungen beruhen auf deiner Selbsteinschätzung, nicht auf einer Sprachprüfung.','Checkmarks reflect self-assessment, not an official exam.')}</p><button id="weekNext" class="btn wide">${L('Nächste Woche beginnen →','Start next week →')}</button>${w>1?`<button id="weekPrev" class="btn secondary wide" style="margin-top:10px">${L('← Vorherige Woche','← Previous week')}</button>`:''}</section><section class="card"><h2>${L('Alle Lernphasen','All study phases')}</h2>${phases.map(p=>`<div style="padding:12px 0;border-bottom:1px solid #a79aa833"><b>${esc(levelLabel(p.level))}</b><p class="muted">${esc((isEn()?p.focusEn:p.focus).join(' · '))}</p></div>`).join('')}</section>`;view.querySelectorAll('[data-sp-pick]').forEach(b=>b.onclick=()=>{activeStudyPlanId=b.dataset.spPick;renderRoadmap()});view.querySelectorAll('[data-sp-done]').forEach(b=>b.onclick=()=>{togglePlanDay(activeStudyPlanId,Number(b.dataset.spDone));renderRoadmap()});view.querySelectorAll('[data-sp-unit]').forEach(b=>b.onclick=()=>{const u=units.find(x=>x.id===b.dataset.spUnit);if(u){selectedUnit=u;render()}});view.querySelectorAll('[data-sp-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.spTab;render()});$('#rmLearn').onclick=()=>{levelFilter=lvlShort;tab='learn';render()};$('#rmDialog').onclick=()=>{dialogFilter=lvl;tab='dialogue';render()};$('#rmRead').onclick=()=>{readingFilter=lvl;tab='reading';render()};$('#rmWrite').onclick=()=>{writingFilter=lvl;tab='writing';render()};view.querySelectorAll('[data-mark]').forEach(b=>b.onclick=()=>{state.weeks=state.weeks||{};state.weeks[w]=state.weeks[w]||{};state.weeks[w][b.dataset.mark]=!state.weeks[w][b.dataset.mark];save();renderRoadmap()});$('#weekNext').onclick=()=>{state.week=w+1;save();renderRoadmap()};if(w>1)$('#weekPrev').onclick=()=>{state.week=w-1;save();renderRoadmap()};$('#journal').onclick=()=>{tab='journal';render()}}
// Punkt 24 & 25: Strukturierte Schreibaufgaben (A1–B2) und regelbasiertes lokales Schreibfeedback.
const writingTasks=[
 {id:'w_a1_1',level:'A1',title:'Sich vorstellen',prompt:'Stelle dich kurz vor: Name, Herkunft und ein Hobby.',minSentences:3,minChars:25,hints:[['わたしは 〜です。','Ich bin …'],['〜から きました。','Ich komme aus …'],['〜が すきです。','Ich mag …']],targetParticles:['は','が'],sample:'わたしは まりです。どいつから きました。おんがくが すきです。よろしく おねがいします。'},
 {id:'w_a1_2',level:'A1',title:'Tagesablauf',prompt:'Beschreibe kurz deinen Tag mit mindestens drei Sätzen (Aufstehen, Essen, Abend).',minSentences:3,minChars:30,hints:[['あさ 〜じに おきます。','Morgens stehe ich um … Uhr auf.'],['〜を たべます。','Ich esse …'],['よる 〜ます。','Abends …']],targetParticles:['に','を'],sample:'あさ しちじに おきます。ぱんと たまごを たべます。ごごは にほんごを べんきょうします。よるは じゅういちじに ねます。'},
 {id:'w_a1_3',level:'A1',title:'Lieblingsessen',prompt:'Schreibe, was du gerne isst und trinkst, und wie es schmeckt.',minSentences:3,minChars:25,hints:[['〜が すきです。','Ich mag …'],['とても おいしいです。','Es ist sehr lecker.'],['〜を のみます。','Ich trinke …']],targetParticles:['が','を'],sample:'わたしは すしが すきです。さかなは とても おいしいです。おちゃも よく のみます。'},
 {id:'w_a1_4',level:'A1',title:'Meine Familie',prompt:'Stelle zwei oder drei Personen aus deiner Familie kurz vor.',minSentences:3,minChars:25,hints:[['かぞくは 〜にんです。','Meine Familie hat … Personen.'],['ちちは 〜です。','Mein Vater ist …'],['ははは 〜です。','Meine Mutter ist …']],targetParticles:['は','と'],sample:'わたしの かぞくは よにんです。ちちは いしゃです。ははは せんせいです。あにと わたしは がくせいです。'},
 {id:'w_a2_1',level:'A2',title:'Wochenende erzählen',prompt:'Berichte in der Vergangenheit, was du am letzten Wochenende gemacht hast.',minSentences:4,minChars:40,hints:[['せんしゅうまつ 〜ました。','Letztes Wochenende habe ich …'],['ともだちと 〜ました。','Mit Freunden habe ich …'],['とても たのしかったです。','Es hat sehr viel Spaß gemacht.']],targetParticles:['と','を','に'],sample:'せんしゅうまつ ともだちと こうえんへ いきました。しゃしんを たくさん とりました。そのあとで かふぇで けーきを たべました。とても たのしかったです。'},
 {id:'w_a2_2',level:'A2',title:'Reiseplan',prompt:'Schreibe über eine geplante Reise: Wohin, womit und was du dort machen willst.',minSentences:4,minChars:40,hints:[['らいげつ 〜へ いきます。','Nächsten Monat fahre ich nach …'],['でんしゃで 〜。','Mit dem Zug …'],['〜たいです。','Ich möchte …']],targetParticles:['へ','で','を'],sample:'らいげつ きょうとへ いきます。しんかんせんで いどうします。ふるい おてらを みたいです。おいしい りょうりも たべたいです。'},
 {id:'w_a2_3',level:'A2',title:'Wegbeschreibung',prompt:'Erkläre jemandem kurz den Weg vom Bahnhof zu einem Café oder Park.',minSentences:3,minChars:35,hints:[['まっすぐ いってください。','Gehen Sie geradeaus.'],['みぎに まがってください。','Biegen Sie rechts ab.'],['〜の となりに あります。','Es liegt neben …']],targetParticles:['を','に','の'],sample:'えきを でて、まっすぐ いってください。ふたつめの かどで みぎに まがります。かふぇは こうえんの となりに あります。'},
 {id:'w_a2_4',level:'A2',title:'Höfliche Einladung',prompt:'Lade einen Freund oder eine Freundin höflich zu einem Treffen ein.',minSentences:3,minChars:35,hints:[['いっしょに 〜ませんか。','Wollen wir zusammen …?'],['〜は どうですか。','Wie wäre es mit …?'],['たのしみに しています。','Ich freue mich darauf.']],targetParticles:['に','を','か'],sample:'どようびに いっしょに えいがを みませんか。ごご さんじは どうですか。つごうが よかったら れんらくしてください。'},
 {id:'w_b1_1',level:'B1-Ziel',title:'Erlebnis und Gefühle',prompt:'Erzähle von einer neuen Erfahrung und beschreibe, wie du dich dabei gefühlt hast.',minSentences:4,minChars:55,hints:[['はじめは 〜でしたが、','Am Anfang war es zwar …, aber'],['〜おかげで、','Dank …'],['〜と おもいました。','Ich dachte / empfand, dass …']],targetParticles:['が','から','ので'],sample:'せんげつ はじめて にほんごで でんわを しました。はじめは とても きんちょうしましたが、あいてが ゆっくり はなして くれました。その おかげで、だいじな ことを つたえる ことが できました。すこし じしんが つきました。'},
 {id:'w_b1_2',level:'B1-Ziel',title:'Problem und zwei Lösungen',prompt:'Beschreibe ein kleines Alltagsproblem und schlage zwei Lösungen vor.',minSentences:4,minChars:60,hints:[['さいきん 〜で こまっています。','In letzter Zeit habe ich Probleme mit …'],['まず 〜てみます。','Zuerst probiere ich …'],['さらに 〜ほうがいいです。','Außerdem ist es besser, …']],targetParticles:['で','を','に'],sample:'さいきん まいにち じかんが たりなくて こまっています。まず、あさに やるべき ことを みっつだけ きめる ように します。さらに、すまほの つうちを けす じかんを つくれば しゅうちゅうできる と おもいます。'},
 {id:'w_b1_3',level:'B1-Ziel',title:'Meinung zur Freizeit',prompt:'Schreibe deine Meinung zu einer Freizeitaktivität und begründe sie.',minSentences:4,minChars:55,hints:[['わたしは 〜が いいと おもいます。','Ich denke, … ist gut.'],['なぜなら 〜からです。','Denn …'],['それに 〜ことも できます。','Außerdem kann man auch …']],targetParticles:['は','が','から'],sample:'わたしは しゅうまつに としょかんで どくしょするのが すきです。しずかで おちついて かんがえられる からです。それに、あたらしい ことばや かんがえかたを まなぶ ことも できます。これからも つづけたい です。'},
 {id:'w_b1_4',level:'B1-Ziel',title:'Kurze Zusammenfassung',prompt:'Fasse einen Film, ein Buch oder einen Artikel in vier kurzen Sätzen zusammen.',minSentences:4,minChars:55,hints:[['この ものがたりは 〜についてです。','Diese Geschichte handelt von …'],['しゅじんこうは 〜。','Die Hauptfigur …'],['いちばん たいせつな てんは 〜です。','Der wichtigste Punkt ist …']],targetParticles:['は','の','を'],sample:'きのう よんだ ほんは がいこくごの べんきょうに ついてです。たんごを おぼえる だけでなく、まいにち こえに だす ことが たいせつだと かいて ありました。しっぱいを おそれずに つづける ことが せいちょうに つながります。わたしも あしたから ためして みます。'},
 {id:'w_b2_1',level:'B2-Ziel',title:'Vor- und Nachteile',prompt:'Vergleiche die Vor- und Nachteile von Homeoffice oder Online-Unterricht.',minSentences:4,minChars:70,hints:[['いっぽうで、','Andererseits …'],['〜という 利点が あります。','Es gibt den Vorteil, dass …'],['したがって、','Folglich …']],targetParticles:['は','が','を','に'],sample:'ざいたくきんむには 通勤時間を 節約できる という りてんが あります。いっぽうで、どうりょうと 対話する 機会が 減る という 課題も あります。そのため、ぎょうむの 内容に おうじて しゅっしゃと ざいたくを 組み合わせる ことが ごうりてきです。'},
 {id:'w_b2_2',level:'B2-Ziel',title:'Umwelt und Verantwortung',prompt:'Nimm Stellung zur Frage, wie Einzelne und Gesellschaft zum Umweltschutz beitragen können.',minSentences:4,minChars:70,hints:[['〜だけでなく、〜も 必要です。','Nicht nur …, sondern auch … ist nötig.'],['〜に もとづいて、','Auf Grundlage von …'],['じぞくかのうな','nachhaltig']],targetParticles:['は','の','を','で'],sample:'かんきょうもんだいの かいけつには、こじんの しょうひこうどう だけでなく、せいふの せいさくや きぎょうの ぎじゅつかくしんも ふかけつです。しげんを ながく つかう しくみを 整える ことで、じぞくかのうな しゃかいに ちかづけます。'},
 {id:'w_b2_3',level:'B2-Ziel',title:'Hypothetischer Vorschlag',prompt:'Formuliere einen Vorschlag mit Bedingung („Wenn … wäre, würde …“) für deine Stadt oder deinen Arbeitsplatz.',minSentences:4,minChars:70,hints:[['もし 〜なら、','Falls / Wenn …'],['〜べきだと おもいます。','Ich denke, man sollte …'],['〜につれて、','In dem Maße, wie …']],targetParticles:['が','を','に','と'],sample:'もし こうきょうこうつうの 利便性が もっと たかまれば、くるまへの いぞんを へらす ことが できます。てつどうもうと じてんしゃのみちを 連携させる べきだと おもいます。そうすれば、じゅうたいも おんしつこうかがすも 少しずつ 改善する でしょう。'},
 {id:'w_b2_4',level:'B2-Ziel',title:'Strukturierte Stellungnahme',prompt:'Schreibe eine kurze Stellungnahme mit Einleitung, Hauptargument und Schluss.',minSentences:5,minChars:85,hints:[['まず、','Zuerst …'],['しかし、','Jedoch …'],['けつろんとして、','Als Schlussfolgerung …']],targetParticles:['は','が','を','に','で'],sample:'じんこうちのうの かつようは しゃかいの こうりつを おおきく たかめています。まず、単純な じむさぎょうを じどうかできる 点は とても ゆうようです。しかし、こじんじょうほうの ほごや はんだんの とうめいせいは じゅうような 課題です。したがって、ぎじゅつの しんぽと りんりきじゅんの 整備を 同時に すすめる べきだと 考えます。'}
];
function evaluateJapaneseWriting(text,task=null){
 const raw=String(text||'').trim();
 if(!raw)return{score:0,stats:{chars:0,sentences:0,hira:0,kata:0,kanji:0,latin:0,particles:[],polite:0,vocab:0},good:[],tips:[L('Schreibe zuerst ein paar japanische Wörter oder Sätze.','Write a few Japanese words or sentences first.')]};
 const chars=raw.replace(/\s+/g,'').length;
 const hira=(raw.match(/[\u3040-\u309f]/g)||[]).length;
 const kata=(raw.match(/[\u30a0-\u30ff]/g)||[]).length;
 const kanji=(raw.match(/[\u4e00-\u9faf]/g)||[]).length;
 const latin=(raw.match(/[A-Za-z]/g)||[]).length;
 const jaCount=hira+kata+kanji;
 const segs=raw.split(/[。？！\n]+/).map(x=>x.trim()).filter(Boolean);
 const uniqueSegs=[...new Set(segs.map(x=>x.replace(/[\s。、，,.!?！？…]+/g,'').toLowerCase()).filter(Boolean))];
 const sentences=uniqueSegs.length;
 const pList=['は','が','を','に','で','へ','と','も','の','から','ので','けど','か'];
 const particles=pList.filter(p=>raw.includes(p));
 const polite=(raw.match(/(?:でした|ませんでした|ました|ません|ます|です|ください|たいです)/g)||[]).length;
 const vocab=typeof extractStoryVocab==='function'?extractStoryVocab(raw).length:0;
 const minS=task?task.minSentences:2,minC=task?task.minChars:20;
 const content=Array.from(raw.replace(/[\s。、，,.!?！？…]+/g,''));
 const repetitive=uniqueSegs.length<segs.length||(content.length>=minC&&new Set(content).size/content.length<0.35);
 const good=[],tips=[];let score=0;
 if(jaCount===0){tips.push(L('Es wurden noch keine japanischen Zeichen (Hiragana, Katakana oder Kanji) erkannt.','No Japanese characters (hiragana, katakana or kanji) detected yet.'))}
 else{
  score+=20;
  if(latin/Math.max(1,chars)>0.35)tips.push(L('Viele lateinische Buchstaben erkannt – versuche, mehr in Kana/Kanji zu schreiben.','Many Latin letters detected – try writing more in kana/kanji.'));
  else{score+=10;good.push(L('Überwiegend in japanischer Schrift verfasst.','Written mostly in Japanese script.'))}
 }
 if(sentences>=minS){score+=20;good.push(L(`${sentences} Sätze geschrieben (Ziel: mind. ${minS}).`,`${sentences} sentences written (goal: at least ${minS}).`))}
 else tips.push(L(`Schreibe noch etwas mehr: aktuell ${sentences} Satz/Sätze (Ziel: mind. ${minS}).`,`Write a bit more: currently ${sentences} sentence(s) (goal: at least ${minS}).`));
 if(chars>=minC){score+=15;good.push(L(`${chars} Zeichen erreicht (Ziel: mind. ${minC}).`,`${chars} characters reached (goal: at least ${minC}).`))}
 else tips.push(L(`Text ist noch kurz (${chars}/${minC} Zeichen).`,`The text is still short (${chars}/${minC} characters).`));
 const endsOk=/[。？！]$/.test(raw);
 if(endsOk){score+=10;good.push(L('Sauberes Satzende (。/？/！) verwendet.','Clean sentence endings (。/？/！) used.'))}
 else tips.push(L('Beende Sätze möglichst mit 。, ？ oder ！.','Try to end sentences with 。, ？ or ！.'));
 if(particles.length>=2){score+=15;good.push(L(`Partikeln genutzt: ${particles.slice(0,8).join('、')}.`,`Particles used: ${particles.slice(0,8).join('、')}.`))}
 else tips.push(L('Nutze mehr Partikeln (z. B. は、が、を、に、で), um Satzteile klar zu verbinden.','Use more particles (e.g. は、が、を、に、で) to link parts of the sentence clearly.'));
 if(task&&Array.isArray(task.targetParticles)){
  const missP=task.targetParticles.filter(p=>!raw.includes(p));
  if(missP.length===0)good.push(L(`Alle Ziel-Partikeln der Aufgabe verwendet (${task.targetParticles.join('、')}).`,`All target particles of the task used (${task.targetParticles.join('、')}).`));
  else tips.push(L(`Versuche noch diese Partikel einzubauen: ${missP.join('、')}.`,`Try to include these particles too: ${missP.join('、')}.`));
 }
 if(polite>=1){score+=10;good.push(L(`Höfliche Formen erkannt (${polite}×).`,`Polite forms detected (${polite}×).`))}
 else tips.push(L('Ergänze bei Bedarf höfliche Endungen wie です oder ます.','Add polite endings such as です or ます where needed.'));
 if(task&&task.level==='B2-Ziel'&&kanji===0)tips.push(L('Für B2-Ziel kannst du zusätzlich bekannte Kanji einbauen.','For B2 you can also include kanji you know.'));
 else if(task&&(task.level==='A1'||task.level==='A2')&&kanji===0&&jaCount>0)good.push(L('Super für dein Niveau: reines Kana reicht auf A1/A2 völlig aus.','Great for your level: kana only is perfectly fine at A1/A2.'));
 if(vocab>=2)good.push(L(`${vocab} bekannte Wörter aus deinem Wortschatz erkannt.`,`${vocab} familiar words from your vocabulary detected.`));
 if(repetitive){
  score=Math.min(score,50);
  tips.push(L('Viele Wiederholungen oder sehr wenig Zeichenvielfalt erkannt; die Bewertung wurde begrenzt.','Many repetitions or very little character variety detected; the score is capped.'));
 }
 return{score:Math.min(100,score),stats:{chars,sentences,hira,kata,kanji,latin,particles,polite,vocab},good,tips};
}
function renderWritingFeedbackHtml(fb){
 if(!fb)return'';
 return `<div class="feedback" role="status" style="margin-top:12px"><div class="row"><b>🔎 ${L('Regelbasiertes Feedback','Rule-based Feedback')}</b><span class="pill">${fb.score} %</span></div><p class="muted" style="font-size:12px;margin:6px 0 8px">${fb.stats.sentences} ${L('Sätze','sentences')} · ${fb.stats.chars} ${L('Zeichen','chars')} · ${fb.stats.particles.length} ${L('Partikeln','particles')} · ${fb.stats.kanji} Kanji · ${fb.stats.polite}× ${L('höflich','polite')}</p>${fb.good.length?`<div style="margin:6px 0"><b>✅ ${L('Gut gemacht:','Well done:')}</b><ul style="margin:4px 0;padding-left:20px">${fb.good.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}${fb.tips.length?`<div style="margin:6px 0"><b>💡 ${L('Tipps:','Tips:')}</b><ul style="margin:4px 0;padding-left:20px">${fb.tips.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}<small class="muted">${L('Hinweis: Lokale regelbasierte Prüfung – ersetzt keine menschliche Korrektur.','Note: Local rule-based check — does not replace human feedback.')}</small></div>`;
}
let writingId=null,writingFilter='',writingFeedback=null,writingShowSample=false;
function renderWriting(){
 const doneMap=state.writingDone||{};
 if(!writingId){
  if(writingFilter&&!isLevelEnabled(writingFilter))writingFilter='';
  const enabledW=writingTasks.filter(t=>isLevelEnabled(t.level));
  const doneCount=enabledW.filter(t=>doneMap[t.id]).length;
  const filters=[['',L('Alle','All')],...[['A1','A1'],['A2','A2'],['B1-Ziel','B1'],['B2-Ziel','B2']].filter(([v])=>isLevelEnabled(v))];
  const list=enabledW.filter(t=>!writingFilter||t.level===writingFilter);
  view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card"><h2>${L('✍️ Schreibstudio','✍️ Writing Studio')}</h2><p class="muted">${enabledW.length} ${L('Schreibaufgaben (A1–B2) mit Redemitteln, Musterbeispiel und regelbasiertem Feedback.','writing tasks (A1–B2) with useful phrases, sample answers, and rule-based feedback.')} ${doneCount}/${enabledW.length} ${L('gespeichert.','saved.')}</p><div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0">${filters.map(([val,label])=>`<button class="btn ${val===writingFilter?'':'secondary'}" style="padding:8px 12px;min-height:38px" data-wf="${val}" aria-pressed="${val===writingFilter}">${label}</button>`).join('')}</div><div class="grid">${list.map(t=>{const saved=doneMap[t.id],we=writingEn(t);return `<button class="lesson" data-wt="${t.id}"><b>${saved?'✅':'✍️'} ${esc(we?we.title:t.title)}</b><small>${esc(levelLabel(t.level))}${saved&&Number.isFinite(saved.score)?' · '+saved.score+' %':''}</small></button>`}).join('')}</div></section>`;
  view.querySelectorAll('[data-wf]').forEach(b=>b.onclick=()=>{writingFilter=b.dataset.wf;renderWriting()});
  view.querySelectorAll('[data-wt]').forEach(b=>b.onclick=()=>{writingId=b.dataset.wt;writingFeedback=null;writingShowSample=false;renderWriting()});
  return;
 }
 const task=writingTasks.find(t=>t.id===writingId)||writingTasks[0],we=writingEn(task);
 const prev=doneMap[task.id]||{};
 const draftText=typeof prev.text==='string'?prev.text:'';
 view.innerHTML=`<section class="card"><button id="wBack" class="btn secondary sub-back">${L('← Alle Schreibaufgaben','← All writing tasks')}</button><div class="row"><span class="pill">✍️ ${esc(levelLabel(task.level))}</span><span class="muted">${L('mind.','min.')} ${task.minSentences} ${L('Sätze','sentences')} · ${task.minChars} ${L('Zeichen','chars')}</span></div><h2 style="margin-top:10px">${esc(we?we.title:task.title)}</h2><p>${esc(we?we.prompt:task.prompt)}</p><div class="muted" style="font-size:13px;margin:8px 0"><b>${L('Redemittel (antippen zum Einfügen):','Useful phrases (tap to insert):')}</b></div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">${task.hints.map(([jp,de],i)=>{const hTxt=we&&we.hints&&we.hints[i]?we.hints[i]:de;return `<button class="btn secondary" style="padding:6px 10px;min-height:36px;font-size:13px" data-whint="${i}" title="${esc(hTxt)}">${esc(jp)} <small style="opacity:.75">(${esc(hTxt)})</small></button>`}).join('')}</div><textarea id="writingInput" rows="7" style="width:100%;padding:14px;border:1px solid var(--border);border-radius:14px;background:var(--surface);color:inherit;resize:vertical" placeholder="わたしは ...">${esc(draftText)}</textarea><label style="margin:6px 0"><input id="wImeToggle" type="checkbox" ${state.imeEnabled?'checked':''}> Live-Romaji → Hiragana (IME)</label><p class="muted" id="wCounter" style="font-size:13px;margin:6px 0 12px"></p><div class="grid"><button id="wCheck" class="btn">${L('🔎 Feedback prüfen','🔎 Check feedback')}</button><button id="wSave" class="btn secondary">${L('💾 Speichern','💾 Save')}</button><button id="wSpeak" class="btn secondary">${L('🔊 Vorlesen','🔊 Read aloud')}</button><button id="wSample" class="btn secondary">${L('💡 Musterbeispiel','💡 Sample answer')}</button></div><div id="wFeedback">${renderWritingFeedbackHtml(writingFeedback)}</div>${writingShowSample?`<div class="feedback" style="margin-top:12px"><b>${L('💡 Musterbeispiel','💡 Sample answer')}</b><p lang="ja" style="font-size:18px;line-height:1.8;margin:6px 0">${esc(task.sample)}</p>${task.level==='B2-Ziel'?kanjiHelp(task.sample,'B2-Ziel'):task.level==='B1-Ziel'?kanjiHelp(task.sample,'B1-Ziel'):''}<button id="wSampleSpeak" class="btn secondary" style="min-height:38px;padding:7px 12px">${L('🔊 Beispiel anhören','🔊 Listen to sample')}</button></div>`:''}</section>`;
 const ta=$('#writingInput'),updCnt=()=>{const v=ta.value.trim(),c=v.replace(/\s+/g,'').length,s=v?v.split(/[。？！\n]+/).map(x=>x.trim()).filter(Boolean).length:0;$('#wCounter').textContent=`${s} ${L('Sätze','sentences')} · ${c} ${L('Zeichen','chars')}`};
 updCnt();ta.oninput=updCnt;attachIme(ta);if($('#wImeToggle'))$('#wImeToggle').onchange=e=>{state.imeEnabled=e.target.checked;save()};
 $('#wBack').onclick=()=>{writingId=null;writingFeedback=null;writingShowSample=false;renderWriting()};
 view.querySelectorAll('[data-whint]').forEach(b=>b.onclick=()=>{const txt=task.hints[Number(b.dataset.whint)][0],pos=ta.selectionStart??ta.value.length;ta.value=ta.value.slice(0,pos)+txt+ta.value.slice(ta.selectionEnd??pos);ta.focus();updCnt()});
 $('#wCheck').onclick=()=>{writingFeedback=evaluateJapaneseWriting(ta.value,task);$('#wFeedback').innerHTML=renderWritingFeedbackHtml(writingFeedback)};
 $('#wSave').onclick=()=>{const txt=ta.value.slice(0,5000),fb=evaluateJapaneseWriting(txt,task);writingFeedback=fb;state.writingDone=state.writingDone||{};const firstGood=!state.writingDone[task.id]?.xpAwarded&&fb.score>=60;state.writingDone[task.id]={text:txt,score:fb.score,updatedAt:new Date().toISOString(),xpAwarded:!!(state.writingDone[task.id]?.xpAwarded||firstGood)};if(firstGood)state.xp+=20;if(firstGood||txt.trim().length>=15)streak();recordActivity('writings',1,firstGood?20:0);save();$('#wFeedback').innerHTML=renderWritingFeedbackHtml(fb);alert(firstGood?L('Gespeichert! +20 XP verdient!','Saved! +20 XP earned!'):L('Schreibübung gespeichert!','Writing exercise saved!'))};
 $('#wSpeak').onclick=()=>{if(ta.value.trim())speakJapanese(ta.value.trim())};
 $('#wSample').onclick=()=>{const cur=ta.value;writingShowSample=!writingShowSample;state.writingDone=state.writingDone||{};state.writingDone[task.id]={...(state.writingDone[task.id]||{}),text:cur};renderWriting()};
 if($('#wSampleSpeak'))$('#wSampleSpeak').onclick=()=>speakJapanese(task.sample);
}
let journalWeek=null,journalSearch='',journalFeedback=null;
const MOODS=[['gut','😊 Gut','😊 Good'],['knifflig','🤔 Knifflig','🤔 Tricky'],['motiviert','🔥 Motiviert','🔥 Motivated'],['muede','😴 Müde','😴 Tired']];
function renderJournal(){
 const curW=weekNumber();
 if(!Number.isInteger(journalWeek)||journalWeek<1)journalWeek=curW;
 const w=journalWeek;
 const meta=(state.journalMeta||{})[w]||{};
 const text=(state.journal||{})[w]||'';
 const savedWeeks=[...new Set(Object.keys(state.journal||{}).map(Number).filter(n=>Number.isInteger(n)&&n>0&&(state.journal[n]||'').trim().length>0))].sort((a,b)=>b-a);
 const q=journalSearch.trim().toLowerCase();
 const matches=savedWeeks.filter(wk=>!q||String(wk).includes(q)||(state.journal[wk]||'').toLowerCase().includes(q));
 const promptText=L(...writingPrompts[Math.min(writingPrompts.length-1,Math.floor((w-1)/2))]);
 view.innerHTML=`${subBackBtn('more','Mehr')}<section class="card"><div class="row"><h2>📝 ${L('Lernjournal','Learning Journal')}</h2><span class="pill">${L('Woche','Week')} ${w}</span></div><div class="row" style="gap:8px;margin:10px 0"><button id="jPrev" class="btn secondary" ${w<=1?'disabled':''} style="flex:1;min-height:40px">← ${L('Woche','Week')} ${Math.max(1,w-1)}</button><button id="jCur" class="btn ${w===curW?'':'secondary'}" style="min-height:40px;padding:8px 12px">${L('Aktuell','Current')} (${curW})</button><button id="jNext" class="btn secondary" style="flex:1;min-height:40px">${L('Woche','Week')} ${w+1} →</button></div><div class="feedback" style="font-size:13px"><b>${L('Schreibimpuls:','Writing prompt:')}</b> ${esc(promptText)}</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0">${MOODS.map(([k,deL,enL])=>`<button class="btn ${meta.mood===k?'':'secondary'}" style="padding:6px 10px;min-height:36px;font-size:13px" data-jmood="${k}">${L(deL,enL)}</button>`).join('')}</div><label for="entry">${L('Mein Text / meine Notizen','My text / notes')}${meta.updatedAt?` <small class="muted">(${L('gespeichert:','saved:')} ${esc(formatBackupDate(meta.updatedAt))})</small>`:''}</label><textarea id="entry" rows="10" style="width:100%;padding:14px;border:1px solid var(--border);border-radius:14px;background:var(--surface);color:inherit;resize:vertical" placeholder="わたしは ...">${esc(text)}</textarea><p class="muted" id="jCounter" style="font-size:13px;margin:6px 0 12px"></p><div class="grid"><button id="saveEntry" class="btn">💾 ${L('Speichern','Save')}</button><button id="jCheck" class="btn secondary">🔎 ${L('Text prüfen','Check text')}</button><button id="jSpeak" class="btn secondary">🔊 ${L('Vorlesen','Speak')}</button><button id="jCopy" class="btn secondary">📋 ${L('Kopieren','Copy')}</button></div><button id="jExportTxt" class="btn secondary wide" style="margin-top:10px">⬇ ${L('Journal als .txt exportieren','Export journal as .txt')}</button><div id="jFeedback">${renderWritingFeedbackHtml(journalFeedback)}</div><button id="backRoad" class="btn secondary wide" style="margin-top:12px">← ${L('Zum Lernpfad','Back to roadmap')}</button></section><section class="card"><h3>🔍 ${L('Einträge durchsuchen','Search entries')} (${savedWeeks.length})</h3><input id="jSearch" type="search" placeholder="${L('Stichwort oder Woche suchen…','Search keyword or week…')}" value="${esc(journalSearch)}" style="width:100%;padding:10px 12px;border:1px solid var(--border);border-radius:12px;background:var(--surface);color:inherit;margin-bottom:10px">${matches.length?matches.map(wk=>{const m=(state.journalMeta||{})[wk]||{},ml=MOODS.find(x=>x[0]===m.mood);const snippet=(state.journal[wk]||'').trim().replace(/\s+/g,' ').slice(0,90);return `<button class="hub-item" style="margin-bottom:8px;min-height:60px;padding:12px" data-jopen="${wk}"><span class="hub-body"><b>${L('Woche','Week')} ${wk}${ml?' · '+L(ml[1],ml[2]):''}</b><small>${esc(snippet)}${snippet.length>=90?'…':''}</small></span><span class="hub-arrow">›</span></button>`}).join(''):`<p class="muted">${L('Keine passenden Einträge gefunden.','No matching entries found.')}</p>`}</section>`;
 const ta=$('#entry'),upd=()=>{const v=ta.value.trim(),c=v.replace(/\s+/g,'').length,s=v?v.split(/[。？！\n]+/).map(x=>x.trim()).filter(Boolean).length:0;$('#jCounter').textContent=`${s} ${L('Sätze','sentences')} · ${c} ${L('Zeichen','chars')}`};
 upd();ta.oninput=upd;
 $('#jPrev').onclick=()=>{journalWeek=Math.max(1,w-1);journalFeedback=null;renderJournal()};
 $('#jCur').onclick=()=>{journalWeek=curW;journalFeedback=null;renderJournal()};
 $('#jNext').onclick=()=>{journalWeek=w+1;journalFeedback=null;renderJournal()};
 view.querySelectorAll('[data-jmood]').forEach(b=>b.onclick=()=>{state.journalMeta=state.journalMeta||{};state.journalMeta[w]={...(state.journalMeta[w]||{}),mood:b.dataset.jmood};save();renderJournal()});
 $('#saveEntry').onclick=()=>{state.journal=state.journal||{};state.journal[w]=ta.value.slice(0,15000);state.journalMeta=state.journalMeta||{};state.journalMeta[w]={...(state.journalMeta[w]||{}),updatedAt:new Date().toISOString()};if(ta.value.trim().length>=15){state.weeks=state.weeks||{};state.weeks[w]=state.weeks[w]||{};state.weeks[w].write=true;recordActivity('writings',1,0);streak()}save();renderJournal();alert(L('Eintrag gespeichert!','Entry saved!'))};
 $('#jCheck').onclick=()=>{journalFeedback=evaluateJapaneseWriting(ta.value,null);$('#jFeedback').innerHTML=renderWritingFeedbackHtml(journalFeedback)};
 $('#jSpeak').onclick=()=>{if(ta.value.trim())speakJapanese(ta.value.trim())};
 $('#jCopy').onclick=async()=>{try{await navigator.clipboard.writeText(ta.value);alert(L('In die Zwischenablage kopiert!','Copied to clipboard!'))}catch{alert(L('Kopieren nicht unterstützt – bitte manuell markieren.','Copy not supported — please select manually.'))}};
 $('#jExportTxt').onclick=()=>{const keys=Object.keys(state.journal||{}).map(Number).filter(n=>Number.isInteger(n)&&state.journal[n]).sort((a,b)=>a-b);const out=keys.map(wk=>`=== ${L('Woche','Week')} ${wk} ===\n${state.journal[wk]}\n`).join('\n');const blob=new Blob([out||L('Noch keine Einträge.','No entries yet.')],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='nihongo-journal-'+today()+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1200)};
 $('#jSearch').oninput=e=>{journalSearch=e.target.value;const pos=e.target.selectionStart;renderJournal();const ni=$('#jSearch');if(ni){ni.focus();try{ni.setSelectionRange(pos,pos)}catch{}}};
 view.querySelectorAll('[data-jopen]').forEach(b=>b.onclick=()=>{journalWeek=Number(b.dataset.jopen);journalFeedback=null;renderJournal()});
 $('#backRoad').onclick=()=>{tab='roadmap';render()};
}

// Didaktischer Lektionenmotor: Einführung -> Lernkarten -> Abruf -> Ergebnis.
const lessonNotes={
 hira:['Hiragana','Hiragana ist die grundlegende japanische Silbenschrift. Jedes Zeichen steht meist für eine Silbe. Sprich jede Silbe laut nach.','あ','a','Hiragana','Hiragana is the basic Japanese syllabary. Each character usually stands for one syllable. Say each syllable out loud.','a'],
 kata:['Katakana','Katakana wird häufig für Lehnwörter und Namen verwendet. Die Laute entsprechen Hiragana, die Zeichen sehen anders aus.','ア','a','Katakana','Katakana is often used for loanwords and names. The sounds match hiragana, but the characters look different.','a'],
 words:['Wörter im Kontext','Lerne zuerst die Bedeutung, höre die Aussprache und sage das Wort ohne Hilfe. Die Umschrift ist nur eine Stütze.','ねこ','Katze','Words in context','Learn the meaning first, listen to the pronunciation and say the word without help. Romaji is only a support.','cat'],
 sentences:['Alltagssprache','Viele Ausdrücke sind feste Wendungen. Übe ganze Sätze, nicht nur einzelne Wörter. Höflichkeit ist im Japanischen wichtig.','こんにちは','Guten Tag','Everyday language','Many expressions are set phrases. Practise whole sentences, not just single words. Politeness matters in Japanese.','Hello'],
 grammar:['Satzbau','Im Japanischen steht das Verb oft am Satzende. は markiert das Thema, を häufig das Objekt und か macht einen höflichen Satz zur Frage.','みずを のみます','Ich trinke Wasser','Sentence structure','In Japanese the verb often comes at the end. は marks the topic, を often the object, and か turns a polite sentence into a question.','I drink water'],
 numbers:['Zahlen und Uhrzeit','Lerne Zahlen als Bausteine: じゅう bedeutet zehn, じゅうに bedeutet zwölf. Bei Uhrzeiten gibt es besondere Lesungen.','じゅうに','zwölf','Numbers and time','Learn numbers as building blocks: じゅう means ten, じゅうに means twelve. Clock times have some special readings.','twelve'],
 travel:['Unterwegs sprechen','Lerne Ortsangaben wie みぎ (rechts) und ひだり (links). Wiederhole sie mit der Stimme und bilde eigene Wegbeschreibungen.','みぎ','rechts','Getting around','Learn words such as みぎ (right) and ひだり (left). Repeat them aloud and make up your own directions.','right'],
 food:['Essen bestellen','Nützliche Wörter für Speisen und Restaurantbesuche. ください ist eine höfliche Bitte um etwas.','みずを ください','Wasser bitte','Ordering food','Useful words for food and restaurant visits. ください is a polite way to ask for something.','water, please'],
 daily:['Alltagsverben','Japanische Verben können in Wörterbuchform oder höflicher Form auftreten. Zum Beispiel のむ (trinken) und のみます (trinke/trinken höflich).','のむ','trinken','Everyday verbs','Japanese verbs have a dictionary form and a polite form, for example のむ (to drink) and のみます (drink, polite).','to drink']
};
let lesson=null;
function lessonCount(u){return Math.ceil(u.items.length/5)}
function lessonKey(u,n){return itemId(u,n*5)}
function lessonPassed(u,n){return !!(state.lessonDone||{})[lessonKey(u,n)]}
function lessonName(u,n){return `${unitTitle(u)} · ${L('Lektion','Lesson')} ${n+1}`}
function beginLesson(u,n){lesson={unit:u,n,stage:'intro',card:0,answers:[],selected:null};renderLesson()}
function lessonItems(){return lesson.unit.items.slice(lesson.n*5,lesson.n*5+5)}
function renderLesson(){if(!lesson)return;const l=lesson,u=l.unit,items=lessonItems(),raw=lessonNotes[u.id],note=raw?(isEn()?[raw[4],raw[5],raw[2],raw[6]]:raw):[unitTitle(u),L('Lerne die Ausdrücke Schritt für Schritt.','Learn the expressions step by step.'),items[0][0],wordMeaning(u,l.n*5)],title=esc(lessonName(u,l.n));
 if(l.stage==='intro'){view.innerHTML=`<section class="card hero"><span class="pill">📖 ${L('Einführung','Intro')} · 1/4</span><h2 style="margin-top:14px">${title}</h2><h3>${esc(note[0])}</h3><p>${esc(note[1])}</p><div class="feedback"><b>${esc(note[2])}</b><br>${esc(note[3])}</div><p>${L(`Heute lernst du ${items.length} neue Ausdrücke.`,`Today you learn ${items.length} new expressions.`)}</p><button id="lessonNext" class="btn wide">${L('Lernkarten starten →','Start flashcards →')}</button></section>`;$('#lessonNext').onclick=()=>{l.stage='cards';renderLesson()};return}
 if(l.stage==='cards'){const cIdx=l.n*5+l.card,i=items[l.card],cKey=itemId(u,cIdx),bm=isBookmarked(cKey),cDe=wordMeaning(u,cIdx),cRom=wordRomaji(u,cIdx);view.innerHTML=`<section class="card"><span class="pill">🃏 ${L('Lernkarten','Study cards')} · 2/4</span><h2 style="margin-top:14px">${title}</h2>${progress(l.card,items.length)}<div class="question">${esc(i[0])}</div>${kanjiWordHelp(u,cIdx)}<p style="text-align:center">${esc(cRom)}</p><div class="feedback" style="text-align:center;font-size:20px"><b>${esc(cDe)}</b></div>${exampleHtml(u,cIdx)}<div class="row" style="gap:8px"><button id="cardSpeak" class="btn secondary" style="flex:1">${L('🔊 Aussprache','🔊 Audio')}</button><button id="cardBm" class="btn secondary" aria-label="${L('Lesezeichen umschalten','Toggle bookmark')}" aria-pressed="${bm}">${bm?L('⭐ Gespeichert','⭐ Saved'):L('☆ Merken','☆ Save')}</button><button id="cardEdit" class="btn secondary" type="button" aria-label="${L('Übersetzung korrigieren','Edit translation')}">✏️</button></div><p class="muted">${L('Sprich den Ausdruck laut nach. Versuche, ihn dir zu merken.','Say the expression aloud and try to remember it.')}</p><button id="cardNext" class="btn wide">${l.card===items.length-1?L('Wissen testen →','Test knowledge →'):L('Nächste Karte →','Next card →')}</button></section>`;$('#cardSpeak').onclick=()=>speakJapanese(i[0]);$('#cardBm').onclick=()=>{toggleBookmark(cKey);renderLesson()};$('#cardEdit').onclick=()=>openVocabEditModal(cKey,()=>renderLesson());$('#cardNext').onclick=()=>{l.card++;if(l.card>=items.length){l.stage='test';l.card=0}renderLesson()};return}
 if(l.stage==='test'){if(l.card>=items.length){l.stage='result';renderLesson();return}const tIdx=l.n*5+l.card,i=items[l.card],mDe=wordMeaning(u,tIdx),reverse=l.card%2===1,answer=reverse?i[0]:mDe,pool=[...new Set(u.items.map((x,ix)=>reverse?x[0]:wordMeaning(u,ix)).filter(x=>x!==answer))],options=l.options||(l.options=rand([answer,...rand(pool).slice(0,3)]));const selected=l.selected;view.innerHTML=`<section class="card"><span class="pill">🧠 ${L('Wissenstest','Quiz')} · 3/4</span><h2 style="margin-top:14px">${title}</h2>${progress(l.card,items.length)}<p class="muted" style="text-align:center">${reverse?L('Wie heißt das auf Japanisch?','How do you say this in Japanese?'):L('Was bedeutet das?','What does this mean?')}</p><div class="question">${esc(reverse?mDe:i[0])}</div>${kanjiWordHelp(u,tIdx)}<div style="text-align:center">${reverse&&selected===null?'':`<button id="testSpeak" class="btn secondary">${L('🔊 Anhören','🔊 Listen')}</button>`}</div><div class="answers">${options.map((x,n)=>`<button data-choice="${n}" class="answer ${selected!==null?(x===answer?'correct':x===selected?'wrong':''):''}" ${selected!==null?'disabled':''}>${esc(x)}</button>`).join('')}</div>${selected!==null?`<div class="feedback">${selected===answer?L('✅ Richtig!','✅ Correct!'):L('💡 Richtige Antwort: ','💡 Correct answer: ')+esc(answer)}</div><button id="testNext" class="btn wide">${l.card===items.length-1?L('Ergebnis →','Result →'):L('Weiter →','Next →')}</button>`:''}</section>`;if($('#testSpeak'))$('#testSpeak').onclick=()=>speakJapanese(i[0]);view.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{if(l.selected!==null)return;l.selected=options[Number(b.dataset.choice)];const ok=l.selected===answer;l.answers.push(ok);state.total++;if(ok){state.correct++;state.xp+=10;if(!state.done[u.id])state.done[u.id]=[];if(!state.done[u.id].includes(i[0]))state.done[u.id].push(i[0])}else{const key=itemId(u,tIdx);state.miss[key]=(state.miss[key]||0)+1}scheduleReview(itemId(u,tIdx),ok);pushRecentResult(ok);recordActivity('answers',1,ok?10:0);streak();save();renderLesson()});if(selected!==null)$('#testNext').onclick=()=>{l.card++;l.selected=null;l.options=null;renderLesson()};return}
 const score=l.answers.filter(Boolean).length,passed=score>=Math.ceil(items.length*.8);if(passed&&!lessonPassed(u,l.n)){state.lessonDone=state.lessonDone||{};state.lessonDone[lessonKey(u,l.n)]=true;recordActivity('lessons',1,0);save()}
 view.innerHTML=`<section class="card hero" style="text-align:center"><span class="pill">🏁 ${L('Ergebnis','Result')} · 4/4</span><div style="font-size:48px;margin:14px">${passed?'🏆':'💪'}</div><h2>${passed?L('Lektion bestanden!','Lesson passed!'):L('Fast geschafft!','Almost there!')}</h2><p>${score}/${items.length} ${L('richtig','correct')} · ${Math.round(score/items.length*100)} %</p><p>${passed?L('Nächste Lektion bereit.','Next lesson ready.'):L('Zum Bestehen brauchst du mindestens 80 %. Wiederhole die Karten.','You need at least 80% to pass. Try the cards again.')}</p><button id="lessonAction" class="btn wide">${passed?L('Weiter zur nächsten Lektion','Next lesson'):L('Lektion wiederholen','Retry lesson')}</button><button id="lessonExit" class="btn secondary wide" style="margin-top:10px">${L('Zur Lektionsübersicht','Back to lessons')}</button></section>`;$('#lessonAction').onclick=()=>{const n=l.n,unit=l.unit;lesson=null;if(passed&&n+1<lessonCount(unit))beginLesson(unit,n+1);else if(passed){tab='learn';render()}else beginLesson(unit,n)};$('#lessonExit').onclick=()=>{lesson=null;tab='learn';render()}
}
function renderLessonList(u){const totalLessons=lessonCount(u),passedLessons=Array.from({length:totalLessons},(_,n)=>n).filter(n=>lessonPassed(u,n)).length,learned=(state.done[u.id]||[]).length,mastered=u.items.filter((_,i)=>{const r=(state.reviewSchedule||{})[itemId(u,i)];return r&&r.step>=3}).length;view.innerHTML=`<section class="card"><div class="row"><h2>${u.icon} ${esc(unitTitle(u))}</h2><button id="lessonBack" class="btn secondary">${L('← Zurück','← Back')}</button></div><p class="muted">${L('Erst verstehen, dann Lernkarten, dann 5 Fragen. Ab 80 % bestanden.','First understand, then flashcards, then 5 questions. Pass at 80%.')}</p><div class="feedback"><b>${passedLessons}/${totalLessons} ${L('Lektionen bestanden','lessons passed')}</b><br><small>${learned}/${u.items.length} ${L('Wörter einmal richtig','words answered right once')} · ${mastered} ${L('gefestigt (mindestens drei richtige Wiederholungen)','mastered (3+ correct reviews)')}</small><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"><a class="ext-pill" href="${ytSearchUrl('japanese '+u.title+' listening')}" target="_blank" rel="noopener noreferrer">▶ YouTube: ${L('Thema','Topic')}</a><a class="ext-pill" href="${ytmSearchUrl('japanese '+u.title)}" target="_blank" rel="noopener noreferrer">🎵 YT Music</a></div></div><div class="grid">${Array.from({length:lessonCount(u)},(_,n)=>`<button class="lesson" data-lesson="${n}"><b>${lessonPassed(u,n)?'✅':'📖'} ${L('Lektion','Lesson')} ${n+1}</b><small>${esc(u.items[n*5][0])} ${L('bis','to')} ${esc(u.items[Math.min(u.items.length-1,n*5+4)][0])}</small><br><small>${lessonPassed(u,n)?L('Abgeschlossen','Completed'):L('Starten','Start')}</small></button>`).join('')}</div></section>`;$('#lessonBack').onclick=()=>{selectedUnit=null;tab='learn';render()};view.querySelectorAll('[data-lesson]').forEach(b=>b.onclick=()=>beginLesson(u,Number(b.dataset.lesson)))}

// Originale Lesetexte: Kanji-frei, aufsteigend nach Komplexität.
const stories=[
['A1','はじめまして','わたしは まりです。にほんごを べんきょうしています。ねこが すきです。まいにち ほんを よみます。','Was mag Mari?',['Katzen','Hunde','Autos'],'Katzen'],
['A1','あさ','あさ ろくじに おきます。みずを のみます。ななじに あさごはんを たべます。それから がっこうへ いきます。','Wann frühstückt die Person?',['Um sechs','Um sieben','Um neun'],'Um sieben'],
['A1','ともだち','わたしの ともだちは けんです。けんは おんがくが すきです。どようびに いっしょに えいがを みます。','Was machen die Freunde am Samstag?',['Einen Film sehen','Einkaufen','Schwimmen'],'Einen Film sehen'],
['A1','おみせ','きょう みせに いきます。りんごと みかんを かいます。りんごは あかいです。みかんは あまいです。','Was wird gekauft?',['Äpfel und Mandarinen','Bücher und Tee','Fisch und Reis'],'Äpfel und Mandarinen'],
['A2','きのうの こと','きのうは あめでした。だから いえで えいがを みました。えいがは とても おもしろかったです。よるは りょうりを しました。','Warum blieb die Person zu Hause?',['Wegen Regen','Wegen Arbeit','Wegen Hitze'],'Wegen Regen'],
['A2','りょこうの よてい','らいしゅう ともだちと りょこうに いきます。でんしゃで うみへ いきます。あさ はやく でます。ほてるは もう よやくしました。','Was ist bereits reserviert?',['Das Hotel','Ein Restaurant','Ein Fahrrad'],'Das Hotel'],
['A2','あたらしい しごと','あたらしい しごとは いそがしいですが、たのしいです。まいにち たくさんの ひとと はなします。まだ むずかしい ことも ありますが、すこしずつ なれています。','Wie empfindet die Person die neue Arbeit?',['Anstrengend, aber schön','Nur langweilig','Sehr einfach'],'Anstrengend, aber schön'],
['A2','たべもの','わたしは からい りょうりが すきですが、いもうとは からい ものを たべません。だから いっしょに たべる ときは、からくない りょうりを えらびます。','Warum wird mildes Essen gewählt?',['Die Schwester isst nichts Scharfes','Das Restaurant ist geschlossen','Es gibt keinen Reis'],'Die Schwester isst nichts Scharfes'],
['B1-Ziel','ひっこし','せんげつ あたらしい まちに ひっこしました。はじめは みちが わからなくて こまりました。でも となりの ひとが しんせつに おしえてくれたので、いまは あんしんして くらしています。','Was half nach dem Umzug?',['Eine freundliche Person aus der Nachbarschaft','Ein neues Auto','Ein Buch'],'Eine freundliche Person aus der Nachbarschaft'],
['B1-Ziel','べんきょうの しかた','にほんごを べんきょうするとき、ことばを おぼえるだけでは たりません。まいにち すこしでも はなしたり、きいたり することが たいせつだと おもいます。まちがえても つづける つもりです。','Was hält die Person für wichtig?',['Regelmäßig hören und sprechen','Nur Vokabeln auswendig lernen','Nie Fehler machen'],'Regelmäßig hören und sprechen'],
['B1-Ziel','まちの こうつう','この まちでは くるまを つかう ひとが おおいです。しかし、でんしゃや じてんしゃを つかえば、こうつうの もんだいが すこし へるかもしれません。わたしは できるだけ あるくように しています。','Welche Alternative nutzt die Person möglichst oft?',['Zu Fuß gehen','Taxi fahren','Fliegen'],'Zu Fuß gehen'],
['B2-Ziel','はたらきかた','いえで はたらくことには、じかんを じゆうに つかえるという よい てんが あります。いっぽうで、ほかの ひとと はなす きかいが へるという もんだいも あります。どちらが よいかは、しごとの ないようや ひとの せいかくに よって ちがうでしょう。','Was ist die Hauptaussage?',['Die beste Arbeitsform hängt von Umständen ab','Arbeiten zu Hause ist immer besser','Gespräche sind unwichtig'],'Die beste Arbeitsform hängt von Umständen ab'],
['B2-Ziel','ことばと ぶんか','がいこくごを まなぶことは、ことばの いみを おぼえることだけでは ありません。その ことばを つかう ひとたちの かんがえかたや ぶんかを しる きっかけにも なります。ただし、ひとりひとりの かんがえかたが おなじだと きめつけないことも たいせつです。','Welche Warnung enthält der Text?',['Menschen nicht pauschal beurteilen','Keine Fremdsprachen lernen','Nur Wörter lernen'],'Menschen nicht pauschal beurteilen'],
['B2-Ziel','べんりさと かんきょう','べんりな せいかつを もとめる いっぽうで、かんきょうへの えいきょうも かんがえる ひつようが あります。たとえば、ものを すぐに すてるのではなく、なおして つかうという せんたくしも あります。すべてを かえることは むずかしくても、ちいさな こうどうを つづけることには いみが あると おもいます。','Welche Haltung vertritt der Text?',['Kleine nachhaltige Schritte sind sinnvoll','Alles sofort wegwerfen','Einzelne Entscheidungen sind bedeutungslos'],'Kleine nachhaltige Schritte sind sinnvoll']
];
// Erweiterung auf 204 Lesetexte (Indizes 0–13 bleiben unverändert). Format: Niveau|Titel|Text|Frage|Opt0;Opt1;Opt2|Index
const extraStoriesRaw=`
A1|あめの ひ|きょうは あめです。わたしは いえに います。あたたかい おちゃを のみます。ほんを よみます。|Was macht die Person zu Hause?|Sie trinkt Tee und liest;Sie fährt Auto;Sie spielt Fußball|0
A1|わたしの いぬ|わたしは いぬが います。なまえは ぽちです。ぽちは ちいさくて しろいです。まいにち さんぽします。|Welche Farbe hat der Hund?|Schwarz;Weiß;Rot|1
A1|あかい くるま|あそこに くるまが あります。あかい くるまです。ちちの くるまです。とても はやいです。|Wem gehört das rote Auto?|Dem Vater;Der Mutter;Dem Lehrer|0
A1|ひろい こうえん|いえの ちかくに こうえんが あります。はなが たくさん あります。こどもが あそんでいます。しずかな ところです。|Was gibt es im Park?|Viele Blumen;Viele Geschäfte;Viele Züge|0
A1|ぎゅうにゅうと ぱん|あさごはんに ぱんを たべます。ぎゅうにゅうも のみます。たまに たまごも たべます。とても おいしいです。|Was trinkt die Person zum Frühstück?|Tee;Milch;Kaffee|1
A1|あおいうみ|なつに うみへ いきます。うみは あおいです。ともだちと およぎます。しゃしんも とります。|Wann geht die Person ans Meer?|Im Winter;Im Sommer;Im Frühling|1
A1|しろい ゆき|ふゆに ゆきが ふります。そとは とても さむいです。やまは しろく なります。わたしは あたたかい ふくを きます。|Wie wird der Berg im Winter?|Grün;Weiß;Blau|1
A1|すきな くだもの|わたしは くだものが すきです。いちばん すきなのは ももです。りんごも すきです。あまくて おいしいです。|Welches Obst mag die Person am liebsten?|Apfel;Pfirsich;Mandarine|1
A1|わたしの へや|わたしの へやは あかるいです。まどが おおきいです。つくえと いすが あります。つくえの うえに ほんが あります。|Was liegt auf dem Tisch?|Ein Buch;Ein Apfel;Eine Tasche|0
A1|でんしゃで がっこう|まいにち でんしゃで がっこうへ いきます。えきは いえから ちかいです。さんじゅっぷん かかります。でんしゃは べんりです。|Womit fährt die Person zur Schule?|Mit dem Fahrrad;Mit dem Zug;Mit dem Bus|1
A1|さかなが すき|よるごはんに さかなを たべます。ごはんも たべます。やさいの さらだも あります。みずを のみます。|Was gibt es neben Fisch und Reis?|Einen Salat;Kuchen;Nudeln|0
A1|あたらしい かばん|きのう かばんを かいました。くろい かばんです。ちいさいですが、べんりです。きょう から つかいます。|Welche Farbe hat die neue Tasche?|Blau;Schwarz;Weiß|1
A1|おんがくの じかん|わたしは おんがくが すきです。よるに おんがくを ききます。しずかな うたが すきです。ぴあのの おとが きれいですね。|Wann hört die Person Musik?|Morgens;Abends;Mittags|1
A1|ちいさい みせ|えきの まえに みせが あります。ぱんや くだものを うっています。みせの ひとは しんせつです。よく かいものに いきます。|Wo liegt der Laden?|Vor dem Bahnhof;Im Park;Hinter der Schule|0
A1|かぞくの しゃしん|これは かぞくの しゃしんです。ちちと ははと あねが います。みんな わらっています。わたしの たいせつな しゃしんです。|Wie viele Geschwister werden genannt?|Eine ältere Schwester;Zwei Brüder;Kein Geschwisterkind|0
A1|きょうの てんき|きょうは いい てんきです。そらが あおいです。かぜが すこし ふいています。さんぽに いきたいです。|Wie ist der Himmel heute?|Grau;Blau;Dunkel|1
A1|にほんごの じゅぎょう|げつようびに にほんごの じゅぎょうが あります。せんせいは やさしいです。まいしゅう ひらがなを かきます。とても たのしいです。|Wann findet der Unterricht statt?|Montags;Samstags;Sonntags|0
A1|すきな いろ|わたしは みどりが すきです。きや はなの いろです。いえの かばんも みどりです。とても きれいな いろです。|Welche Farbe mag die Person?|Rot;Grün;Gelb|1
A1|よるの まち|よるの まちは きれいです。ひかりが たくさん あります。えきの まわりに ひとが おおいです。わたしは あるくのが すきです。|Wo sind viele Menschen?|Am Bahnhof;Am Fluss;Im Haus|0
A1|ねこと ねむる|わたしの ねこは くろいです。ひるに よく ねます。よるは いっしょに あそびます。とても かわいいです。|Wann schläft die Katze oft?|Mittags;Nachts;Morgens|0
A1|あさ のみもの|あさは みずを いっぱい のみます。それから こーひーを のみます。あたたかい こーひーが すきです。げんきに なります。|Was trinkt die Person zuerst?|Kaffee;Wasser;Tee|1
A1|りょこうの しゃしん|これは きょねんの しゃしんです。やまへ いきました。おおきい やまが ありました。また いきたいです。|Wo war die Person letztes Jahr?|Am Meer;In den Bergen;In einer Stadt|1
A1|としょかん|きょうは としょかんへ いきます。にほんごの ほんを かります。しずかで べんきょうしやすいです。ごごまで います。|Warum lernt die Person dort gern?|Weil es ruhig ist;Weil es laut ist;Weil es Essen gibt|0
A1|くつを かう|あたらしい くつが ほしいです。しろい くつが すきです。あした みせで みます。やすい くつが いいです。|Was für Schuhe möchte die Person kaufen?|Teure schwarze;Günstige weiße;Große rote|1
A1|ひるごはん|じゅうにじに ひるごはんを たべます。きょうは うどんを たべます。あたたかくて おいしいです。おちゃも のみます。|Was isst die Person zu Mittag?|Udon;Ramen;Sushi|0
A1|わたしの とけい|これは ちいさい とけいです。あにが くれました。あおくて きれいです。まいにち つかっています。|Von wem hat die Person die Uhr?|Vom älteren Bruder;Von der Mutter;Vom Freund|0
A1|はるの はな|はるに なりました。さくらが きれいです。ピンクの はなが さいています。みんなで こうえんで みます。|Welche Jahreszeit ist es?|Sommer;Frühling;Herbst|1
A1|しゅうまつの そうじ|どようびの あさは へやを そうじします。まどを あけます。みずで あらいます。へやが きれいに なります。|Wann putzt die Person das Zimmer?|Samstagmorgen;Freitagabend;Sonntagnacht|0
A1|あたらしい えいが|にちようびに えいがを みます。ともだちと ふたりで いきます。とても おもしろい えいがです。たのしみです。|Mit wem geht die Person ins Kino?|Alleine;Mit einem Freund;Mit der Schwester|1
A1|かさを もつ|きょうは くもりが おおいです。あめが ふるかもしれません。かさを かばんに いれます。あんしんです。|Was legt die Person in die Tasche?|Einen Regenschirm;Ein Buch;Ein Brot|0
A1|いもうとの たんじょうび|あしたは いもうとの たんじょうびです。あまい けーきを かいます。いちごの けーきです。かぞくで たべます。|Welche Torte wird gekauft?|Schokolade;Erdbeere;Zitrone|1
A1|えいごの ほん|つくえの うえに えいごの ほんが あります。まいばん すこし よみます。あたらしい ことばが おもしろいです。|Wann liest die Person im Englischbuch?|Jeden Abend;Jeden Mittag;Nur sonntags|0
A1|ばすに のる|あさ ばすで がっこうへ いきます。ばすは いつも はちじに きます。とても おおきいです。まどから まちを みます。|Um wie viel Uhr kommt der Bus?|Um sieben;Um acht;Um neun|1
A1|たまごの りょうり|ははは りょうりが じょうずです。きょうは たまごやきを つくります。あまくて やわらかいです。みんな すきです。|Wer kocht heute?|Die Mutter;Der Vater;Der Bruder|0
A1|かわの みず|やまの ちかくに かわが あります。みずが とても つめたいです。ちいさい さかなが およいでいます。きれいな ところです。|Wie ist das Wasser im Fluss?|Heiß;Kalt;Süß|1
A1|みぎと ひだり|えきは この みちを まっすぐ いった ところです。コンビニは みぎに あります。びょういんは ひだりに あります。|Wo ist das Krankenhaus?|Links;Rechts;Hinten|0
A1|やさいを かう|すーぱーで やさいを かいます。にんじんと たまねぎを かいます。ばんごはんの かれーを つくります。たのしみです。|Was will die Person kochen?|Curry;Suppe;Sushi|0
A1|あさの たいそう|あさ おきて、すこし たいそうを します。てと あしを うごかします。からだが かるく なります。きもちが いいです。|Was bewegt die Person morgens?|Arme und Beine;Nur den Kopf;Nichts|0
A1|じてんしゃ|わたしは じてんしゃを もっています。みどりいろです。えきや みせへ いくときに つかいます。とても べんりです。|Welche Farbe hat das Fahrrad?|Rot;Grün;Gelb|1
A1|しゅみは え|わたしの しゅみは えを かくことです。はなや ねこの えを かきます。へやに かざります。たのしい じかんです。|Was zeichnet die Person?|Blumen und Katzen;Autos und Züge;Nur Häuser|0
A1|よるの おちゃ|よるごはんの あとで おちゃを のみます。あたたかい みどりのおちゃです。からだが あたたかく なります。よく ねむれます。|Was trinkt die Person nach dem Abendessen?|Grünen Tee;Kaffee;Milch|0
A1|ちいさな ほんや|まちに ちいさな ほんやが あります。ふるい ほんも あたらしい ほんも あります。わたしは まいしゅう いちど いきます。|Was gibt es in dem Buchladen?|Alte und neue Bücher;Nur Zeitungen;Nur Spielzeug|0
A1|かみのけを きる|きょう みせで かみのけを きります。すこし みじかく します。きれいになって うれしいです。かぞくも よろこびます。|Wie lässt die Person die Haare schneiden?|Länger;Etwas kürzer;Schwarz färben|1
A1|うさぎ|がっこうに うさぎが います。みみが ながくて かわいいです。にんじんを たべます。みんなが だいすきです。|Was frisst das Kaninchen?|Fisch;Karotten;Brot|1
A1|でんわ|よる はちじに ははに でんわします。げんきかどうか ききます。たくさん はなします。とても あんしんします。|Wen ruft die Person abends an?|Die Mutter;Einen Freund;Die Schule|0
A1|あきの かぜ|あきに なりました。かぜが すずしいです。やまの はっぱが あかく なりました。さんぽが たのしい じきです。|Wie sind die Blätter im Herbst?|Blau;Rot;Weiß|1
A1|おやすみ|もう じゅういちじです。あしたは はやく おきます。でんきを けして、ふとんに はいります。おやすみなさい。|Warum schaltet die Person das Licht aus?|Sie geht schlafen;Sie lernt weiter;Sie kocht|0
A2|きのうの かいもの|きのう えきの ちかくの でぱーとへ いきました。ふゆの ために あたたかい こーとを かいました。すこし たかかったですが、とても かるくて きやすいです。かぞくも にあっていると いいました。|Was hat die Person gekauft?|Einen warmen Mantel;Neue Schuhe;Eine Tasche|0
A2|びょういんへ いった ひ|せんしゅうの すいようび、ねつが あったので びょういんへ いきました。せんせいが くすりを くれました。ふつかほど いえで やすんでから、げんきに なりました。けんこうは ほんとうに たいせつです。|Was hat geholfen?|Zwei Tage Ruhe und Medizin;Viel Sport;Reisen|0
A2|なつやすみの けいかく|らいげつの なつやすみに、おおさかと きょうとへ りょこうします。しんかんせんの きっぷは もう かいました。ふるい おてらを みたり、おいしい りょうりを たべたり するつもりです。|Womit reist die Person?|Mit dem Flugzeug;Mit dem Shinkansen;Mit dem Auto|1
A2|あたらしい ぺっと|せんげつから ちいさい ねこを かっています。あさ ごはんを あげると、うれしそうに たべます。よるは わたしの べっどの そばで ねます。まいにちが とても にぎやかに なりました。|Wo schläft die Katze nachts?|Neben dem Bett;Auf dem Balkon;Im Garten|0
A2|ともだちの ひっこし|にちようびに ともだちの ひっこしを てつだいました。おもい にもつを はこぶのは たいへんでしたが、みんなで わらいながら すすめました。おわったあとで、ぴざを たべて やすみました。|Was machten sie nach der Arbeit?|Sie aßen Pizza und ruhten sich aus;Sie gingen schwimmen;Sie kauften Möbel|0
A2|りょうりの れんしゅう|さいきん まいにち よるごはんを つくる ように しています。はじめは しおを いれすぎましたが、いまは じょうずに できるようになりました。あしたは みそしるに ちょうせんしたいです。|Was will die Person morgen ausprobieren?|Kuchen backen;Misosuppe machen;Brot kaufen|1
A2|おくれた でんしゃ|けさ、たいふうの せいで でんしゃが にじゅっぷん おくれました。かいしゃに でんわして、おくれると つたえました。ぶちょうは だいじょうぶだから きを つけて きてくださいと いいました。|Warum hatte der Zug Verspätung?|Wegen eines Taifuns;Wegen Schnee;Wegen Bauarbeiten|0
A2|あめと せんたく|きょうは せんたくを しようと おもいましたが、そとが くもっていました。てんきよほうを みると、ごごから あめが ふるそうです。ですから、へやの なかに ほすことに しました。|Wo hängt die Person die Wäsche auf?|Im Garten;Im Zimmer;Auf dem Dach|1
A2|おもしろい まんが|ともだちに かりた まんがが とても おもしろかったです。よる おそくまで よんでしまったので、けさは すこし ねむいです。らいしゅう つぎの かんを かいに いくよていです。|Warum ist die Person morgens müde?|Sie las spät abends Manga;Sie lief Marathon;Sie arbeitete nachts|0
A2|かふぇでの じかん|どようびの ごご、えきまえの しずかな かふぇへ いきました。まどの せきに すわって、あまい けーきと こうちゃを たのみました。どくしょを しながら、ゆっくり すごしました。|Was machte die Person im Café?|Sie las und entspannte;Sie schrieb eine Prüfung;Sie traf zehn Kunden|0
A2|じてんしゃの こしょう|きのうの ゆうがた、じてんしゃの たいやから くうきが ぬけてしまいました。ちかくの みせへ もっていくと、じゅうごふんほどで なおしてくれました。ねだんも やすくて、とても たすかりました。|Wie lange dauerte die Reparatur?|Etwa 15 Minuten;Zwei Stunden;Einen Tag|0
A2|えきの わすれもの|でんしゃを おりたあとで、かさを せきに わすれたことに きづきました。すぐ えきの まどぐちへ いって、かさの いろを つたえました。ごごに みつかったと れんらくが きて、あんしんしました。|Wo meldete die Person den verlorenen Schirm?|Am Bahnhofsschalter;Bei der Post;Im Hotel|0
A2|すきな きせつ|わたしは すべての きせつの なかで あきが いちばん すきです。あつすぎず さむすぎず、そとで すごしやすいからです。それに、くだものが おいしくて、りょこうにも いい じきです。|Warum mag die Person den Herbst?|Wegen angenehmer Temperaturen und Obst;Wegen Schnee;Wegen großer Hitze|0
A2|ははへの ぷれぜんと|らいしゅうは ははの ひです。なにが いいか あにと そうだんして、あたたかい すかーふを えらびました。ははは あおい いろが すきなので、きれいな あおに しました。|Mit wem beriet sich die Person?|Mit dem älteren Bruder;Mit dem Lehrer;Mit der Nachbarin|0
A2|すぽーつじむ|うんどうぶそくの ため、せんげつから じむに かよいはじめました。しゅうに にかい、あるいたり およいだり しています。すこしずつ からだの ちょうしが よく なって きました。|Wie oft geht die Person ins Studio?|Einmal im Monat;Zweimal pro Woche;Jeden Tag|1
A2|はじめての おちゃかい|せんしゅう、ともだちに さそわれて おちゃかいに さんかしました。まっちゃは すこし にがいですが、あまい おかしと いっしょに たべると とても おいしかったです。いい けいけんに なりました。|Wie schmeckte der Matcha zusammen mit Süßigkeiten?|Sehr lecker;Zu salzig;Schlecht|0
A2|ちずを みながら|はじめて いく びじゅつかんなので、すまほの ちずを みながら あるきました。とちゅうで みちに まよいましたが、ちかくの ひとが しんせつに おしえてくれました。ぶじに ついて よかったです。|Was half, als sich die Person verlief?|Eine freundliche Person in der Nähe;Ein Taxifahrer;Ein Polizist|0
A2|おんらいん じゅぎょう|あめが つよい ひは、おんらいんで じゅぎょうを うけることが できます。いえから でなくて いいので べんりですが、ともだちと はなす じかんが すくなくなるのは すこし さみしいです。|Was vermisst die Person beim Online-Unterricht?|Gespräche mit Freunden;Lange Busfahrten;Schwere Taschen|0
A2|ぎんこうでの てつづき|きのう、あたらしい こうざを つくりに ぎんこうへ いきました。ぱすぽーとと いんかんを もって いったので、てつづきは はやく おわりました。かーどは いっしゅうかんほどで とどくそうです。|Was brachte die Person mit?|Reisepass und Stempel;Einen Brief;Eine Fahrkarte|0
A2|ぱーてぃーの じゅんび|こんや いえで ちいさな ぱーてぃーを ひらきます。わたしは りょうりを つくり、ともだちは のみものと けーきを もってきます。みんなで おんがくを ききながら たのしく すごしたいです。|Was bringt der Freund mit?|Getränke und Kuchen;Stühle;Blumen|0
A2|りょこうの にもつ|あしたから みっかかん りょこうに でかけます。かばんが おもく ならない ように、ひつような ふくだけ えらびました。てんきが かわるかもしれないので、ちいさい かさも いれました。|Warum nahm die Person einen kleinen Schirm mit?|Das Wetter könnte sich ändern;Zum Verschenken;Für den Strand|0
A2|おてらの けしき|きょうとで ふるい おてらを けんがくしました。にわの きが とても きれいで、みずの おとも しずかでした。いそがしい まいにちを わすれて、こころが おちつきました。|Wie fühlte sich die Person im Tempel?|Ruhig und entspannt;Ärgerlich;Eilig|0
A2|どくしょの しゅうかん|ことしから、ねる まえに じゅっぷんだけ ほんを よむことに しました。すまほを みる じかんが へって、まえより よく ねむれる ように なりました。これからも つづけたいです。|Was hat sich durch das Lesen verbessert?|Der Schlaf;Das Kochen;Das Laufen|0
A2|あれるぎーの かくにん|れすとらんで ちゅうもんする まえに、りょうりの ざいりょうを ききました。わたしは えびが たべられないので、やさいの すーぷを えらびました。みせの ひとが ていねいに せつめいして くれました。|Warum wählte die Person Gemüsesuppe?|Sie kann keine Garnelen essen;Es gab kein Wasser;Sie hatte wenig Geld|0
A2|ふるい しゃしん|いえの おしいれを かたづけていたら、こどもの ときの しゃしんが でてきました。いもうとと うみで あそんでいる しゃしんです。なつかしくなって、かぞくに おくって あげました。|Wo fand die Person die alten Fotos?|Beim Aufräumen im Schrank;Im Büro;Im Zug|0
A2|ほんやでの そうだん|にほんごを べんきょうする ほんが ほしくて、てんいんさんに ききました。いまの れべるに あう やさしい ほんを みっつ みせてくれました。なかを みてから、いちばん わかりやすい ものを かいました。|Wie wählte die Person das Buch aus?|Nach kurzem Reinsehen;Nach der Farbe;Blind|0
A2|ゆきまつり|ふゆやすみに ほっかいどうの ゆきまつりに いきました。おおきな ゆきの ぞうが たくさん あり、よるは ひかりが ついて とても きれいでした。てぶくろと ぼうしが ないと とても さむいです。|Wann war die Schneeausstellung besonders schön?|Morgens;Nachts mit Lichtern;Im Regen|1
A2|いえの べらんだ|べらんだで ちいさな とまとを そだてています。まいあさ みずを あげて、ようすを みます。せんしゅう やっと あかい とまとが みっつ なりました。サラダにして たべました。|Was baut die Person auf dem Balkon an?|Tomaten;Äpfel;Reis|0
A2|としょかんの よやく|かりたい ほんが ほかの ひとに かりられていたので、よやくを しました。にしゅうかん あとに めーるで しらせが とどきました。すぐ とりに いって、しゅうまつに よみました。|Wie erfuhr die Person, dass das Buch frei ist?|Per E-Mail;Per Postkarte;Durch einen Freund|0
A2|はなの じゅんび|ともだちが あたらしい おみせを ひらきます。おいわいに きれいな はなを おくることに しました。あかるい いろの はなを いれてもらって、めっせーじかーども そえました。|Wofür werden die Blumen geschickt?|Zur Ladeneröffnung;Zum Umzug;Zum Examen|0
A2|みせの せーる|きのう おおきな すーぱーで せーるが ありました。おこめや のみものが いつもより やすかったので、たくさん かいました。にもつが おもくて、かえるのが すこし たいへんでした。|Was war beim Heimweg anstrengend?|Das schwere Gepäck;Der weite Bus;Der starke Wind|0
A2|えきまえの おまつり|しゅうまつに えきまえで なつまつりが ありました。ゆかたを きた ひとが おおく、たのしい おんがくが ながれていました。わたしも ともだちと かきごおりを たべて、はなびを みました。|Was sahen die Freunde auf dem Fest?|Feuerwerk;Einen Film;Ein Konzert|0
A2|ぱそこんの ほぞん|しゃしんが たくさん たまったので、ばっくあっぷを とることに しました。だいじな でーたが きえない ように、がいぶの ほぞんききにも いれました。これで あんしんです。|Warum machte die Person ein Backup?|Damit wichtige Fotos nicht verloren gehen;Um Strom zu sparen;Für ein Spiel|0
A2|しごとの らんち|ひるやすみに どうりょうと ちかくの ていしょくやへ いきました。さかなの ていしょくを たのみました。りょうりも おいしくて、いろいろ はなせたので、いい きぶんてんかんに なりました。|Mit wem ging die Person mittagessen?|Mit Kollegen;Alleine;Mit der Familie|0
A2|ゆうがたの さんぽ|まいにち ごご ろくじごろに いぬと さんぽします。すずしくて あるきやすい じかんです。ときどき きんじょの ひとと あいさつを して、すこし はなします。|Wann geht die Person spazieren?|Um 18 Uhr;Um 6 Uhr;Um 22 Uhr|0
A2|なつのおもいで|なつに いなかのおばあちゃんの いえへ いきました。やまの くうきが おいしくて、よるは ほしが たくさん みえました。また らいねんも いっしょに いきたいと おもいました。|Was sah die Person nachts?|Viele Sterne;Schnee;Viele Autos|0
A2|こうこうの ともだち|せんしゅう、ひさしぶりに こうこうの ともだちと あいました。むかしの はなしを して、たくさん わらいました。いまは べつの まちに すんでいますが、また あう やくそくを しました。|Worüber sprachen die Freunde?|Über alte Zeiten;Über Steuern;Über einen Vertrag|0
A2|てんきと ふくそう|あしたは あさ さむくて、ひるは あたたかく なるそうです。ですから、ぬぎやすい うわぎを もって いくことに しました。かぜを ひかない ように きを つけたいです。|Warum nimmt die Person eine Jacke mit?|Wegen der Temperaturwechsel;Weil sie neu ist;Weil es schneit|0
A2|かいぎしつの よやく|らいしゅうの かようびに うちあわせが あるので、かいぎしつを よやくしました。よにんぶんの いすと、すくりーんが ある へやを えらびました。じかんを かくにんして、めーるで おくりました。|Für wie viele Personen wurde der Raum gewählt?|Vier;Zehn;Zwanzig|0
A2|みそしるの ぐざい|みそしるを つくるとき、とうふと わかめを いれます。たまには だいこんや にんじんも いれます。やさいが たくさん はいった みそしるが いちばん すきです。|Welche Zutaten kommen oft hinein?|Tofu und Wakame;Äpfel und Käse;Brot und Ei|0
A2|てがみを かく|どいつに すむ かぞくに てがみを かきました。にほんでの せいかつや、あたらしい ともだちの ことを つたえました。しゅうまつに ゆうびんきょくから おくるつもりです。|Wohin wird der Brief geschickt?|Nach Deutschland;Nach China;Nach Brasilien|0
A2|あたらしい ならいごと|なにか あたらしい ことを はじめたくて、ぴあのを ならいはじめました。まだ ゆっくりしか ひけませんが、まいにち すこしずつ れんしゅうすると、できる ことが ふえて たのしいです。|Was hat die Person begonnen?|Klavierlernen;Schwimmen;Kochen|0
A2|ほてるの ちぇっくいん|ほてるに ついて、うけつけで なまえを つたえました。あさごはんは しちじから だと おしえてもらいました。へやからは きれいな かわが みえて、とても まんぞくしました。|Was kann man vom Zimmer aus sehen?|Einen Fluss;Einen Flughafen;Eine Fabrik|0
A2|すまほの じゅうでん|でかける まえに、すまほの じゅうでんを わすれて いました。えきに つく まえに でんげんが きれて、ちずが みられなく なりました。つぎからは ばってりーを もって いくことに します。|Was will die Person künftig mitnehmen?|Einen Ersatzakku;Zwei Bücher;Ein Foto|0
A2|おしえる たのしさ|ともだちに どいつごの あいさつを おしえて あげました。はじめは はつおんが むずかしそうでしたが、なんども いっしょに れんしゅうして じょうずに いえました。おたがいに うれしかったです。|Was brachte die Person dem Freund bei?|Deutsche Grüße;Rechnen;Autofahren|0
A2|でんわの あやまり|きのう かえしわすれた ほんのことを おもいだして、すぐ ともだちに でんわしました。あした わたしに いくと つたえました。ともだちは きに しなくて いいと わらって くれました。|Warum rief die Person an?|Wegen eines vergessenen Buches;Wegen einer Party;Wegen des Wetters|0
A2|あさのはやおき|しゅうまつですが、あさ はやく おきて さんぽしました。まだ まちが しずかで、くうきも とても きれいでした。かふぇで あさごはんを たべて、いい いちにちを はじめました。|Wie war die Stadt am frühen Morgen?|Ruhig und frisch;Sehr voll;Sehr laut|0
B1-Ziel|しょくばの いどう|ことしの はるから、えいぎょうぶから じんじぶへ いどうすることになりました。さいしょは あたらしい ぎょうむに ふあんでしたが、せんぱいが ていねいに おしえて くれたので、すこしずつ じしんが ついて きました。いまでは、まえの けいけんが やくに たっている と かんじています。|Was half beim Abteilungswechsel?|Die sorgfältige Einarbeitung durch Erfahrene;Ein längerer Urlaub;Ein neues Bürogebäude|0
B1-Ziel|でんししょせきと かみのほん|わたしは いつも かみのほんと でんししょせきを つかいわけて います。りょこうの ときは かるい でんししょせきが べんりですが、じっくり かんがえたい ときは かみのほんの ほうが ぺーじを もどりやすいと おもいます。もくてきに あわせて えらぶのが いちばんです。|Wann bevorzugt die Person gedruckte Bücher?|Wenn sie in Ruhe nachdenken und blättern will;Nur im Flugzeug;Nie|0
B1-Ziel|まちの としょかんのかつよう|さいきん、ちいきの としょかんが あたらしく なり、ぱそこんを つかえる せきや おんらいんの よやくしすてむが ふえました。しごとがえりにも ほんを うけとれる ようになり、りようする ひとが まえより おおくなった そうです。|Was hat sich in der Bibliothek verbessert?|Online-Reservierung und Arbeitsplätze;Höhere Gebühren;Weniger Bücher|0
B1-Ziel|おくれの れんらく|だいじな やくそくに むかう とちゅう、ばすが じゅうたいで うごかなくなりました。むりに いそぐのではなく、まず すぐに でんわと めっせーじで げんざいの じょうきょうと、とうちゃくよていの じかんを つたえました。はやめに れんらくした おかげで、あいての よていも ちょうせいできました。|Warum war die frühe Nachricht hilfreich?|Der Terminpartner konnte planen;Der Bus fuhr schneller;Das Ticket wurde günstiger|0
B1-Ziel|しょくひんの むだ|れいぞうこの おくに わすれていた やさいを すててしまい、ざんねんに おもいました。それから、かいものに いく まえに かならず なかを かくにんし、つかいきれる りょうだけ かうように しています。おかげで ごみも へり、おかねの せつやくにも なりました。|Welche neue Gewohnheit hat die Person eingeführt?|Vor dem Einkauf den Kühlschrank prüfen;Immer doppelt kaufen;Weniger kochen|0
B1-Ziel|はじめての ひとりりょこう|ずっと ともだちと しか りょこうしませんでしたが、きょねん はじめて ひとりで ながのへ いきました。じぶんの ぺーすで おてらを まわったり、きにいった かふぇで ゆっくり すごしたり できて、とても じゆうな じかんに なりました。|Was gefiel an der Alleinreise?|Das eigene Tempo und Freiheit;Viel Lärm;Keine Planung|0
B1-Ziel|あんぜんなくらし|じゅうたくを えらぶ とき、えきからの きょりだけでなく、よるの みちの あかるさや、ひなんじょの いちも かくにんしておくことが たいせつです。ひっこして すぐに ぼうさいぐっずを そろえたことで、もしもの ときにも あんしんして すごせています。|Worauf sollte man neben dem Bahnhof noch achten?|Beleuchtete Wege und Notunterkünfte;Nur auf die Wandfarbe;Nur auf den Preis|0
B1-Ziel|がいこくじんとの こうりゅう|まちの こうりゅうかいでは、いろいろなくにの ひとが じぶんの ぶんかや りょうりを しょうかいします。はじめは ことばが つうじるか しんぱいでしたが、えがおと じぇすちゃーも つかいながら、おもったより たのしく はなす ことができました。|Wie klappte die Verständigung trotz Sprachhürden?|Mit Lächeln und Gestik;Gar nicht;Nur durch Übersetzungsbücher|0
B1-Ziel|きゅうけいの とりかた|しごとに しゅうちゅうしすぎて、きづいたら にじかん いじょう すわりっぱなしの ことが あります。しかし、いちじかんごとに たちあがって のびを したり、すこし あるいたり するだけで、かたの こりや つかれが だいぶ かるく なります。|Was verringert Müdigkeit und Verspannungen?|Regelmäßig aufstehen und sich strecken;Mehr Kaffee trinken;Länger sitzen bleiben|0
B1-Ziel|ていきけんの えらびかた|あたらしい しょくばに かよう とき、きっぷを まいにち かうべきか、ていきけんを かうべきか まよいました。しゅうに みっかしか しゅっしゃしない ばあいは、ていきけんより つど かうほうが やすい ことも あると しり、よく けいさんして きめました。|Was sollte man vor dem Kauf einer Monatskarte tun?|Die tatsächlichen Fahrtage berechnen;Immer kaufen;Blind raten|0
B1-Ziel|おんらいん かいぎのこつ|おんらいんで かいぎを するとき、しゃべりだす たいみんぐが むずかしい ことが あります。わたしの ちーむでは、まず はっぴょうの じゅんばんを きめて、しつもんが ある ときは ちゃっとに かく るーるを つくりました。そのおかげで、はなしあいが とても すむーずに なりました。|Welche Regel verbessert Online-Meetings?|Feste Reihenfolge und Fragen im Chat;Alle sprechen gleichzeitig;Kamera immer aus|0
B1-Ziel|りょうりの くふう|ひとりぐらしでは、やさいを ぜんぶ つかいきれない ことが よく あります。そこで、しゅうまつに まとめて きって れいとうする ほうほうを おぼえました。いそがしい ひでも すーぷや いためものに すぐ つかえて、とても べんりです。|Wie spart die Person unter der Woche Zeit?|Gemüse am Wochenende schneiden und einfrieren;Nur auswärts essen;Kein Gemüse kaufen|0
B1-Ziel|ぶんかの ちがい|にほんでは でんしゃの なかで でんわを しないのが じょうしきだと きいて、はじめは おどろきました。いまでは、まわりの ひとが しずかに すごすための はいりょだと りかいして、わたしも かならず まなーもーどに しています。|Wie versteht die Person diese Regel heute?|Als Rücksichtnahme auf Mitreisende;Als Verbot des Reisens;Als technische Vorschrift|0
B1-Ziel|こわれた かでん|せんたくきが とつぜん うごかなくなり、かなり あせりました。すぐに あたらしい ものを かう まえに、せつめいしょを よんで、ほしょうきかんの なかか かくにんしました。けっきょく、むりょうで しゅうりして もらえて、おおきな しゅっぴを ふせげました。|Was verhinderte hohe Kosten?|Das Prüfen der Garantiezeit;Sofortiger Neukauf;Selbstreparatur ohne Plan|0
B1-Ziel|しゅみの さーくる|あたらしい まちへ ひっこして、しりあいが いなくて さみしかったです。そこで、しゃしんさーくるに さんかしてみました。おなじ しゅみを もつ ひとたちと まちを あるく うちに、しぜんに ともだちが ふえて きました。|Wie fand die Person neue Freunde?|Über einen Fotoklub;Durch langes Fernsehen;Durch Alleinsein|0
B1-Ziel|でんきだいの せつやく|なつの あつい ひに えあこんを がまんするのは きけんです。そこで、かーてんで つよい ひざしを ふせぎ、せんぷうきを いっしょに つかう ように しました。へやの おんどを さがりやすく することで、むりなく でんきだいを へらせます。|Wie lässt sich sicher Strom sparen?|Vorhänge schließen und Ventilator kombinieren;Klimaanlage im Hochsommer verbieten;Fenster mittags öffnen|0
B1-Ziel|めーるの かきかた|しごとの めーるは、ながく なりすぎると つたえたい ことが わかりにくくなります。そのため、まず けんめいを ぐたいてきに かき、ほんぶんでは けつろんを さいしょに しめすように こころがけています。へんしんも はやく もらえる ように なりました。|Was hilft bei beruflichen E-Mails?|Konkreter Betreff und Fazit am Anfang;Sehr lange Einleitungen;Kein Betreff|0
B1-Ziel|びょうきを よぼうする|かぜを ひかない ためには、てあらいと うがい だけでなく、じゅうぶんな すいみんと あたたかい しょくじも じゅうようです。わたしは つかれを かんじた ときは、むりを せずに はやく ねるように しています。|Was macht die Person, wenn sie sich müde fühlt?|Früh schlafen gehen;Bis spät lernen;Noch mehr arbeiten|0
B1-Ziel|ふるい ふぁみりー|いえの そうじを していたとき、むかし かった ふぁみりーの かめらが でてきました。でーたの かわりに ふぃるむを つかうので、いちまいずつ たいせつに とっていた ことを おもいだしました。たまには ゆっくり とるのも いいと かんじました。|Was fiel der Person an der alten Kamera auf?|Dass man jedes Foto bewusster macht;Dass sie zu schwer für zu Hause ist;Dass sie keinen Blitz hat|0
B1-Ziel|ちいきの まつり|まいねん あきに おこなわれる まつりでは、ちいきの ひとが みんな きょうりょくして じゅんびします。わたしも きょねんから うけつけを てつだいはじめました。たくさんの ひとに あいさつする ことで、まちへの あいちゃくが ふかまりました。|Wie veränderte die Mithilfe das Verhältnis zur Stadt?|Sie vertiefte die Verbundenheit;Sie führte zu Streit;Nichts änderte sich|0
B1-Ziel|じゅうような けっていの まえに|おおきな かいものを するときは、その ばで すぐに きめず、いちばん まってから かんがえるように しています。あたまが れいせいに なると、ほんとうに ひつような ものか どうかが よく わかります。おかげで こうかいが へりました。|Was reduziert Fehlkäufe?|Eine Nacht drüber schlafen;Sofort kaufen;Nur nach Werbung gehen|0
B1-Ziel|あたらしい ごがくしゅう|にほんごの かいわを のばす ため、まいにち じゅっぷん、きいた ぶんを こえに だして まねる れんしゅうを はじめました。さいしょは はずかしかったですが、いまでは くちが しぜんに うごく ようになり、ききとりも らくに なりました。|Welchen Zusatzeffekt hatte das laute Nachsprechen?|Das Hörverständnis wurde leichter;Man vergaß Wörter;Es dauerte drei Stunden|0
B1-Ziel|かぞくの やくそく|いそがしくても、しゅうに いちどは かぞく みんなで ばんごはんを たべる やくそくを しています。すまほを おいて、その しゅうにあった ことを はなしあう じかんは、わたしにとって とても たいせつです。|Was wird beim Familienessen bewusst getan?|Smartphones weglegen und reden;Fernsehen schauen;Still essen|0
B1-Ziel|いそがしい あさの じゅんび|あさは いつも じかんが なくて あわてて いました。しかし、よるの うちに ふくや かばんを じゅんびしておくように したら、あさに よゆうが できました。あさごはんも おちついて たべられる ように なりました。|Wie gewann die Person morgens Ruhe?|Kleidung und Tasche abends vorbereiten;Frühstück streichen;Früher ins Büro laufen|0
B1-Ziel|としょかんでの べんきょう|しけんの まえは いえだと つい あそんで しまうので、としょかんで べんきょうします。まわりも みんな しずかに がんばっているので、しぜんに しゅうちゅうできます。ただし、しゅうちゅうしすぎて きゅうけいを わすれないように しています。|Warum klappt das Lernen in der Bibliothek besser?|Wegen der ruhigen Lernatmosphäre;Wegen lauter Musik;Wegen vieler Spiele|0
B1-Ziel|みせでの さいずこうかん|いんたーねっとで かった ふくの さいずが あわなかったので、おみせで こうかんして もらいました。れしーとと ふくの たぐを とっておいた おかげで、てつづきは ごふんで おわりました。かいものは じゅんびが たいせつだと しりました。|Warum war der Umtausch so einfach?|Bon und Etikett wurden aufgehoben;Die Farbe passte;Es war kostenloser Versand|0
B1-Ziel|すぽーつの きょうりょく|さっかーや ばすけっとぼーるでは、ひとりの ぎじゅつだけでなく、ちーむの れんけいが たいせつです。ぱすを だしたり、あいての うごきを みたり することで、より おおきな せいかが でます。しごとにも おなじことが いえる と おもいます。|Womit vergleicht die Person Teamsport?|Mit der Zusammenarbeit im Beruf;Mit dem Schlafen;Mit Alleinreisen|0
B1-Ziel|しゃしんの せいり|すまほの なかに しゃしんが せんまい いじょう たまり、あとで さがすのが たいへんに なりました。そこで、つきごとに おきにいりの しゃしんだけ えらんで ふぉるだに わけることにしました。おもいでを ふりかえるのも たのしく なりました。|Wie ordnet die Person ihre Fotos?|Monatlich die besten in Ordner sortieren;Alle löschen;Gar nicht sortieren|0
B1-Ziel|こみゅにけーしょんの きほん|はなしあいを するとき、じぶんの いけんを いうことばかり かんがえてしまうと、あいての はなしを ききのがします。まず さいごまで きいて、わからない てんを しつもんすることで、おたがいに せいかくに りかいできます。|Was gehört zu guter Kommunikation?|Ausreden lassen und nachfragen;Ständig unterbrechen;Nur eigene Meinung sagen|0
B1-Ziel|あたらしい しょくばのかぎ|はじめて あたらしい おみせで はたらいた ひは、とても きんちょうしました。しかし、てんちょうが わからないことは いつでも きいて いいと いってくれたので、あんしんして しごとに とりくめました。|Was nahm die Anspannung am ersten Tag?|Die Erlaubnis, jederzeit nachzufragen;Ein hoher Lohn;Viele Überstunden|0
B1-Ziel|やさいづくり|にわの すみで ちいさな はたけを はじめました。ざっそうを とったり、みずを あげたり するのは てまが かかりますが、じぶんで そだてた やさいを たべるときは べつべつの おいしさです。|Was macht den Aufwand lohnend?|Das besondere Erlebnis beim Ernten und Essen;Dass es weniger Arbeit als Kaufen ist;Dass es nie regnet|0
B1-Ziel|しんかんせんの きっぷ|おぼんや ねんまつは でんしゃが とても こみます。そのため、りょこうの けいかくが きまったら、はやめに していせきを よやくするように しています。すわれない ふあんが なく、かいてきに いどうできます。|Warum reserviert die Person früh?|Um in Ferienzeiten sicher einen Sitzplatz zu haben;Um mehr zu bezahlen;Wegen des Gepäcks|0
B1-Ziel|はなしの ながさ|ひとに せつめいを するとき、じょうほうが おおすぎると かえって わかりにくくなります。だいじな てんを みっつほどに しぼり、みじかい ぶんしょうで はなすほうが、あいてに しっかり つたわる と おもいます。|Wie werden Erklärungen verständlicher?|Auf etwa drei Kernpunkte begrenzen;Möglichst viele Details nennen;Ohne Pausen sprechen|0
B1-Ziel|かんきょうと まいばっぐ|かいものの ときに まいばっぐを もっていく ように なってから、れじぶくろを かう ことが ほとんど なくなりました。ちいさな こころがけですが、まいにち つづけると へる ごみの りょうは けっして ちいさく ありません。|Wie bewertet die Person die eigene Tasche?|Kleiner Schritt mit spürbarer Wirkung;Völlig nutzlos;Zu umständlich|0
B1-Ziel|こころの やすみかた|いそがしい ひがつづくと、からだだけでなく こころも つかれて しまいます。わたしは ときどき すまほを とじて、おんがくを きいたり おゆに つかったり する じかんを いとてきに つくっています。|Wie erholt sich die Person mental?|Bewusste Offline-Zeit mit Musik oder Bad;Noch mehr Nachrichten lesen;Länger arbeiten|0
B1-Ziel|にほんの しき|にほんには はる、なつ、あき、ふゆという よっつの きせつが はっきり あります。それぞれに とくちょうのある たべものや ぎょうじがあり、いちねんじゅう あたらしい はっけんが あって たのしいです。|Was schätzt die Person an den vier Jahreszeiten?|Die Vielfalt an Essen und Festen;Dass es immer heiß ist;Dass sich nichts ändert|0
B1-Ziel|ゆうびんきょくの てつづき|がいこくへ こづつみを おくるには、なかみの せつめいと おもさを かくにんする ひつようが あります。いんたーねっとで あらかじめ しょるいを じゅんびしていった おかげで、まどぐちでの じかんが みじかく すみました。|Wie verkürzte die Person die Wartezeit?|Formulare vorher online vorbereiten;Erst vor Ort fragen;Kein Gewicht angeben|0
B1-Ziel|じてんしゃの あんぜん|よるに じてんしゃに のるときは、かならず らいとを つけ、くるまから みえやすい ふくを きます。すこし おそくても、あんぜんを いちばんに かんがえることが、じこを ふせぐ ために いちばん たいせつです。|Was hilft nachts auf dem Fahrrad?|Licht einschalten und sichtbare Kleidung;Schneller fahren;Auf der Straße stehen bleiben|0
B1-Ziel|よみものの えらびかた|にほんごの どくかいを れんしゅうする とき、むずかしすぎる ほんを えらぶと すぐ つかれてしまいます。じぶんが ななわりぐらい わかる やさしい ぶんしょうを たくさん よむほうが、たのしく つづけられると おもいます。|Welcher Schwierigkeitsgrad ist ideal?|Texte, die man zu etwa 70 % versteht;Texte, die man gar nicht versteht;Nur Wörterbücher|0
B1-Ziel|ちいさな ほめことば|しごとや がくしゅうで、うまく できた てんを あいてに しっかり つたえると、しょくばの ふんいきが あかるく なります。なおすべき てんを いう ときも、まず いい てんから はなすように こころがけています。|Was bewirkt ehrliches Lob?|Es verbessert die Atmosphäre;Es verschlechtert die Ergebnisse;Es ist unhöflich|0
B1-Ziel|こうえんでの うんどう|あさ はやく こうえんへ いくと、はしったり たいそうしたり している ひとを おおく みかけます。しぜんの なかで うごくと、へやの なかより きもちよく うんどうできます。|Wo bewegt sich die Person besonders gern?|In der Natur im Park;Vor dem Fernseher;Im Keller|0
B1-Ziel|ほんの かしだし|おもしろい ほんを みつけたら、ともだちにも しょうかいするように しています。おなじ ほんを よんで かんそうを いいあうと、じぶんだけでは きづかなかった してんを しることが できて、たのしさが ばいに なります。|Was bringt der Austausch über Bücher?|Neue Sichtweisen entdecken;Schneller vergessen;Mehr Stress|0
B1-Ziel|かいぎの めも|はなしあいでは、あとで わすれないように きまった ことを みじかく めもします。だれが、いつまでに なにを するかを さいごに かくにんしておくと、あとの さぎょうが とても らくに なります。|Was sollte am Ende einer Besprechung geklärt werden?|Wer was bis wann erledigt;Wer das schönste Heft hat;Nichts|0
B1-Ziel|あたらしい れしぴ|つぎの しゅうまつ、はじめて かれーを すぱいすから つくってみる つもりです。しっぱいする かもしれませんが、じぶんで つくった あじを ためすのが たのしみです。|Was plant die Person fürs Wochenende?|Curry aus Gewürzen kochen;Ein Restaurant eröffnen;Nur Brot essen|0
B1-Ziel|ていあんの しかた|あたらしい あいでぃあを だす ときは、りそうだけでなく、ひようや じかんの ことも いっしょに つたえる ほうが、まわりの ひとに なっとくして もらいやすいです。じゅんびが ていねいだと、ぎろんも すすみやすいです。|Was macht Vorschläge überzeugender?|Kosten und Zeitaufwand mitdenken;Nur Träume nennen;Ohne Vorbereitung sprechen|0
B1-Ziel|みせでの ていねいな たいおう|こまった ときに ていんさんが いそいで いても えがおで こたえてくれたので、とても うれしかったです。わたしも いそがしい ときこそ、あいてへの おもいやりの ことを わすれないように したいと おもいました。|Was nahm sich die Person als Vorbild?|Auch bei Stress freundlich bleiben;Immer schnell weggehen;Nicht antworten|0
B1-Ziel|しゅうまつのでかけかた|てんきが いい しゅうまつは、あさのうちに ようじを すませて、ごごは のんびり どくしょします。やりたい ことを おおく つめこむより、すこし よゆうの ある ほうが、げつようびからの しごとにも しゅうちゅうできます。|Warum plant die Person freie Zeit ein?|Für bessere Erholung und Konzentration;Um gar nichts zu schaffen;Weil sie keine Bücher hat|0
B1-Ziel|あたらしい まちの はっけん|まいにち とおる みちでも、いちど ゆっくり あるいてみると、ちいさな ぱんやや きれいな にわに きづく ことがあります。いそぐ ひほど まわりを みないので、たまには てくてく あるくのも いいですね。|Was entdeckte die Person beim langsamen Gehen?|Kleine Läden und Gärten;Einen neuen Bahnhof;Eine Autobahn|0
B2-Ziel|じんこうげんしょうと まちづくり|しょうしかと こうれいかりつの じょうしょうにより、ちほうの じんこうへんどうが しんこくに なっています。しかし、てつどうもうや こうきょうこうつうを いじし、ちいきかっせいかと としさいせいを れんけいさせることで、かそちいきでも あたらしい せいかつのかたちを つくることが かのうです。|Was unterstützt die Entwicklung strukturschwacher Regionen?|Verkehrsanbindung und Stadterneuerung verknüpfen;Alle Schulen schließen;Nur Hochhäuser bauen|0
B2-Ziel|さいせいかのうえねるぎーの かだい|たいようこうはつでんや ふうりょくはつでんは だつたんそしゃかいへ むけた ゆうりょくな えねるぎーしげんですが、てんこうによる でんあつへんかや でんりょくふそくへの そなえが ふかけつです。そのため、ちくでんしすてむと そうでんせんの せいびが ぎじゅつかくしんの しょうてんに なっています。|Was gilt als Schlüsselproblem erneuerbarer Energien?|Schwankungen ausgleichen durch Speicher und Netze;Zu geringe Sonne im Sommer;Zu niedrige Strompreise|0
B2-Ziel|でじたるぎょうせいの しんらい|でんししょうめいや こじんにんしょうを もちいた ぎょうせいかいかくは、てつづきの こうりつを おおきく たかめます。いっぽうで、しすてむしょうがいや あんごうつうしんの ぜいじゃくせいへの たいおうを おこたれば、じゅうみんの しんらいを うしないます。|Wovon hängt das Vertrauen in die digitale Verwaltung ab?|Von Sicherheit und Stabilität gegen Ausfälle;Nur von bunten Menüs;Vom Abschalten aller Schalter|0
B2-Ziel|いりょうしげんの ぶんぱい|こうれいかしゃかいでは いりょうひふたんが ぞうかし、ちいきいりょうでの じんざいぶそくが おおきな 課題です。よぼういがくへの とうしと いりょうでーたの かつようにより、いりょうの しつを たもちながら、かんじゃの あんぜんと いりょうほけんせいどの じぞくかのうせいを まもる ひつようが あります。|Welcher Ansatz hilft dem Gesundheitssystem?|Prävention und sinnvolle Datennutzung;Alle Kliniken schließen;Versicherungen abschaffen|0
B2-Ziel|じゅんかんがたけいざいの 可能性|たいりょうせいさん・たいりょうしょうひの こうぞうから ぬけだすため、じゅんかんがたけいざいが ちゅうもくされています。りさいくるりつを たかめるだけでなく、せいひんせっけいの だんかいから しゅうりしやすさを 組み込むことで、しげんせいさんせいと かんきょうふかのていげんを りょうりつできます。|Was gehört zur Kreislaufwirtschaft neben Recycling?|Reparierbares Produktdesign;Kürzere Haltbarkeit;Mehr Einwegverpackungen|0
B2-Ziel|かがくぎじゅつと りんり|いでんしそうさや じんこうちのうといった せんたんぎじゅつは、いりょうや ぎょうむの 可能性を ひろげています。しかし、かがくしゃりんりや せいめいりんりの ぎろんが おいつかなければ、しゃかい的な こんらんを まねく おそれも あります。とうめいせいの ある 審査が ふかけつです。|Was darf beim technischen Fortschritt nicht fehlen?|Ethische Debatte und transparente Prüfung;Vollständiges Forschungsverbot;Geheimhaltung aller Daten|0
B2-Ziel|こくさいきょうりょくの むずかしさ|きこうへんどうや なんみんしえんなどの こくさいもんだいは、ひとくにだけで かいけつできません。にこくかんこうしょうや こくさいかいぎで りえきの たいりつが おきますが、きょうつうもくひょうと こくさいほうの そんちょうにもとづいて たいわを つづける ことが へいわいじの どだいです。|Was bildet die Grundlage internationaler Lösungsversuche?|Dialog auf Basis gemeinsamer Ziele und des Rechts;Alleingänge einzelner Staaten;Abbruch aller Verhandlungen|0
B2-Ziel|けいざいせいちょうと ぶっか|けいきへんどうの なかで、ちんぎんすいじゅんが ぶっかの じょうしょうに おいつかない ばあい、しょうひしゃの せいかつは きびしく なります。そのため、きんりせいさくや ぜいせいの 調整だけでなく、ろうどうせいさんせいを たかめる ちょうきてきな とりくみが じゅうようです。|Was stärkt die Wirtschaft langfristig gegen Preisdruck?|Höhere Arbeitsproduktivität;Höhere Gebühren allein;Verzicht auf Planung|0
B2-Ziel|きぎょうの しゃかいせきにん|現代の きぎょうには、りえきだけでなく きぎょうしゃかいせきにんが もとめられています。じょうほうかいじの てってい、かんきょうほうこくしょの こうかい、そして こうせいな さいようを つうじて、こきゃくしんらいと ぶらんどかちを たかめることが できます。|Was stärkt heute neben dem Gewinn den Unternehmenswert?|Transparenz, Umweltberichte und faire Einstellung;Geheimhaltung;Kurzfristiger Preisdruck|0
B2-Ziel|しじょうちょうさと はんだん|しんきじぎょうに さんにゅうする まえには、しじょうちょうさと そんえきぶんきてんの かくにんが ふかけつです。ちょうさしゅほうに かたよりがあれば、じゅようを ごかいし、おおきな そんしつを まねく りすくがあります。きゃっかんてきな でーたぶんせきが はんだんの こんきょになります。|Worauf beruhen gute Geschäftsentscheidungen?|Auf objektiver Marktforschung und Datenanalyse;Auf bloßen Gerüchten;Auf Zufall|0
B2-Ziel|しょうがいがくしゅうの いみ|ぎじゅつの へんかが はやい じだいには、だいがくを そつぎょうした あとも まなびつづける ことが じゅうようです。しょうがいがくしゅうは、しょくぎょうてんかんの きかいを ひろげるだけでなく、こじんの しこうりょくや しゃかいさんかにも こうけんします。|Welchen doppelten Nutzen hat lebenslanges Lernen?|Berufliche Chancen und gesellschaftliche Teilhabe;Nur höhere Kosten;Nur für Rentner|0
B2-Ziel|だいがくかくさと きょういく|こうとうきょういくでは、けいざいてきな りゆうによる しんがくりつの 差が もんだいに なっています。しょうがくきんせいどの かくだいや、がくじゅつじゆうの まもり、さらに がくしゅうしゃしゅたいの おんらいんきょうざいの かつようが、きょういくきかいの びょうどうを ささえます。|Was fördert gerechtere Bildungschancen?|Stipendien und digitale Lernangebote;Höhere Studiengebühren;Weniger Universitäten|0
B2-Ziel|ぶんかいさんの けいしょう|でんとうぶんかや むけいぶんかざいは、いちど うしなわれると とりもどせません。ぶんかざいほごの よさんを かくほするだけでなく、げいじゅつきょういくや ちいきぶんかとの こうりゅうを つうじて、若い せだいが 関心をもつ しくみづくりが たいせつです。|Wie bleibt Kulturerbe lebendig?|Durch Bildung und aktiven Austausch mit Jungen;Nur durch Lagerung im Keller;Durch Verkauf ins Ausland|0
B2-Ziel|そうかんと いんが|すうがくてきもでるや とうけいぶんせきでは、そうかんかんけいを そのまま いんがかんけいと みなす あやまりが よく おきます。けんしょうほうほうを てっていに 確認し、べつの かんきょうへんすうや ひょうほんすうの げんかいも あわせて こうさつする しせいが 科学には ひつようです。|Welchen Fehler nennt der Text?|Korrelation mit Kausalität verwechseln;Zu viele Tabellen drucken;Zu lange Texte schreiben|0
B2-Ziel|かいせきしゅほうと さいげんせい|がくじゅつろんぶんの しんらいせいを たもつには、おなじ じっけんじょうけんで さいげんじっけんを おこない、けっかの さいげんせいを たしかめる ことが じゅうようです。さんこうぶんけんの せいりや じょうほうこうかいが、けんきゅうせいかの 質を たかめます。|Was bestätigt die Zuverlässigkeit einer Studie?|Reproduzierbarkeit unter gleichen Bedingungen;Ein schöner Titel;Kurze Seitenzahl|0
B2-Ziel|ほうりつと てつづき|こうせいなしゃかいでは、ほうりつの せいびだけでなく、さいばんや ぎょうせいてつづきの とうめいせいが かぎになります。しょゆうけんや ちてきざいさんほごなどの せいどが あって はじめて、しみんや きぎょうが あんしんして とりひきできます。|Was schafft Vertrauen in Verträge und Handel?|Transparente Verfahren und klare Schutzrechte;Unklare Absprachen;Keine Gerichte|0
B2-Ziel|けんちくの たいしんせい|じしんが おおい くにでは、けんちくきじゅんほうにもとづいた たいしんせっけいと 構造計算が いのちを まもります。さらに、ふるい たてものへの たいしんほきょうや 定期的な ほしゅてんけんを おこなうことで、ぼうさいせつびの こうかも たかまります。|Was erhöht die Sicherheit älterer Gebäude?|Verstärkung und regelmäßige Wartung;Nur neue Farbe;Abriss aller Normen|0
B2-Ziel|のうぎょうの じぞくかのうせい|しょくりょうじきゅうりつを たかめるには、こうれいのうかの 支援と、のうちしゅうせきによる のうぎょうけいえいの こうりつかが必要です。きこうへんどうによる しゅうかくへんどうに そなえて、ゆうきのうぎょうや ぎじゅつかいはつの とうしも すすめられています。|Was hilft der Landwirtschaft gegen Klimaschwankungen?|Moderne Technik, Zusammenlegung und nachhaltiger Anbau;Gar keine Investition;Nur Importe|0
B2-Ziel|としこうつうの しゅだん|としこうつうでは、じゅうたいや おんしつこうかがすさくげんのために、こうきょうこうつうの 利便性を たかめる せいさくが ちゅうもくされています。いどうせいのかくほと こすとさくげんを りょうりつさせるには、てつどうもうと じてんしゃのみちの れんけいが こうかてきです。|Wie wird Stadtverkehr effizienter?|ÖPNV stärken und mit Radwegen verknüpfen;Mehr Autobahnen im Zentrum;Weniger Bahnen|0
B2-Ziel|さいがいふっきゅうの かだい|さいがいがおきた あとは、きゅうえんたいせいの かくほだけでなく、ひなんじょのうんえいや ひさいしゃしえんが ながく つづきます。ききかんりけいかくと ひなんくんれんを ふだんから くりかえすことで、きゅうきゅうたいおうの そくどが あがります。|Was beschleunigt die Reaktion im Notfall?|Regelmäßige Übungen und Krisenpläne;Erst bei Gefahr nachdenken;Pläne geheim halten|0
B2-Ziel|こようのかたち|ひせいきこようが ふえるなか、しゅうにゅうの あんていと しょくぎょうくんれんせいどの じゅうじつが もとめられています。こようきかいを ひろげ、ろうどうじょうけんを かいぜんすることで、きぎょうの しょくいんていちゃくにも つながります。|Welchen Vorteil haben bessere Arbeitsbedingungen?|Stärkere Mitarbeiterbindung;Mehr Fluktuation;Weniger Qualifikation|0
B2-Ziel|せいじの とうめいせい|みんしゅしゅぎでは、せんきょせいどだけでなく、こうぶんしょのかんりや じょうほうこうかいが しみんしんらいの きそになります。せいさくろんそうを かっぱつにし、ゆうけんしゃが じじつにもとづいて はんだんできる かんきょうが じゅうようです。|Was ermöglicht fundierte Entscheidungen der Wählerschaft?|Informationszugang und offene Sachdebatten;Geheime Beschlüsse;Wahlverzicht|0
B2-Ziel|がいこうと ぼうえき|こくさいとりひきでは、かわせそうばの へんどうや かんぜいの もんだいが ゆしゅつ・ゆにゅうに おおきく えいきょうします。こくさいきょうていの わくぐみを いじしながら、供給網の りすくぶんさんを すすめる きぎょうが ふえています。|Wie schützen sich Unternehmen im Außenhandel?|Durch breiter gestreute Lieferketten;Durch nur einen Lieferanten;Durch Verzicht auf Verträge|0
B2-Ziel|きんゆうの あんてい|きんゆうきかんには、しほんの かくほや ざいむかんさの てっていをつうじて、しんようりすくを かんりする せきにんがあります。きんゆうききを ふせぐには、きせいと じょうほうかいじの ばらんすが じゅうようです。|Was beugt Finanzkrisen vor?|Kontrollen, Risiko-Management und Transparenz;Gar keine Aufsicht;Nur hohe Zinsen|0
B2-Ziel|こきゃくと しんらい|こうこくや せんでんによって いちじ的に うりあげだかを のばすことは できますが、ちょうき的な せい長には こきゃくまんぞくどが かかせません。しょうひんの ひんしつほしょうと ていねいな こきゃくたいおうが、きぎょうかちを ささえます。|Was sichert langfristigen Unternehmenserfolg?|Qualitätssicherung und Kundenzufriedenheit;Nur laute Werbung;Ignorieren von Beschwerden|0
B2-Ziel|でーたの せいり|ぎょうむが でじたるかする につれて、でーたぶんるいと あんぜんかんりの じゅうようせいが たかまっています。じょうほうこうぞうを きちんと せっけいしないと、せっかくな がいぶの でーたも ぶんせきに いかせず、かえって こんらんを まねきます。|Warum braucht Digitalisierung gute Datenstrukturen?|Sonst lassen sich Daten kaum nutzen und stiften Verwirrung;Weil Bilder größer werden;Nur für Werbung|0
B2-Ziel|にんちと はんだん|ひとは じじつを そのまま みるのではなく、せんにゅうかんや じょうきょうによって はんだんのかたよりを うみやすいです。そのけいこうを じこにんしきし、たしゃの してんを とりいれることで、より げんじつてきな はんだんが できます。|Was hilft gegen Urteilsverzerrungen?|Eigene Vorannahmen erkennen und andere Perspektiven hören;Schneller entscheiden;Andere ignorieren|0
B2-Ziel|げんごの たようせい|こくさいごの ふきゅうにより こうりゅうは べんりに なりましたが、ちいきげんごや ほうげんが うしなわれる けねんも あります。だいにげんごを まなぶ いっぽうで、ぼごや ぶんかの かちを そんちょうする げんごせいさくが もとめられます。|Welches Spannungsfeld beschreibt der Text?|Internationale Verständigung vs. Schutz lokaler Sprachen;Schrift vs. Zahlen;Küche vs. Kunst|0
B2-Ziel|ほんやくの しつ|ほんやくは たんごを おきかえるだけの さぎょうでは ありません。ぶんみゃくじょうほうや ことばのてきせつさ、さらに さくしゃのいとまで よみとって はじめて、しぜんな やくごが うまれます。|Worauf kommt es bei guter Übersetzung an?|Kontext, Angemessenheit und Autorabsicht;Nur Wort-für-Wort-Tausch;Möglichst kurze Sätze|0
B2-Ziel|しぜんしほんと こうりつ|しぜんしほんを たんに けいざいの ざいりょうと みるのではなく、せいたいけいさーびすの かちを 評価する うごきが ひろがっています。かんきょうかいけいを つうじて、もりや うみの ほぜんを ちょうきけいえいに くみこむ きぎょうも あります。|Was berücksichtigt die Umweltbilanzierung?|Den Wert von Ökosystemleistungen;Nur kurzfristige Boni;Nur Werbung|0
B2-Ziel|さんぎょうの じどうか|こうじょうじどうかと きかいこうがくの しんぽにより、せいさんこうりつは おおきく あがりました。いっぽうで、せいぎょそうちの しんらいせいかくほや、じょうほうこうがくを わかる じんざいの いくせいが あらたな 課題です。|Welche neue Herausforderung bringt Automatisierung?|Zuverlässige Steuerung und Fachkräfteausbildung;Weniger Strombedarf;Mehr Handarbeit|0
B2-Ziel|しゅっぱんと どくしゃ|でじたるばいたいの ひろがりに より、しゅっぱんぶんかは へんかを むかえています。しかし、へんしゅうしゃによる こうせいや、しんらいできる かいせつの かちは かわって いません。どくしゃそうの たようかに こたえる くふうが いります。|Was bleibt im digitalen Verlagswesen wertvoll?|Sorgfältiges Lektorat und verlässliche Einordnung;Nur schnelle Texte;Keine Prüfung|0
B2-Ziel|ぶんたいと せっとく|ろんぶんや ひょうろんでは、ぐたいてきな しょうこと ろんりてきこうせいが せっとく力を うみます。あいまいな ひょうげんを さけ、ぜんていと けつろんの むじゅんが ないか たしかめることが、めいりょうな ぶんしょうの きほんです。|Was macht Sachtexte überzeugend?|Konkrete Belege und widerspruchsfreier Aufbau;Sehr lange Schachtelsätze;Emotionale Gerüchte|0
B2-Ziel|けんきゅうと かいぎ|あたらしい かせつを けんしょうするとき、がくかいはっぴょうでの たいわは おおきな しげきに なります。他者からの ひはんや たいあんを うけとめ、じっけんけいかくを みなおすことで、けんきゅうせいかは より せいかくに なります。|Welchen Nutzen haben wissenschaftliche Diskussionen?|Kritik verbessert Versuchsplanung und Genauigkeit;Sie verzögern nur alles;Sie ersetzen Daten|0
B2-Ziel|せいどせっけいの むずかしさ|あたらしい せいどを つくるときは、りそうの かかげかただけでなく、じっさいの ぎょうむふたんや こうへいせいを こうりょすべきです。しょうらいの せいどかいせいを みこして、かわりやすい しくみに しておくことが だとうです。|Worauf sollte man beim Entwurf neuer Systeme achten?|Fairness, Aufwand und Anpassungsfähigkeit;Nur auf den Namen;Keine Überprüfung|0
B2-Ziel|こくみんの さんか|せいじに おける こくみんの やくわりは、とうひょうだけではありません。しみんだんたいでの かつどうや ぱぶりっくこめんとを つうじて、こうきょうのりえきに ついて いけんを のべることも たいせつです。|Wie können Bürgerinnen und Bürger neben Wahlen mitwirken?|Über Vereine und öffentliche Stellungnahmen;Gar nicht;Nur durch Schweigen|0
B2-Ziel|ふくしと ざいせい|しゃかいほしょうひが ふえる なか、ねんきんせいどや かいごほけんを いかに いじするかが ぎろんされています。ふたんの こうへいせいと、ほんとうに しえんが ひつような ひとへの ほうせつの りょうりつが 課題です。|Was ist das zentrale Spannungsfeld im Sozialsystem?|Faire Finanzierung und gezielte Unterstützung;Abbau aller Leistungen;Verzicht auf Planung|0
B2-Ziel|しんりてきあんぜん|しょくばで あたらしい ていあんや しっぱいの ほうこくが でやすく するには、しんりてきあんていが じゅうようです。せめる のではなく、原因を ぶんせきして かいぜんに つなげる そしきぶんかが せいちょうを うながします。|Was fördert Offenheit für Verbesserungen im Team?|Fehler konstruktiv analysieren statt bestrafen;Strenge Strafen;Keine Rückmeldungen|0
B2-Ziel|すとれすと たいしょ|ちょうきの しんりてきふたんを ほうちすると、いりょうてきな もんだいに つながることが あります。じこちょうせいの ほうほうを しり、ひつような ときは しんりてきしえんを うけることが、けんこうな せいかつを まもります。|Was empfiehlt der Text bei längerem Stress?|Selbstregulation und rechtzeitige Unterstützung;Ignorieren;Noch mehr Überstunden|0
B2-Ziel|じゅうたくと きんじょ|ちんたいじゅうたくと もちいえの どちらが いいかは、せいかつスタイルや ざいむけいかくに よって ちがいます。しじょうかかくだけでなく、しゅうぜんひや とうしりすくまで ふくめて ひかくする ことが ごうりてきです。|Wie trifft man eine rationale Wohnentscheidung?|Lebensstil, Reparaturkosten und Risiken vergleichen;Nur nach der Miete gehen;Blind kaufen|0
B2-Ziel|あたらしい がくしゅうほう|おとなの げんごしゅうとくでは、ただ じかんを かけるより、ごいの せいりと ぶんぽうこうぞうの 理解、そして じっさいの かいわでの 活用を くみあわせるのが こうかてきです。しゅうかんかが せいちょうの かぎです。|Was macht Spracherwerb bei Erwachsenen wirksam?|Struktur, Anwendung und feste Gewohnheit;Nur einmal im Monat pauken;Nur Vokabellisten|0
B2-Ziel|かんきょうと しょうひしゃ|かんきょうひょうかや さいしょからの じょうほうこうかいが あると、しょうひしゃは より てきせつな せんたくが できます。かかくだけでなく、せいさんかていでの かんきょうふかを みる しせいも 市場を かえます。|Wie beeinflussen informierte Käufer den Markt?|Sie fördern nachhaltigere Produkte durch ihre Wahl;Gar nicht;Sie verteuern alles sinnlos|0
B2-Ziel|せいさんせいと ゆとり|ろうどうせいさんせいを たかめる ほんらいの もくてきは、ただ たくさん つくることでは ありません。じかんに ゆとりを うみ、ぎょうむかいぜんや じんざいかいはつ、さらに せいかつの しつこうじょうに いかす ことに あります。|Worin liegt der tiefere Sinn höherer Produktivität?|Mehr Spielraum für Verbesserung und Lebensqualität;Immer längere Arbeitszeiten;Weniger Pausen|0
B2-Ziel|ちいきの あんぜん|しぜんさいがいが おおい ちいきでは、ぼうえんきょうのような かんそくぎじゅつと、さいがいじょうほうもうの 整備が かかせません。じゅうみんが じぶんで はんだんできる ぼうさいちしきの ふきゅうも ひがいを おさえます。|Was reduziert Schäden neben der Infrastruktur?|Verbreitetes Katastrophenschutzwissen;Weniger Warnungen;Keine Evakuierungspläne|0
B2-Ziel|しげんと ぼうえき|しょうりょうな こくないしげんしか もたない くにでは、ぼうえきしゅうしの あんていと こくさいきょうりょくが けいざいを ささえます。ひとつの くにに いぞんせず、たような ぼうえきさきと しんらいを きずく せんりゃくが じゅうようです。|Welche Strategie reduziert Handelsrisiken?|Breit gestreute Handelspartner und Vertrauen;Abhängigkeit von einem Partner;Keine Abkommen|0
B2-Ziel|けいざいと ほけん|いりょうほけんせいどや かいごほけんは、とつぜんの 大きな ししゅつから かていを まもります。せいどが ながく 機能するためには、てきせつな かいせい、むだの さくげん、そして しみんの りかいが すべて ひつようです。|Was hält Versicherungssysteme langfristig stabil?|Reformen, Effizienz und gesellschaftliches Verständnis;Unbegrenzte Ausgaben;Keine Beiträge|0
B2-Ziel|めいりょうな 議論|ちがう いけんを ぶつけあう ばあい、あいての はつげんを きゅうそくに ひていするのではなく、まず ようてんを 確認することが たいせつです。たいあんを ぐたいてきに くらべれば、より だとうな けつろんに ちかづけます。|Was führt zu besseren Lösungen in Debatten?|Erst Kernpunkte prüfen, dann Alternativen vergleichen;Sofort unterbrechen;Persönliche Kritik|0
B2-Ziel|しごとの これから|でじたるかや じどうかが すすんでも、あいてへの きょうかんや たいわ、そして そうぞうてきな 課題解決の 価値は かわりません。ぎじゅつを どうぐとして いかしながら、にんげんらしい はたらきかたを つくりあげることが もとめられます。|Was bleibt trotz Automatisierung wertvoll?|Empathie, Dialog und kreatives Problemlösen;Nur monotone Routine;Ablehnung aller Technik|0
`.trim();
for(const l of extraStoriesRaw.split('\n')){const p=l.split('|');if(p.length!==6)continue;const opts=p[4].split(';');stories.push([p[0],p[1],p[2],p[3],opts,opts[Number(p[5])]])}
// Die Lesetextantworten werden einmal beim Laden deterministisch gemischt.
// Dieselbe Permutation wird auf die englischen Optionen angewandt, damit
// Fragetext und Antwortindex in beiden Sprachen weiterhin zusammenpassen.
for(let i=0;i<stories.length;i++){
 const t=stories[i],opts=t[4],correctIndex=opts.indexOf(t[5]);
 if(opts.length<2||correctIndex<0)continue;
 const permutation=opts.map((_,index)=>index);
 let seed=(i+1)*9301+49297;
 for(let j=permutation.length-1;j>0;j--){
  seed=(seed*49297+9301)%233280;
  const k=seed%(j+1);
  [permutation[j],permutation[k]]=[permutation[k],permutation[j]];
 }
 t[4]=permutation.map(index=>opts[index]);
 t[5]=t[4][permutation.indexOf(correctIndex)];
 const en=window.NIHONGO_EN_STORIES&&window.NIHONGO_EN_STORIES[i];
 if(en&&Array.isArray(en[1])&&en[1].length===opts.length)en[1]=permutation.map(index=>en[1][index]);
}
// Vokabel-Index & interaktive Satzanalyse (Punkte 22 & 23), lazy aufgebaut aus dem 5.000-Wörter-Bestand.
let _vocabIdx=null;
function vocabIndex(){
 if(_vocabIdx)return _vocabIdx;
 const seen=new Map(),enWords=window.NIHONGO_EN_VOCAB||{};
 for(const u of units){
  if(u.id==='hira'||u.id==='kata')continue;
  for(let i=0;i<u.items.length;i++){
   const it=u.items[i],jp=it[0];
   if(!jp||jp.length<2||jp.includes(' '))continue;
   if(!seen.has(jp))seen.set(jp,{jp,de:it[1],en:enWords[jp]||'',rom:it[2],lvl:wordLevel(u,i)})
  }
 }
 _vocabIdx=[...seen.values()].sort((a,b)=>b.jp.length-a.jp.length);
 return _vocabIdx
}
function extractStoryVocab(text){
 const idx=vocabIndex(),clean=text.replace(/[。、！？「」・]/g,' '),hits=[],used=new Set();
 for(const tok of clean.split(/\s+/).filter(Boolean)){
  const match=idx.find(v=>tok===v.jp||tok.startsWith(v.jp)||
   (v.jp.endsWith('する')&&tok.startsWith(v.jp.slice(0,-2))));
  if(match&&!used.has(match.jp)){
   used.add(match.jp);
   hits.push(match);
   if(hits.length>=18)break
  }
 }
 return hits
}
const PARTICLE_INFO=[
 ['かもしれません','Vielleicht / Möglichkeit','Perhaps / possibility'],
 ['ませんでした','Vergangenheit verneint (höfl.)','Polite negative past'],
 ['ましょうか','Wollen wir ...?','Shall we ...?'],
 ['ください','Bitte (Aufforderung)','Please (request)'],
 ['ています','Laufende Handlung / Zustand','Ongoing action / state'],
 ['たいです','Möchte gern ...','Want to ...'],
 ['でした','War (höfl.)','Polite past of です'],
 ['ません','Verneinung (höfl.)','Polite negative'],
 ['ました','Vergangenheit (höfl.)','Polite past'],
 ['です','Höfliche Kopula','Polite copula'],
 ['ます','Höfliche Verbform','Polite verb form'],
 ['ので','weil / da (weich)','because / since (softer)'],
 ['から','weil / ab','because / from'],
 ['まで','bis','until / as far as'],
 ['けど','aber / obwohl','but / although'],
 ['は','Thema','Topic marker'],
 ['が','Subjekt','Subject marker'],
 ['を','Objekt','Object marker'],
 ['に','Ort / Zeit / Ziel','Location / time / destination'],
 ['で','Ort / Mittel','Location / means'],
 ['へ','Richtung','Direction'],
 ['と','und / Zitat','and / quotation'],
 ['も','auch','also / too'],
 ['の','von / Zugehörigkeit','Possession / attribution'],
 ['か','Frage','Question marker']
];
function vocabHelpMeaning(entry){
 return isEn()?(entry.en||L('','Translation unavailable')):entry.de
}
function analyzeChunk(raw){
 const tok=raw.replace(/[、。！？「」]/g,'');
 if(!tok)return null;
 const idx=vocabIndex();
 let role='',stem=tok;
 for(const [end,de,en] of PARTICLE_INFO){
  if(tok.length>end.length&&tok.endsWith(end)){role=isEn()?en:de;stem=tok.slice(0,-end.length);break}
  if(tok===end){role=isEn()?en:de;stem='';break}
 }
 let hit=null;
 const matchesWord=(candidate,v)=>candidate===v.jp||candidate.startsWith(v.jp)||
  (v.jp.endsWith('する')&&candidate.startsWith(v.jp.slice(0,-2)));
 if(stem.length>=2)hit=idx.find(v=>matchesWord(stem,v))||null;
 if(!hit&&tok.length>=2)hit=idx.find(v=>matchesWord(tok,v))||null;
 return{raw:tok,stem,role,hit}
}
function analyzeSentences(text){return text.split(/(?<=[。？！])/).map(s=>s.trim()).filter(Boolean).map(sent=>({sent,chunks:sent.split(/\s+/).map(analyzeChunk).filter(Boolean)}))}
let readingIndex=null,readingAnswered=null,readingFilter='',readingShowVocab=false,readingShowAnalysis=false;
let readingQuery='';
function readingListModel() {
  if (readingFilter && !isLevelEnabled(readingFilter)) readingFilter = '';
  const enabled = stories
    .map((story, index) => ({ story, index }))
    .filter(({ story }) => isLevelEnabled(story[0]));
  const query = readingQuery.trim().toLowerCase();
  return {
    enabled,
    doneCount: enabled.filter(({ index }) => (state.readDone || {})[index]).length,
    filters: [
      ['', L('Alle', 'All')],
      ...[['A1', 'A1'], ['A2', 'A2'], ['B1-Ziel', 'B1'], ['B2-Ziel', 'B2']]
        .filter(([level]) => isLevelEnabled(level))
    ],
    list: enabled.filter(({ story, index }) => {
      const englishQuestion = storyEn(index) ? storyEn(index)[0] : '';
      const searchable = [story[1], story[2], story[3], englishQuestion].join(' ').toLowerCase();
      return (!readingFilter || story[0] === readingFilter) && (!query || searchable.includes(query))
    })
  }
}
function resetReadingDetail() {
  readingIndex = null;
  readingAnswered = null;
  readingShowVocab = false;
  readingShowAnalysis = false
}
function renderReadingList() {
  const {
    enabled,
    doneCount,
    filters,
    list
  } = readingListModel();
  const doneMap = state.readDone || {};
  view.innerHTML = `${subBackBtn('practice','Praxis')}<section class="card"><h2>${L('📖 Lesetraining','📖 Reading Practice')}</h2><p class="muted">${enabled.length} ${L('Lesetexte','reading texts')} · ${doneCount}/${enabled.length} ${L('gelöst. Mit Hörfunktion, Vokabelhilfen und Satzanalyse. B1/B2 sind Übungsziele, keine offiziellen Prüfungen.','completed. With audio, vocab help, and sentence breakdown.')}</p><div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0">${filters.map(([val,label])=>`<button class="btn ${val===readingFilter?'':'secondary'}" style="padding:8px 12px;min-height:38px" data-read-filter="${val}" aria-pressed="${val===readingFilter}">${label}</button>`).join('')}</div><input id="readingSearch" class="cat-search" type="search" value="${esc(readingQuery)}" placeholder="${L('🔍 Text suchen…','🔍 Search reading text…')}" style="margin-bottom:10px"><div class="grid">${list.map(({story,index})=>`<button class="lesson" data-story="${index}"><b>${doneMap[index]?'✅':'📘'} ${esc(story[1])}</b><small>${esc(levelLabel(story[0]))} · ${L('Text','Text')} ${index+1}</small></button>`).join('')||`<p class="empty">${L('Kein passender Text gefunden.','No matching text found.')}</p>`}</div></section>`;
  bindReadingListActions()
}
function bindReadingListActions() {
  const rs = $('#readingSearch');
  if (rs) rs.oninput = e => {
      readingQuery = e.target.value;
      const pos = rs.selectionStart;
      renderReading();
      const ns = $('#readingSearch');
      if (ns) {
        ns.focus();
        try {
          ns.setSelectionRange(pos, pos)
        } catch {}
      }
  };
  view.querySelectorAll('[data-read-filter]').forEach(b => b.onclick = () => {
    readingFilter = b.dataset.readFilter;
    renderReading()
  });
  view.querySelectorAll('[data-story]').forEach(b => b.onclick = () => {
    readingIndex = Number(b.dataset.story);
    readingAnswered = null;
    readingShowVocab = false;
    readingShowAnalysis = false;
    renderReading()
  })
}
function readingDetailModel() {
  const t = stories[readingIndex],
    se = storyEn(readingIndex),
    sQ = se ? se[0] : t[3],
    sOpts = se ? se[1] : t[4],
    sAnsIdx = t[4].indexOf(t[5]),
    sAns = sOpts[sAnsIdx] !== undefined ? sOpts[sAnsIdx] : t[5],
    vocab = readingShowVocab ? extractStoryVocab(t[2]) : [],
    analysis = readingShowAnalysis ? analyzeSentences(t[2]) : [];
  return { t, sQ, sOpts, sAnsIdx, sAns, vocab, analysis }
}
function renderReadingDetail() {
  const {
    t,
    sQ,
    sOpts,
    sAnsIdx,
    sAns,
    vocab,
    analysis
  } = readingDetailModel();
  view.innerHTML = `<section class="card"><button id="readingBack" class="btn secondary">${L('← Alle Texte','← All texts')}</button><p class="muted">${esc(levelLabel(t[0]))} · ${L('Leseübung','Reading')} ${readingIndex+1}/${stories.length}</p><h2>${esc(t[1])}</h2><div class="feedback" lang="ja" style="font-size:21px;line-height:1.9"><span data-k-scope="reading">${karaokeLinesHtml(splitSentencesJa(t[2]),'reading')}</span></div>${kanjiHelp(t[2],t[0])}<div class="row" style="gap:8px"><button id="readingSpeak" class="btn secondary" style="flex:1">${L('🔊 Text anhören','🔊 Listen')}</button><button id="readingSlow" class="btn secondary">${L('🐢 Langsam','🐢 Slow')}</button></div>${karaokeControlsHtml('read','reading',L('🎤 Karaoke-Mitlesen','🎤 Karaoke read-along'))}<div class="row" style="gap:8px;margin-top:8px"><button id="toggleVocab" class="btn ${readingShowVocab?'':'secondary'}" style="flex:1" aria-pressed="${readingShowVocab}">${L('📖 Vokabelerklärungen','📖 Vocab help')}</button><button id="toggleAnalysis" class="btn ${readingShowAnalysis?'':'secondary'}" style="flex:1" aria-pressed="${readingShowAnalysis}">${L('🔎 Satzanalyse','🔎 Sentence analysis')}</button></div><button id="openInParser" class="btn secondary wide" style="margin-top:8px">${L('🧩 Im Satz-Zerleger öffnen','🧩 Open in sentence parser')}</button>${readingShowVocab?`<div class="feedback" style="margin-top:12px"><b>${L('Wichtige Wörter im Text','Key words in text')} (${vocab.length})</b>${vocab.length?vocab.map((v,i)=>`<div class="row" style="padding:7px 0;border-bottom:1px solid #a79aa822"><div style="flex:1;min-width:140px"><b lang="ja">${esc(v.jp)}</b> <span class="pill" style="font-size:11px;padding:2px 7px">${esc(v.lvl)}</span>${state.romaji?`<br><small class="muted">${esc(v.rom)}</small>`:''}<br><small>${esc(vocabHelpMeaning(v))}</small></div><button class="btn secondary" style="padding:6px 10px;min-height:34px" data-rvoc="${i}" aria-label="${L('Wort aussprechen','Speak word')}">🔊</button></div>`).join(''):`<p class="muted">${L('Keine passenden Wörterbucheinträge gefunden.','No matching dictionary entries found.')}</p>`}</div>`:''}${readingShowAnalysis?`<div class="feedback" style="margin-top:12px"><b>${L('Satzanalyse','Sentence analysis')} (${analysis.length})</b>${analysis.map((s,si)=>`<div style="padding:10px 0;border-bottom:1px solid #a79aa833"><div class="row" style="gap:8px"><b lang="ja" style="flex:1">${esc(s.sent)}</b><button class="btn secondary" style="padding:5px 9px;min-height:32px" data-rsent="${si}" aria-label="${L('Satz aussprechen','Speak sentence')}">🔊</button>${mineBtnHtml(s.sent,'','', ' data-mine-needs-meaning="1"')}</div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">${s.chunks.map(c=>`<span style="display:inline-block;padding:5px 8px;border-radius:10px;background:#fff8;border:1px solid #cfc5df55;font-size:13px"><b lang="ja">${esc(c.raw)}</b>${c.role?`<br><small style="color:#6243ca">${esc(c.role)}</small>`:''}${c.hit?`<br><small class="muted">${esc(vocabHelpMeaning(c.hit))}</small>`:''}</span>`).join('')}</div></div>`).join('')}</div>`:''}<h3 style="margin-top:24px">${esc(sQ)}</h3><div class="answers">${sOpts.map((x,i)=>`<button data-reading="${i}" class="answer ${readingAnswered!==null?(i===sAnsIdx?'correct':i===readingAnswered?'wrong':''):''}" ${readingAnswered!==null?'disabled':''}>${esc(x)}</button>`).join('')}</div>${readingAnswered!==null?`<div class="feedback">${readingAnswered===sAnsIdx?L('✅ Richtig!','✅ Correct!'):L('💡 Richtige Antwort: ','💡 Correct answer: ')+esc(sAns)}</div><button id="readingNext" class="btn wide">${readingIndex+1===stories.length?L('Zur Übersicht','Back to list'):L('Nächster Text →','Next text →')}</button>`:''}</section>`;
  $('#readingBack').onclick = () => {
    stopKaraoke();
    resetReadingDetail();
    renderReading()
  };
  $('#readingSpeak').onclick = () => speakJapanese(t[2]);
  $('#readingSlow').onclick = () => speakJapanese(t[2], 0.7);
  bindKaraokeControls('read', 'reading', () => splitSentencesJa(t[2]));
  $('#openInParser').onclick = () => {
    stopKaraoke();
    parserText = t[2];
    parserSel = null;
    resetReadingDetail();
    tab = 'parser';
    render()
  };
  $('#toggleVocab').onclick = () => {
    readingShowVocab = !readingShowVocab;
    renderReading()
  };
  $('#toggleAnalysis').onclick = () => {
    readingShowAnalysis = !readingShowAnalysis;
    renderReading()
  };
  view.querySelectorAll('[data-rvoc]').forEach(b => b.onclick = () => speakJapanese(vocab[Number(b.dataset.rvoc)].jp));
  view.querySelectorAll('[data-rsent]').forEach(b => b.onclick = () => speakJapanese(analysis[Number(b.dataset.rsent)].sent));
  bindMineButtons(view);
  view.querySelectorAll('[data-reading]').forEach(b => b.onclick = () => {
    if (readingAnswered !== null) return;
    readingAnswered = Number(b.dataset.reading);
    const ok = readingAnswered === sAnsIdx;
    if (ok) {
      state.readDone = state.readDone || {};
      if (!state.readDone[readingIndex]) {
        state.readDone[readingIndex] = true;
        state.xp += 15;
        recordActivity('readings', 1, 15)
      }
      streak();
      save()
    }
    playFeedback(ok);
    renderReading();
    scheduleAutoNext(ok, '#readingNext')
  });
  if (readingAnswered !== null) $('#readingNext').onclick = () => {
    stopKaraoke();
    const nextReadingIndex = readingIndex + 1 < stories.length ? readingIndex + 1 : null;
    resetReadingDetail();
    readingIndex = nextReadingIndex;
    renderReading()
  }
}
function renderReading() {
  if (readingIndex === null) renderReadingList();
  else renderReadingDetail()
}
// Verbessertes lokales Wiederholsystem (SM-2-ähnlich mit Ease-Faktor & Fehlern) + Aktivität, Ziele, Abzeichen & Adaptivität (Stufe 5).
const reviewIntervals=[1,3,7,14,30,60];
function addDaysStr(days){const d=new Date();d.setDate(d.getDate()+days);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function scheduleReview(key,quality){
 state.reviewSchedule=state.reviewSchedule||{};
 if(typeof quality==='boolean')quality=quality?'good':'again';
 if(!['again','hard','good','easy'].includes(quality))throw new TypeError('Invalid review quality');
 const old=state.reviewSchedule[key]||{step:0,ease:2.2,interval:1,lapses:0};
 const d=today();
 if(old.last===d&&old.due>d)return false;
 let step=Number.isInteger(old.step)?old.step:0;
 let ease=Number.isFinite(old.ease)?old.ease:2.2;
 let interval=Number.isFinite(old.interval)&&old.interval>0?old.interval:(reviewIntervals[step]||1);
 let lapses=Number.isInteger(old.lapses)?old.lapses:0;
 if(quality==='again'){
  step=step>2?step-2:0;
  interval=1;
  ease=Math.max(1.3,Math.round((ease-0.2)*100)/100);
  lapses++;
 }else if(quality==='hard'){
  interval=Math.min(180,Math.max(1,Math.round(interval*1.2)));
  ease=Math.max(1.3,Math.round((ease-0.15)*100)/100);
 }else if(quality==='good'){
  step=step+1;
  interval=step===1?1:step===2?3:Math.min(180,Math.round(interval*ease));
  ease=Math.min(2.8,Math.round((ease+0.1)*100)/100);
 }else{
  step++;
  interval=step===1?3:step===2?7:Math.min(180,Math.round(interval*(ease+0.3)));
  ease=Math.min(2.8,Math.round((ease+0.15)*100)/100);
 }
 state.reviewSchedule[key]={step,due:addDaysStr(interval),ease,interval,lapses,last:d};
 return true;
}
function dueKeys(){
 const d=today(),customIds=new Set((state.customWords||[]).map(w=>w.id));
 return Object.entries(state.reviewSchedule||{})
  .filter(([k,v])=>{if(!v||v.due>d)return false;if(k.startsWith('cw->'))return customIds.has(k.slice(4));const fi=findItem(k);return !!fi&&isLevelEnabled(wordLevel(fi.unit,fi.index))})
  .sort((a,b)=>{
   const pA=(a[1].lapses||0)+(state.miss[a[0]]||0),pB=(b[1].lapses||0)+(state.miss[b[0]]||0);
   if(pB!==pA)return pB-pA;
   return String(a[1].due).localeCompare(String(b[1].due));
  })
  .map(([k])=>k);
}
function problemKeys(){
 const customIds=new Set((state.customWords||[]).map(w=>w.id));
 return Object.entries(state.reviewSchedule||{})
  .filter(([k,v])=>{if(k.startsWith('cw->'))return customIds.has(k.slice(4))&&(((v&&v.lapses)||0)>=2||((state.miss||{})[k]||0)>=2);const fi=findItem(k);return !!fi&&isLevelEnabled(wordLevel(fi.unit,fi.index))&&(((v&&v.lapses)||0)>=2||((state.miss||{})[k]||0)>=2)})
  .map(([k])=>k);
}
function reviewStats(){
 const d=today(),soon=addDaysStr(7),customIds=new Set((state.customWords||[]).map(w=>w.id)),entries=Object.entries(state.reviewSchedule||{}).filter(([k,v])=>v&&(k.startsWith('cw->')?customIds.has(k.slice(4)):findItem(k)));
 let mastered=0,learning=0,dueSoon=0;
 for(const [,v] of entries){if(v.step>=3)mastered++;else if(v.step>0)learning++;if(v.due>d&&v.due<=soon)dueSoon++}
 return{tracked:entries.length,due:dueKeys().length,mastered,learning,problems:problemKeys().length,dueSoon};
}
function pushRecentResult(ok){
 state.recentResults=Array.isArray(state.recentResults)?state.recentResults:[];
 state.recentResults.push(!!ok);
 if(state.recentResults.length>20)state.recentResults=state.recentResults.slice(-20);
}
function recordActivity(kind,count=1,xpDelta=0){
 const d=today(),w=weekNumber();
 state.dailyLog=state.dailyLog||{};
 const dl=state.dailyLog[d]||{answers:0,xp:0};
 if(kind==='answers')dl.answers=(dl.answers||0)+count;
 dl.xp=(dl.xp||0)+xpDelta;
 state.dailyLog[d]=dl;
 const keys=Object.keys(state.dailyLog).sort();
 if(keys.length>90)for(const k of keys.slice(0,keys.length-90))delete state.dailyLog[k];
 state.weekActivity=state.weekActivity||{};
 const wa=state.weekActivity[w]||{answers:0,lessons:0,dialogues:0,readings:0,writings:0,listenings:0};
 wa[kind]=(wa[kind]||0)+count;
 state.weekActivity[w]=wa;
 const qs=weeklyQuests(w);
 state.weekBonus=state.weekBonus||{};
 if(!state.weekBonus[w]&&qs.every(q=>q.done)){state.weekBonus[w]=true;state.xp+=50;dl.xp=(dl.xp||0)+50}
 if(kind==='answers'&&count>0)bumpDailyQuest('answers',count);else if(kind==='readings')bumpDailyQuest('reading',1);else if(kind==='dialogues')bumpDailyQuest('dialogue',1);
}
function todayProgress(){
 const goal=[10,20,30,50].includes(state.dailyGoal)?state.dailyGoal:20;
 const dl=(state.dailyLog||{})[today()]||{answers:0,xp:0};
 const count=dl.answers||0;
 return{count,goal,pct:Math.min(100,Math.round(100*count/goal)),done:count>=goal,xp:dl.xp||0};
}
function weeklyQuests(w){
 const wa=(state.weekActivity||{})[w]||{answers:0,lessons:0,dialogues:0,readings:0,writings:0,listenings:0};
 const list=[
  {label:L('30 Übungsantworten geben','Give 30 practice answers'),cur:wa.answers||0,target:30},
  {label:L('2 Lektionen bestehen','Pass 2 lessons'),cur:wa.lessons||0,target:2},
  {label:L('2 Dialoge oder Hörtests','2 dialogues or listening tests'),cur:(wa.dialogues||0)+(wa.listenings||0),target:2},
  {label:L('2 Lesetexte lösen','Solve 2 reading texts'),cur:wa.readings||0,target:2},
  {label:L('1 Schreibübung oder Journal','1 writing task or journal'),cur:wa.writings||0,target:1}
 ];
 return list.map(q=>({...q,done:q.cur>=q.target}));
}
function levelBreakdown(){
 const map={A1:{done:0,total:0},A2:{done:0,total:0},B1:{done:0,total:0},B2:{done:0,total:0}};
 for(const u of units){
  if(u.id==='hira'||u.id==='kata')continue;
  const doneSet=new Set(state.done[u.id]||[]);
  for(let i=0;i<u.items.length;i++){
   const lv=wordLevel(u,i);
   if(!map[lv])continue;
   map[lv].total++;
   if(doneSet.has(u.items[i][0]))map[lv].done++;
  }
 }
 return map;
}
function getBadges(){
 const learned=countDone(),rs=reviewStats(),dDone=Object.keys(state.dialogDone||{}).filter(k=>state.dialogDone[k]&&conversations[Number(k)]).length,rDone=Object.keys(state.readDone||{}).filter(k=>state.readDone[k]&&stories[Number(k)]).length,wDone=Object.keys(state.writingDone||{}).filter(k=>state.writingDone[k]).length,lDone=Object.keys(state.listenDone||{}).length,tp=todayProgress();
 const enB=(EN().badges)||[];
 const sec=EN().secretBadge||['Secrets','Hidden Easter eggs discovered'];
 const list=[
  {ico:'🌱',name:'Erster Schritt',desc:'10 Ausdrücke gelernt',ok:learned>=10},
  {ico:'📚',name:'100 Wörter',desc:'100 Ausdrücke gelernt',ok:learned>=100},
  {ico:'🌸',name:'500 Wörter',desc:'500 Ausdrücke gelernt',ok:learned>=500},
  {ico:'🏆',name:'1.000 Wörter',desc:'1.000 Ausdrücke gelernt',ok:learned>=1000},
  {ico:'🔥',name:'3-Tage-Serie',desc:'3 Lerntage am Stück',ok:Math.max(activeStreak(),state.bestStreak||0)>=3},
  {ico:'⚡',name:'7-Tage-Serie',desc:'7 Lerntage am Stück',ok:Math.max(activeStreak(),state.bestStreak||0)>=7},
  {ico:'🗣️',name:'5 Dialoge',desc:'5 Gespräche gemeistert',ok:dDone>=5},
  {ico:'📖',name:'10 Lesetexte',desc:'10 Texte richtig gelöst',ok:rDone>=10},
  {ico:'✍️',name:'3 Schreibtexte',desc:'3 Schreibaufgaben gespeichert',ok:wDone>=3},
  {ico:'🎧',name:'5 Hörtests',desc:'5 Hörverständnis-Aufgaben',ok:lDone>=5},
  {ico:'🧠',name:'50 gefestigt',desc:'50 Wörter auf SRS-Stufe ≥ 3',ok:rs.mastered>=50},
  {ico:'🎯',name:'Tagesziel',desc:'Tagesziel heute erreicht',ok:tp.done}
 ];
 if(isEn())list.forEach((b,i)=>{if(enB[i]){b.name=enB[i][0];b.desc=enB[i][1]}});
 const eeN=Object.keys(state.easterEggs||{}).length;
 if(eeN>0)list.push({ico:'🥚',name:isEn()?`${sec[0]} (${eeN}/6)`:`Geheimnisse (${eeN}/6)`,desc:isEn()?sec[1]:'Versteckte Easter Eggs entdeckt',ok:eeN>=3});
 return list;
}
function effectiveDifficulty(key){
 if(state.adaptiveDifficulty===false)return state.difficulty||'normal';
 const rec=Array.isArray(state.recentResults)?state.recentResults.slice(-8):[];
 const entry=(state.reviewSchedule||{})[key];
 if(entry&&(entry.lapses||0)>=2)return'easy';
 if(rec.length>=4){
  const rate=rec.filter(Boolean).length/rec.length;
  if(rate<0.55)return'easy';
  if(rec.length>=6&&rate>=0.85&&entry&&(entry.step||0)>=2)return'hard';
 }
 return'normal';
}
function startProblemReview(){const keys=problemKeys();if(!keys.length)return;const picked=rand(keys).slice(0,10);session={pairs:picked.map(findItem).filter(Boolean),pos:0,score:0,selected:null,review:true,mode:state.mode==='mixed'?['normal','reverse','listening'][Math.floor(Math.random()*3)]:state.mode};quiz()}

// Stufe 6 (Punkte 34–38): 4-teilige Prüfungen A1–B2 (Wortschatz, Hören, Lesen, Schreiben; B2 mit Kanji) & persönliche Verbesserungsvorschläge.
const examPlans=[
 {level:'A1',code:'A1',useKanji:false,desc:'Kana, Grundwortschatz, Hören, Lesen & Schreiben (reines Kana)',descEn:'Kana, basic vocabulary, listening, reading & writing (kana only)',writeTask:{level:'A1',prompt:'Stelle dich in mindestens drei Sätzen auf Japanisch vor (Name, Herkunft, Hobby).',promptEn:'Introduce yourself in Japanese in at least three sentences (name, origin, hobby).',minSentences:3,minChars:25,targetParticles:['は','が']}},
 {level:'A2',code:'A2',useKanji:false,desc:'Alltag, Pläne, Hören, Lesen & Schreiben (reines Kana)',descEn:'Daily life, plans, listening, reading & writing (kana only)',writeTask:{level:'A2',prompt:'Schreibe in mindestens vier Sätzen über deine letzte Woche und deine Pläne.',promptEn:'Write at least four sentences about your last week and your plans.',minSentences:4,minChars:40,targetParticles:['に','を','で']}},
 {level:'B1-Ziel',code:'B1',useKanji:false,desc:'Alltagsprobleme, Hören, Lesen & Schreiben (optional mit B1-Kanji-Hilfe)',descEn:'Everyday problems, listening, reading & writing (optional B1 kanji help)',writeTask:{level:'B1-Ziel',prompt:'Erkläre in mindestens vier Sätzen ein Problem und schlage zwei mögliche Lösungen vor.',promptEn:'Explain a problem in at least four sentences and suggest two possible solutions.',minSentences:4,minChars:55,targetParticles:['が','から']}},
 {level:'B2-Ziel',code:'B2',useKanji:true,desc:'Fachwortschatz mit Kanji, Hören, Lesen & Schreiben',descEn:'Advanced vocabulary with kanji, listening, reading & writing',writeTask:{level:'B2-Ziel',prompt:'Vergleiche in mindestens fünf Sätzen zwei Standpunkte, gib Beispiele und formuliere ein Fazit.',promptEn:'Compare two points of view in at least five sentences, give examples and draw a conclusion.',minSentences:5,minChars:80,targetParticles:['は','が','を','に']}}
];
function b2KanjiRaw(item){if(item[0]==='せいかく'&&item[1]==='Persönlichkeit')return'{性格|せいかく}';return B2_KANJI[item[0]]||''}
function b2KanjiSurface(item){const k=b2KanjiRaw(item);return k?k.replace(/\{([^|]+)\|[^}]+\}/g,'$1'):item[0]}
function b2KanjiRubyHtml(item){const k=b2KanjiRaw(item);return k?esc(k).replace(/\{([^|]+)\|([^}]+)\}/g,'<ruby>$1<rt>$2</rt></ruby>'):esc(item[0])}
const JLPT_MAP={A1:'N5',A2:'N4',B1:'N3',B2:'N2','B1-Ziel':'N3','B2-Ziel':'N2'};
function levelLabel(lv){return isEn()?String(lv||'').replace(/-Ziel$/,''):String(lv||'')}
function levelWithJlpt(lv){const j=JLPT_MAP[lv],lbl=levelLabel(lv);return j?`${lbl} (${j})`:lbl}
let exam=null,examTimerEnabled=false,examTimerId=null;
function stopExamTimer(){if(examTimerId){clearInterval(examTimerId);examTimerId=null}}
function formatMMSS(sec){const s=Math.max(0,sec);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
function finishExam(autoTimeout=false){
 const e=exam;if(!e||e.stage==='result')return;
 stopExamTimer();
 const wt=e.plan.writeTask;
 const inp=e.stage==='writing'?$('#examWriting'):null;
 const txt=(inp?inp.value:'').slice(0,10000);
 const fb=evaluateJapaneseWriting(txt,wt);
 const mcTotal=e.vocabQs.length+e.listenQs.length+e.readQs.length;
 const mcScore=e.vocabScore+e.listenScore+e.readScore;
 const pct=Math.round((mcScore/Math.max(1,mcTotal))*75+(fb.score/100)*25);
 const passed=pct>=70;
 const weakUnits=Object.entries(e.wrongUnits).sort((a,b)=>b[1]-a[1]).map(([id])=>id);
 const detail={vocab:e.vocabScore,vocabTotal:e.vocabQs.length,listen:e.listenScore,listenTotal:e.listenQs.length,read:e.readScore,readTotal:e.readQs.length,writeScore:fb.score,pct,passed,weakUnits,date:today(),timedOut:autoTimeout};
 state.examResults=state.examResults||{};state.examDetails=state.examDetails||{};
 const previousBest=Math.max(
  Number.isFinite(state.examResults[e.plan.level])?Math.max(0,Math.min(100,state.examResults[e.plan.level])):-1,
  Number.isFinite(state.examDetails[e.plan.level]?.pct)?Math.max(0,Math.min(100,state.examDetails[e.plan.level].pct)):-1
 );
 state.examResults[e.plan.level]=Math.max(previousBest,pct);
 if(pct>=previousBest)state.examDetails[e.plan.level]=detail;
 state.examWriting=state.examWriting||{};state.examWriting[e.plan.level]=txt;
 const xpGain=passed?40:15;state.xp+=xpGain;recordActivity('answers',mcTotal,xpGain);streak();save();
 e.writeScore=fb.score;e.writeFb=fb;e.detail=detail;e.stage='result';renderExam();
}
function beginExam(i){
 stopExamTimer();
 const plan=examPlans[i],pool=[];
 for(const u of units){
  if(plan.code!=='A1'&&(u.id==='hira'||u.id==='kata'))continue;
  for(let j=0;j<u.items.length;j++){
   if(wordLevel(u,j)!==plan.code)continue;
   pool.push({u,j,hasK:plan.useKanji&&!!b2KanjiRaw(u.items[j])});
  }
 }
 const preferred=plan.useKanji?pool.filter(x=>x.hasK):pool;
 const vocabQs=rand(preferred.length>=8?preferred:pool).slice(0,8);
 const listenQs=rand(listeningTasks.filter(t=>t[1]===plan.code)).slice(0,2);
 const readQs=rand(stories.filter(s=>s[0]===plan.level)).slice(0,2);
 exam={plan,index:i,stage:'vocab',pos:0,vocabQs,listenQs,readQs,vocabScore:0,listenScore:0,readScore:0,writeScore:0,writeFb:null,wrongUnits:{},selected:null,options:null,played:false,timerSec:examTimerEnabled?15*60:null};
 if(examTimerEnabled){
  examTimerId=setInterval(()=>{
   if(!exam||exam.stage==='result'){stopExamTimer();return}
   exam.timerSec=Math.max(0,exam.timerSec-1);
   const badge=$('#examTimerBadge');if(badge)badge.textContent='⏱️ '+formatMMSS(exam.timerSec);
   if(exam.timerSec<=0)finishExam(true);
  },1000);
 }
 renderExam();
}
function buildExamRecommendations(detail,level){
 if(!detail)return[];
 const code=level.startsWith('B2')?'B2':level.startsWith('B1')?'B1':level;
 const recs=[];
 if(detail.vocabTotal&&detail.vocab/detail.vocabTotal<0.75){
  const uNames=(detail.weakUnits||[]).slice(0,3).map(id=>unitTitle(units.find(u=>u.id===id)||{id,title:id}));
  recs.push({text:L(`Wortschatz ${level} festigen (${detail.vocab}/${detail.vocabTotal})${uNames.length?': besonders '+uNames.join(', '):''}.`,`Strengthen ${level} vocabulary (${detail.vocab}/${detail.vocabTotal})${uNames.length?': especially '+uNames.join(', '):''}.`),btn:L(`📚 Lernen (${code})`,`📚 Learn (${code})`),act:'learn',val:code});
 }
 if(detail.listenTotal&&detail.listen<detail.listenTotal){
  recs.push({text:L(`Hörverständnis auf ${level} ausbauen (${detail.listen}/${detail.listenTotal} richtig).`,`Improve ${level} listening (${detail.listen}/${detail.listenTotal} correct).`),btn:L(`🎧 Hörtests (${code})`,`🎧 Listening tests (${code})`),act:'listen',val:code});
 }
 if(detail.readTotal&&detail.read<detail.readTotal){
  recs.push({text:L(`Lesetraining mit Satzanalyse auf ${level} wiederholen (${detail.read}/${detail.readTotal} richtig).`,`Repeat ${level} reading practice with sentence analysis (${detail.read}/${detail.readTotal} correct).`),btn:L(`📖 Lesen (${code})`,`📖 Reading (${code})`),act:'read',val:level});
 }
 if((detail.writeScore||0)<70){
  recs.push({text:L(`Schreibausdruck auf ${level} verbessern (${detail.writeScore||0} % beim Regelcheck).`,`Improve ${level} writing (${detail.writeScore||0}% in the rule check).`),btn:L(`✍️ Schreibstudio (${code})`,`✍️ Writing Studio (${code})`),act:'write',val:level});
 }
 if(!recs.length){
  const nextLv=code==='A1'?'A2':code==='A2'?'B1':code==='B1'?'B2':'';
  if(nextLv)recs.push({text:L(`Starkes Ergebnis auf ${level} (${detail.pct} %)! Du bist bereit für das nächste Niveau.`,`Strong ${level} result (${detail.pct}%)! You are ready for the next level.`),btn:L(`🚀 ${nextLv} starten`,`🚀 Start ${nextLv}`),act:'learn',val:nextLv});
  else recs.push({text:L(`Hervorragendes B2-Ergebnis (${detail.pct} %)! Halte dein Niveau mit verteilten Wiederholungen.`,`Excellent B2 result (${detail.pct}%)! Keep your level with spaced repetition.`),btn:L('🔁 Wiederholen','🔁 Review'),act:'review',val:''});
 }
 return recs;
}
function buildGlobalRecommendations(){
 const recs=[],probs=problemKeys().length,due=dueKeys().length;
 if(probs>=3)recs.push({text:L(`Du hast ${probs} Problemwörter mit mehreren Fehlern.`,`You have ${probs} problem words with repeated mistakes.`),btn:L('🎯 Problemwörter üben','🎯 Practise problem words'),act:'problems',val:''});
 else if(due>=5)recs.push({text:L(`${due} Ausdrücke sind heute zur Wiederholung fällig.`,`${due} expressions are due for review today.`),btn:L('🔁 Jetzt wiederholen','🔁 Review now'),act:'review',val:''});
 for(const p of examPlans){
  const d=(state.examDetails||{})[p.level];
  if(d&&!d.passed){
   const sub=buildExamRecommendations(d,p.level);
   if(sub.length)recs.push(sub[0]);
  }
 }
 if(!recs.length){
  const lb=levelBreakdown();
  const target=['A1','A2','B1','B2'].find(lv=>lb[lv].total&&lb[lv].done/lb[lv].total<0.8)||'B2';
  recs.push({text:L(`Nächster Fokus: Wortschatz auf ${target} weiter ausbauen (${lb[target].done}/${lb[target].total}).`,`Next focus: keep building ${target} vocabulary (${lb[target].done}/${lb[target].total}).`),btn:L(`📚 Lernen (${target})`,`📚 Learn (${target})`),act:'learn',val:target});
 }
 return recs.slice(0,4);
}
function runRecAction(act,val){
 exam=null;
 if(act==='learn'){levelFilter=val;tab='learn';render()}
 else if(act==='listen'){tab='grammar';startListeningComp(val)}
 else if(act==='read'){readingFilter=val;tab='reading';render()}
 else if(act==='write'){writingFilter=val;tab='writing';render()}
 else if(act==='problems'){startProblemReview()}
 else if(act==='review'){startReview()}
}
function renderExams(){
 const gRecs=buildGlobalRecommendations();
 const visiblePlans=examPlans.map((p,i)=>({p,i})).filter(({p})=>isLevelEnabled(p.level));
 view.innerHTML=`${subBackBtn('more','Mehr')}<section class="card"><h2>🎯 ${L('Prüfungen','Exams')} (${activeLevelsLabel()} · JLPT N5–N2)</h2><p class="muted">${L('Vier vollständige Übungsprüfungen: 8 Wortschatzfragen, 2 Hörtests, 2 Lesetexte und 1 bewertete Schreibaufgabe. B2 prüft mit Kanji. Kein offizielles CEFR-/JLPT-Zertifikat.','Four complete mock exams: 8 vocab questions, 2 listening tests, 2 reading texts, and 1 graded writing task. B2 includes Kanji. Not an official CEFR/JLPT certificate.')}</p><label style="margin:6px 0 12px"><input id="examTimerToggle" type="checkbox" ${examTimerEnabled?'checked':''}> ⏱️ ${L('Optionaler Prüfungs-Timer (15 Minuten)','Optional exam timer (15 min)')}</label><div class="grid">${visiblePlans.map(({p,i})=>{const d=(state.examDetails||{})[p.level];const sub=d?`${d.passed?'✅':'🔁'} ${d.pct} % · ${d.vocab}/${d.vocabTotal} ${L('W','V')} · ${d.listen}/${d.listenTotal} ${L('H','L')} · ${d.read}/${d.readTotal} ${L('L','R')}`:L('Prüfung starten','Start exam');return `<button class="lesson" data-exam="${i}"><b>${esc(levelWithJlpt(p.level))}${p.useKanji?' (Kanji)':''}</b><small>${esc(L(p.desc,p.descEn))}</small><br><small><b>${esc(sub)}</b></small></button>`}).join('')}</div></section><section class="card"><h2>💡 ${L('Persönliche Verbesserungsvorschläge','Personal Recommendations')}</h2>${gRecs.map((r,i)=>`<div class="feedback" style="margin:8px 0"><p style="margin:0 0 8px">${esc(r.text)}</p><button class="btn secondary" style="min-height:38px;padding:7px 12px" data-grec="${i}">${esc(r.btn)}</button></div>`).join('')}</section>`;
 if($('#examTimerToggle'))$('#examTimerToggle').onchange=e=>{examTimerEnabled=e.target.checked};
 view.querySelectorAll('[data-exam]').forEach(b=>b.onclick=()=>beginExam(Number(b.dataset.exam)));
 view.querySelectorAll('[data-grec]').forEach(b=>b.onclick=()=>{const r=gRecs[Number(b.dataset.grec)];runRecAction(r.act,r.val)});
}
function renderExam(){
 const e=exam;if(!e)return;
 const stepTotal=e.vocabQs.length+e.listenQs.length+e.readQs.length+1;
 const timerHtml=e.timerSec!=null?`<span id="examTimerBadge" class="pill">⏱️ ${formatMMSS(e.timerSec)}</span>`:'';
 if(e.stage==='vocab'){
  if(e.pos>=e.vocabQs.length){e.stage='listen';e.pos=0;e.selected=null;e.options=null;e.played=false;renderExam();return}
  const q=e.vocabQs[e.pos],item=q.u.items[q.j],mn=wordMeaning(q.u,q.j),reverse=e.pos%2===1,showSurface=e.plan.useKanji?b2KanjiSurface(item):item[0];
  const answer=reverse?(e.plan.useKanji?showSurface:item[0]):mn;
  const pool=[...new Set(q.u.items.map((x,ix)=>reverse?(e.plan.useKanji?b2KanjiSurface(x):x[0]):wordMeaning(q.u,ix)).filter(x=>x!==answer))];
  if(!e.options)e.options=rand([answer,...rand(pool).slice(0,3)]);
  view.innerHTML=`<section class="card"><div class="row"><span class="pill">${esc(levelWithJlpt(e.plan.level))} · ${L('Teil 1/4: Wortschatz','Part 1/4: Vocab')}</span>${timerHtml}<span class="muted">${e.pos+1}/${e.vocabQs.length}</span></div>${progress(e.pos,stepTotal)}<p class="muted" style="text-align:center">${reverse?L('Wähle den passenden japanischen Ausdruck.','Choose the matching Japanese expression.'):L('Was bedeutet dieser Ausdruck?','What does this expression mean?')}</p><div class="question" lang="ja">${esc(reverse?mn:showSurface)}</div>${reverse&&e.selected===null?'':`<button id="examAudio" class="btn secondary wide">${L('🔊 Anhören','🔊 Listen')}</button>`}${!reverse&&e.plan.code==='B1'&&state.kanjiHelp?kanjiWordHelp(q.u,q.j):''}<div class="answers">${e.options.map((x,n)=>`<button class="answer ${e.selected!==null?(x===answer?'correct':x===e.selected?'wrong':''):''}" data-exam-answer="${n}" ${e.selected!==null?'disabled':''}>${esc(x)}</button>`).join('')}</div>${e.selected!==null?`<div class="feedback">${e.selected===answer?L('✅ Richtig!','✅ Correct!'):L('💡 Richtig wäre: ','💡 Correct answer: ')+esc(answer)}<br><small>${e.plan.useKanji?b2KanjiRubyHtml(item)+' · ':''}${esc(item[0])} · ${esc(wordRomaji(q.u,q.j))}</small></div><button id="examNext" class="btn wide">${L('Weiter →','Next →')}</button>`:''}<button id="examAbort" class="btn secondary wide" style="margin-top:10px">${L('← Prüfung abbrechen','← Abort exam')}</button></section>`;
  if($('#examAudio'))$('#examAudio').onclick=()=>speakJapanese(item[0]);
  $('#examAbort').onclick=()=>{stopExamTimer();exam=null;renderExams()};
  view.querySelectorAll('[data-exam-answer]').forEach(b=>b.onclick=()=>{if(e.selected!==null)return;e.selected=e.options[Number(b.dataset.examAnswer)];const ok=e.selected===answer;if(ok)e.vocabScore++;else e.wrongUnits[q.u.id]=(e.wrongUnits[q.u.id]||0)+1;playFeedback(ok);renderExam()});
  if(e.selected!==null)$('#examNext').onclick=()=>{e.pos++;e.selected=null;e.options=null;renderExam()};
  return;
 }
 if(e.stage==='listen'){
  if(e.pos>=e.listenQs.length){e.stage='read';e.pos=0;e.selected=null;e.played=false;renderExam();return}
  const t=e.listenQs[e.pos],le=listeningEn(t),lTrans=le?le[1]:t[4],lQ=le?le[2]:t[5],lOpts=le?le[3]:t[6],stepNow=e.vocabQs.length+e.pos,ok=e.selected===t[7];
  view.innerHTML=`<section class="card"><div class="row"><span class="pill">${esc(levelWithJlpt(e.plan.level))} · ${L('Teil 2/4: Hören','Part 2/4: Listening')}</span>${timerHtml}<span class="muted">${e.pos+1}/${e.listenQs.length}</span></div>${progress(stepNow,stepTotal)}<p class="muted" style="text-align:center">${L('Höre dir die Aufgabe an und wähle die richtige Antwort.','Listen to the clip and pick the right answer.')}</p><div class="row" style="gap:8px;margin:10px 0"><button id="exPlay" class="btn" style="flex:1">${L('🔊 Anhören','🔊 Listen')}</button><button id="exSlow" class="btn secondary" style="flex:1">${L('🐢 Langsam','🐢 Slow')}</button></div><h3 style="margin-top:14px">${esc(lQ)}</h3><div class="answers">${lOpts.map((opt,n)=>`<button class="answer ${e.selected!==null?(n===t[7]?'correct':n===e.selected?'wrong':''):''}" data-ex-l="${n}" ${e.selected!==null?'disabled':''}>${esc(opt)}</button>`).join('')}</div>${e.selected!==null?`<div class="feedback">${ok?L('✅ Richtig!','✅ Correct!'):L('💡 Richtig wäre: ','💡 Correct answer: ')+esc(lOpts[t[7]])}<br><small lang="ja">${esc(t[3])}</small><br><small>${esc(lTrans)}</small></div>${e.plan.useKanji?kanjiHelp(t[3],'B2-Ziel'):''}<button id="examNext" class="btn wide">${L('Weiter →','Next →')}</button>`:''}<button id="examAbort" class="btn secondary wide" style="margin-top:10px">${L('← Prüfung abbrechen','← Abort exam')}</button></section>`;
  $('#exPlay').onclick=()=>{speakJapanese(t[3]);e.played=true};
  $('#exSlow').onclick=()=>{speakJapanese(t[3],0.7);e.played=true};
  $('#examAbort').onclick=()=>{stopExamTimer();exam=null;renderExams()};
  view.querySelectorAll('[data-ex-l]').forEach(b=>b.onclick=()=>{if(e.selected!==null)return;e.selected=Number(b.dataset.exL);const hit=e.selected===t[7];if(hit)e.listenScore++;playFeedback(hit);renderExam()});
  if(e.selected!==null)$('#examNext').onclick=()=>{e.pos++;e.selected=null;e.played=false;renderExam()};
  return;
 }
 if(e.stage==='read'){
  if(e.pos>=e.readQs.length){e.stage='writing';e.selected=null;renderExam();return}
  const s=e.readQs[e.pos],sIdx=stories.indexOf(s),se=sIdx>=0?storyEn(sIdx):null,sQ=se?se[0]:s[3],sOpts=se?se[1]:s[4],sAnsIdx=s[4].indexOf(s[5]),sAns=sOpts[sAnsIdx]!==undefined?sOpts[sAnsIdx]:s[5],stepNow=e.vocabQs.length+e.listenQs.length+e.pos,ok=e.selected===sAns;
  view.innerHTML=`<section class="card"><div class="row"><span class="pill">${esc(levelWithJlpt(e.plan.level))} · ${L('Teil 3/4: Lesen','Part 3/4: Reading')}</span>${timerHtml}<span class="muted">${e.pos+1}/${e.readQs.length}</span></div>${progress(stepNow,stepTotal)}<h3 style="margin-top:10px">${esc(s[1])}</h3><div class="feedback" lang="ja" style="font-size:19px;line-height:1.9">${esc(s[2])}</div>${e.plan.useKanji?kanjiHelp(s[2],'B2-Ziel'):e.plan.code==='B1'?kanjiHelp(s[2],'B1-Ziel'):''}<h3>${esc(sQ)}</h3><div class="answers">${sOpts.map((opt,n)=>`<button class="answer ${e.selected!==null?(opt===sAns?'correct':opt===e.selected?'wrong':''):''}" data-ex-r="${n}" ${e.selected!==null?'disabled':''}>${esc(opt)}</button>`).join('')}</div>${e.selected!==null?`<div class="feedback">${ok?L('✅ Richtig!','✅ Correct!'):L('💡 Richtig wäre: ','💡 Correct answer: ')+esc(sAns)}</div><button id="examNext" class="btn wide">${L('Weiter →','Next →')}</button>`:''}<button id="examAbort" class="btn secondary wide" style="margin-top:10px">${L('← Prüfung abbrechen','← Abort exam')}</button></section>`;
  $('#examAbort').onclick=()=>{stopExamTimer();exam=null;renderExams()};
  view.querySelectorAll('[data-ex-r]').forEach(b=>b.onclick=()=>{if(e.selected!==null)return;e.selected=sOpts[Number(b.dataset.exR)];const hit=e.selected===sAns;if(hit)e.readScore++;playFeedback(hit);renderExam()});
  if(e.selected!==null)$('#examNext').onclick=()=>{e.pos++;e.selected=null;renderExam()};
  return;
 }
 if(e.stage==='writing'){
  const wt=e.plan.writeTask;
  view.innerHTML=`<section class="card"><div class="row"><span class="pill">${esc(levelWithJlpt(e.plan.level))} · ${L('Teil 4/4: Schreiben','Part 4/4: Writing')}</span>${timerHtml}<span class="muted">${L('mind.','min.')} ${wt.minSentences} ${L('Sätze','sentences')} · ${wt.minChars} ${L('Zeichen','chars')}</span></div>${progress(stepTotal-1,stepTotal)}<h2 style="margin-top:10px">✍️ ${L('Freies Schreiben','Free Writing')}</h2><p>${esc(L(wt.prompt,wt.promptEn))}</p><textarea id="examWriting" rows="8" style="width:100%;padding:14px;border:1px solid var(--border);border-radius:14px;background:var(--surface);color:inherit;resize:vertical" placeholder="にほんごで かいてください">${esc((state.examWriting||{})[e.plan.level]||'')}</textarea><p class="muted" style="font-size:12px">${L('Auswertung über lokales, regelbasiertes Schreibfeedback (25 % der Gesamtnote).','Scored by local rule-based feedback (25% of total grade).')}</p><button id="examFinish" class="btn wide">${L('Prüfung abschließen & auswerten','Finish & score exam')}</button><button id="examAbort" class="btn secondary wide" style="margin-top:10px">${L('← Prüfung abbrechen','← Abort exam')}</button></section>`;
  $('#examAbort').onclick=()=>{stopExamTimer();exam=null;renderExams()};
  $('#examFinish').onclick=()=>finishExam(false);
  return;
 }
 const d=e.detail||{vocab:e.vocabScore,vocabTotal:e.vocabQs.length,listen:e.listenScore,listenTotal:e.listenQs.length,read:e.readScore,readTotal:e.readQs.length,writeScore:e.writeScore,pct:0,passed:false,weakUnits:[]};
 const recs=buildExamRecommendations(d,e.plan.level);
 if(d.pct>=90&&!e._eeFired){e._eeFired=true;triggerConfetti('gold')}
 view.innerHTML=`<section class="card hero" style="text-align:center"><span class="pill">🏁 ${esc(levelWithJlpt(e.plan.level))}-${L('Prüfung','Exam')}${d.timedOut?L(' · Zeit abgelaufen',' · Time up'):''}</span><div class="question">${d.pct} %</div><h2>${d.passed?L('🎉 Bestanden!','🎉 Passed!'):L('💪 Fast geschafft!','💪 Almost there!')}</h2><div class="grid" style="margin:12px 0"><div class="stat"><strong>${d.vocab}/${d.vocabTotal}</strong><small>${L('Wortschatz','Vocab')}</small></div><div class="stat"><strong>${d.listen}/${d.listenTotal}</strong><small>${L('Hören','Listening')}</small></div><div class="stat"><strong>${d.read}/${d.readTotal}</strong><small>${L('Lesen','Reading')}</small></div><div class="stat"><strong>${d.writeScore} %</strong><small>${L('Schreiben','Writing')}</small></div></div><p class="muted" style="font-size:12px">${L('Bestanden ab 70 % (75 % Auswahlteile + 25 % regelbasiertes Schreiben). Kein offizielles CEFR-/JLPT-Zertifikat.','Pass at 70% (75% multiple choice + 25% rule-based writing). Not an official CEFR/JLPT certificate.')}</p></section>${renderWritingFeedbackHtml(e.writeFb)}<section class="card"><h2>💡 ${L('Persönliche Verbesserungsvorschläge','Personal Recommendations')}</h2>${recs.map((r,i)=>`<div class="feedback" style="margin:8px 0"><p style="margin:0 0 8px">${esc(r.text)}</p><button class="btn secondary" style="min-height:38px;padding:7px 12px" data-erec="${i}">${esc(r.btn)}</button></div>`).join('')}<button id="examExit" class="btn wide" style="margin-top:10px">${L('Zur Prüfungsübersicht','Back to exams')}</button></section>`;
 view.querySelectorAll('[data-erec]').forEach(b=>b.onclick=()=>{const r=recs[Number(b.dataset.erec)];runRecAction(r.act,r.val)});
 $('#examExit').onclick=()=>{stopExamTimer();exam=null;renderExams()};
}

// Erweiterte thematische Wortschatzlektionen. Format: Japanisch | Deutsch | Romaji.
const vocabularyPacks=[
['nature','🌿','Natur & Wetter',`たいよう|Sonne|taiyou;つき|Mond|tsuki;ほし|Stern|hoshi;くも|Wolke|kumo;そよかぜ|leichter Wind|soyokaze;たいふう|Taifun|taifuu;かみなり|Donner|kaminari;いなずま|Blitz|inazuma;にじ|Regenbogen|niji;きせつ|Jahreszeit|kisetsu;はる|Frühling|haru;なつ|Sommer|natsu;あき|Herbst|aki;ふゆ|Winter|fuyu;あたたかい|warm|atatakai;すずしい|kühl und angenehm|suzushii;むしあつい|schwül|mushiatsui;こおり|Eis|koori;みずうみ|See|mizuumi;しま|Insel|shima;もり|Wald|mori;くさ|Gras|kusa;いし|Stein|ishi;すな|Sand|suna;どうぶつ|Tier|doubutsu;とり|Vogel|tori;うま|Pferd|uma;うし|Kuh|ushi;ぶた|Schwein|buta;うさぎ|Kaninchen|usagi`],
['home','🛋️','Zuhause & Möbel',`だいどころ|Küche|daidokoro;おふろ|Badewanne / Bad|ofuro;げんかん|Eingangsbereich|genkan;にわ|Garten|niwa;まど|Fenster|mado;とびら|Tür|tobira;かぎ|Schlüssel|kagi;かべ|Wand|kabe;ゆか|Fußboden|yuka;てんじょう|Decke (Raum)|tenjou;つくえ|Schreibtisch / Tisch|tsukue;いす|Stuhl|isu;べっど|Bett|beddo;ふとん|Futon|futon;まくら|Kissen|makura;もうふ|Decke (Bett)|moufu;たな|Regal|tana;ひきだし|Schublade|hikidashi;れいぞうこ|Kühlschrank|reizouko;せんたくき|Waschmaschine|sentakuki;でんき|Strom / Licht|denki;でんとう|Lampe|dentou;かがみ|Spiegel|kagami;さら|Teller|sara;こっぷ|Trinkglas / Becher|koppu;はし|Essstäbchen|hashi;すぷーん|Löffel|supuun;ふぉーく|Gabel|fooku;なべ|Topf|nabe;ほうちょう|Küchenmesser|houchou`],
['body','🩺','Körper & Gesundheit',`かお|Gesicht|kao;はな|Nase|hana;くち|Mund|kuchi;は|Zahn|ha;した|Zunge|shita;くび|Hals|kubi;かた|Schulter|kata;うで|Arm|ude;ゆび|Finger|yubi;せなか|Rücken|senaka;むね|Brust|mune;ひざ|Knie|hiza;こころ|Herz / Gemüt|kokoro;びょうき|Krankheit|byouki;けが|Verletzung|kega;いたい|schmerzhaft|itai;かゆい|juckend|kayui;ねつ|Fieber|netsu;せき|Husten|seki;かぜをひく|sich erkälten|kaze o hiku;つかれる|müde werden|tsukareru;げんき|gesund / munter|genki;けんこう|Gesundheit|kenkou;いしゃ|Arzt / Ärztin|isha;かんごし|Pflegefachkraft|kangoshi;しんさつ|Untersuchung|shinsatsu;ちりょう|Behandlung|chiryou;くすりや|Apotheke|kusuriya;きゅうきゅうしゃ|Krankenwagen|kyuukyuusha;ねむい|schläfrig|nemui`],
['feelings','💭','Gefühle & Eigenschaften',`うれしい|froh|ureshii;かなしい|traurig|kanashii;さびしい|einsam|sabishii;こわい|beängstigend|kowai;はずかしい|peinlich / verlegen|hazukashii;おこる|wütend werden|okoru;わらう|lachen|warau;なく|weinen|naku;おどろく|überrascht sein|odoroku;あんしん|Erleichterung / Sicherheit|anshin;しんぱい|Sorge|shinpai;きんちょう|Nervosität|kinchou;しあわせ|Glück|shiawase;ふあん|Unsicherheit / Angst|fuan;たいくつ|Langeweile|taikutsu;たのしみ|Vorfreude|tanoshimi;やさしい|freundlich / sanft|yasashii;きびしい|streng|kibishii;まじめ|ernsthaft / fleißig|majime;しんせつ|hilfsbereit|shinsetsu;げんきな|munter / energiegeladen|genki na;しずか|ruhig|shizuka;にぎやか|lebhaft / belebt|nigiyaka;べんり|praktisch|benri;ふべん|unpraktisch|fuben;ひつよう|notwendig|hitsuyou;たいせつ|wichtig|taisetsu;ふしぎ|seltsam / geheimnisvoll|fushigi;すばらしい|wunderbar|subarashii;ざんねん|schade / bedauerlich|zannen`],
['society','🏙️','Stadt & Gesellschaft',`しゃかい|Gesellschaft|shakai;せいふ|Regierung|seifu;しみん|Bürger/in|shimin;じんこう|Bevölkerung|jinkou;ぶんか|Kultur|bunka;れきし|Geschichte|rekishi;でんとう|Tradition|dentou;まつり|Fest|matsuri;ぎょうじ|Veranstaltung / Brauch|gyouji;しゅうかん|Gewohnheit / Brauch|shuukan;きそく|Regel|kisoku;ほうりつ|Gesetz|houritsu;けんり|Recht / Anspruch|kenri;せきにん|Verantwortung|sekinin;じゆう|Freiheit|jiyuu;びょうどう|Gleichheit|byoudou;あんぜん|Sicherheit|anzen;きけん|Gefahr|kiken;じけん|Vorfall|jiken;じこ|Unfall|jiko;こうつう|Verkehr|koutsuu;こうえん|Park|kouen;としょかん|Bibliothek|toshokan;はくぶつかん|Museum|hakubutsukan;びじゅつかん|Kunstmuseum|bijutsukan;ゆうびんきょく|Postamt|yuubinkyoku;ぎんこう|Bank|ginkou;けいさつ|Polizei|keisatsu;しょうぼうしょ|Feuerwache|shoubousho;こうじょう|Fabrik|koujou`],
['work','💼','Beruf & Lernen',`かいしゃ|Firma|kaisha;しゃいん|Angestellte/r|shain;じょうし|Vorgesetzte/r|joushi;どうりょう|Kollege / Kollegin|douryou;かいぎ|Besprechung|kaigi;よてい|Plan / Termin|yotei;しめきり|Frist|shimekiri;しりょう|Unterlagen|shiryou;ほうこく|Bericht|houkoku;れんらく|Kontakt / Mitteilung|renraku;そうだん|Beratung / Rücksprache|soudan;しつもん|Frage|shitsumon;こたえ|Antwort|kotae;せつめい|Erklärung|setsumei;いけん|Meinung|iken;りゆう|Grund|riyuu;もくてき|Zweck / Ziel|mokuteki;けっか|Ergebnis|kekka;せいこう|Erfolg|seikou;しっぱい|Misserfolg|shippai;けいけん|Erfahrung|keiken;ぎじゅつ|Technik / Fähigkeit|gijutsu;ちしき|Wissen|chishiki;れんしゅう|Übung|renshuu;しけん|Prüfung|shiken;しゅくだい|Hausaufgaben|shukudai;じゅぎょう|Unterricht|jugyou;きょうかしょ|Lehrbuch|kyoukasho;じしょ|Wörterbuch|jisho;そつぎょう|Abschluss (Schule)|sotsugyou`],
['media','📱','Medien & Technik',`ぱそこん|Computer|pasokon;すまほ|Smartphone|sumaho;がめん|Bildschirm|gamen;きーぼーど|Tastatur|kiiboodo;まうす|Computermaus|mausu;あぷり|App|apuri;ねっと|Internet (umgangssprachlich)|netto;さいと|Website|saito;めーる|E-Mail|meeru;めっせーじ|Nachricht|messeeji;ぱすわーど|Passwort|pasuwaado;せってい|Einstellung|settei;こうしん|Aktualisierung|koushin;けんさく|Suche|kensaku;じょうほう|Information|jouhou;にゅーす|Nachrichten (News)|nyuusu;きじ|Artikel|kiji;しんぶん|Zeitung|shinbun;ざっし|Zeitschrift|zasshi;ほうそう|Sendung|housou;どうが|Video|douga;おと|Ton / Geräusch|oto;こえ|Stimme|koe;ろくおん|Tonaufnahme|rokuon;しゃしんをとる|fotografieren|shashin o toru;おくる|senden|okuru;うけとる|empfangen|uketoru;ほぞん|Speichern|hozon;さくじょ|Löschen|sakujo;つながる|verbunden sein|tsunagaru`],
['thinking','🧠','Denken & Diskussion',`かんがえる|nachdenken|kangaeru;おもう|denken / meinen|omou;しんじる|glauben|shinjiru;うたがう|anzweifeln|utagau;えらぶ|auswählen|erabu;きめる|entscheiden|kimeru;くらべる|vergleichen|kuraberu;たしかめる|überprüfen|tashikameru;しらべる|recherchieren|shiraberu;みとめる|anerkennen|mitomeru;ことわる|ablehnen|kotowaru;さんせい|Zustimmung|sansei;はんたい|Widerspruch|hantai;ぎろん|Diskussion|giron;もんだい|Problem|mondai;かいけつ|Lösung|kaiketsu;げんいん|Ursache|gen'in;えいきょう|Einfluss / Auswirkung|eikyou;へんか|Veränderung|henka;ちがい|Unterschied|chigai;きょうつう|Gemeinsamkeit|kyoutsuu;りてん|Vorteil|riten;けってん|Nachteil|ketten;かのう|möglich|kanou;ふかのう|unmöglich|fukanou;たぶん|wahrscheinlich|tabun;もちろん|natürlich|mochiron;たしかに|in der Tat|tashika ni;つまり|das heißt / kurz gesagt|tsumari;たとえば|zum Beispiel|tatoeba`],
['relationships','🤝','Beziehungen & Kommunikation',`しりあい|Bekannte/r|shiriai;なかま|Gefährte / Teammitglied|nakama;こいびと|Partner/in (romantisch)|koibito;ふうふ|Ehepaar|fuufu;おっと|Ehemann (eigener)|otto;つま|Ehefrau (eigene)|tsuma;おや|Elternteil|oya;りょうしん|Eltern|ryoushin;そふ|Großvater (eigener)|sofu;そぼ|Großmutter (eigene)|sobo;まご|Enkelkind|mago;おきゃくさん|Gast / Kundschaft|okyakusan;あいて|Gegenüber / Partner|aite;やくそく|Versprechen / Verabredung|yakusoku;しょうたい|Einladung|shoutai;あいさつ|Gruß|aisatsu;かんしゃ|Dankbarkeit|kansha;あやまる|sich entschuldigen|ayamaru;たすける|helfen|tasukeru;ささえる|unterstützen|sasaeru;まもる|beschützen|mamoru;ほめる|loben|homeru;しかる|schimpfen / tadeln|shikaru;なかよし|gute Freunde|nakayoshi;けんか|Streit|kenka;なかなおり|Versöhnung|nakanaori;きもち|Gefühl|kimochi;きょうみ|Interesse|kyoumi;しんらい|Vertrauen|shinrai;そんけい|Respekt|sonkei`],
['abstract','🧭','Abstrakte Begriffe',`みらい|Zukunft|mirai;かこ|Vergangenheit|kako;げんざい|Gegenwart|genzai;じだい|Epoche / Zeitalter|jidai;せかい|Welt|sekai;へいわ|Frieden|heiwa;せんそう|Krieg|sensou;かんきょう|Umwelt|kankyou;しぜん|Natur|shizen;しげん|Ressourcen|shigen;えねるぎー|Energie|enerugii;むだ|Verschwendung|muda;せつやく|Sparen / Einsparung|setsuyaku;しょうひ|Verbrauch|shouhi;せいさん|Produktion|seisan;けいざい|Wirtschaft|keizai;かがく|Wissenschaft|kagaku;けんきゅう|Forschung|kenkyuu;はっけん|Entdeckung|hakken;はつめい|Erfindung|hatsumei;はってん|Entwicklung / Fortschritt|hatten;きょうりょく|Zusammenarbeit|kyouryoku;どりょく|Anstrengung|doryoku;ちょうせん|Herausforderung|chousen;きぼう|Hoffnung|kibou;ゆめ|Traum|yume;げんじつ|Realität|genjitsu;りそう|Ideal|risou;かち|Wert|kachi;いみ|Bedeutung|imi`]
];
for(const [id,icon,title,raw] of vocabularyPacks){const items=raw.split(';').map(row=>row.split('|'));units.push({id,icon,title,desc:'Thematische Vokabeln',items})}

// Interaktive Gesprächssimulationen. Jede Szene enthält drei Gesprächsschritte.
const conversations=[
['A1','Im Café',[
['いらっしゃいませ。なにに しますか。','Willkommen! Was darf es sein?',['おちゃを ください。','いえに かえります。','あしたは あめです。'],0,'Einen Tee, bitte.'],
['あたたかい おちゃですか。つめたい おちゃですか。','Warmer oder kalter Tee?',['つめたい おちゃを おねがいします。','でんしゃに のります。','ほんを よみます。'],0,'Kalten Tee, bitte.'],
['ほかに なにか ありますか。','Noch etwas?',['いいえ、だいじょうぶです。','きのうは げつようびです。','わたしは ねこです。'],0,'Nein, danke.']]],
['A1','Kennenlernen',[
['はじめまして。おなまえは なんですか。','Freut mich! Wie heißt du?',['わたしは まりです。','みずを のみます。','ここは えきです。'],0,'Ich heiße Mari.'],
['どこから きましたか。','Woher kommst du?',['どいつから きました。','あおい くるまです。','いぬが います。'],0,'Ich komme aus Deutschland.'],
['よろしく おねがいします。','Ich freue mich auf unsere Bekanntschaft.',['こちらこそ、よろしく おねがいします。','いいえ、たべません。','みぎに まがります。'],0,'Ganz meinerseits.']]],
['A1','Nach dem Weg fragen',[
['すみません。えきは どこですか。','Entschuldigung, wo ist der Bahnhof?',['まっすぐ いってください。','おいしいです。','ねこが すきです。'],0,'Gehen Sie geradeaus.'],
['ここから とおいですか。','Ist es weit von hier?',['いいえ、ちかいです。','わたしは がくせいです。','きのう たべました。'],0,'Nein, es ist nah.'],
['ありがとうございます。','Vielen Dank.',['どういたしまして。','じゅうにがつです。','あした いきますか。'],0,'Gern geschehen.']]],
['A2','Hotelreservierung',[
['ごよやくは ありますか。','Haben Sie eine Reservierung?',['はい、よやくしました。','きょうは さむいです。','これは りんごです。'],0,'Ja, ich habe reserviert.'],
['おなまえを おねがいします。','Ihren Namen, bitte.',['たなかです。','にほんごを よみます。','あさごはんを たべます。'],0,'Tanaka.'],
['こちらが おへやの かぎです。','Hier ist Ihr Zimmerschlüssel.',['ありがとうございます。','みぎに まがってください。','いくらですか。'],0,'Vielen Dank.']]],
['A2','Beim Arzt',[
['どうしましたか。','Was fehlt Ihnen?',['あたまが いたいです。','この ほんは あかいです。','えいがが すきです。'],0,'Ich habe Kopfschmerzen.'],
['いつから いたいですか。','Seit wann haben Sie Schmerzen?',['きのうからです。','あした いきます。','みずを ください。'],0,'Seit gestern.'],
['ゆっくり やすんでください。','Bitte ruhen Sie sich aus.',['はい、そうします。','でんしゃは どこですか。','それは いぬです。'],0,'Ja, das mache ich.']]],
['A2','Einladung',[
['どようびに いっしょに えいがを みませんか。','Wollen wir am Samstag einen Film ansehen?',['いいですね。','みぎです。','あめが ふります。'],0,'Gute Idee!'],
['なんじが いいですか。','Welche Uhrzeit passt?',['さんじは どうですか。','みずが すきです。','ほんが あります。'],0,'Wie wäre es mit drei Uhr?'],
['じゃあ、さんじに あいましょう。','Dann treffen wir uns um drei.',['たのしみに しています。','きのうは たべました。','これは いくらですか。'],0,'Ich freue mich darauf.']]],
['B1-Ziel','Problem bei der Arbeit',[
['この しごとは いつまでに できますか。','Bis wann kannst du diese Arbeit erledigen?',['あしたまでに できると おもいます。','おちゃを ください。','きょうは いい てんきです。'],0,'Ich denke, bis morgen.'],
['なにか もんだいが ありますか。','Gibt es irgendwelche Probleme?',['じかんが たりないかもしれません。','ここに ねこが います。','あさごはんを たべます。'],0,'Vielleicht reicht die Zeit nicht.'],
['どうしたら いいと おもいますか。','Was sollten wir deiner Meinung nach tun?',['まず ゆうせんじゅんいを きめましょう。','あしたは にちようびです。','みぎに まがります。'],0,'Lass uns zuerst Prioritäten setzen.']]],
['B1-Ziel','Eine Meinung äußern',[
['いえで はたらくことを どう おもいますか。','Was hältst du von der Arbeit zu Hause?',['じかんを せつやくできると おもいます。','おかねを ください。','ここは としょかんです。'],0,'Ich denke, man spart Zeit.'],
['でも、もんだいも ありますよね。','Aber es gibt auch Probleme, oder?',['はい、ひとと はなす きかいが へります。','はい、ねこが います。','はい、あめです。'],0,'Ja, man spricht seltener mit anderen.'],
['どうすれば いいでしょうか。','Was könnte man dagegen tun?',['ときどき みんなで あうと いいでしょう。','りんごを たべましょう。','えきに いきましょう。'],0,'Man könnte sich gelegentlich treffen.']]],
['B1-Ziel','Reiseproblem lösen',[
['でんしゃが おくれています。','Der Zug hat Verspätung.',['ほかの いきかたを しらべましょう。','おちゃが すきです。','きょうは げつようびです。'],0,'Lass uns eine andere Route suchen.'],
['ばすも ありません。','Es gibt auch keinen Bus.',['たくしーを つかうのは どうですか。','ほんを よみます。','にほんごは むずかしいです。'],0,'Wie wäre es mit einem Taxi?'],
['それは たかすぎるかもしれません。','Das könnte zu teuer sein.',['では、すこし まちましょう。','あかい りんごです。','わたしは がくせいです。'],0,'Dann warten wir etwas.']]],
['B2-Ziel','Vor- und Nachteile',[
['あたらしい ぎじゅつは せいかつを よくすると おもいますか。','Verbessert neue Technologie das Leben?',['べんりに なる いっぽうで、もんだいも あります。','きのう えいがを みました。','おちゃを のみます。'],0,'Sie bringt Vorteile, aber auch Probleme.'],
['どんな もんだいが ありますか。','Welche Probleme gibt es?',['じょうほうの あんぜんを かんがえる ひつようが あります。','ねこは かわいいです。','えきは みぎです。'],0,'Man muss über Datensicherheit nachdenken.'],
['では、どう つかうべきでしょうか。','Wie sollte man sie also nutzen?',['りてんと けってんを くらべて きめるべきです。','あさごはんを たべます。','にほんごを べんきょうします。'],0,'Man sollte Vor- und Nachteile abwägen.']]],
['B2-Ziel','Umwelt und Verantwortung',[
['かんきょうの ために なにが できるでしょうか。','Was können wir für die Umwelt tun?',['まず むだを へらすことが たいせつです。','みずを ください。','きょうは さむいです。'],0,'Zuerst sollte man Verschwendung reduzieren.'],
['ひとりの こうどうに いみが ありますか。','Bringt das Verhalten Einzelner etwas?',['ちいさな こうどうでも、つづければ いみが あります。','ねこが すきです。','えきは どこですか。'],0,'Auch kleine Schritte können etwas bewirken.'],
['ほかに どんな ほうほうが ありますか。','Welche weiteren Möglichkeiten gibt es?',['ものを ながく つかうことも ひとつの ほうほうです。','あしたは かようびです。','この ほんは おもしろいです。'],0,'Dinge länger zu nutzen ist eine Möglichkeit.']]],
['B2-Ziel','Bildung und Lernen',[
['がいこくごを まなぶ いみは なんでしょうか。','Welchen Sinn hat das Fremdsprachenlernen?',['ほかの ぶんかを りかいする きっかけに なります。','あさごはんを たべます。','えきに いきます。'],0,'Es hilft, andere Kulturen zu verstehen.'],
['ことばだけ おぼえれば じゅうぶんですか。','Reicht es, nur Wörter zu lernen?',['いいえ、つかう ばめんも しる ひつようが あります。','はい、みずが あります。','はい、ねこが います。'],0,'Nein, man muss auch den Kontext kennen.'],
['どうやって れんしゅうすれば いいですか。','Wie sollte man üben?',['よんだり、きいたり、はなしたり すると いいです。','りんごを かいます。','くるまで いきます。'],0,'Lesen, Hören und Sprechen sind sinnvoll.']]]
];
// Stufe 3 (Punkte 19 & 20): Erweiterung auf 108 Dialoge; Indizes 0–11 bleiben unverändert.
conversations.push(
['A1','In der Bäckerei',[
['いらっしゃいませ。どの ぱんに しますか。','Willkommen! Welches Brot darf es sein?',['この あんぱんを ひとつ ください。','いま ごじです。','えきは あそこです。'],0,'Bitte einmal dieses Anpan.'],
['ふくろは いりますか。','Brauchen Sie eine Tüte?',['はい、おねがいします。','いぬは かわいいです。','きのうは あめでした。'],0,'Ja, bitte.'],
['ぜんぶで にひゃくえんです。','Das macht zusammen 200 Yen.',['はい、どうぞ。ありがとうございます。','こんにちは、はじめまして。','わたしは せんせいです。'],0,'Hier bitte. Vielen Dank.']]],
['A1','Im Supermarkt',[
['りんごは どこですか。','Wo sind die Äpfel?',['あちらの みぎです。','おやすみなさい。','やまは たかいです。'],0,'Dort drüben rechts.'],
['この みかんは あまいですか。','Sind diese Mandarinen süß?',['はい、とても あまいです。','でんわは くろいです。','じゅうがつです。'],0,'Ja, sie sind sehr süß.'],
['いくつ かいますか。','Wie viele kaufen Sie?',['みっつ ください。','とけいが すきです。','がっこうへ いきます。'],0,'Drei Stück, bitte.']]],
['A1','Fahrkarte kaufen',[
['どこまで いきますか。','Bis wohin fahren Sie?',['しんじゅくまで おねがいします。','おちゃを のみます。','きょうは あついです。'],0,'Bis Shinjuku, bitte.'],
['かたみちですか、おうふくですか。','Einfache Fahrt oder Hin- und Rückfahrt?',['かたみちで おねがいします。','しろい くつです。','ははは いしゃです。'],0,'Einfache Fahrt, bitte.'],
['きっぷは こちらです。','Hier ist Ihre Fahrkarte.',['ありがとうございます。','いいえ、ちがいます。','さむくないです。'],0,'Vielen Dank.']]],
['A1','Über das Wetter sprechen',[
['きょうは いい てんきですね。','Heute ist schönes Wetter, oder?',['はい、そらが あおいですね。','これは わたしの ほんです。','おなかが すきました。'],0,'Ja, der Himmel ist blau.'],
['あしたも はれますか。','Wird es morgen auch sonnig?',['いいえ、あしたは あめです。','ねこが にひき います。','にほんごを べんきょうします。'],0,'Nein, morgen regnet es.'],
['かさを もったほうが いいですね。','Man sollte besser einen Regenschirm mitnehmen.',['はい、そうします。','さんじに たべます。','ここが へやです。'],0,'Ja, das mache ich.']]],
['A1','Über Hobbys sprechen',[
['しゅみは なんですか。','Was ist dein Hobby?',['おんがくを きくことです。','ここは びょういんです。','きょうは かようびです。'],0,'Musik hören.'],
['どんな おんがくが すきですか。','Welche Musik magst du?',['しずかな おんがくが すきです。','おおきい いえです。','あした かえります。'],0,'Ich mag ruhige Musik.'],
['よく しゃしんも とりますか。','Machst du oft auch Fotos?',['はい、しゅうまつに とります。','いいえ、りんごです。','でんしゃは はやいです。'],0,'Ja, am Wochenende.']]],
['A1','Nach der Uhrzeit fragen',[
['すみません、いま なんじですか。','Entschuldigung, wie spät ist es jetzt?',['ごぜん くじです。','ちいさい いぬです。','あたらしい かばんです。'],0,'Es ist neun Uhr morgens.'],
['じゅぎょうは なんじからですか。','Ab wie viel Uhr beginnt der Unterricht?',['くじはんからです。','あしたは やすみです。','みぎへ いってください。'],0,'Ab halb zehn.'],
['まだ じかんが ありますね。','Wir haben also noch Zeit.',['はい、ゆっくり いきましょう。','いいえ、みせです。','ごはんを たべます。'],0,'Ja, gehen wir ganz ruhig los.']]],
['A1','Telefonnummer austauschen',[
['でんわばんごうを おしえてください。','Bitte gib mir deine Telefonnummer.',['はい、ぜろきゅうぜろの…です。','ここは こうえんです。','さかなが おいしいです。'],0,'Ja, sie lautet 090-…'],
['もういちど おねがいします。','Noch einmal, bitte.',['ゆっくり いいますね。','きょうは さむいです。','あおい くるまです。'],0,'Ich sage es langsam.'],
['わかりました。ありがとう。','Verstanden. Danke!',['あとで れんらくしますね。','にほんは とういです。','おやすみなさい。'],0,'Ich melde mich später.']]],
['A1','Familie vorstellen',[
['かぞくは なんにんですか。','Wie viele Personen seid ihr in der Familie?',['よにんです。ちちと ははと あにが います。','さんじです。','にじゅうえん です。'],0,'Vier Personen: Vater, Mutter, älterer Bruder und ich.'],
['おにいさんは おいくつですか。','Wie alt ist dein älterer Bruder?',['にじゅうごさいです。','おおきい やまです。','ぎゅうにゅうを のみます。'],0,'Er ist 25 Jahre alt.'],
['みんなで なにを しますか。','Was macht ihr zusammen?',['しゅうまつに ごはんを たべます。','ここには ありません。','みどりの かさです。'],0,'Am Wochenende essen wir zusammen.']]],
['A1','In der Schule',[
['おはよう。しゅくだいは しましたか。','Guten Morgen. Hast du die Hausaufgaben gemacht?',['はい、きのうの よるに しました。','いいえ、とけいです。','ここは まちです。'],0,'Ja, gestern Abend.'],
['むずかしかったですか。','Waren sie schwierig?',['すこし むずかしかったです。','あかい はなです。','ねこが ねています。'],0,'Sie waren ein bisschen schwierig.'],
['あとで いっしょに みましょうか。','Wollen wir sie später zusammen ansehen?',['はい、おねがいします。','いえへ かえりました。','おちゃは あついです。'],0,'Ja, bitte.']]],
['A1','In der Bibliothek',[
['にほんごの ほんは どこに ありますか。','Wo gibt es japanische Bücher?',['にかいの ひだりに あります。','あしたは どようびです。','やさいが やすいです。'],0,'Im zweiten Stock links.'],
['この ほんを かりても いいですか。','Darf ich dieses Buch ausleihen?',['はい、にかいまで どうぞ。','いいえ、あめが ふります。','それは くつです。'],0,'Ja, bitte bis zu zwei Bücher.'],
['いつまでですか。','Bis wann?',['にしゅうかんです。','ごご いちじです。','とても おいしいです。'],0,'Für zwei Wochen.']]],
['A1','Auf der Post',[
['こんにちは。てがみを おくりたいです。','Guten Tag. Ich möchte einen Brief schicken.',['どいつへ おくりますか。','あさごはんを たべますか。','ここは がっこうですか。'],0,'Schicken Sie ihn nach Deutschland?'],
['はい、どいつまで おねがいします。','Ja, nach Deutschland, bitte.',['ふなびんと こうくうびんが あります。','いぬが すきです。','やまへ いきます。'],0,'Es gibt See- und Luftpost.'],
['こうくうびんで おねがいします。','Per Luftpost, bitte.',['かしこまりました。こちらへ どうぞ。','どういたしまして。','はじめまして。'],0,'Verstanden. Hier bitte.']]],
['A1','In der Apotheke',[
['いらっしゃいませ。どうしましたか。','Willkommen! Was fehlt Ihnen?',['かぜを ひきました。','しゃしんを みました。','えいごを はなします。'],0,'Ich habe mich erkältet.'],
['ねつは ありますか。','Haben Sie Fieber?',['いいえ、ねつは ありません。','はい、ほんです。','あしたは もくようびです。'],0,'Nein, ich habe kein Fieber.'],
['この くすりを よるに のんでください。','Nehmen Sie dieses Medikament abends ein.',['はい、わかりました。','これは いくらですか。','おなかが すきました。'],0,'Ja, verstanden.']]],
['A1','Im Restaurant bestellen',[
['ごちゅうもんは おきまりですか。','Haben Sie sich schon entschieden?',['らーめんを ふたつ おねがいします。','くるまを かいます。','かわで あそびます。'],0,'Zwei Ramen, bitte.'],
['おのみものは いかがですか。','Möchten Sie etwas zu trinken?',['みずを ください。','へやは せまいです。','せんせいは げんきです。'],0,'Wasser, bitte.'],
['しょうしょう おまちください。','Bitte warten Sie einen kurzen Moment.',['はい、ありがとうございます。','さようなら、また あした。','ここは としょかんです。'],0,'Ja, vielen Dank.']]],
['A1','Bezahlen an der Kasse',[
['おかいけい おねがいします。','Die Rechnung, bitte.',['せんごひゃくえんに なります。','あしたは やすみです。','えきは ちかいです。'],0,'Das macht 1.500 Yen.'],
['かーどは つかえますか。','Kann man mit Karte zahlen?',['はい、つかえます。','いいえ、いぬです。','あめが ふりました。'],0,'Ja, das geht.'],
['ありがとう ございました。','Vielen Dank.',['ごちそうさまでした。','おやすみなさい。','いってきます。'],0,'Vielen Dank für das Essen.']]],
['A1','Kleidung und Farben',[
['その しゃつは すてきですね。','Dieses Hemd ist schön!',['ありがとうございます。あたらしいです。','きのう べんきょうしました。','ここは びょういんです。'],0,'Danke! Es ist neu.'],
['ほかの いろも ありますか。','Gibt es auch andere Farben?',['はい、しろと くろが あります。','はい、ごじに いきます。','はい、ごはんが あります。'],0,'Ja, es gibt Weiß und Schwarz.'],
['しろを みてみたいです。','Ich möchte das Weiße ansehen.',['こちらです。どうぞ。','わかりますか。','また あいましょう。'],0,'Hier ist es, bitte.']]],
['A1','Geburtstag',[
['たんじょうび、おめでとうございます。','Alles Gute zum Geburtstag!',['ありがとうございます。うれしいです。','いいえ、わかりません。','みぎに まがります。'],0,'Vielen Dank! Ich freue mich.'],
['きょうは なにか しますか。','Machst du heute etwas?',['ともだちと けーきを たべます。','しんかんせんに のります。','あめが ふります。'],0,'Ich esse Kuchen mit Freunden.'],
['たのしい いちにちに なると いいですね。','Ich wünsche dir einen schönen Tag.',['はい、たのしみます。','ここは みせです。','とけいは ふるいです。'],0,'Ja, ich werde ihn genießen.']]],
['A1','Über Sport sprechen',[
['すぽーつは すきですか。','Magst du Sport?',['はい、さっかーが すきです。','いいえ、りんごです。','ここは へやです。'],0,'Ja, ich mag Fußball.'],
['いつ れんしゅうしますか。','Wann trainierst du?',['どようびの あさに します。','あまい けーきです。','でんわは くろいです。'],0,'Samstagmorgen.'],
['いっしょに やりましょうか。','Wollen wir zusammen spielen?',['ぜひ、よろしく おねがいします。','きのうは さむかったです。','みかんは おいしいです。'],0,'Gerne, lass uns das machen!']]],
['A1','Über Musik sprechen',[
['いま なにを きいていますか。','Was hörst du gerade?',['にほんの おんがくです。','しおと さとうです。','おおきい やまです。'],0,'Japanische Musik.'],
['その うたは おもしろいですか。','Ist dieses Lied interessant?',['はい、とても すきです。','いいえ、つくえです。','あしたは げつようびです。'],0,'Ja, ich mag es sehr.'],
['わたしにも おしえてください。','Zeig es mir auch bitte.',['あとで なまえを おくります。','いま にじです。','うみは ひろいです。'],0,'Ich schicke dir später den Namen.']]],
['A1','Haustiere',[
['ぺっとを かっていますか。','Hast du ein Haustier?',['はい、いぬが いっぴき います。','いいえ、でんしゃです。','おんがくを ききます。'],0,'Ja, ich habe einen Hund.'],
['なまえは なんですか。','Wie heißt er?',['ぽちです。','あしたです。','あかです。'],0,'Pochi.'],
['まいにち さんぽしますか。','Gehst du jeden Tag spazieren?',['はい、あさと よるに いきます。','いいえ、にほんごです。','ここは こうえんです。'],0,'Ja, morgens und abends.']]],
['A1','Neue Wohnung',[
['へやは ひろいですか。','Ist das Zimmer groß?',['はい、あかるくて ひろいです。','いいえ、あめが あります。','さんじから です。'],0,'Ja, es ist hell und geräumig.'],
['えきから とおいですか。','Ist es weit vom Bahnhof?',['あるいて ごふんです。','りんごが みっつです。','ははは やさしいです。'],0,'Fünf Minuten zu Fuß.'],
['それは べんりですね。','Das ist praktisch!',['はい、とても すきです。','さかなを たべます。','しろい かさです。'],0,'Ja, es gefällt mir sehr.']]],
['A1','Frühstück',[
['あさごはんは なにを たべましたか。','Was hast du zum Frühstück gegessen?',['ぱんと たまごを たべました。','がっこうへ いきました。','しんぶんを かいました。'],0,'Ich habe Brot und Ei gegessen.'],
['なにを のみましたか。','Was hast du getrunken?',['ぎゅうにゅうを のみました。','いぬと あそびました。','しゃしんを とりました。'],0,'Ich habe Milch getrunken.'],
['もう おなかは いっぱいですか。','Bist du schon satt?',['はい、ごちそうさまでした。','いいえ、あしたです。','ここは としょかんです。'],0,'Ja, vielen Dank für das Essen.']]],
['A1','Busfahrt',[
['この ばすは えきへ いきますか。','Fährt dieser Bus zum Bahnhof?',['はい、いきますよ。','いいえ、ねこです。','いま あついです。'],0,'Ja, er fährt dorthin.'],
['どこで おりますか。','Wo steige ich aus?',['つぎの つぎで おりてください。','あまい おちゃです。','しゅうまつに みます。'],0,'Steigen Sie an der übernächsten Haltestelle aus.'],
['いくらですか。','Wie viel kostet es?',['にひゃくえん です。','よじはん です。','たなか です。'],0,'200 Yen.']]],
['A1','Im Park',[
['はなが きれいですね。','Die Blumen sind schön, nicht wahr?',['はい、とても きれいですね。','いいえ、みずを のみます。','きょうは すいようびです。'],0,'Ja, wirklich sehr schön.'],
['すこし すわりましょうか。','Wollen wir uns kurz hinsetzen?',['いいですね、そうしましょう。','くるまを みます。','ほんを かきます。'],0,'Gute Idee, machen wir das.'],
['しゃしんを とっても いいですか。','Darf ich ein Foto machen?',['はい、どうぞ。','いいえ、みぎです。','さむくないです。'],0,'Ja, bitte sehr.']]],
['A1','Verabschiedung',[
['もう いく じかんです。','Es ist schon Zeit zu gehen.',['きょうは ありがとう ございました。','おなかが すきました。','あたらしい くつです。'],0,'Vielen Dank für heute.'],
['また らいしゅう あいましょう。','Treffen wir uns nächste Woche wieder.',['はい、たのしみに しています。','いいえ、にほんごです。','ここは みせです。'],0,'Ja, ich freue mich darauf.'],
['きを つけて かえってください。','Komm gut nach Hause.',['はい、またね。','いただきます。','はじめまして。'],0,'Ja, bis bald!']]],
['A2','Arzttermin vereinbaren',[
['はい、みどりびょういんです。','Guten Tag, hier ist die Midori-Klinik.',['あしたの よやくを おねがいしたいです。','あたらしい かばんを かいたいです。','きのう えいがを みました。'],0,'Ich möchte gerne einen Termin für morgen machen.'],
['ごぜんと ごご、どちらが いいですか。','Passt es Ihnen vormittags oder nachmittags?',['ごごの さんじごろが いいです。','でんしゃの きっぷを かいました。','おちゃの ほうが すきです。'],0,'Nachmittags gegen drei Uhr wäre gut.'],
['かしこまりました。おなまえを おねがいします。','Verstanden. Ihren Namen, bitte.',['やまだ けんです。よろしく おねがいします。','えきは まっすぐ いった ところです。','この くすりは にがいですね。'],0,'Ken Yamada. Vielen Dank.']]],
['A2','Im Zug umsteigen',[
['すみません、おおさかへ いくには のりかえが ひつようですか。','Entschuldigung, muss ich nach Osaka umsteigen?',['はい、つぎの えきで のりかえてください。','いいえ、きのう もう みました。','とても おいしかったですよ。'],0,'Ja, steigen Sie bitte am nächsten Bahnhof um.'],
['なんばんせんへ いけば いいですか。','Zu welchem Gleis soll ich gehen?',['よんばんせんへ いってください。','まいにち さんぽしています。','にほんごは すこし わかります。'],0,'Bitte gehen Sie zu Gleis 4.'],
['のりかえの じかんは ありますか。','Habe ich genug Zeit zum Umsteigen?',['じゅっぷん あるので、だいじょうぶですよ。','あしたは やすみでは ありません。','わたしは くるまを もっていません。'],0,'Sie haben zehn Minuten, das reicht gut.']]],
['A2','Zimmer mieten',[
['この へやを かりたいのですが、やちんは いくらですか。','Ich möchte dieses Zimmer mieten. Wie hoch ist die Miete?',['つきに ろくまんえん です。','きのうから あめが ふっています。','えいごを ならっています。'],0,'Sie beträgt 60.000 Yen pro Monat.'],
['えきまで どのくらい かかりますか。','Wie lange braucht man bis zum Bahnhof?',['じてんしゃで はっぷんぐらいです。','おんがくが いちばん すきです。','でんわばんごうを わすれました。'],0,'Mit dem Fahrrad etwa acht Minuten.'],
['らいしゅう へやを みることは できますか。','Kann ich das Zimmer nächste Woche besichtigen?',['はい、どようびの ごごは いかがですか。','いいえ、さかなは たべません。','きょうは とても さむいですね。'],0,'Ja, wie wäre es mit Samstagnachmittag?']]],
['A2','Paket verschicken',[
['この にもつを おおさかまで おくりたいです。','Ich möchte dieses Paket nach Osaka schicken.',['なかに われものは ありますか。','きょうの てんきは どうですか。','どこで べんきょうしましたか。'],0,'Befindet sich Zerbrechliches darin?'],
['いいえ、ふくと ほんだけです。','Nein, nur Kleidung und Bücher.',['それでは、こちらに じゅうしょを かいてください。','それなら、びょういんへ いったほうが いいです。','では、あさごはんを たべましょう。'],0,'Dann schreiben Sie bitte hier die Adresse auf.'],
['いつ とどきますか。','Wann kommt es an?',['あさっての ごぜんに とどきます。','きのう えきで あいました。','あおい しゃつを きています。'],0,'Es kommt übermorgen vormittags an.']]],
['A2','Reservierung ändern',[
['よやくの じかんを かえてほしいのですが。','Ich möchte die Reservierungszeit ändern.',['いつに かえたいですか。','どこから きましたか。','だれと はなしましたか。'],0,'Auf wann möchten Sie sie ändern?'],
['しちじから はちじに おねがいできますか。','Können Sie sie von sieben auf acht Uhr ändern?',['はい、はちじに へんこうできます。','いいえ、かさは いりません。','すこし むずかしい ほんです。'],0,'Ja, wir können auf acht Uhr umstellen.'],
['ありがとう。たすかりました。','Danke, das hilft mir sehr.',['おまちして おります。','おつかれさまでした。','いってらっしゃい。'],0,'Wir freuen uns auf Ihren Besuch.']]],
['A2','Bankkonto eröffnen',[
['ぎんこうの こうざを つくりたいです。','Ich möchte ein Bankkonto eröffnen.',['みぶんしょうめいしょを おもちですか。','あしたの かいぎに でますか。','どの りょうりが すきですか。'],0,'Haben Sie ein Ausweisdokument dabei?'],
['はい、ぱすぽーとが あります。','Ja, ich habe meinen Reisepass.',['では、この かみに おなまえと じゅうしょを かいてください。','じゃあ、でんしゃで かえりましょう。','それで、えいがは おもしろかったです。'],0,'Dann tragen Sie bitte Name und Adresse auf diesem Formular ein.'],
['かーどは すぐ もらえますか。','Bekomme ich die Karte sofort?',['いっしゅうかんほどで ごじたくに とどきます。','きょうは ごじに おわります。','あめが ふりそうですね。'],0,'Sie wird in etwa einer Woche nach Hause geschickt.']]],
['A2','Beim Friseur',[
['きょうは どのように きりましょうか。','Wie sollen wir heute schneiden?',['みじかく してください。','あまく してください。','おおきく かいてください。'],0,'Bitte schneiden Sie es kurz.'],
['まえがみも きりますか。','Soll ich den Pony auch schneiden?',['はい、めにかからないように おねがいします。','はい、まいにち べんきょうしています。','いいえ、くるまは ありません。'],0,'Ja, bitte so, dass er nicht in die Augen fällt.'],
['これで いかがですか。','Wie gefällt es Ihnen so?',['とても いいです。ありがとうございます。','すこし からいです。','えきは すぐ そこです。'],0,'Sehr gut! Vielen Dank.']]],
['A2','Im Kino',[
['つぎの えいがは なんじから はじまりますか。','Wann beginnt der nächste Film?',['ろくじ にじゅっぷんからです。','にしゅうかん まえからです。','さんばんせんから です。'],0,'Um 18:20 Uhr.'],
['せきは どこが いいですか。','Wo möchtest du sitzen?',['まんなかの うしろの ほうが いいです。','あしたの あさに いきます。','りんごの ほうが やすいです。'],0,'Lieber mittig und etwas weiter hinten.'],
['ぽっぷこーんも かいますか。','Kaufen wir auch Popcorn?',['いいですね、はんぶんこしましょう。','いいえ、くすりを のみました。','きのう かえりました。'],0,'Gute Idee, teilen wir uns eins.']]],
['A2','Ausflug planen',[
['らいしゅうの にちようび、うみへ いきませんか。','Wollen wir nächsten Sonntag ans Meer fahren?',['いいですね。どうやって いきますか。','わかりません。だれですか。','おなかが すきました。'],0,'Gute Idee! Wie fahren wir hin?'],
['でんしゃで いちじかんほど かかります。','Mit dem Zug dauert es etwa eine Stunde.',['じゃあ、あさ はやく しゅっぱつしましょう。','それで、きのう かいました。','でも、ほんが ありません。'],0,'Dann lass uns morgens früh losfahren.'],
['おべんとうを つくって いきましょうか。','Sollen wir ein Bento mitnehmen?',['はい、こうえんで たべると たのしいですね。','いいえ、しごとが あります。','ここは びょういんです。'],0,'Ja, es im Park zu essen wird schön.']]],
['A2','Einladung höflich ablehnen',[
['こんや ごはんを いっしょに たべませんか。','Wollen wir heute Abend zusammen essen?',['すみません、きょうは ちょっと ようじが あって…。','はい、きのう たべました。','とても おいしい ところです。'],0,'Entschuldigung, ich habe heute leider etwas vor …'],
['そうですか。また こんどに しましょうか。','Verstehe. Verschieben wir es auf ein anderes Mal?',['はい、らいしゅうなら あいています。','いいえ、みせが とおいです。','きょうは とても あついです。'],0,'Ja, nächste Woche hätte ich Zeit.'],
['では、らいしゅうの きんようびは どうですか。','Wie wäre es dann mit nächstem Freitag?',['いいですね。その ひに しましょう。','ちがいます。みずを ください。','はい、でんしゃです。'],0,'Super, nehmen wir diesen Tag.']]],
['A2','Geschenk aussuchen',[
['ともだちの たんじょうびの ぷれぜんとを さがしています。','Ich suche ein Geburtstagsgeschenk für einen Freund.',['どんな ものが すきな ひとですか。','いくつ くつを もっていますか。','いつ かいしゃへ いきますか。'],0,'Was mag diese Person denn gerne?'],
['こーひーを のむのが すきです。','Er trinkt gerne Kaffee.',['それでは、この まぐかっぷは いかがですか。','それでは、この かさを どうぞ。','それでは、えきで まってください。'],0,'Wie wäre es dann mit diesem Becher?'],
['きれいですね。つつんで もらえますか。','Der ist schön! Können Sie ihn einpacken?',['はい、りぼんも つけますね。','いいえ、あしたは やすみです。','ここは にかいです。'],0,'Ja, ich mache auch eine Schleife darum.']]],
['A2','Fundsache melden',[
['すみません、でんしゃの なかに かさを わすれました。','Entschuldigung, ich habe meinen Regenschirm im Zug vergessen.',['どんな かさでしたか。','どこで かいましたか。','だれと きましたか。'],0,'Was für ein Regenschirm war es?'],
['くろくて、もちてが きで できています。','Er ist schwarz und hat einen Holzgriff.',['おしらべしますね。なんじごろの でんしゃでしたか。','おいしいですね。もうひとつ ください。','いいですね。いっしょに いきましょう。'],0,'Ich schaue nach. Welcher Zug war es ungefähr?'],
['しちじはんごろです。','Etwa um halb acht.',['ありましたよ。こちらで かくにんしてください。','あしたは はれでしょう。','この ほんは たかいです。'],0,'Er wurde gefunden. Bitte prüfen Sie ihn hier.']]],
['A2','Computerproblem',[
['ぱそこんの ちょうしが わるいです。','Mein Computer funktioniert nicht richtig.',['どんな もんだいが ありますか。','どんな たべものが すきですか。','どちらが はやいですか。'],0,'Was für ein Problem gibt es?'],
['いんたーねっとに つながりません。','Er verbindet sich nicht mit dem Internet.',['いちど でんげんを きって、もういちど いれてみてください。','いちど ごはんを たべてから いきましょう。','いちど せんせいに かってください。'],0,'Schalten Sie ihn einmal aus und wieder ein.'],
['あ、つながりました。ありがとうございます。','Oh, jetzt ist er verbunden. Vielen Dank!',['よかったです。また こまったら いってください。','さようなら、いい りょこうを。','おめでとうございます。'],0,'Wie schön. Sagen Sie Bescheid, wenn wieder etwas ist.']]],
['A2','Im Kochkurs',[
['つぎに やさいを ちいさく きります。','Als Nächstes schneiden wir das Gemüse klein.',['どのくらいの おおきさに きりますか。','どのくらいの じかんが かかりますか。','どちらの ばすに のりますか。'],0,'Wie groß soll ich es schneiden?'],
['ひとくちの おおきさで だいじょうぶです。','Mundgerechte Stücke sind gut.',['わかりました。その あとで なにを しますか。','わかりました。どこで おりますか。','わかりました。いくらですか。'],0,'Verstanden. Was machen wir danach?'],
['あぶらを いれて、ごふんほど いためてください。','Öl dazugeben und etwa fünf Minuten anbraten.',['はい、いい においが してきましたね。','はい、とても さむくなってきましたね。','はい、あめが たくさん ふりましたね。'],0,'Ja, es fängt schon an gut zu riechen!']]],
['A2','Nachbarn begrüßen',[
['こんにちは。となりに ひっこしてきた けんです。','Guten Tag. Ich bin Ken und bin nebenan eingezogen.',['はじめまして。よろしく おねがいします。','おつかれさまです。さきに かえります。','ごちそうさまでした。おいしかったです。'],0,'Freut mich! Auf gute Nachbarschaft.'],
['ごみの ひは いつですか。','Wann sind die Mülltage?',['もえる ごみは げつようびと もくようびです。','きのうの よるに みました。','えきの まえの みせです。'],0,'Brennbarer Müll ist montags und donnerstags.'],
['おしえて くださり、ありがとう ございます。','Vielen Dank für die Auskunft.',['ほかに わからないことが あったら、きいてくださいね。','もっと はやく あるいたほうが いいですよ。','あしたは かぜが つよくなりますよ。'],0,'Wenn Sie noch Fragen haben, fragen Sie ruhig.']]],
['A2','Wetterwarnung',[
['にゅーすで きょうの よるは たいふうが くると いっていました。','In den Nachrichten hieß es, heute Abend kommt ein Taifun.',['ほんとうですか。まどを しめたほうが いいですね。','ほんとうですか。うみへ およぎに いきましょう。','ほんとうですか。せんたくを たくさん しましょう。'],0,'Wirklich? Dann sollten wir die Fenster schließen.'],
['でんしゃも とまるかもしれません。','Vielleicht halten die Züge auch an.',['それなら、きょうは はやく かえりましょう。','それなら、あした たくさん かいます。','それなら、でんわを きりましょう。'],0,'Dann lass uns heute früh nach Hause gehen.'],
['かさより れいんこーとの ほうが あんぜんですよ。','Ein Regenmantel ist sicherer als ein Schirm.',['はい、そうします。ありがとう。','いいえ、いぬが います。','じゃあ、おやすみなさい。'],0,'Ja, mache ich. Danke.']]],
['A2','Fahrrad ausleihen',[
['じてんしゃを いちにち かりたいです。','Ich möchte für einen Tag ein Fahrrad mieten.',['はい、ごひゃくえん です。なんじまでに かえしますか。','いいえ、えきは あそこです。','とても ふるい まちです。'],0,'Ja, das kostet 500 Yen. Wann geben Sie es zurück?'],
['ごごの ごじごろに かえします。','Ich bringe es gegen fünf Uhr nachmittags zurück.',['わかりました。かぎは こちらです。','わかりました。りょうりは おいしいです。','わかりました。じゅぎょうは なかです。'],0,'Verstanden. Hier ist der Schlüssel.'],
['ちずも ありますか。','Haben Sie auch eine Karte?',['はい、むりょうで どうぞ。','はい、あしたです。','いいえ、ねます。'],0,'Ja, bitte kostenlos mitnehmen.']]],
['A2','Bibliotheksausweis',[
['としょかんの かーどを つくりたいです。','Ich möchte einen Bibliotheksausweis beantragen.',['この かみに おなまえと でんわばんごうを かいてください。','その りんごを ふくろに いれてください。','あの でんしゃに のって ください。'],0,'Bitte schreiben Sie Namen und Telefonnummer auf dieses Formular.'],
['きょうから ほんを かりられますか。','Kann ich ab heute Bücher ausleihen?',['はい、ごさつまで にしゅうかん かりられます。','いいえ、おちゃは つめたいです。','きのう ともだちと あいました。'],0,'Ja, bis zu fünf Bücher für zwei Wochen.'],
['しーでぃーも かりられますか。','Kann man auch CDs ausleihen?',['はい、さんまいまで できますよ。','いいえ、あしたは やすみです。','よく わかりますね。'],0,'Ja, bis zu drei Stück.']]],
['A2','Allergie im Restaurant',[
['すみません、この りょうりに たまごは はいっていますか。','Entschuldigung, ist in diesem Gericht Ei enthalten?',['はい、すこし はいっています。','はい、とても あついです。','いいえ、さんばんめです。'],0,'Ja, ein wenig ist enthalten.'],
['たまごの あれるぎーが あるので、ほかのが いいです。','Ich habe eine Ei-Allergie, also wäre etwas anderes gut.',['それなら、やさいの うどんが おすすめです。','それなら、かさを わすれないでください。','それなら、きのう いきましょう。'],0,'Dann empfehle ich die Gemüse-Udon.'],
['それに はいっていませんか。','Ist darin keines enthalten?',['はい、だいじょうぶです。おもちしますね。','いいえ、おなまえを おねがいします。','はい、えいがを みます。'],0,'Nein, alles sicher. Ich bringe es Ihnen.']]],
['A2','Reisegepäck',[
['かばんが とても おもいですね。','Deine Tasche ist sehr schwer!',['そうなんです。ほんを たくさん いれました。','そうなんです。あしたは はれです。','そうなんです。ごはんを たべました。'],0,'Stimmt, ich habe viele Bücher eingepackt.'],
['てつだいましょうか。','Soll ich dir helfen?',['ありがとうございます。たすかります。','すみません、わかりません。','いいですね、たべましょう。'],0,'Vielen Dank, das hilft mir sehr.'],
['ろっかに あずけることも できますよ。','Du kannst sie auch in ein Schließfach legen.',['それは べんりですね。そうします。','それは おいしいですね。かいます。','それは たかいですね。あしたです。'],0,'Das ist praktisch! Das mache ich.']]],
['A2','Mit dem Stadtplan',[
['びじゅつかんへ いきたいのですが、この ちずで どこですか。','Ich möchte ins Kunstmuseum. Wo ist es auf dieser Karte?',['この おおきい こうえんの となりに あります。','きのうの しんぶんに かいてあります。','らいげつの かれんだーに あります。'],0,'Es liegt direkt neben diesem großen Park.'],
['あるいて いけますか。','Kann ich zu Fuß hingehen?',['はい、じゅうごふんぐらいで つきますよ。','いいえ、にほんごが わかりません。','はい、おちゃを ください。'],0,'Ja, in etwa 15 Minuten sind Sie da.'],
['とちゅうに こんびには ありますか。','Gibt es unterwegs einen Konbini?',['はい、ふたつめの かどに あります。','はい、かようびに あきます。','いいえ、しおが ありません。'],0,'Ja, an der zweiten Ecke.']]],
['A2','Sprachkurs auswählen',[
['にほんごの こーすを さがしています。','Ich suche einen Japanischkurs.',['どのくらいの れべるですか。','どのくらいの かかくですか。','どのくらいの おおきさですか。'],0,'Auf welchem Niveau sind Sie?'],
['ひらがなは よめますが、かいわは まだ むずかしいです。','Hiragana kann ich lesen, aber Gespräche sind noch schwer.',['では、しょきゅうの かいわくらすが いいでしょう。','では、だいがくの びょういんが いいでしょう。','では、えきの きたぐちが いいでしょう。'],0,'Dann passt der Anfängerkurs für Konversation gut.'],
['いっしゅうかんに なんかい ありますか。','Wie oft pro Woche findet er statt?',['かようびと きんようびの よるに あります。','きのうの あさに ありました。','せんげつから やすみです。'],0,'Dienstag- und Freitagabend.']]],
['A2','Termin verschieben',[
['もくようびの やくそくですが、すこし おそく なります。','Wegen unserer Verabredung am Donnerstag: Ich komme etwas später.',['なんじごろに つきそうですか。','なにを かってきますか。','どこで やすみますか。'],0,'Wann wirst du ungefähr ankommen?'],
['ろくじはんに なりそうです。','Es wird wohl halb sieben.',['わかりました。えきの まえで まっています。','わかりました。みずを たくさん のみます。','わかりました。あした かえります。'],0,'Verstanden. Ich warte vor dem Bahnhof.'],
['おまたせして すみません。','Tut mir leid, dass du warten musst.',['きに しないでください。ゆっくり きてね。','おめでとうございます。よかったですね。','どういたしまして。こちらこそ。'],0,'Mach dir nichts daraus. Komm ganz in Ruhe her.']]],
['A2','Sich bedanken',[
['きのうは にもつを はこんでくれて、ありがとう。','Danke, dass du mir gestern beim Tragen geholfen hast.',['いいえ、どういたしまして。げんきですか。','はい、とても むずかしいですね。','すみません、もういちど いってください。'],0,'Gern geschehen! Wie geht es dir?'],
['おかげで はやく おわりました。','Dank dir war ich schnell fertig.',['それは よかったです。また いつでも いってください。','それは ざんねんです。あした いきましょう。','それは たかいです。やめておきましょう。'],0,'Das freut mich. Sag jederzeit wieder Bescheid.'],
['こんど こーひーを おごりますね。','Nächstes Mal lade ich dich auf einen Kaffee ein.',['わあ、たのしみに しています。','いいえ、えいがは みません。','きょうは いい てんきですね。'],0,'Oh, ich freue mich darauf!']]]
);
conversations.push(
['B1-Ziel','Aufgabenteilung im Büro',[
['らいしゅうの はっぴょうについて、しりょうの じゅんびは すすんでいますか。','Wie geht es mit den Unterlagen für die Präsentation nächste Woche voran?',['きほんてきな こうせいは できましたが、すうじの かくにんが まだです。','はっぴょうの ばしょは もう おぼえていますが、でんしゃが おそいです。','きのうの かいぎは ながかったので、しりょうを よむのは やめました。'],0,'Der Grundaufbau steht, aber die Zahlen müssen noch geprüft werden.'],
['すうじの でーたは いつごろ そろう よていですか。','Wann werden die Zahlen voraussichtlich komplett sein?',['あしたの ごぜんちゅうには ぶちょうから とどくと おもいます。','すうじは たぶん じゅうようではないので、あとで けしても いいです。','せんしゅうの けっかを そのまま つかえば、かくにんは いりません。'],0,'Ich denke, sie kommen morgen Vormittag vom Abteilungsleiter.'],
['もし おくれたら、どう たいおうしますか。','Wie reagieren wir, falls es sich verzögert?',['さきに せつめいぶぶんだけ おわらせて、すうじは さいごに いれます。','おくれたら みんなに れんらくしないで、はっぴょうを ちゅうしします。','でーたが こなくても、じぶんで てきとうに すうじを つくります。'],0,'Wir stellen erst den Textteil fertig und fügen die Zahlen zum Schluss ein.'],
['では、もくようびに いちど れんしゅうする じかんを とりましょうか。','Wollen wir dann am Donnerstag einmal Zeit für eine Probe einplanen?',['はい、ごご にじから かいぎしつを よやくしておきます。','いいえ、れんしゅうすると きんちょうするので、ぶっつけほんばんで いきます。','もくようびは かいぎが おおいですが、だまって きくだけに します。'],0,'Ja, ich reserviere den Besprechungsraum ab 14 Uhr.']]],
['B1-Ziel','Wohnungssuche beraten',[
['えきに ちかい へやと、しずかな へやの どちらを ゆうせんしたいですか。','Möchten Sie lieber eine Wohnung nahe am Bahnhof oder eine ruhige?',['まいにち つうきんするので、えきから とほ じゅっぷんいないが いいです。','えきは つかわないつもりですが、ちかいほうが へやが せまいです。','しずかな へやは ふべんなので、どこでも おなじだと おもいます。'],0,'Da ich täglich pendle, wären höchstens zehn Minuten zum Bahnhof gut.'],
['やちんは どのくらいまで かんがえていますか。','Bis zu welcher Miethöhe denken Sie?',['かんりひも ふくめて、はちまんえん いないに おさえたいです。','やちんは やすければ やすいほど いいので、にまんえんが きぼうです。','しずかなら いくらでも かまいませんし、けいやくも いりません。'],0,'Inklusive Nebenkosten möchte ich unter 80.000 Yen bleiben.'],
['この ちくに ふたつ こうほが ありますが、しらべてみましょうか。','In diesem Viertel gibt es zwei Optionen. Sollen wir sie ansehen?',['ぜひ おねがいします。にちあたりと しゅうへんの みせも しりたいです。','あまり いみがないので、しゃしんだけ みて きめてしまいます。','しゅうへんは どうでも いいので、かぎだけ さきに わたしてください。'],0,'Sehr gerne. Mich interessieren auch Lichtverhältnisse und Geschäfte in der Umgebung.'],
['どようびの あさ じゅうじに、ないけんを いれても よろしいですか。','Darf ich am Samstag um 10 Uhr vormittags eine Besichtigung eintragen?',['はい、つごうが いいです。ひつような もちものが あれば おしえてください。','その じかんは だいじょうぶですが、ちこくして いっても いいですか。','ないけんは いらないので、けいやくしょだけ おくってください。'],0,'Ja, das passt gut. Sagen Sie mir bitte Bescheid, falls ich etwas mitbringen muss.']]],
['B1-Ziel','Reklamation im Kundenservice',[
['きのう とどいた しょうひんに きずが ありました。','An dem Produkt, das gestern geliefert wurde, war ein Kratzer.',['もうしわけ ありません。おさしつかえ なければ、しょうひんの ばんごうを おしえてください。','それは ざんねんですね。でも、きずは あまり めだたないと おもいますよ。','おきゃくさまの せきにんでは ないですか。まずは こしょうした りゆうを いってください。'],0,'Das tut mir leid. Bitte nennen Sie mir, wenn möglich, die Produktnummer.'],
['ちゅうもんばんごうは にーさんよんごー です。','Die Bestellnummer lautet 2345.',['かくにんできました。あたらしい ものと こうかんさせて いただけますか。','ばんごうは わかりましたが、しらべるのに いっかげつ かかります。','あした おみせまで ごじぶんで はこんで いただけますか。'],0,'Ich habe sie gefunden. Dürfen wir es gegen ein neues Exemplar umtauschen?'],
['はい、おねがいします。ただ、へいじつは ひるま いえに いません。','Ja, bitte. Allerdings bin ich werktags tagsüber nicht zu Hause.',['それでは、よるの はいたつか しゅうまつに おとどけする ことは かのうです。','それでは、げんかんの まえに いちしゅうかん おいておきます。','それなら、こうかんを とりけすことに しましょうか。'],0,'Dann können wir es abends oder am Wochenende liefern.'],
['しゅうまつの ごぜんちゅうで おねがいできますか。','Könnten Sie es am Wochenende vormittags schicken?',['かしこまりました。どようびの くじから じゅうにじの あいだで てはいします。','かしこまりました。きょうの まよなかに すぐ おくります。','わかりました。りょうきんは にじゅうに はらって ください。'],0,'Verstanden. Ich veranlasse die Lieferung für Samstag zwischen 9 und 12 Uhr.']]],
['B1-Ziel','Ausführliches Arztgespräch',[
['ここ みっかかん、せきが とまらず、からだが だるいです。','Seit drei Tagen hört mein Husten nicht auf, und ich fühle mich schlapp.',['ねつは はかりましたか。また、のどの いたみや ずつうは ありますか。','せきだけなら だいじょうぶなので、あしたも はたらいて いいですよ。','なにか たべたものが わるかったのかもしれませんが、くすりは だせません。'],0,'Haben Sie Fieber gemessen? Haben Sie auch Halsschmerzen oder Kopfschmerzen?'],
['きのうは さんじゅうななどごぶ あり、のども すこし いたみます。','Gestern hatte ich 37,5 Grad, und der Hals schmerzt auch etwas.',['ねんのため けんさを して、ういるすの かんせんが ないか しらべましょう。','それは たぶん つかれだけなので、けんさは しなくて いいでしょう。','あしたまでに けっかが でませんが、きょうから うんどうを はじめてください。'],0,'Lassen Sie uns vorsichtshalber einen Test machen, um eine Virusinfektion auszuschließen.'],
['くすりを のむ ときに、きを つけることは ありますか。','Worauf sollte ich bei der Einnahme der Medikamente achten?',['ねむく なる ことがあるので、うんてんの まえは のまないでください。','きかなくても いいので、いちどに にかいぶん のんでおいてください。','おさけと いっしょに のめば、こうかが はやく でますよ。'],0,'Man kann müde werden, also nehmen Sie es nicht vor dem Autofahren ein.'],
['もし よくならなかったら、いつ また くれば いいですか。','Falls es nicht besser wird, wann soll ich wiederkommen?',['みっか たっても かわらなければ、もういちど じゅしんしてください。','いっかげつほど まって、それでも なおらなければ でんわしてください。','よくならなくても、くすりだけ かって ようすを みてください。'],0,'Wenn es nach drei Tagen unverändert ist, kommen Sie bitte erneut in die Sprechstunde.']]],
['B1-Ziel','Gruppenprojekt abstimmen',[
['いまの ところ、ちょくせつ あう じかんが なかなか つくれませんね。','Momentan finden wir kaum Zeit, uns persönlich zu treffen.',['おんらいんで みじかい うちあわせを しゅうに いっかい ひらきませんか。','あえないなら、それぞれ かってに つくって、ていしゅつするまえに あわせましょう。','みんな いそがしいので、だれか ひとりが ぜんぶ やってください。'],0,'Wollen wir einmal pro Woche eine kurze Online-Besprechung machen?'],
['いいですね。ただ、しりょうの きょうゆうほうほうも きめておきたいです。','Gute Idee. Ich möchte auch festlegen, wie wir Unterlagen teilen.',['きょうつうの ふぉるだを つかって、なまえに ひづけを いれましょう。','めーるで まいかいべつべつの ふぁいるを おくりあうのが わかりやすいです。','かみで いんさつして、じかい あう ときに わたしましょう。'],0,'Nutzen wir einen gemeinsamen Ordner und schreiben wir das Datum in den Dateinamen.'],
['やくわりぶんたんは どう しますか。','Wie teilen wir die Rollen auf?',['ちょうさ、ぶんしょうさくせい、すらいどづくりに わけるのが いいとおもいます。','だれが なにを するか きめずに、きがついた ひとが やるほうほうで いきましょう。','さいしょから おわりまで、ぜんいんで おなじ ぶぶんを かきましょう。'],0,'Ich denke, Recherche, Text und Folien aufzuteilen ist sinnvoll.'],
['では、つぎの みーてぃんぐまでに それぞれの ドラフトを だせますか。','Schaffen wir jeweils einen Entwurf bis zum nächsten Meeting?',['はい、もくようびの よるまでに ふぉるだへ あっぷろーどします。','いいえ、みーてぃんぐの あとで かんがえはじめる つもりです。','まだ やくわりが きまっていないので、らいげつまで まちましょう。'],0,'Ja, ich lade ihn bis Donnerstagabend in den Ordner hoch.']]],
['B1-Ziel','Meinungsverschiedenheit im Team',[
['あたらしい ほうほうに かえるのは、いまは はやいのでは ないでしょうか。','Ist es nicht noch zu früh, auf die neue Methode umzustellen?',['たしかに ふあんも ありますが、まず ちいさく ためしてみるのは どうですか。','わたしの あんは ぜったいに ただしいので、はんたいいけんは ききません。','かえるのが いやなら、これからの かいぎにも でなくて いいです。'],0,'Natürlich gibt es Bedenken, aber wie wäre ein kleiner Testlauf?'],
['ちいさく ためすなら、どの ぎょうむから はじめますか。','Wenn wir es klein testen, bei welcher Aufgabe fangen wir an?',['えいきょうが すくない しゃないの しりょうせいりから はじめるのが あんぜんです。','いちばん じゅうような おきゃくさまとの けいやくで ためしましょう。','だれにも しらせずに、すべての ぎょうむを いっきに かえましょう。'],0,'Am sichersten ist es bei der internen Dokumentenordnung mit geringem Risiko.'],
['どのくらい ためせば、こうかが わかると おもいますか。','Wie lange sollten wir testen, um die Wirkung zu sehen?',['にしゅうかんぐらい つづけて、じかんや ミスの すうを くらべましょう。','いちにちだけ やってみて、だめなら すぐに やめましょう。','いちねんかんは けっかを みないで、ただ つづけてみましょう。'],0,'Etwa zwei Wochen lang, dann vergleichen wir Zeitaufwand und Fehlerzahl.'],
['その けっかを みて、みんなで ほんかくどうにゅうを きめることに しましょう。','Lass uns anhand des Ergebnisses gemeinsam über die volle Einführung entscheiden.',['さんせいです。もんだいも せいりして、こうへいに はんだんしましょう。','いいえ、けっかに かかわらず、らいしゅうから ぜんぶ どうにゅうしましょう。','やっぱり もとの ほうほうが いいので、てすとも やめておきましょう。'],0,'Einverstanden. Halten wir auch Probleme fest und entscheiden fair.']]],
['B1-Ziel','Zugausfall und Umbuchung',[
['すみません、たいふうの せいで しんかんせんが うんきゅうに なりました。','Entschuldigung, der Shinkansen fällt wegen des Taifuns aus.',['あしたの びんに へんこうすることは できますか。','きょうは てんきが いいので、すぐ うごきますよね。','でんしゃが こないなら、きっぷを すてても いいですか。'],0,'Kann ich auf eine Verbindung morgen umbuchen?'],
['はい、てすうりょうは かかりません。ごぜんのごびんは あいています。','Ja, ohne Gebühr. Die Verbindung am Vormittag ist noch frei.',['では、いちばん はやい ごぜんの しんかんせんを おねがいします。','では、あしたの よるの でんしゃの ほうが がんばれます。','きっぷが かわっても、せきばんごうは おなじで いいですよね。'],0,'Dann bitte den frühesten Shinkansen am Vormittag.'],
['まどがわと つうろがわ、どちらが ごきぼうですか。','Möchten Sie lieber einen Fenster- oder Gangplatz?',['まどがわが あいていれば、そちらを おねがいします。','うしろの ほうは こわいので、うんてんせきに すわりたいです。','どちらでも いいですが、にもつを わすれないように してください。'],0,'Wenn ein Fensterplatz frei ist, gerne diesen.'],
['はらいもどしを したい ばあいの てつづきも おしえてください。','Bitte erklären Sie mir auch das Verfahren bei einer Erstattung.',['えきの まどぐちか、かうときに つかった あぷりから できます。','はらいもどしは できないので、らいねんの りょこうで つかってください。','たいふうが おわったら、けいさつへ とどけに いってください。'],0,'Das geht am Bahnhofsschalter oder in der App, mit der Sie gekauft haben.']]],
['B1-Ziel','Bankberatung für Sparplan',[
['しょうらいの ために、まいつき すこしずつ ちょきんしたいと かんがえています。','Ich möchte für die Zukunft jeden Monat ein wenig sparen.',['まいつき どのくらいの がくを つみたてたいですか。','いまの しょとくより おおく つかったほうが いいですよ。','ちょきんは ぜんぶ げんきんで いえに おくのが いちばんです。'],0,'Welchen Betrag möchten Sie monatlich zurücklegen?'],
['にまんえんぐらいなら、むりなく つづけられそうです。','Etwa 20.000 Yen könnte ich ohne Probleme durchhalten.',['じどうてきに べつの こうざへ うつす ほうほうが わすれにくくて べんりです。','むりを してでも、じゅうまんえん つみたてるべきです。','つぎの つきだけ たくさん いれて、あとは なにも しないほうが いいです。'],0,'Eine automatische Überweisung auf ein separates Konto ist bequem und vergisst man nicht leicht.'],
['りそくや てすうりょうは どう なっていますか。','Wie sieht es mit Zinsen und Gebühren aus?',['この こーすは ふりこみてすうりょうが むりょうで、りそくも すこし つきます。','てすうりょうは まいつき たかくなりますが、せつめいは ありません。','りそくの かわりに、まえより おかねが へることが あります。'],0,'Bei diesem Tarif ist die Überweisung gebührenfrei, und es gibt etwas Zinsen.'],
['わかりました。いったん せつめいしょを もって かえって、かんがえます。','Verstanden. Ich nehme die Unterlagen erst einmal mit und überlege es mir.',['はい、ごふめいな てんが あれば、いつでも そうだんして ください。','いますぐ けいやくしないと、こんご こうざが つくれなくなりますよ。','かみが もったいないので、せつめいしょは わたせません。'],0,'Ja, wenden Sie sich jederzeit an uns, falls noch Fragen auftauchen.']]],
['B1-Ziel','Vereinsfest organisieren',[
['こんげつの まちの まつりに、わたしたちの さーくるも さんかしますよね。','Unser Verein nimmt doch auch am Stadtfest diesen Monat teil, oder?',['はい、たべものの ぶーすを だす ことに なりました。','いいえ、まつりは さくねんで おわったはずですが。','さんかは しますが、だれが いっても かまいません。'],0,'Ja, wir haben beschlossen, einen Essensstand zu betreiben.'],
['てつだって くれる メンバーは たりていますか。','Reichen die Mitglieder, die mithelfen?',['いまの ところ ろくにんしか いないので、あと ふたり ほしいです。','じゅうにん いますが、あつまりすぎて こまっています。','だれも くる よていが ないのに、ぶーすは もっていきます。'],0,'Momentan sind es nur sechs, also bräuchten wir noch zwei weitere.'],
['かさいや けがの たいさくも ひつようだと おもいます。','Ich denke, wir brauchen auch Vorkehrungen gegen Brand und Verletzungen.',['そうですね。しょうかきと きゅうきゅうばこの いちを かくにんしておきましょう。','だいじょうぶですよ。たいさくは しなくても、たぶん おきません。','けがをした ひとは、そのまま いえに かえってもらえば いいです。'],0,'Stimmt. Prüfen wir die Standorte von Feuerlöscher und Erste-Hilfe-Kasten.'],
['では、つぎの どようびに じゅんびの れんらくを ぜんいんに おくります。','Dann schicke ich allen nächsten Samstag die Infos zur Vorbereitung.',['ありがとう。わたしも かいものりすとを つくって おきますね。','よく わからないので、れんらくは おくらなくても いいです。','じゅんびは とうじつの あさに はじめても まにあいますよ。'],0,'Danke! Ich erstelle inzwischen auch die Einkaufsliste.']]],
['B1-Ziel','Nachbarschaftsregel klären',[
['すみません、よる おそくの せんたくきは きんじょの めいわくに なりますか。','Entschuldigung, stört die Waschmaschine spät abends die Nachbarn?',['はい、くじを すぎると おとが ひびきやすいので、ひかえた ほうが いいです。','いいえ、よなか にじに まわしても、だれにも きこえません。','きにしていたら せいかつできないので、いつでも つかって いいです。'],0,'Ja, nach 21 Uhr hallt das Geräusch leicht, also besser vermeiden.'],
['ごみだしは なにか るーるが ありますか。','Gibt es Regeln beim Müllrausbringen?',['ぶんべつして、あさの はちじまでに していの ばしょへ だしてください。','よるの うちに だして おけば、だれでも もちかえれます。','すべての ごみを ひとつの ふくろに いれるほうが らくです。'],0,'Bitte trennen und bis 8 Uhr morgens an den vorgesehenen Platz stellen.'],
['しゅうまつに ともだちを よぶ ことも ありますが、だいじょうぶですか。','Manchmal lade ich am Wochenende Freunde ein. Ist das in Ordnung?',['はい、おとが おおきく なりすぎなければ、もんだいありません。','いいえ、ともだちは いっさい へやに いれては いけません。','なんにん よんでも いいので、よるまで うたって ください。'],0,'Ja, solange es nicht zu laut wird, ist das kein Problem.'],
['ていねいに おしえてくださり、ありがとうございます。','Vielen Dank für die freundliche Erklärung.',['どういたしまして。こまったことが あれば、いつでも こえを かけてください。','もう おしえたので、つぎからは じぶんで しらべてください。','るーるを まもらない ひとは、すぐ ひっこしてください。'],0,'Gern geschehen. Sprechen Sie mich jederzeit an, wenn etwas ist.']]],
['B1-Ziel','Sprachkursberatung',[
['しごとで にほんごを つかう ひつようが でてきました。','Ich muss beruflich jetzt Japanisch verwenden.',['かいわと めーるの どちらを じゅうてんてきに まなびたいですか。','にほんごは かんじだけ おぼえれば、しごとで すぐ つかえます。','しごとなら べんきょうする まえに、かいしゃを やめたほうが いいです。'],0,'Möchten Sie sich vor allem auf Gespräche oder auf E-Mails konzentrieren?'],
['まずは でんわの うけこたえと、ていねいな ひょうげんを おぼえたいです。','Zuerst möchte ich Telefongespräche und höfliche Ausdrücke lernen.',['それなら、けいごと びじねすかいわの くらすが ぴったりです。','それなら、こどもの ための えほんの くらすが おすすめです。','でんわは むずかしいので、ずっと めーるだけにして ください。'],0,'Dann passt der Kurs für Höflichkeitssprache und Business-Konversation perfekt.'],
['いっしゅうかんに どのくらいの じかんが ひつようですか。','Wie viel Zeit pro Woche sollte ich einplanen?',['じゅぎょう いがいに、にしじかんぐらい ふくしゅうできると のびやすいです。','じゅぎょうに でるだけで じゅうぶんなので、ふくしゅうは いりません。','まいにち ごじかん べんきょうしないと、ぜったいに おぼえられません。'],0,'Neben dem Unterricht helfen etwa zwei Stunden Wiederholung für gute Fortschritte.'],
['たいけんれっすんを もうしこめますか。','Kann ich mich für eine Probestunde anmelden?',['はい、こちらの ふぉーむから らいしゅうの わくを えらべます。','たいけんは できませんが、いちねんぶんを まえもって はらって ください。','いますぐ てすとに ごうかくしないと、はいれません。'],0,'Ja, über dieses Formular können Sie einen Termin für nächste Woche wählen.']]],
['B1-Ziel','Homeoffice absprechen',[
['らいげつから しゅうに にかい、ざいたくきんむを ためしても いいでしょうか。','Darf ich ab nächsten Monat zweimal pro Woche im Homeoffice arbeiten?',['はい、ぎょうむに ししょうが なければ、しゅうのかようびと もくようびは どうですか。','ざいたくきんむは だれにも ゆるしていないので、ぜったいに むりです。','かいしゃに こないなら、きゅうりょうは はんぶんに なります。'],0,'Ja, sofern die Arbeit nicht leidet – wie wäre es mit Dienstag und Donnerstag?'],
['しゅっしゃする ひとの れんらくは どのように すれば いいですか。','Wie soll ich den Kontakt mit den Kolleginnen und Kollegen im Büro halten?',['あさの はじめと しゅうりょうじに、ちゃっとで すすみぐあいを ほうこくしてください。','れんらくは しないで、しゅうまつに まとめて せつめいしてください。','でんわに でなくても いいので、すきな じかんに はたらいてください。'],0,'Melden Sie sich morgens und abends kurz im Chat mit dem Stand der Aufgaben.'],
['いんたーねっとの あんぜんせいは きを つける べきですか。','Sollte ich auf die Internetsicherheit achten?',['はい、こうきょうの わいふぁいは つかわず、じたくの かいせんを つかってください。','だいじょうぶです。かふぇの むりょうわいふぁいで ひみつしりょうを ひらいてください。','ぱすわーどは おぼえやすいように、みんなと おなじに してください。'],0,'Ja, nutzen Sie kein öffentliches WLAN, sondern Ihren Anschluss zu Hause.'],
['わかりました。しゅうに いちどの ていれいかいぎは しゅっしゃします。','Verstanden. Zum wöchentlichen Regeltermin komme ich ins Büro.',['ありがとうございます。つごうが かわったら、まえもって そうだんしてください。','それは めんどくさいので、ていれいかいぎも なしに しましょう。','しゅっしゃしなくても いいですが、しりょうは かみで おくってください。'],0,'Vielen Dank. Geben Sie vorher Bescheid, falls sich etwas ändert.']]],
['B1-Ziel','Zeitmanagement verbessern',[
['さいきん、つねに じかんが たりなくて、あせってしまいます。','In letzter Zeit habe ich ständig zu wenig Zeit und werde nervös.',['まいあさ、その ひに やるべき ことを みっつだけ しぼってみませんか。','すべての よていを いっきに こなすため、すいみんを けずりましょう。','けいかくを たてずに、おもいついた じゅんばんに やるのが いいです。'],0,'Wollen Sie jeden Morgen die Aufgaben auf die drei wichtigsten eingrenzen?'],
['めーるや つうちを みてしまうと、しゅうちゅうが きれてしまいます。','Wenn ich E-Mails und Benachrichtigungen sehe, verliere ich die Konzentration.',['つうちを いちじきって、めーるを みる じかんを いちにち にかいに きめると いいです。','つうちは すぐ へんじしないと いけないので、つねに おんにしておきましょう。','ぱそこんを とじて、いちにちじゅう べつの ことを しましょう。'],0,'Es hilft, Benachrichtigungen zu pausieren und E-Mails nur zweimal täglich zu prüfen.'],
['きゅうけいは どのくらいの ひんどで とるべきですか。','Wie oft sollte man Pausen machen?',['ごじゅっぷんほど しゅうちゅうしたら、じゅっぷん やすむと のうが つかれにくいです。','きゅうけいは じかんの むだなので、ひるまで いっきに つづけるべきです。','じゅっぷん はたらくごとに、いちじかん やすむと いいです。'],0,'Nach etwa 50 Minuten Fokus zehn Minuten Pause – so ermüdet der Kopf weniger.'],
['まずは あしたから いっしゅうかん、この やりかたを ためしてみます。','Ich probiere diese Methode ab morgen erst einmal eine Woche lang aus.',['いいですね。うまく いかなかった ところも めもしておくと、かいぜんできます。','いちにちで できなければ、もう やめたほうが いいですよ。','ひとに せつめいしないで、こっそり かえてみましょう。'],0,'Gut! Wenn Sie notieren, was nicht klappte, können Sie es weiter verbessern.']]],
['B1-Ziel','Sprachlernstrategie besprechen',[
['たんごは おぼえているのに、かいわに なると でてきません。','Ich merke mir zwar Vokabeln, aber im Gespräch fallen sie mir nicht ein.',['たんご だけでなく、みじかい れいぶんごと こえに だして れんしゅうすると いいです。','もんだいは たんごの かずが たりないことなので、もっと いっきに あんきしましょう。','かいわは むずかしいので、よむ れんしゅうだけに しぼりましょう。'],0,'Es hilft, nicht nur einzelne Wörter, sondern kurze Beispielsätze laut zu üben.'],
['まちがえるのが こわくて、なかなか はなせません。','Ich habe Angst vor Fehlern und traue mich kaum zu sprechen.',['かんぺきに はなそうと せず、まず つたえる ことを もくひょうに しましょう。','まちがえるなら、ぜんぶ おぼえるまで だまっている ほうが いいです。','ぶんぽうを いっぺんに かんぺきにしてから、はじめて かいわしましょう。'],0,'Versuchen Sie nicht perfekt zu sprechen, sondern machen Sie das Verstehenwerden zum Ziel.'],
['ききとりは どんな きょうざいが あっていますか。','Welches Material eignet sich für das Hörverständnis?',['じぶんが はちわりぐらい わかる ながさの おんせいを くりかえし きくと いいです。','いちばん はやい にゅーすだけ きけば、すぐなれますよ。','じまくを つけて、おとを けしたまま みるのが いちばんです。'],0,'Audio, von dem man etwa 80 % versteht, mehrfach wiederholen.'],
['なるほど。まいにち じゅっぷんだけでも つづけてみます。','Verstehe. Ich versuche, jeden Tag wenigstens zehn Minuten dranzubleiben.',['けいぞくが いちばんの ちかみちです。おうえんして いますよ。','じゅっぷんでは いみが ないので、さいてい さんじかん やりましょう。','つかれるので、いっかげつに いっかいだけで いいです。'],0,'Dranbleiben ist der beste Weg. Ich drücke dir die Daumen!']]],
['B1-Ziel','Ehrenamtliche Mitarbeit',[
['ちいきの こどもたちに べんきょうを おしえる ぼらんてぃあに きょうみが あります。','Ich interessiere mich für Freiwilligenarbeit als Lernhilfe für Kinder.',['けいけんは ありますか。なくても、きほんの せつめいから ていねいに おしえます。','けいけんが ないと、ぜったいに さんかできません。','おしえる かわりに、ぜんぶ しゅくだいを やってあげてください。'],0,'Haben Sie Erfahrung? Auch ohne führen wir Sie in Ruhe ein.'],
['どの かもくを たんとうする ことが おおいですか。','Welche Fächer übernimmt man am häufigsten?',['こくごや さんすうの ほじょが おおく、わからない ところを いっしょに かんがえます。','だいがくの せんもんかもくだけを おしえる ひつようが あります。','おしえるよりも、えいがを ながして みせるだけです。'],0,'Meistens hilft man bei Japanisch oder Rechnen und löst Unklarheiten gemeinsam.'],
['しゅうに いっかい、どようびの ごぜんだけ さんかできますか。','Kann ich einmal pro Woche nur samstags vormittags teilnehmen?',['はい、むりのない はんいで つづけて いただけるのが いちばん たすかります。','いいえ、まいにち こられないなら、ほかの ひとを さがします。','どようびは しけんが あるので、ぜんぶ かわりに やってください。'],0,'Ja, eine regelmäßige Teilnahme ohne Überlastung hilft uns am meisten.'],
['ぜひ けんがくを おねがいしたいです。','Ich würde gerne einmal hospitieren.',['かしこまりました。つぎの どようび、くじに こうみんかんへ おこしください。','けんがくは だめですが、なにも しらないまま はじめてください。','それなら、らいねんの まつりまで まってください。'],0,'Sehr gerne. Kommen Sie nächsten Samstag um 9 Uhr ins Bürgerhaus.']]],
['B1-Ziel','Wohnungsschaden melden',[
['だいどころの じゃぐちから、すこしずつ みずが もれています。','Aus dem Küchenwasserhahn tropft langsam Wasser.',['いつごろから ですか。また、ゆかまで ぬれて いますか。','みずは ちょっとだけなら もれても だいじょうぶですよ。','ごじぶんで じゃぐちを ぜんぶ とりかえて おいてください。'],0,'Seit wann ist das so? Und ist der Boden schon nass?'],
['きのうの よるからです。したに たおるを おいて います。','Seit gestern Abend. Ich habe ein Handtuch darunter gelegt.',['おうきゅうしょちを ありがとうございます。しゅうりぎょうしゃを てはいします。','たおるが あれば、しゅうりは らいねんでも いいですね。','その まま じゃぐちを ぜんぶ あけて ようすを みてください。'],0,'Danke für die schnelle Maßnahme. Ich beauftrage einen Handwerker.'],
['しゅうりひようは わたしの ふたんに なりますか。','Muss ich die Reparaturkosten selbst tragen?',['つうじょうの しようによる こしょうなら、おおやさんの ふたんです。','どんな りゆうでも、すべて にゅうきょしゃが はらって ください。','ひようは くじびきで きめることに しています。'],0,'Bei normalem Verschleiß übernimmt der Vermieter die Kosten.'],
['あすの ごご、たちあう ことが できます。','Morgen Nachmittag kann ich beim Termin dabei sein.',['わかりました。じかんが きまりしだい、でんわで ごれんらくします。','では、だれも いない ときに かってに はいって おきます。','あすは やすみなので、いつ くるかは いえません。'],0,'Verstanden. Sobald die Uhrzeit feststeht, rufe ich Sie an.']]],
['B1-Ziel','Ernährung und Gesundheit',[
['さいきん、つかれやすくて、あさ おきるのが つらいです。','In letzter Zeit bin ich schnell müde und stehe morgens schwer auf.',['しょくじは まいにち きちんと とれていますか。やさいや たんぱくしつは たりていますか。','あさ おきられないなら、ひるまで ねていても かまいません。','つかれるときは、こーひーを いちにちに じゅっぱい のめば いいです。'],0,'Essen Sie regelmäßig? Bekommen Sie genug Gemüse und Eiweiß?'],
['いそがしい ひは、こんびにの ぱんだけで すませることが おおいです。','An stressigen Tagen esse ich oft nur Brot aus dem Konbini.',['みそしるや さかな、やさいの おかずを すこし たすと、ばらんすが よくなります。','それなら、おかしを ふやせば えねるぎーが たりますよ。','よるごはんを ぬいて、あさだけ たくさん たべるべきです。'],0,'Mit Misosuppe, Fisch oder Gemüsebeilagen wird die Ernährung ausgewogener.'],
['すいみんも じゅうようですよね。','Schlaf ist auch wichtig, oder?',['はい、ねる いちじかんまえは すまほを みないように すると、ねむりやすくなります。','いいえ、ねるまえに つよい ひかりを あびたほうが、ぐっすり ねむれます。','しゅうまつに まとめて じゅうごじかん ねれば、へいじつは みじかくて いいです。'],0,'Ja, eine Stunde vor dem Schlafen kein Smartphone erleichtert das Einschlafen.'],
['まずは ひるごはんと ねる じかんから みなおしてみます。','Ich fange an, mein Mittagessen und meine Schlafenszeit zu überdenken.',['ちいさな へんかでも つづければ、かならず ちょうしが よくなって いきます。','それでは おそいので、あしたから ぜんぶ かんぺきにしてください。','やっぱり めんどくさいので、いままでどおりで いいでしょう。'],0,'Auch kleine Veränderungen helfen spürbar, wenn man dranbleibt.']]],
['B1-Ziel','Verkehrsmittel vergleichen',[
['あたらしい しょくばへは、でんしゃと じてんしゃの どちらで いくべきでしょうか。','Soll ich zum neuen Arbeitsplatz mit dem Zug oder dem Fahrrad fahren?',['きょりと てんきを かんがえて、かいてきな ほうを えらぶと いいです。','あめでも ゆきでも、ぜったいに じてんしゃで いくべきです。','でんしゃは おかねが かかるので、まいにち あるいて にじかん かけましょう。'],0,'Wählen Sie je nach Entfernung und Wetter die angenehmere Option.'],
['じてんしゃだと さんじゅっぷんで、でんしゃだと じゅうごふん かかります。','Mit dem Fahrrad dauert es 30 Minuten, mit dem Zug 15 Minuten.',['はれのひだけ じてんしゃにして、あめのひや つかれたひは でんしゃでは どうですか。','じゅうごふんの ちがいは おおきいので、じてんしゃは うるべきです。','でんしゃは いつも おくれるので、じてんしゃを ふたつ かいましょう。'],0,'Wie wäre es mit dem Fahrrad bei schönem Wetter und Zug bei Regen oder Müdigkeit?'],
['ていきけんを かうと、どのくらい やすくなりますか。','Wie viel günstiger ist eine Monatskarte?',['しゅうに よっか いじょう でんしゃに のるなら、ていきけんの ほうが おとくです。','いっしゅうかんに いっかいしか のらないなら、ていきけんが ぜったい やすいです。','ていきけんは いつも きっぷより たかくなります。'],0,'Wenn Sie mindestens vier Tage pro Woche fahren, lohnt sich die Monatskarte.'],
['まずは いっかげつ つうきんして、じっさいの じんぐあいも みてみます。','Ich pendle erst einmal einen Monat und schaue, wie es tatsächlich läuft.',['それが げんじつてきですね。ひつようになれば あとで ちょうせいしましょう。','それでは おそすぎるので、いますぐ ねんかんていきを かってください。','どうせ かわらないので、かんがえないで いいです。'],0,'Das ist realistisch. Passen wir es später an, falls nötig.']]],
['B1-Ziel','Kulturveranstaltung planen',[
['らいげつの こくさいこうりゅういべんとは、どのくらいの にんずうが よそうされますか。','Wie viele Gäste erwarten wir beim internationalen Austauschfest nächsten Monat?',['もうしこみが はちじゅうにんほど なので、ひゃくにんぶんの せきを じゅんびします。','にじゅうにんしか こないのに、せんにんの かいじょうを かります。','にんずうは かんがえずに、とうじつ みてから きめましょう。'],0,'Bei rund 80 Anmeldungen bereiten wir Plätze für 100 Personen vor.'],
['あんないや ぱんふれっとは なにで つくりますか。','In welchen Sprachen erstellen wir Hinweise und Flyer?',['にほんごと えいご、さらに やさしい にほんごの ばーじょんも あると しんせつです。','にほんごだけで かいて、わからない ひとには じぶんで しらべてもらいます。','もじは いっさい つかわず、しゃしんだけで せつめいしましょう。'],0,'Japanisch, Englisch und zusätzlich einfaches Japanisch wären sehr hilfreich.'],
['うけつけの ながれで きをつける てんは ありますか。','Worauf müssen wir beim Empfang achten?',['こんざつを ふせぐため、なまえの あいうえおじゅんで れつを ふたつに わけましょう。','うけつけは ひとりに まかせて、ほかは だれも てつだわない ようにします。','なまえの かくにんを やめて、そのまま みんな とおしましょう。'],0,'Um Gedränge zu vermeiden, teilen wir die Schlange nach Namen in zwei Reihen.'],
['では、とうじつの じゅうじに かいじょうの まえで しゅうごうしましょう。','Treffen wir uns dann am Veranstaltungstag um 10 Uhr vor der Halle.',['りょうかいです。じゅんびすけじゅーるも あとで きょうゆうしますね。','おそくなるかもしれませんが、れんらくは しなくても いいですよね。','その ひは べつの ようじがあるので、いかずに おわらせます。'],0,'Verstanden! Ich teile später auch noch den Zeitplan für den Aufbau.']]],
['B1-Ziel','Bewerbungsgespräch üben',[
['まえの しょくばでは、どのような ぎょうむを たんとうしていましたか。','Welche Aufgaben haben Sie an Ihrem vorherigen Arbeitsplatz übernommen?',['こきゃくたいおうと、しりょうの さくせいを おもに たんとうしていました。','まえの かいしゃの ことは、あまり おぼえていません。','たのしい しごとだけ えらんで、むずかしい ものは さけていました。'],0,'Ich war hauptsächlich für Kundenbetreuung und das Erstellen von Unterlagen zuständig.'],
['ごじしんの つよみは なんだと おもいますか。','Was betrachten Sie als Ihre Stärke?',['あいての はなしを ていねいに きき、もんだいを せいりして かいけつできる てんです。','だれよりも おそくまで のこって、きゅうけいを とらない てんです。','じぶんの やりかたを かえない ので、まわりの いけんは あまり ききません。'],0,'Dass ich aufmerksam zuhöre und Probleme strukturiert lösen kann.'],
['なぜ この かいしゃに おうぼされたのですか。','Warum haben Sie sich bei diesem Unternehmen beworben?',['こくさいかの すすめかたに きょうかんし、じぶんの けいけんを いかせると かんじたからです。','えきから ちかくて、きゅうりょうが そこそこ よかった からです。','ほかの かいしゃに ぜんぶ おちたので、ここに してみました。'],0,'Weil mich Ihre Internationalisierung anspricht und ich meine Erfahrung einbringen kann.'],
['さいごに、なにか しつもんは ありますか。','Haben Sie zum Schluss noch Fragen?',['はい、にゅうしゃごの けんしゅうせいどについて、おしえていただけますか。','いいえ、はやく かえりたいので、しつもんは ありません。','あしたから やすんでも いいかどうか、ききたいです。'],0,'Ja, könnten Sie mir etwas über das Einarbeitungsprogramm erzählen?']]],
['B1-Ziel','Konstruktives Feedback geben',[
['きのうの はっぴょう、じゅんびが よく されていて わかりやすかったです。','Deine Präsentation gestern war gut vorbereitet und leicht verständlich.',['ありがとうございます。ただ、じかんの はいぶんは どうでしたか。','どうせ よくなかったので、ほめなくても いいですよ。','きくひとが わからなくても、わたしの せきにんでは ありません。'],0,'Danke! Wie war aber die Zeiteinteilung?'],
['はんぶんを すぎたあたりで、すこし はやぐちに なっていたと おもいます。','Nach der Hälfte bist du nach meinem Eindruck etwas zu schnell geworden.',['なるほど。つぎは ずを ひとつ へらして、ゆっくり はなしてみます。','はやく はなすのは わたしの こせいなので、なおしません。','じゃあ、つぎからは ぜんぶ かんそうなしで よみあげます。'],0,'Verstehe. Beim nächsten Mal reduziere ich eine Grafik und spreche ruhiger.'],
['さいごの まとめすらいどは、てきせつに ようてんが せいりされていました。','Die Abschlussfolie hat die Kernpunkte sehr treffend zusammengefasst.',['うれしいです。ていあんしていただいた てんも、つぎに いれたいです。','べつに てきとうに つくったので、とくにくふうは ありません。','もう はっぴょうは おわったので、ふりかえる ひつようは ありません。'],0,'Das freut mich. Deine Vorschläge möchte ich beim nächsten Mal auch einbauen.'],
['いい かいぜんになりそうですね。また いつでも きいてください。','Das wird eine gute Verbesserung. Frag jederzeit wieder nach.',['はい、おせわに なります。よろしく おねがいします。','もう きかないので、じぶんで やってみます。','ありがとうございます。それでは かいぎは ちゅうしですね。'],0,'Ja, vielen Dank für die Unterstützung!']]],
['B1-Ziel','Im Alltag Energie sparen',[
['さいきん でんきだいが たかくなってきて、こまっています。','Die Stromrechnung ist in letzter Zeit hoch geworden, das bereitet mir Sorgen.',['えあこんの おんどせっていを いちど みなおすと、かなり かわりますよ。','でんきを まったく つかわないで、くらやみで すごすしか ありません。','てれびと ぱそこんを つねに つけっぱなしにする ほうが やすいです。'],0,'Die Temperatur der Klimaanlage etwas anzupassen macht schon viel aus.'],
['れいぞうこや しょうめいで、きを つける てんは ありますか。','Worauf sollte man bei Kühlschrank und Beleuchtung achten?',['れいぞうこに ものを つめすぎず、へやを でるときは こまめに けすことです。','れいぞうこの どあは いつも すこし あけておくと いいです。','でんきゅうは ふるくても、そのまま つかいのが いちばん やすいです。'],0,'Den Kühlschrank nicht überfüllen und beim Verlassen das Licht ausschalten.'],
['たいきでんりょくも きにした ほうが いいですか。','Sollte man auch auf den Standby-Verbrauch achten?',['はい、つかわない ときは すいっちつきの たっぷで きると べんりです。','いいえ、でんげんを きると きかいが すぐ こわれてしまいます。','それは こうじょうだけの もんだいで、かていには かんけいありません。'],0,'Ja, eine Steckdosenleiste mit Schalter ist dafür sehr praktisch.'],
['できる ことから すこしずつ やってみます。','Ich fange Schritt für Schritt mit dem an, was machbar ist.',['むりの ない はんいなら、ながく つづけられて こうかも おおきいです。','いっぺんに ぜんぶ やらないと、いちえんも さがりません。','でんきだいより、かいたい ものを ゆうせんしましょう。'],0,'Wenn man sich nicht überfordert, hält man es lange durch und spart spürbar.']]],
['B1-Ziel','Über Medienkonsum sprechen',[
['あさから よるまで、すまほで にゅーすばかり みてしまいます。','Ich schaue von morgens bis abends ständig Nachrichten auf dem Handy.',['じょうほうは たいせつですが、みすぎると きもちも つかれてしまいますよね。','もっと たくさん みたほうが、あたまが よくなるので だいじょうぶです。','にゅーすは すべて うそなので、みる かちは まったく ありません。'],0,'Informationen sind wichtig, aber zu viel davon ermüdet auch innerlich.'],
['ほんとうかどうか、まよう じょうほうも おおいですよね。','Es gibt auch viele Informationen, bei denen man zweifelt, ob sie stimmen.',['ひとつの きじだけで はんだんせず、しんらいできる じょうほうげんを いくつか くらべましょう。','タイトルが おもしろければ、なかみを よまずに しんじて いいです。','ともだちが おくってきた ものなら、かならず せいかくです。'],0,'Man sollte sich nicht auf einen Artikel verlassen, sondern mehrere verlässliche Quellen vergleichen.'],
['みない じかんを つくるには、どうすれば いいですか。','Wie schafft man sich bildschirmfreie Zeiten?',['ねる まえは べつの へやに すまほを おくなど、るーるを きめるのが こうかてきです。','がまんする きもちさえ あれば、るーるは いりません。','てれびと すまほを どうじに つけて、はやく おわらせましょう。'],0,'Regeln wie „Handy vor dem Schlafen in ein anderes Zimmer“ wirken gut.'],
['まずは ばんごはんの あとは みないことに してみます。','Ich versuche erst einmal, nach dem Abendessen nicht mehr draufzuschauen.',['いいですね。かわりに どくしょや さんぽの じかんも たのしめそうです。','それでは たりないので、いちしゅうかん ぜんぶ けして ください。','どうせ むりなので、あきらめて しまいましょう。'],0,'Gute Idee! Stattdessen bleibt mehr Zeit zum Lesen oder Spazierengehen.']]],
['B1-Ziel','Produktumtausch im Geschäft',[
['きのう かった この せーたーですが、さいずが すこし ちいさかったです。','Dieser Pullover, den ich gestern gekauft habe, war etwas zu klein.',['れしーとを おもちですか。みしようであれば、さいずを こうかんできます。','きってしまった ものでも、かまいませんよ。','さいずを みなかった おきゃくさまの せきにんです。'],0,'Haben Sie den Kassenbon dabei? Ungetragen können wir die Größe umtauschen.'],
['はい、たぐも ついた ままです。','Ja, das Etikett ist auch noch dran.',['ありがとうございます。えるさいずの ざいこを かくにんしてきますね。','たぐが ついているなら、こうかんはできません。','おなじ さいずしか ないですが、もういちまい かいますか。'],0,'Vielen Dank. Ich prüfe kurz den Bestand in Größe L.'],
['もし ざいこが なかったら、どう なりますか。','Was passiert, falls sie nicht auf Lager ist?',['たてんから とりよせるか、ごきぼうなら はらいもどしも かのうです。','その ばあいは、あきらめて もって かえってもらいます。','べつの しょうひんを ふたつ かわないと いけません。'],0,'Wir können sie aus einer anderen Filiale bestellen oder auf Wunsch den Betrag erstatten.'],
['とどくのに なんにちぐらい かかりますか。','Wie viele Tage dauert die Lieferung?',['みっかから よっかほどで、おみせに とどきます。','だいたい ろっかげつ ぐらい みておいて ください。','あしたの あさ ごじに じたくへ はこびます。'],0,'In etwa drei bis vier Tagen trifft sie in der Filiale ein.']]],
['B1-Ziel','Nachhaltig einkaufen',[
['この しょうひんは すこし たかいですが、ながく つかえる と かいてあります。','Dieses Produkt ist etwas teurer, soll aber lange halten.',['やすい ものを なんども かいなおすより、けっきょく おとくに なることも あります。','やすい ものが いちばん すぐれているので、たかい ものは かうべきでは ありません。','ながく つかうと ふるく なるので、まいとし かいかえる ほうがいいです。'],0,'Auf Dauer ist das oft günstiger, als billige Dinge ständig neu zu kaufen.'],
['しゅうりが できるかどうかも かくにんしたいです。','Ich möchte auch prüfen, ob man es reparieren kann.',['そうですね。ぶひんが こうかんできる ものなら、こわれても あんしんです。','こわれたら すてれば いいので、しゅうりは かんがえなくても だいじょうぶです。','しゅうりは たかいので、こわれた ばあい かならず むだに なります。'],0,'Stimmt. Wenn Ersatzteile tauschbar sind, ist man auch bei Defekten abgesichert.'],
['まいばっぐを もってくると、なにか とくてんは ありますか。','Gibt es einen Vorteil, wenn man eine eigene Tasche mitbringt?',['ふくろだいが せつやくでき、ごみも へらす ことが できます。','なにも かわらないので、ふくろを もらった ほうが べんりです。','まいばっぐは つかわない ほうが、おみせが よろこびます。'],0,'Man spart die Gebühr für die Tüte und reduziert gleichzeitig Abfall.'],
['では、ひんしつと ほしょうを くらべてから きめることに します。','Dann vergleiche ich Qualität und Garantie und entscheide mich danach.',['それが いちばん なっとくできる えらびかたですね。','そんなに じかんを かけるのは もったいないですよ。','いちばん めだつ いろの ものを すぐ かいましょう。'],0,'Das ist wohl die überzeugendste Art zu entscheiden.']]],
['B1-Ziel','Verabredung im Restaurant planen',[
['こんどの きんようび、みんなで しょくじを しますが、おみせは きまりましたか。','Wir essen diesen Freitag zusammen. Steht das Restaurant schon fest?',['まだ こうほが みっつ あるので、よさんと ばしょで しぼりましょう。','おみせは どこでも いいので、よやくせずに じゅうににんで いきましょう。','いちばん とおい おみせを えらんで、じかんが なくなれば やめます。'],0,'Noch gibt es drei Vorschläge – grenzen wir sie nach Budget und Ort ein.'],
['さかなが にがてな ひとも いますよね。','Einige mögen auch keinen Fisch, oder?',['たしかに。やさいや にくの めにゅーも ほうふな おみせが あんしんですね。','その ひとだけ べつの おみせで たべて、あとで あわせましょう。','さかなしか ない おみせに して、みんなに なれてもらいましょう。'],0,'Stimmt. Ein Restaurant mit viel Auswahl an Gemüse- und Fleischgerichten ist sicherer.'],
['よさんは ひとり どのくらいに しますか。','Wie hoch setzen wir das Budget pro Person?',['のみものも ふくめて、よんせんえん ぜんごなら さんかしやすいと おもいます。','ひとり いちまんえんに すれば、だれでも きがるに こられます。','よさんは きめないで、そのばで いちばん たかい ものを たのみましょう。'],0,'Mit Getränken rund 4.000 Yen, dann können viele gut teilnehmen.'],
['わかりました。よやくできたら、ちずを つけて みんなに しらせます。','Verstanden. Sobald reserviert ist, schicke ich allen den Link zur Karte.',['ありがとう。きんようび、たのしみに していますね。','ちずは いらないので、なまえも おしえなくて いいです。','よやくは とりやめて、でんわだけ しておきましょう。'],0,'Danke! Ich freue mich schon auf Freitag.']]]
);
conversations.push(
['B2-Ziel','Vertragsverhandlung führen',[
['ていあんいただいた けいやくじょうけんについて、のうきを いちしゅうかん みじかく できますか。','Können Sie bei den vorgeschlagenen Vertragsbedingungen die Lieferfrist um eine Woche verkürzen?',['せいさんけいかくを ちょうせいすれば かのうですが、ひように ついて さいかくにんが ひつようです。','けいやくの じょうけんは まだ よんでいませんが、たいてい あとで かわるものです。','のうきを ながく すれば、きっと おきゃくさまも まんぞくするでしょう。'],0,'Mit einer Anpassung der Produktionsplanung ist das möglich, aber die Kosten müssen wir noch einmal prüfen.'],
['ひようの へんこうが あるなら、こんきょと うちわけを しめしてください。','Falls sich die Kosten ändern, nennen Sie bitte Begründung und Aufschlüsselung.',['きゅうな ぶひんちょうたつと ざんぎょうひようの ぞうかを ぐたいてきに だいあんとして しめします。','ひようは いったん ざっくり きめて、けいやくの あとで じゆうに 請求します。','りゆうは とくに ありませんが、たかい ほうが あんぜんかと おもいました。'],0,'Wir legen die erhöhten Beschaffungs- und Überstundenkosten konkret als Gegenvorschlag vor.'],
['りえきだけでなく、ひんしつほしょうの きじゅんも 維持できますか。','Können neben dem Gewinn auch die Qualitätsstandards gehalten werden?',['はい、せいひんけんさの こうていは けずらず、あんぜんかんりを てっていします。','じかんが たりないので、ひんしつけんさは こんかいだけ しょうりゃくします。','ひんしつが さがっても、あとで しゅうりすれば もんだいありません。'],0,'Ja, die Produktprüfung wird nicht gekürzt und die Sicherheitskontrolle strikt eingehalten.'],
['では、ほうりつじょうの せきにんはんいも ぶんしょで めいかくに しておきましょう。','Lassen Sie uns dann auch den rechtlichen Haftungsrahmen schriftlich klarstellen.',['さんせいです。そうほうの ごかいの ない ように、けいやくしょの ぶんめんを 確認しましょう。','ぶんしょは めんどうなので、こうとうの やくそくだけで すすめる ほうが はやいです。','せきにんの はんいは こまった ときに 相談すれば いいと おもいます。'],0,'Einverstanden. Prüfen wir den Vertragstext gemeinsam, um Missverständnisse zu vermeiden.'],
['つぎの こうしょうは らいしゅうの かようびに、修正あんを もとに おこないましょう。','Führen wir die nächste Verhandlung nächsten Dienstag auf Basis des überarbeiteten Entwurfs.',['りょうかいです。げつようびまでに じょうほうを きょうゆうし、ごういを めざします。','しゅうせいあんは 当日に みれば じゅうぶんなので、まえもって おくりません。','らいしゅうは いそがしいので、けいやくを そのまま 確定してしまいましょう。'],0,'Verstanden. Bis Montag teilen wir die Unterlagen und streben eine Einigung an.']]],
['B2-Ziel','Projektpriorisierung diskutieren',[
['よさんと じんざいに かぎりが あるため、すべての かだいを どうじに すすめることは できません。','Da Budget und Personal begrenzt sind, können wir nicht alle Aufgaben gleichzeitig angehen.',['こうかと きんきゅうせいを くらべて、ゆうせんじゅんいを さだめる べきです。','すべての あんけんを 少しずつ やって、どれも 終わらせない ほうが こうへいです。','まず いちばん おもしろそうな かだいから きがるに はじめましょう。'],0,'Wir sollten Wirkung und Dringlichkeit vergleichen und klare Prioritäten festlegen.'],
['どの しひょうを つかって ひょうかするのが だとうだと おもいますか。','Welcher Maßstab ist Ihrer Meinung nach für die Bewertung angemessen?',['こきゃくまんぞくどと、ちょうきしゅうえきへの こうけんを じくに はんだんしたいです。','たんとうしゃの けんかいだけで、すうじは いっさい みずに きめるのが いいです。','かかった じかんが ながい ものを、いつも いちばん じゅうように します。'],0,'Ich möchte nach Kundenzufriedenheit und dem Beitrag zum langfristigen Ertrag urteilen.'],
['ちゅうだんする ぎょうむに たいして、しょくばから ふまんが でるかもしれません。','Wegen der pausierten Aufgaben könnte es Unzufriedenheit im Team geben.',['はい、けっていの こんきょと こんごの よていを とうめいせいを もって せつめいしましょう。','ふまんを きかない ように、しらせずに けいかくを へんこうするのが あんぜんです。','はんたいする ひとには、べつの ぶしょへ うつって もらうしか ありません。'],0,'Ja, erklären wir die Gründe für die Entscheidung und den weiteren Plan transparent.'],
['だいあんとして、いちぶの ぎょうむを がいぶいたくする ことも 検討できますね。','Alternativ könnten wir prüfen, einen Teil der Aufgaben extern zu vergeben.',['ひようたいこうかを しらべた うえで、じょうほうせきにんの めんも かくにんすべきです。','がいぶいたくなら なにも 考えずに、すべてを まかせても もんだいありません。','ひようが どうであっても、しゃないだけで がんばるのが つねに ただしいです。'],0,'Nach Prüfung von Kosten-Nutzen und Datensicherheit wäre das eine Option.'],
['では、ぶんせきけっかを まとめて、らいしゅうの けいえいかいぎで ていあんします。','Dann fasse ich die Analyseergebnisse zusammen und präsentiere sie nächste Woche im Managementmeeting.',['ありがとうございます。はつげんしやすい ように、ようてんと りすくも そえてください。','けっかだけで いいので、りすくは わざわざ かかなくても いいでしょう。','かいぎを やめて、めーるいちつうで けっていしてしまいましょう。'],0,'Vielen Dank. Bitte fügen Sie für die Diskussion auch die Kernpunkte und Risiken hinzu.']]],
['B2-Ziel','KI und Datenschutz abwägen',[
['じんこうちのうの かつようが すすむ いっぽうで、こじんじょうほうの ほごが かだいに なっています。','Während der Einsatz künstlicher Intelligenz voranschreitet, wird der Datenschutz zur Herausforderung.',['べんりさを おいかける だけでなく、あんごうつうしんや りようきやくの 整備が ふかけつです。','ぎじゅつが すすむなら、こじんの ひみつは きにしなくても かまいません。','すべての じょうほうを こうかいすれば、あんぜんせいも しぜんに たかまります。'],0,'Neben dem Komfort sind verschlüsselte Übertragung und klare Nutzungsregeln unverzichtbar.'],
['でーたしゅうせきの はんいは、どこまで みとめる べきでしょうか。','Wie weit sollte man die Datensammlung zulassen?',['もくてきに ひつような さいしょうげんに して、ほんにんの どういを えるべきです。','しょうらい つかうかもしれない ので、すべての こうどうを 記録するべきです。','どういは めんどうなので、せつめいなしで じどうてきに あつめるのが はやいです。'],0,'Auf das für den Zweck Nötigste begrenzen und die Einwilligung einholen.'],
['はんだんの とうめいせいを たもつには、なにが もとめられますか。','Was ist erforderlich, um die Transparenz von Entscheidungen zu wahren?',['あいてが りかいできる せつめいせきにんと、にんげんによる さいしゅうかくにんです。','けっかが よければ、なぜ そう なったかは だれにも しらされなくて いいです。','すべてを きかいに まかせ、ひとは はんだんに かかわらない ようにします。'],0,'Nachvollziehbare Rechenschaftspflicht und eine abschließende Prüfung durch Menschen.'],
['もんだいが おきた ばあいの たいおうたいせいも ひつようですね。','Auch ein Reaktionsmechanismus bei Problemen ist notwendig.',['はい、しすてむしょうがいに そなえた じょうほうかいじと、しんらい回復の 手順が じゅうようです。','もんだいが おきたら、だれにも いわずに こっそり しゅうせいするべきです。','ぎじゅつに せきにんを おわせ、かいしゃは たいおうしないのが ほうりつてきです。'],0,'Ja, klare Offenlegung und Schritte zur Wiederherstellung des Vertrauens sind zentral.'],
['けっきょく、ぎじゅつと りんりの ばらんすが しゃかいの しんらいを ささえますね。','Letztlich stützt das Gleichgewicht aus Technik und Ethik das gesellschaftliche Vertrauen.',['まさに そのとおりで、せいさくや せいどせっけいも あわせて みなおす ひつようが あります。','りんりを かんがえすぎると、ぎじゅつかくしんは すべて とまって しまいます。','しんらいは あとから ついてくるので、まずは じゆうに かいはつすれば いいです。'],0,'Genau – und Politik sowie Rahmenbedingungen müssen dabei mitgedacht werden.']]],
['B2-Ziel','Klimapolitik debattieren',[
['おんしつこうかがすさくげんの もくひょうを たっせいするには、なにが ゆうせんでしょうか。','Was hat Priorität, um das Ziel zur Reduzierung von Treibhausgasen zu erreichen?',['さいせいかのうえねるぎーの きょうきゅうかくだいと、しょうえねたいさくの りょうりつです。','かりょくはつでんを ふやしつづけながら、もくひょうは ひとことで すませることです。','ひとりひとりの どりょくだけで、せいさくや きぎょうの かいかくは ふようです。'],0,'Sowohl den Ausbau erneuerbarer Energien als auch Energiesparmaßnahmen voranzutreiben.'],
['かんきょうぜいや はいしゅつきせいには、はんたいいけんも ありますよね。','Gegen Umweltsteuern und Emissionsregeln gibt es aber auch Widerstand, oder?',['はい、ちゅうしょうきぎょうへの ふたんや、ぶっかへの えいきょうを こうりょすべきです。','はんたいする ひとは かんきょうを むししているので、いけんは きかなくて いいです。','きせいを きびしく すればするほど、けいざいせいちょうも かならず あがります。'],0,'Ja, Belastungen für kleine und mittlere Betriebe sowie Preiseffekte müssen berücksichtigt werden.'],
['ふたんを やわらげる ぐたいてきな せいさくは ありますか。','Gibt es konkrete Maßnahmen, um die Belastung abzufedern?',['だんかいてきな どうにゅうと、かんきょうぎじゅつへの とうしゆうぐうを くみあわせます。','ぜんぶを 翌日から きんしにして、たいおうできない かいしゃは 閉鎖させます。','ふたんの かわりに、はいしゅつりょうの せいげんを ぜんぶ やめてしまいます。'],0,'Eine stufenweise Einführung kombiniert mit Investitionsanreizen für Umwelttechnik.'],
['しゅうへんこくとの きょうりょくが かかせない りゆうは なんでしょうか。','Warum ist die Zusammenarbeit mit Nachbarstaaten unverzichtbar?',['きこうへんどうは こっきょうを こえて おこるため、こくさいきょうていが こうかてきだからです。','じこくだけ どりょくすれば、せかいの おんどは じどうてきに さがるからです。','こくさいかいぎは じかんが かかるため、たんきで はんだんする ほうが いいです。'],0,'Weil der Klimawandel grenzüberschreitend wirkt und internationale Abkommen nötig sind.'],
['だつたんそしゃかいへ むけて、ちょうきてきな してんが じゅうようですね。','Auf dem Weg zur dekarbonisierten Gesellschaft ist eine langfristige Perspektive entscheidend.',['そのとおりです。かんきょうと けいざいの じぞくかのうせいを どうじに おいかけるべきです。','たんきの りえきだけを ゆうせんし、しょうらいの ことは 次の せだいに まかせましょう。','もくひょうは どうせ まにあわないので、さくげんを あきらめる ほうが げんじつてきです。'],0,'Genau. Ökologische und wirtschaftliche Nachhaltigkeit müssen gemeinsam verfolgt werden.']]],
['B2-Ziel','Stadtentwicklung und Wohnraum',[
['としの じんこうしゅうちゅうに ともない、じゅうたくかかくが じょうしょうしています。','Durch die Konzentration der Bevölkerung in den Städten steigen die Wohnungspreise.',['こうきょうじゅうたくの せいびや、ちほうの まちづくりと あわせて たいさくすべきです。','かかくが あがることは けいざいに いいので、まったく たいさくはいりません。','としに すむ ひとは たかい やちんを はらえるので、しえんは ふようです。'],0,'Man sollte öffentlichen Wohnungsbau und die Stärkung regionaler Städte kombinieren.'],
['こうがいかや かそちいきの もんだいには どう むきあうべきでしょうか。','Wie sollte man mit Suburbanisierung und strukturschwachen Regionen umgehen?',['てつどうもうや こうきょうこうつうの 維持により、ちいきの きのうを つなぐ べきです。','ひとが すくない ちいきは、すべて きょうつうの こうえんに してしまえば いいです。','くうこうだけ たくさん つくれば、じんこうは しぜんに かいふくします。'],0,'Durch den Erhalt von Bahnnetz und öffentlichem Nahverkehr die regionalen Funktionen sichern.'],
['たてものの たいしんせいや ぼうさいも わすれられませんね。','Auch Erdbebensicherheit und Schutzkonzepte der Gebäude dürfen nicht vergessen werden.',['はい、きじゅんに もとづいた たいしんほきょうと、ほしゅてんけんが ふかけつです。','あたらしい たてものは じしんに つよいので、てんけんは しなくても あんしんです。','ひようが たかいので、ふるい じゅうたくは そのまま のこしておくのが いいです。'],0,'Ja, normgerechte Erdbebenverstärkung und regelmäßige Wartung sind unerlässlich.'],
['じゅうきょかんきょうを たもつには、じゅうみんの さんかも じゅうようですか。','Ist auch die Beteiligung der Bewohner für ein gutes Wohnumfeld wichtig?',['もちろんです。としけいかくの だんかいから いけんを とりいれると、なっとくかんが たかまります。','せんもんかだけで きめるほうが はやいので、じゅうみんの こえは さまたげです。','いけんが おおすぎると けいかくが すすまないので、はなしあいは やめます。'],0,'Natürlich. Frühe Bürgerbeteiligung erhöht die Akzeptanz der Stadtplanung.'],
['けいざいかっせいかと せいかつの しつの りょうりつが かぎに なりますね。','Die Balance zwischen wirtschaftlicher Belebung und Lebensqualität ist der Schlüssel.',['はい、ちいきの ぶんかや まちなみほぞんも、としの たいせつな しげんです。','けいざいさえ のびれば、しずかさや みどりは すべて なくして かまいません。','としさいせいは たてものを おおきく することだけが もくてきです。'],0,'Ja, regionale Kultur und ein erhaltenes Stadtbild sind ebenfalls wertvolle Ressourcen.']]],
['B2-Ziel','Gesundheitsversorgung sichern',[
['こうれいかしゃかいに ともない、いりょうひふたんの ぞうかが 深刻に なっています。','Durch die alternde Gesellschaft steigt die finanzielle Belastung im Gesundheitswesen stark an.',['よぼういがくの 強化と、いりょうしげんの こうりつてきな はいぶんが ひつようです。','びょうきに なる ひとを へらすより、しんりょうひを ぜんぶ あげる べきです。','いりょうほけんせいどを はいしし、じこふたんだけに すれば 解決します。'],0,'Stärkung der Präventivmedizin und effizientere Verteilung medizinischer Ressourcen sind nötig.'],
['ちいきいりょうでの じんざいぶそくに、どんな 対策が ありますか。','Welche Maßnahmen gibt es gegen den Fachkräftemangel in der regionalen Versorgung?',['えんかくしんりょうの どうにゅうと、いりょうじんざいの はいちかいぜんが こうかてきです。','地方の びょういんを すべて とじて、としの だいびょういんに あつめます。','いりょうじゅうじしゃの ろうどうじかんを さらに のばして たいおうします。'],0,'Telemedizin und eine bessere Personalverteilung sind wirksame Ansätze.'],
['かんじゃの けんりと あんぜんを まもる しくみも だいじですね。','Auch Schutzmechanismen für Patientenrechte und Sicherheit sind wichtig.',['はい、しんりょうほうしんの せつめいと、かんじゃの どういを てっていすべきです。','いしゃが はんだんすれば じゅうぶんなので、かんじゃへの せつめいは 省きます。','ちりょうの せんたくしは ひとつだけに して、まよわない ようにします。'],0,'Ja, transparente Aufklärung über die Behandlung und Einwilligung sind entscheidend.'],
['いりょうでーたの かつようと ぷらいばしーは どう りょうりつさせますか。','Wie verbindet man die Nutzung medizinischer Daten mit dem Datenschutz?',['とくめいかと あんごうかを おこない、アクセスけんげんを きびしく かんりします。','けんきゅうのためなら、だれの なまえが ついていても じゆうに こうかいできます。','あんぜんのため、でーたの 活用は いっさい 禁止すべきです。'],0,'Durch Anonymisierung, Verschlüsselung und strenge Zugriffsrechte.'],
['しすてむだけでなく、けんこうきょういくの ひろがりも こうかが おおきいですね。','Neben dem System hat auch die Verbreitung von Gesundheitsbildung große Wirkung.',['そのとおりです。せいかつしゅうかんの みなおしが、ちょうき的な 負担けいげんに つながります。','きょういくは じかんが かかりすぎるので、くすりの かいはつだけで じゅうぶんです。','けんこうは うんに よる ものなので、よぼうには いみが ありません。'],0,'Genau. Bessere Lebensgewohnheiten entlasten das System langfristig.']]],
['B2-Ziel','Arbeitsmarkt im Wandel',[
['しょうしかと こうれいかに より、ろうどうりょくじんこうの げんしょうが つづいています。','Infolge niedriger Geburtenraten und Alterung schrumpft die Erwerbsbevölkerung weiter.',['じょせいしゅうぎょうや こうれいしゃのかつやくを 支える せいどづくりが いそがれます。','ひとが たりない ばあいは、せいさんを へらす しか ほうほうは ありません。','わかものの ろうどうじかんを にばいに すれば、しぜんに かいけつします。'],0,'Rahmenbedingungen, die Erwerbstätigkeit von Frauen und Älteren fördern, sind dringlich.'],
['ひせいきこようと しょとくさいの かくだいにも けねんが ありますね。','Auch die Zunahme prekärer Beschäftigung und Einkommensunterschiede gibt Anlass zur Sorge.',['こようきかいの びょうどうと、しょくぎょうくんれんせいどの じゅうじつが もとめられます。','かくさが ひろがっても、きょうそうが つよく なるので もんだいありません。','ひせいきの じんざいは くんれんしなくても いいと かんがえています。'],0,'Gleiche Beschäftigungschancen und bessere Weiterbildungssysteme sind gefordert.'],
['しょくばの たようせいは、きぎょうに とって どんな いみが ありますか。','Welche Bedeutung hat Vielfalt am Arbeitsplatz für Unternehmen?',['ちがう してんが あつまることで、ぎじゅつかくしんや もんだいかいけつの 力が高まります。','いけんが あわなく なるので、おなじ はいけいの ひとだけで そろえるほうが いいです。','たようせいは こうこくの ためだけで、ぎょうむには かんけいありません。'],0,'Unterschiedliche Perspektiven stärken Innovation und Problemlösungskraft.'],
['ぎょうむこうりつを あげる ために、デジタル化は どう いちづけますか。','Wie ordnet man die Digitalisierung zur Effizienzsteigerung ein?',['たんじゅんな じむを じどうかして、ひとが 創造的な ぎょうむに しゅうちゅうする ためです。','すべての しごとを きかいに うつし、しゃいんを へらす ことだけが ねらいです。','でじたるかは むずかしいので、ふるい かみの しかたを まもる ほうが あんぜんです。'],0,'Routineaufgaben automatisieren, damit sich Menschen auf kreative Arbeit konzentrieren können.'],
['はたらきやすい しょくばかいかくは、ていちゃく率にも つながりますね。','Eine Reform für bessere Arbeitsbedingungen stärkt auch die Mitarbeiterbindung.',['はい、こうせいな 評価と しょくぎょうりんりが、ちょうき的な せい長を ささえます。','ていちゃくりつは きゅうりょうだけで きまるので、かんきょうは かんけいありません。','しょくいんが すぐ いれかわった ほうが、あたらしい いけんが いつも でます。'],0,'Ja, faire Bewertung und Berufsethik tragen langfristiges Wachstum.']]],
['B2-Ziel','Bildungsreform diskutieren',[
['これからの きょういくに もとめられるのは、ちしきの あんきだけではないですね。','In der künftigen Bildung reicht das reine Auswendiglernen von Wissen nicht mehr aus.',['じぶんで 課題を発見し、ろんりてきに かんがえぬく 力も たいせつです。','しけんの てんすうさえ たかければ、せつめいりょくは なくても だいじょうぶです。','きょうかしょを すべて そのまま おぼえるのが、いちばん 効率的です。'],0,'Die Fähigkeit, selbst Probleme zu erkennen und logisch zu durchdenken, ist ebenso wichtig.'],
['だいがくかくさや きょういくきかいの ふびょうどうには どう たいおうしますか。','Wie geht man mit Unterschieden zwischen Hochschulen und ungleichen Bildungschancen um?',['しょうがくきんの かくだいや、オンラインきょうざいの かつようが ゆうこうです。','きょういくは じこせきにんなので、しえんは ぜんぶ やめる べきです。','すべての だいがくを ひとつに とうごうすれば、かくさは きえます。'],0,'Mehr Stipendien und der Einsatz von Online-Lehrmaterialien sind wirksam.'],
['しょうがいがくしゅうが じゅうように なっている りゆうは なんでしょうか。','Warum gewinnt lebenslanges Lernen an Bedeutung?',['しゃかいや ぎじゅつの へんかが はやく、はたらきはじめてからも まなび直しが ひつようだからです。','がっこうを そつぎょうしたら、もう べんきょうする いみは ほとんど ないからです。','しょうがいがくしゅうは しゅみのためだけで、しごとには やくだちません。'],0,'Weil sich Gesellschaft und Technik schnell wandeln und ständige Weiterbildung nötig ist.'],
['がくしゅうしゃしゅたいの じゅぎょうは、評価が むずかしく ないですか。','Ist lernendenzentrierter Unterricht nicht schwer zu bewerten?',['たしかに てんすうだけでは はかりにくいため、プロセスや はっぴょうを ふくめた 評価が いります。','評価が むずかしいなら、むかしどおり いちにちじゅう 講義する ほうが いいです。','しけんを なくして、出席だけ みて ごうかくに すれば いいでしょう。'],0,'Da Noten allein nicht reichen, braucht es Bewertungen mit Prozess und Präsentation.'],
['せんせいの ふたんけいげんも、改革を すすめる うえで ふかけつですね。','Die Entlastung der Lehrkräfte ist für eine erfolgreiche Reform ebenfalls unerlässlich.',['はい、じむさぎょうの せいりと きょういくけんきゅうの じかんかくほが たいせつです。','かいかくの しごとは ぜんぶ せんせいの じかんがいに やってもらえば いいです。','ひとを ふやさずに じゅぎょうかずだけ ふやすのが いいです。'],0,'Ja, weniger Verwaltungsarbeit und mehr Zeit für didaktische Vorbereitung sind zentral.']]],
['B2-Ziel','Unternehmensstrategie abstimmen',[
['しじょうきょうそうが きびしく なり、あたらしい せいちょうせんりゃくが ひつようです。','Der Wettbewerb auf dem Markt verschärft sich, und wir brauchen eine neue Wachstumsstrategie.',['きぞんの こきゃくきばんを まもりながら、しんきぶんやへの とうしを 段階的に すすめましょう。','りすくを さける ために、すべてを いまの まま いっさい かえずに つづけます。','しじょうちょうさを せずに、すぐ かいがいへ だいきぼに しんしゅつします。'],0,'Sichern wir die bestehende Kundenbasis und investieren schrittweise in neue Felder.'],
['しんきじぎょうを 評価する きじゅんは なにが いいですか。','Nach welchen Kriterien sollten wir neue Geschäftsfelder bewerten?',['しじょうきぼ、しゅうえきせい、そして じしゃの つよみとの 適合性を くみあわせます。','いちばん はやっている ぶんやなら、りえきりつは 考えずに しんしゅつします。','しゃちょうの ちょっかんだけで きめるのが、いちばん せいかくです。'],0,'Marktgröße, Rentabilität und die Passung zu den eigenen Stärken kombinieren.'],
['ざいむあんていせいを たもちながら、とうしを おこなうには？','Wie investiert man, ohne die finanzielle Stabilität zu gefährden?',['しきんけいかくを めいかくにし、りすくぶんさんと そんえきぶんきてんの かくにんが じゅうようです。','ざんだかを かくにんせず、かりいれを ふやせるだけ ふやして とうしします。','とうしは すべて あきらめて、げんきんを ぜんぶ ためておく ほうが いいです。'],0,'Mit klarem Finanzplan, Risikostreuung und Blick auf die Gewinnschwelle.'],
['きぎょうていけいや れんけいの かのうせいは どう みますか。','Wie schätzen Sie die Möglichkeiten von Kooperationen und Allianzen ein?',['たがいの ぎじゅつや はいそうもうを いかせれば、しじょうしんにゅうが はやくなります。','他社と 協力すると ひみつが もれるので、かならず どくりつだけで すすめるべきです。','ていけいは けいやくの 確認が めんどうなので、メリットは ありません。'],0,'Wenn Technik und Vertriebsnetz sich ergänzen, beschleunigt das den Markteintritt.'],
['では、ちゅうきけいかくの ドラフトを しじょうちょうさけっかと ともに ていしゅつします。','Dann reiche ich den Entwurf des mittelfristigen Plans samt Marktanalyse ein.',['ありがとうございます。きぎょうりんりと とうめいせいの てんも 盛り込んでください。','ちょうさけっかは 省いて、りえきの 目標すうじだけ 大きく かいてください。','ドラフトは 不要なので、すぐに しんきじぎょうを かいししましょう。'],0,'Danke. Bitte berücksichtigen Sie auch Unternehmensethik und Transparenz.']]],
['B2-Ziel','Krisenmanagement im Unternehmen',[
['きゅうな しすてむしょうがいに より、一部で さーびすが ていししています。','Durch einen plötzlichen Systemausfall ist der Dienst teilweise unterbrochen.',['まず げんいんの ちょうさと、りようしゃへの じんそくな じょうほうかいじを ゆうせんしましょう。','げんいんが わかるまで、おきゃくさまには なにも いわずに だまっていましょう。','だれが わるいか さがすことが、いちばん さいしょに やるべき ことです。'],0,'Zuerst Ursache ermitteln und die Nutzenden rasch und offen informieren.'],
['ふっきゅうまでの じかんは どのくらいと みこまれますか。','Wie lange wird die Wiederherstellung voraussichtlich dauern?',['いちじ的な だいたいしゅだんで うごかし、ほんかくふっきゅうの 見通しを にじかんごとに ほうこくします。','だいじょうぶなので、あしたに なれば かってに なおると つたえておきます。','はっきり わからないので、いちねんかかる かも しれないと いいます。'],0,'Wir nutzen vorläufige Ersatzwege und berichten alle zwei Stunden über den Stand.'],
['こきゃくからの といあわせが しゅうちゅうした ときの たいおうは？','Wie reagieren wir, wenn sich Kundenanfragen häufen?',['よく ある しつもんを こうかいし、そうだんまどぐちの じんいんを いちじ的に ふやします。','でんわの せんを きって、しずかに なるまで まちます。','すべての といあわせに、おなじ みじかい 文面で こたえず に おきます。'],0,'Häufige Fragen veröffentlichen und den Support vorübergehend personell aufstocken.'],
['さいはつぼうしの ために、どんな きろくを のこすべきですか。','Welche Dokumentation sollten wir zur Vorbeugung künftiger Vorfälle anlegen?',['発生から ふっきゅうまでの じけいれつと、けいかくした 改善さくを さいがいきろくに まとめます。','こわい けいけんは はやく わすれる ほうが いいので、きろくは のこしません。','たんとうしゃの せいにして、しくみの 見直しは しません。'],0,'Den zeitlichen Ablauf und die geplanten Verbesserungen genau im Vorfallsbericht festhalten.'],
['ふだんからの ひなんくんれんと ほしゅてんけんが、いざという ときに 効きますね。','Regelmäßige Übungen und Wartung zahlen sich im Ernstfall aus.',['まったく そのとおりで、ききかんりけいかくを ねんに いっかいは みなおすべきです。','もんだいが おきた ことが ないなら、くんれんは じかんの むだです。','けいかくは いちど つくれば、じゅうねんかん かえなくて いいです。'],0,'Absolut – der Krisenmanagementplan sollte mindestens einmal jährlich überprüft werden.']]],
['B2-Ziel','Wissenschaftliche Studie bewerten',[
['この ろんぶんの けつろんは、そのまま しんらいしても いいでしょうか。','Können wir der Schlussfolgerung dieser Studie ohne Weiteres trauen?',['まず ひょうほんすうと ちょうさしゅほうを 確認し、再現性があるか みるべきです。','タイトルが 魅力的であれば、なかみの ぶんせきは 読まなくても いいです。','有名な ひとが かいた ものなら、ぎもんを もつ 必要は ありません。'],0,'Zuerst sollten Stichprobengröße, Methode und Reproduzierbarkeit geprüft werden.'],
['そうかんかんけいと いんがかんけいが こんどうされている てんが きになります。','Mich stört, dass Korrelation und Kausalität vermischt werden.',['するどい してきですね。ほかに えいきょうする かんきょうへんすうも 検証すべきです。','ふたつが 同時に うごくなら、かならず ひとつが げんいんです。','ことばの ちがいは たいしたことが ないので、そのまま 結論にして いいです。'],0,'Guter Punkt. Auch andere Einflussvariablen müssen überprüft werden.'],
['しゅうしろんぶんや さんこうぶんけんとの ひかくは おこないましたか。','Haben Sie sie mit Abschlussarbeiten und weiterer Fachliteratur verglichen?',['はい、ぶんけんちょうさを かさねて、むじゅんする けっかも 確認しました。','じぶんの 仮説に あう けっかだけ えらんで、ほかは みませんでした。','さんこうぶんけんは ふるいので、ぜんぶ はずして いいと おもいます。'],0,'Ja, durch umfassende Literaturrecherche wurden auch widersprüchliche Ergebnisse geprüft.'],
['すうちかいせきで ゆういさが でた 場合も、じっしつ的な いみは べつですよね。','Auch bei statistischer Signifikanz ist die praktische Bedeutung noch eine eigene Frage.',['そのとおりです。とうけいてきな すうじだけでなく、げんばでの ゆうようせいも はんだんします。','ゆういささえ あれば、どんな ちいさな 差でも おおきな せいかです。','すうじが むずかしい ときは、かんじょうてきな いんしょうで きめます。'],0,'Genau. Neben dem statistischen Wert muss auch der reale Nutzen beurteilt werden.'],
['では、ひかくけんしょうを ふくめた うえで、さいしゅうけっかを ほうこくしましょう。','Dann berichten wir die Endergebnisse inklusive vergleichender Überprüfung.',['はい、げんかいてんも しょうじきに しるせば、ろんりてきな せっとく力が たかまります。','げんかいてんを かくと 弱く みえるので、いい ところだけ かきます。','けんしょうは あとまわしにして、すぐ げんこうを しゅっぱんしましょう。'],0,'Ja, das ehrliche Benennen von Grenzen erhöht die logische Überzeugungskraft.']]],
['B2-Ziel','Energieversorgung planen',[
['でんりょくしょうひが ぞうかする なか、あんていした きょうきゅうを どう たもちますか。','Wie sichern wir eine stabile Stromversorgung bei steigendem Verbrauch?',['はつでんせつびの たようかと、ちくでんしすてむの 導入を くみあわせる べきです。','せきたんしげんだけに たよれば、しょうらいも ずっと あんしんです。','でんりょくふそくに なったら、こうじょうと いえを ぜんぶ とめるしか ありません。'],0,'Eine Mischung aus vielfältigen Kraftwerken und Speichersystemen ist sinnvoll.'],
['たいようこうはつでんや ふうりょくはつでんには、てんこうの 影響が ありますね。','Solar- und Windkraft sind stark wetterabhängig.',['そのため、そうでんせんの 整備と、ねつこうりつの いい じゅようちょうせいが ふかけつです。','てんきに 左右される ため、さいせいかのうえねるぎーは すべて やめるべきです。','はつでんりょうは いつも おなじなので、かぜや たいようは かんけいありません。'],0,'Daher sind ausgebaute Netze und gute Laststeuerung unverzichtbar.'],
['でんりょくじゆうかは、りようしゃに どんな えいきょうを あたえましたか。','Wie hat die Liberalisierung des Strommarkts die Verbraucher beeinflusst?',['せんたくしが ふえた いっぽうで、かかくへんどうや せいさくの かだいの 理解も いります。','だれでも むりょうで でんきが つかえる ように なりました。','えらぶ かいしゃが ひとつに なって、かかくも あがりませんでした。'],0,'Mehr Auswahlmöglichkeiten, aber auch mehr Bedarf, Preisschwankungen und Politik zu verstehen.'],
['げんゆゆにゅうへの いぞんを へらす いみも おおきいですね。','Auch die geringere Abhängigkeit von Erdölimporten ist wichtig.',['はい、あんぜんほしょうの かんてんからも、こくないしげんの かつようが じゅうようです。','ゆにゅうした ほうが いつでも やすいので、いぞんして いても もんだいありません。','しげんは 無限に あるので、きに する 必要は ありません。'],0,'Ja, auch sicherheitspolitisch ist die Nutzung heimischer Ressourcen entscheidend.'],
['かんきょうふかと 経済性の ばらんすを、こうへいに はんだんしたいですね。','Umweltbelastung und Wirtschaftlichkeit sollten ausgewogen beurteilt werden.',['はい、とうめいせいの ある でーたを もとに、こくみん的な たいわを すすめましょう。','どちらか かたほうだけ えらべば、議論は いりません。','コストだけ 下がれば、かんきょうへの えいきょうは むしして いいです。'],0,'Ja, führen wir eine offene Debatte auf Grundlage transparenter Daten.']]],
['B2-Ziel','Kulturförderung und Erhalt',[
['でんとうぶんかや むけいぶんかざいを、つぎの せだいに どう つたえていきますか。','Wie geben wir traditionelle Kultur und immaterielles Kulturerbe an die nächste Generation weiter?',['ぶんかしせつでの てんじだけでなく、たいけんや きょういくとの れんけいが じゅうようです。','むかしの ものは ふるいので、しぜんに なくなっても かまいません。','しゃしんだけ のこせば、じっさいの けいしょうは ふようです。'],0,'Neben Ausstellungen in Kultureinrichtungen sind Mitmachangebote und Bildung wichtig.'],
['こうてきしえんを おこなう ばあい、ひょうげんの じゆうは どう まもるべきですか。','Wie sollte man die Freiheit des Ausdrucks bei öffentlicher Förderung wahren?',['せいじてきな ちゅうりつせいをつらぬき、しゅさいしゃが いない 審査を こころがけます。','しえんする 側の 好みに あわない さくひんは、すべて 禁止すべきです。','ぶんかには じゆうが ありすぎるので、政府が 内容を 全部 きめます。'],0,'Durch politische Neutralität und unabhängige Begutachtung.'],
['ちいきぶんかと かんこうを むすびつける とりくみは どう みますか。','Wie bewerten Sie Ansätze, regionale Kultur mit Tourismus zu verbinden?',['しゅうえきが ほぜんひに つながる いっぽうで、過度の こんざつへの たいさくも いります。','かんこうきゃくは くるだけで いいので、ちいきの せいかつは かんがえなくて いいです。','でんとうを かんこうようだけに 単純化して、ほんらいの いみは けしましょう。'],0,'Einnahmen helfen dem Erhalt, doch es braucht Maßnahmen gegen Überlastung.'],
['どくしゃそうや 若い せだいの 関心を たかめる くふうは？','Welche Ideen fördern das Interesse der Leserschaft und junger Generationen?',['でじたる化や ほんやくを すすめて、こくさい的な こうりゅうを ひろげます。','あたらしい ばいたいを さけて、かみの ほんだけを ずっと まもります。','興味がない ひとは しかたがないので、せんでんは ぜんぶ やめます。'],0,'Digitalisierung und Übersetzungen nutzen, um den internationalen Austausch auszubauen.'],
['ぶんかてきかちを ながい めであたためる しせいが もとめられますね。','Es braucht die Haltung, kulturellen Wert langfristig zu pflegen.',['はい、たんき的な 利益だけでなく、しゃかいの ゆたかさとして 評価すべきです。','すぐ おかねに ならない ぶんかは、とうしする かちが ありません。','げいじゅつは しゅみの せかいなので、しゃかいとは かんけいありません。'],0,'Ja, man sollte ihn nicht nur nach kurzfristigem Profit, sondern als gesellschaftlichen Reichtum bewerten.']]],
['B2-Ziel','Verbraucherschutz stärken',[
['いんたーねっとつうはんの ぞうかに つれて、けいやくトラブルも ふえています。','Mit dem Wachstum des Onlinehandels nehmen auch Vertragsprobleme zu.',['ひょうじの めいかくかと、しょうひしゃしえんの まどぐちきょうかが ひつようです。','かう がわが すべて わるいので、きせいする ひつようは ありません。','きまりを 読まない ひとの ために、かいしゃが たいおうする 必要は ありません。'],0,'Klare Angaben und eine Stärkung der Verbraucherberatungsstellen sind nötig.'],
['かがくや せいぞうぶつせきにんの せつめいは、どのくらい ぐたいてきであるべきですか。','Wie konkret sollten Angaben zu Preisen und Produkthaftung sein?',['てすうりょうや かいしゅうほうほうまで、だれにでも わかる 言葉で 示すべきです。','ちいさい もじで かいて おけば、せきにんは すべて まぬがれます。','ひつような ときだけ でんわで こたえ、うぇぶには のせなくても いいです。'],0,'Bis hin zu Gebühren und Rückrufverfahren in leicht verständlicher Sprache.'],
['こじんにんしょうや けいやくかくにんの しょりも だいじですね。','Auch persönliche Authentifizierung und Vertragsbestätigungen sind wichtig.',['はい、でんしけいやくでも どういの 記録と 取り消し手順を 整えるべきです。','ぱすわーどさえ いらなければ、てつづきが はやくて いちばんです。','いんたーねっとでは けいやくが 有効に ならない ため、かくにんは ふようです。'],0,'Ja, auch bei digitalen Verträgen müssen Einwilligungsnachweis und Widerruf klar geregelt sein.'],
['きぎょうがわに とって、ほごせいさくを まもる いみは なんでしょうか。','Welchen Sinn hat die Einhaltung von Schutzregeln für Unternehmen?',['こきゃくしんらいの けいせいと、ぶらんどかちの 向上に ちょくせつ つながります。','コストが かさむだけなので、ほうりつの ぎりぎりで やっていくべきです。','こきゃくは やすければ なんでも かうため、しんらいは あまり じゅうようではないです。'],0,'Sie stärkt direkt das Kundenvertrauen und den Markenwert.'],
['こうへいな しじょうを まもる ことが、ちょうき的な 成長の どだいですね。','Ein fairer Markt ist das Fundament für langfristiges Wachstum.',['まさに そのとおりで、せいどの 見直しと じょうほうこうかいが かぎになります。','じゆうに やれば よくなり、しじょうの ルールは ない ほうが いいです。','しょうひしゃと きぎょうは いつも 対立する ものなので、協力は できません。'],0,'Genau – regelmäßige Prüfung der Regeln und Transparenz sind entscheidend.']]],
['B2-Ziel','Medienkompetenz fördern',[
['じょうほうが あふれる じだいに、市民に もとめられる 力とは なんでしょうか。','Welche Fähigkeit brauchen Bürgerinnen und Bürger in einer Zeit der Informationsflut?',['こんきょと しょうこを 確認し、しゅかんてきな 意見と じじつを わけて 考える 力です。','おおく シェアされている じょうほうほど ただしいと はんだんする 力です。','めんどうな はなしは さけて、みじかい どうがだけ みる 力です。'],0,'Quellen und Belege prüfen sowie Meinungen und Fakten trennen können.'],
['うわさや ごかいが 拡散しやすい りゆうは なんでしょうか。','Warum verbreiten sich Gerüchte und Missverständnisse so leicht?',['かんじょうてきな はんのうを さそう 表現や、アルゴリズムの えいきょうが あります。','ひとが いつも ろんりてきに かんがえすぎる からです。','でーたを よく よむ ひとが おおすぎる からです。'],0,'Wegen emotionaler Formulierungen und der Wirkung von Algorithmen.'],
['ほうどうきかんの やくわりは どのように かわって きましたか。','Wie hat sich die Rolle der Medien verändert?',['はやさ だけでなく、さいかくにんの てっていと せいじの とうめいせいへの 貢献が もとめられます。','しゅざいを やめて、えすえぬえすの とうこうを そのまま 流せば じゅうぶんです。','すべての きじを いちにちで 消す ように なりました。'],0,'Neben Tempo zählen gründliche Prüfung und der Beitrag zur Transparenz.'],
['がっこうで おこなう きょういくでは、なにを おしえるべきですか。','Was sollte in der Schule dazu vermittelt werden?',['いんようの ルールや、ちてきざいさんほご、そして 情報源の ひかく方法です。','てきとうな きじを そのまま 写して はっぴょうする やりかたです。','いんたーねっとは すべて きけんなので、いっさい つかわない 方法です。'],0,'Zitierregeln, Schutz geistigen Eigentums und den Vergleich von Quellen.'],
['ぎろんを ふかめる ために、あいての たちばへの きょうかんも だいじですね。','Für tiefere Diskussionen ist auch Empathie für die andere Seite wichtig.',['はい、ひはんだけでなく、たいわを 通じて 相互理解を めざすべきです。','あいての いけんは すべて ひていして、じぶんの しゅちょうだけ おしとおします。','ちがう 考えの ひととは、はなしあわない ほうが あんぜんです。'],0,'Ja, nicht nur kritisieren, sondern über Dialog Verständnis suchen.']]],
['B2-Ziel','Kreislaufwirtschaft umsetzen',[
['大量しょうひの しくみから、じゅんかんがたけいざいへ うつるには なにが 必要ですか。','Was ist nötig, um von der Massenkonsumgesellschaft zur Kreislaufwirtschaft zu wechseln?',['せいひんの せっけいだんかいから、しゅうりしやすさや りさいくるりつを 組み込む ことです。','できた ごみを ぜんぶ 海に はこべば、もんだいは 解決します。','うりあげを ふやすため、わざと こわれやすく つくる ことです。'],0,'Schon im Produktdesign Reparierbarkeit und hohe Recyclingquoten einplanen.'],
['しげんせいさんせいを たかめる ぐたいてきな とりくみは ありますか。','Gibt es konkrete Maßnahmen, um die Ressourcenproduktivität zu steigern?',['さんぎょうはいきぶつの さいりようや、しげんの シェアリングが こうかてきです。','ざいりょうを おおめに かって、あまった ものは ぜんぶ すてることです。','りさいくるは 費用がかかるので、あたらしい しげんだけ ほりつづけます。'],0,'Die Wiederverwendung von Industrieabfällen und die gemeinsame Nutzung von Ressourcen.'],
['きぎょうが かんきょうかいけいを おこなう いみは なんでしょうか。','Welchen Sinn hat Umweltbilanzierung für Unternehmen?',['かんきょうふかの ていげん状況を すうちで 把握し、とうし家への せつめいに いかせます。','ほうこくしょを あつく 見せるためだけの、けいしき的な 作業です。','りえきを かくすために つかう ひみつの しりょうです。'],0,'Sie erfasst die Senkung von Umweltbelastungen in Zahlen und dient der Transparenz.'],
['しょうひしゃの こうどうへんようも だいじですよね。','Auch eine Verhaltensänderung der Verbraucher ist wichtig.',['はい、ながく つかう しゅうかんや、りぺあサービスの 選択が しじょうを うごかします。','ひとりひとりの せんたくは 影響が ないため、きに しなくて いいです。','あたらしい しょうひんを まいつき かいなおすのが、けいざいには いちばんです。'],0,'Ja, längere Nutzung und die Wahl von Reparaturdiensten bewegen den Markt.'],
['せいふと きぎょう、しみんが 連携して はじめて けっかが でますね。','Erst durch das Zusammenspiel von Staat, Wirtschaft und Bürgerschaft zeigen sich Ergebnisse.',['はい、きせいと 技術革新、そして せいかつの くふうを あわせて すすめましょう。','だれか ひとりの せきにんに してしまえば、ほかは 休んで いいです。','かんきょうの ことは むずかしいので、せつめいなしで きめましょう。'],0,'Ja, Regulierung, Innovation und Alltagspraxis sollten Hand in Hand gehen.']]],
['B2-Ziel','Internationale Kooperation',[
['こくさいもんだいの かいけつには、たこくかんの たいわが 不可欠ですね。','Für die Lösung globaler Probleme ist multilateraler Dialog unverzichtbar.',['はい、文化てきりかいを ふかめ、きょうつうもくひょうに むけて こうしょうする ひつようが あります。','じこくの りえきだけ おしとおせば、こくさいきょうりょくは しぜんに すすみます。','がいこうかんけいは じかんが かかるため、じょうやくは すべて 破棄すべきです。'],0,'Ja, kulturelles Verständnis vertiefen und auf gemeinsame Ziele hin verhandeln.'],
['ぼうえききょうていを むすぶ ときの 課題は なんでしょうか。','Worin liegen die Herausforderungen beim Abschluss von Handelsabkommen?',['かんぜいの ていげんと、こくないのうぎょうや ろうどう者の ほごの ばらんすです。','すべての もの を むぜいで ゆにゅうすれば、だれにも ふまんは でません。','あいての くにの じじょうは しる 必要が ありません。'],0,'In der Balance zwischen Zollsenkung und Schutz heimischer Landwirtschaft und Beschäftigter.'],
['じんどうしえんや かいはつえんじょで きをつける てんは？','Worauf ist bei humanitärer Hilfe und Entwicklungshilfe zu achten?',['げんちの ニーズに おうじて、じりつを ささえる しくみづくりを 目指します。','あいての いけんを きかずに、余った ぶっしを おくりつづけます。','いちじきだけ おかねを だして、そのごの 確認は しません。'],0,'Am lokalen Bedarf orientieren und Strukturen für Eigenständigkeit aufbauen.'],
['こくさいきかんの とうめいせいや 改革も ぎろんされていますね。','Auch Transparenz und Reformen internationaler Organisationen werden diskutiert.',['はい、せかいきぼの 課題に たいおうするため、せいどせっけいの みなおしが いります。','こくさいきかんは かえられない ため、議論しても いみが ありません。','ひょうけつを なくして、ひとつの くにだけで 決定するべきです。'],0,'Ja, um globalen Aufgaben gerecht zu werden, müssen Strukturen überprüft werden.'],
['へいわいじかつどうを つづけるうえで、いちばん たいせつな しせいは？','Welche Haltung ist am wichtigsten für die Fortsetzung von Friedensmissionen?',['ちいきの ひとびととの しんらいけいせいと、こくさいほうの そんちょうです。','たいわを しないで、つよい ことばだけで 抑える ことです。','きんちょうが たかまったら、すぐに ぜんいんが はなれて かえることです。'],0,'Vertrauensbildung mit der lokalen Bevölkerung und Achtung des Völkerrechts.']]],
['B2-Ziel','Konfliktlösung im Management',[
['えいぎょうぶと かいはつぶの あいだで、のうきの 認識が くいちがっています。','Zwischen Vertrieb und Entwicklung gibt es unterschiedliche Vorstellungen zur Lieferfrist.',['まず りょうほうの しゅちょうを せいりし、きょうつうの もくひょうを さいかくにんしましょう。','かいはつぶが おそい せいにして、えいぎょうぶの いけんだけ 採用します。','だれが わるいか みんなの前で 厳しく せめる べきです。'],0,'Zuerst die Standpunkte beider Seiten ordnen und das gemeinsame Ziel erneut klären.'],
['ぎょうむの たいりつが かんじょうてきに なった ときは、どう しますか。','Was tun Sie, wenn ein sachlicher Konflikt emotional wird?',['いったん れいせいに なる じかんを おき、じじつと でーたに もとづいて はなしあいます。','もっと こえを おおきく して、どちらが 正しいか 競争させます。','きまずい ので、そのもんだいは みなかった ことに します。'],0,'Kurz abkühlen lassen und auf Grundlage von Fakten und Daten weiterreden.'],
['げんばからの ていあんを とりいれる しくみは ありますか。','Gibt es eine Möglichkeit, Vorschläge aus der Praxis einzubeziehen?',['はい、ていれいの きょうぎの ばを つくり、ていあんの 採否りゆうも 共有します。','うえから きめた ことに たいして、げんばから いけんを だすのは 禁止です。','ていあんは あつめるだけで、へんじは する必要は ありません。'],0,'Ja, über regelmäßige Runden und transparente Rückmeldung zur Entscheidung.'],
['さい発を ふせぐには、けいやくや ぎょうむの 境界を どう すべきですか。','Wie sollten Zuständigkeiten geregelt werden, um Wiederholungen zu vermeiden?',['せきにんしゃと しめきりを ぶんしょで めいかくに し、しんちょくを かくにんしあいます。','すべてを あいまいにしておけば、だれかが きづいた ときに やります。','じかんの かかる 確認は 省き、そのばしのぎで たいおうします。'],0,'Verantwortliche und Fristen schriftlich klären und regelmäßig den Fortschritt abgleichen.'],
['たいりつを 建設的な 改善へ かえることが、りーだーの やくわりですね。','Konflikte in konstruktive Verbesserungen umzuwandeln, ist Aufgabe der Führung.',['はい、おたがいの しんらいを そこなわずに、ごういけいせいを めざす ことが たいせつです。','たいりつが ゼロに なるまで、あたらしい ことは しない ほうが いいです。','いつも おなじ ほうが はんだんすれば、議論は いりません。'],0,'Ja, ohne das gegenseitige Vertrauen zu beschädigen, auf tragfähige Einigung hinwirken.']]],
['B2-Ziel','Wohnungspolitik bewerten',[
['わかものの じゅうたくふたんが おもく、せいかつの 安定に えいきょうしています。','Die hohe Wohnkostenbelastung junger Menschen beeinträchtigt ihre Lebensplanung.',['ちんたいじゅうたくの ほじょや、こうきょうじゅうたくの きょうきゅうかくだいが 議論されています。','わかものは しょとくが ひくいので、いなかへ ひっこすしか ありません。','やちんが あがるほど せいかつも ゆたかに なると かんがえます。'],0,'Diskutiert werden Mietzuschüsse und der Ausbau des öffentlichen Wohnungsbaus.'],
['とちりようの きせいを ゆるめる ことには、どんな りすくが ありますか。','Welche Risiken birgt eine Lockerung von Flächennutzungsregeln?',['としこうつうの こんざつや、じゅうきょかんきょうの 悪化が おきる おそれが あります。','きせいを なくせば、みどりも じどうてきに ふえて いきます。','とちかかくは いつも 一定なので、えいきょうは ありません。'],0,'Es drohen Verkehrsüberlastung und eine Verschlechterung des Wohnumfelds.'],
['あきやの かつようは、ちいきかっせいかにも やくだちますか。','Hilft die Nutzung leerstehender Häuser auch bei der regionalen Belebung?',['はい、かいしゅうして こうきょうしせつや 移住者むけの じゅうたくに する じれいが あります。','あきやは すべて 危険なので、そのまま ほうちしておくのが いいです。','ふるい たてものに かちはないため、こわす ほかに みちは ありません。'],0,'Ja, es gibt gute Beispiele, sie zu sanieren und als Gemeinschaftsraum oder Wohnraum zu nutzen.'],
['じゅうたくの こうりつ的な いじには、どんな しえんが ありますか。','Welche Unterstützung gibt es für den effizienten Erhalt von Wohnungen?',['だんねつざいや 省えねたいさくの かいしゅうに たいする ほじょせいどが ゆうこうです。','かいしゅうは むだづかいなので、こわれた まま すみ続けるべきです。','電気代は 変わらない ため、だんねつに いみは ありません。'],0,'Förderprogramme für Dämmung und Energiespar-Sanierungen sind wirksam.'],
['じゅうたくは 市場の しょうひんであると 同時に、せいかつの きばんですよね。','Wohnen ist Marktware und zugleich Lebensgrundlage.',['まさに そうです。けいざいの こうりつと、しゃかいてきほうせつの りょうてんから 考えましょう。','もうかるか どうかだけで はんだんし、せいかつの 安定は むしします。','せいかつの ことだけ 考えて、ざいむけいかくは わすれて いいです。'],0,'Genau. Betrachten wir sowohl wirtschaftliche Effizienz als auch soziale Teilhabe.']]],
['B2-Ziel','Digitalisierung der Verwaltung',[
['ぎょうせいの てつづきが まだ 紙や はんこに たよっていて、じかんが かかります。','Verwaltungsverfahren stützen sich noch auf Papier und Stempel und dauern lange.',['おんらいんしんせいと でんししょうめいの 整備により、こじんの ふたんを へらせます。','かみの しょるいを さらに ふやせば、あんぜんせいが たかまります。','でじたるかは むずかしいので、いっさい 変える 必要は ありません。'],0,'Online-Anträge und digitale Signaturen senken den Aufwand für die Bevölkerung.'],
['こうれいしゃなど、でじたるに なれていない ひとへの はいりょは？','Wie berücksichtigt man ältere Menschen oder Personen ohne digitale Routine?',['まどぐちたいおうも 残しつつ、やさしい あんないと しえんを じゅうじつさせます。','なれていない ひとは しかたないので、てつづきを あきらめてもらいます。','すべての ひとに、きょうじゅうに あぷりの つかいかたを 強制します。'],0,'Die Schalterbetreuung erhalten und zugleich verständliche Hilfen anbieten.'],
['しすてむを とうごうする 際の さいだいの 課題は なんでしょうか。','Was ist die größte Herausforderung bei der Zusammenlegung von Systemen?',['きょうつうきばんの せっていと、じょうほうせきにんや あんぜんかんりの てってい です。','でーたを ぜんぶ ひとつの ふぁいるに いれるだけで 完了します。','そうさせいは あとまわしにし、見た目だけ あたらしく します。'],0,'Der Aufbau einer gemeinsamen Plattform samt Datenschutz und Sicherheitsmanagement.'],
['ちほうざいせいの ふたんを へらす くふうは ありますか。','Gibt es Wege, die finanzielle Belastung der Kommunen zu senken?',['ふくすうの しちょうそんで きょうどうの しくみを 運営すれば、こすとを 抑えられます。','すべての まちが べつべつに だいきぼな しすてむを つくるべきです。','ひようを けずるため、あんぜんたいさくを すべて 省略します。'],0,'Gemeinsam betriebene Systeme mehrerer Kommunen senken die Kosten.'],
['べんりさだけでなく、こうきょうせいへの しんらいが せいこうの かぎですね。','Nicht nur Komfort, sondern Vertrauen in die Öffentlichkeit ist der Schlüssel zum Erfolg.',['はい、ぎょうせいかいかくの 目的と こうかを わかりやすく 説明すべきです。','かいはつさえ 終われば、じゅうみんへの せつめいは 不要です。','てつづきは いつも むずかしくしておく ほうが、せいどが まもられます。'],0,'Ja, Ziel und Nutzen der Verwaltungsreform müssen klar erklärt werden.']]],
['B2-Ziel','Bioethik und Forschung',[
['いでんしそうさや さいせいりょうほうの しんぽは、おおいなる きぼうを もたらしています。','Fortschritte in Gentechnik und Regenerationstherapie wecken große Hoffnungen.',['いっぽうで、せいめいりんりや ちょうき的な あんぜんせいの ぎろんも 不可欠です。','ぎじゅつが できるなら、りんりの もんだいは かんがえなくて いいです。','あたらしい ちりょうは すべて きけんなので、けんきゅうを 全面きんしにします。'],0,'Zugleich sind Debatten über Bioethik und langfristige Sicherheit unverzichtbar.'],
['どうぶつじっけんの ありかたは、どう かわって きていますか。','Wie verändert sich der Umgang mit Tierversuchen?',['どうぶつふくしの 観点から、さいしょうげんに 抑え、だいたいほうほうの かいはつを 進めています。','けっかを はやく えるため、ひつようのない じっけんも 増やす べきです。','りんりてきな 配慮は いっさい なく、じゆうに おこなえます。'],0,'Aus Tierschutzgründen werden sie reduziert und Alternativmethoden entwickelt.'],
['いでんしじょうほうの とりあつかいで、とくに 気をつける てんは？','Worauf ist beim Umgang mit genetischen Informationen besonders zu achten?',['さべつや ふせいな りようを ふせぐため、きびしい ほごきじゅんと どういが 必要です。','びょうきを 予防するため、だれでも じゆうに しらべられる べきです。','かぞくの じょうほうでも、せつめいなしで かいしゃへ ていきょうできます。'],0,'Strenge Schutzstandards und Einwilligung gegen Diskriminierung und Missbrauch.'],
['かがくしゃの けんきゅうりんりを まもるには、なにが じゅうようですか。','Was ist wichtig, um die Forschungsethik der Wissenschaftler zu sichern?',['どくりつした 審査の しくみと、こうへいな じょうほうかいじが もとめられます。','けんきゅうしゃの 良心だけに まかせ、チェックは いっさい しません。','けっかが わるければ、すうじを 修正して はっぴょうします。'],0,'Unabhängige Prüfung und faire Offenlegung der Ergebnisse.'],
['しゃかい全体で 納得の いく さいせんを 探りつづけることが たいせつですね。','Die ganze Gesellschaft sollte gemeinsam tragfähige Grenzen ausloten.',['はい、かがくの せつめいと しみんの たいわを くりかえす ことが じゅうようです。','せんもんかだけで 秘密裏に 決定するほうが あんぜんです。','しゃかいの いけんは いつも 変わるため、議論する いみが ありません。'],0,'Ja, verständliche Wissenschaftskommunikation und öffentlicher Dialog sind zentral.']]],
['B2-Ziel','Verkehrsplanung der Zukunft',[
['としこうつうの じゅうたいと はいしゅつりょうを へらすには、なにが こうかてきですか。','Was ist wirksam gegen Stau und Emissionen im Stadtverkehr?',['こうきょうこうつうの 利便性を たかめ、じてんしゃや とほとの 連携を つよめる ことです。','どうろを せまく せずに、くるまの かずだけ もっと ふやす ことです。','でんしゃの うんちんを さげては いけないので、かかくを あげつづけます。'],0,'Den öffentlichen Verkehr attraktiver machen und besser mit Rad- und Fußverkehr verknüpfen.'],
['いどうせいの かくほは、こうれいしゃや しょうがいしゃにも じゅうようですよね。','Gesicherte Mobilität ist auch für Ältere und Menschen mit Behinderung zentral.',['はい、段差の 解消や わかりやすい 案内により、だれでも あんしんして うごけます。','いどうできない ひとは、ずっと いえに いる ほうが あんぜんです。','えきの せつびかいぜんは 費用が たかいので、さきおくりにします。'],0,'Ja, barrierefreie Zugänge und klare Wegeführung ermöglichen sichere Mobilität für alle.'],
['こうつうじゅようの よそくに、でーたぶんせきは どう やくだちますか。','Wie hilft Datenanalyse bei der Vorhersage der Verkehrsnachfrage?',['じかんたいごとの こんざつを はあくし、うんこうけいかくを 最適化できます。','でーたを つかうと、ばすの じこくひょうを つくる 必要が なくなります。','かこの けいこうは いつも かわらないため、分析は いりません。'],0,'Sie erfasst Engpässe nach Uhrzeit und optimiert die Fahrpläne.'],
['ちほうの てつどうもうを どう 維持するかも おおきな もんだいです。','Auch der Erhalt des regionalen Schienennetzes ist eine große Frage.',['りようりつだけでなく、まちの きそ的な いどうしゅだんとして 評価すべきです。','あかじの ろせんは すべて すぐに はいしすれば、もんだいは 解決します。','りようしゃが いなくても、たいさくなしで はしりつづける だけです。'],0,'Es sollte nicht nur nach Auslastung, sondern auch als Grundversorgung bewertet werden.'],
['あんぜんと かんきょう、こすとを 総合的に みた けいかくが 必要ですね。','Wir brauchen eine Planung, die Sicherheit, Umwelt und Kosten gemeinsam bedenkt.',['そのとおりです。ながい じかんじくで 地域の すがたを えがくことが たいせつです。','どれか ひとつの 要因だけで きめれば、計画は かんたんです。','しゅだんは どうでも いいので、はやく こうじを はじめましょう。'],0,'Genau. Wir müssen das Bild der Region mit langem Zeithorizont entwerfen.']]],
['B2-Ziel','Finanzplanung für Projekte',[
['この だいきぼ ぷろじぇくとの よさんは、ちゅうき的に 見ても 妥当でしょうか。','Ist das Budget dieses Großprojekts auch mittelfristig tragfähig?',['そうしゅうにゅうと 運用ひよう、さらに 予備ひを ふくめて しんちょうに 確認すべきです。','さいしょの としの 費用だけ 足りていれば、あとの ことは きにしません。','よさんは いつも ふえるものなので、あらかじめ 計算しなくても いいです。'],0,'Gesamteinnahmen, Betriebskosten und Rücklagen müssen sorgfältig geprüft werden.'],
['きんりへんどうや ぶっかの じょうしょうは、どのくらい 見込んでいますか。','Wie stark sind Zinsänderungen und Preissteigerungen einkalkuliert?',['ふくすうの しなりおを よういし、しゅうしへの えいきょうを シミュレーションしています。','いまの きんりは ずっと かわらない と 前提して います。','わるい しなりおは 不安に なるので、あえて つくって いません。'],0,'Wir haben mehrere Szenarien vorbereitet und die Auswirkungen auf den Haushalt simuliert.'],
['しきんちょうたつの ほうほうには、どんな せんたくしが ありますか。','Welche Optionen gibt es für die Finanzierung?',['じこしほん、かりいれ、こうきょうの ほじょきんを くみあわせて 最適化します。','いちばん りそくの たかい かりいれだけで、すべて 調達します。','しきんが なくても、きせいで あつめる ことは いつでも できます。'],0,'Eine optimierte Mischung aus Eigenkapital, Krediten und öffentlichen Fördermitteln.'],
['とうしかいしゅうの 見込みが おくれた 場合の たいおうは？','Wie reagieren wir, wenn sich die Amortisation verzögert?',['段階ごとに けいえいしひょうを 確認し、ひつようなら けいかくを 縮小・修正します。','おくれても おなじ けいかくを むりに つづけ、そんしつを ひろげます。','てったいするのは はずかしいので、さいごまで かくしとおします。'],0,'Kennzahlen stufenweise prüfen und den Plan bei Bedarf anpassen oder verkleinern.'],
['ざいむの とうめいせいが、とうし家との しんらいを まもりますね。','Finanzielle Transparenz schützt das Vertrauen der Investoren.',['はい、せいかくな けっさんほうこくと、りすくの かいじを てっていしましょう。','いい すうじだけ 公開し、わるい こうもくは けして しまいます。','ほうこくは ねんに いちどではなく、ぷろじぇくとの 終了後だけで いいです。'],0,'Ja, setzen wir auf genaue Abschlüsse und konsequente Risikooffenlegung.']]],
['B2-Ziel','Akademische Präsentation verteidigen',[
['ほんじつの はっぴょうでは、けんきゅうの 独創性を どこに おきましたか。','Worin lag in Ihrem heutigen Vortrag die Originalität der Forschung?',['かこの けんきゅうで ぬけていた ちょうきの かんさつでーたを、ぶんせきした てんです。','かこの ろんぶんを そのまま まとめ直した ところが 強みです。','だれも 読まない むずかしい ことばを おおく つかった てんです。'],0,'In der Analyse langfristiger Beobachtungsdaten, die in früheren Studien fehlten.'],
['ちょうさたいしょうの せんたくに かたよりは ありませんでしたか。','Gab es bei der Auswahl der Stichprobe eine Verzerrung?',['ちいきと ねんれいの ばらつきを 意識しましたが、一部で じょうけんの 限界が あります。','まったく 限界は なく、せかいじゅうに そのまま 当てはまります。','あつめやすい ひとだけ えらびましたが、とくにもんだいは ないです。'],0,'Streuung nach Region und Alter wurde bedacht, doch bestehen gewisse Grenzen.'],
['かせつに あわなかった けっかは、どう とりあつかいましたか。','Wie sind Sie mit Ergebnissen umgegangen, die nicht zur Hypothese passten?',['かくさずに 比較し、べつの よういんが はたらいた 可能性を 考察しました。','けっかが わるかった ため、でーたから はずしてしまいました。','かせつの ほうが ただしいので、けっかの せつめいは 省きました。'],0,'Ich habe sie offen verglichen und mögliche andere Einflussfaktoren erörtert.'],
['こんごの けんきゅうかだいとしては、なにを 考えていますか。','Welche künftigen Forschungsfragen sehen Sie?',['ほかの ぶんやとの きょうどうけんきゅうを 通じ、モデルの 精度を 高めたいです。','もう かんぺきなので、これから しらべる ことは ありません。','けっかを いったん 忘れて、まったく べつの てーまに かえます。'],0,'Durch interdisziplinäre Forschung möchte ich die Genauigkeit des Modells weiter verbessern.'],
['きちょうな ごしつもん、ありがとうございました。ひきつづき 検証を 進めます。','Vielen Dank für die wertvollen Fragen. Ich führe die Überprüfung fort.',['しつもんの 要点を めもして、ろんぶんの 修正に いかしていきます。','しつもんは おぼえられない ため、このまま ていしゅつします。','ごしつもんは けんきゅうと かんけいないので、おわります。'],0,'Ich notiere mir die Kernpunkte der Fragen für die Überarbeitung der Arbeit.']]]
);
let conversation=null,dialogFilter='',dialogQuery='';
function renderDialogues(){if(dialogFilter&&!isLevelEnabled(dialogFilter))dialogFilter='';const doneMap=state.dialogDone||{},enabledC=conversations.map((c,i)=>({c,i})).filter(({c})=>isLevelEnabled(c[0])),doneCount=enabledC.filter(({i})=>doneMap[i]).length,filters=[['',L('Alle','All')],...[['A1','A1'],['A2','A2'],['B1-Ziel','B1'],['B2-Ziel','B2']].filter(([v])=>isLevelEnabled(v))],dq=dialogQuery.trim().toLowerCase(),list=enabledC.filter(({c,i})=>{const de=dialogueEn(i);return(!dialogFilter||c[0]===dialogFilter)&&(!dq||(c[1]+' '+(de?de[0]:'')).toLowerCase().includes(dq))});view.innerHTML=`${subBackBtn('practice','Praxis')}<section class="card"><h2>${L('🗣️ Dialogtraining','🗣️ Dialogue Practice')}</h2><p class="muted">${enabledC.length} ${L('Gesprächsszenen','conversation scenes')} · ${doneCount}/${enabledC.length} ${L('gemeistert. Wähle die passende Antwort und höre beide Rollen. Keine automatische Sprechbewertung.','completed. Pick the best reply and listen to both roles.')}</p><div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0">${filters.map(([val,label])=>`<button class="btn ${val===dialogFilter?'':'secondary'}" style="padding:8px 12px;min-height:38px" data-dialog-filter="${val}" aria-pressed="${val===dialogFilter}">${label}</button>`).join('')}</div><input id="dialogSearch" class="cat-search" type="search" value="${esc(dialogQuery)}" placeholder="${L('🔍 Dialog suchen…','🔍 Search dialogue…')}" style="margin-bottom:10px"><div class="grid">${list.map(({c,i})=>{const de=dialogueEn(i);return `<button class="lesson" data-conversation="${i}"><b>${doneMap[i]?'✅':'💬'} ${esc(de?de[0]:c[1])}</b><small>${esc(levelLabel(c[0]))} · ${c[2].length} ${L('Schritte','steps')}</small></button>`}).join('')||`<p class="empty">${L('Kein passender Dialog gefunden.','No matching dialogue found.')}</p>`}</div></section>`;const ds=$('#dialogSearch');if(ds)ds.oninput=e=>{dialogQuery=e.target.value;const pos=ds.selectionStart;renderDialogues();const ns=$('#dialogSearch');if(ns){ns.focus();try{ns.setSelectionRange(pos,pos)}catch{}}};view.querySelectorAll('[data-dialog-filter]').forEach(b=>b.onclick=()=>{dialogFilter=b.dataset.dialogFilter;renderDialogues()});view.querySelectorAll('[data-conversation]').forEach(b=>b.onclick=()=>{conversation={index:Number(b.dataset.conversation),pos:0,score:0,selected:null};renderConversation()})}
function renderConversation(){const c=conversation;if(!c)return;const data=conversations[c.index],de=dialogueEn(c.index),dTitle=de?de[0]:data[1],total=data[2].length;if(c.pos>=total){const done=c.score===total;if(done){state.dialogDone=state.dialogDone||{};if(!state.dialogDone[c.index]){state.dialogDone[c.index]=true;state.xp+=30;recordActivity('dialogues',1,30)}streak();save()}view.innerHTML=`<section class="card hero" style="text-align:center"><h2>${done?L('🎉 Gespräch gemeistert!','🎉 Dialogue completed!'):L('💪 Weiter üben!','💪 Keep practicing!')}</h2><p>${c.score}/${total} ${L('passende Antworten','correct replies')}</p><button id="dialogRetry" class="btn wide">${L('Noch einmal','Try again')}</button><button id="dialogBack" class="btn secondary wide" style="margin-top:10px">${L('Alle Dialoge','All dialogues')}</button></section>`;$('#dialogRetry').onclick=()=>{stopKaraoke();c.pos=0;c.score=0;c.selected=null;c.order=null;renderConversation()};$('#dialogBack').onclick=()=>{stopKaraoke();conversation=null;renderDialogues()};return}
const step=data[2][c.pos],deStep=de&&de[1]&&de[1][c.pos]?de[1][c.pos]:null,options=step[2].map((x,i)=>({text:x,correct:i===step[3]}));if(!c.order)c.order=rand(options);view.innerHTML=`<section class="card"><span class="pill">${esc(levelLabel(data[0]))} · ${esc(dTitle)} · ${c.pos+1}/${total}</span>${progress(c.pos,total)}<div class="feedback"><b>🧑 ${esc(step[0])}</b><br><small>${esc(deStep?deStep[0]:step[1])}</small></div>${kanjiHelp(step[0],data[0])}<div class="row" style="gap:8px"><button id="dialogSpeak" class="btn secondary" style="flex:1">${L('🔊 Gegenüber anhören','🔊 Listen to prompt')}</button><button id="dialogSlow" class="btn secondary">${L('🐢 Langsam','🐢 Slow')}</button>${mineBtnHtml(step[0],deStep?deStep[0]:step[1],'')}</div>${karaokeControlsHtml('dialog','dialog',L('🎤 Dialog-Karaoke','🎤 Dialogue Karaoke'))}${dialogKaraokeBoxHtml(data)}<p class="muted">${L('Wie antwortest du?','How do you reply?')}</p><div class="answers">${c.order.map((o,i)=>`<button class="answer ${c.selected!==null?(o.correct?'correct':o.text===c.selected.text?'wrong':''):''}" data-dialog-answer="${i}" ${c.selected!==null?'disabled':''}>${esc(o.text)}</button>`).join('')}</div>${c.selected!==null?`<div class="feedback">${c.selected.correct?L('✅ Passende Antwort!','✅ Great reply!'):L('💡 Passende Antwort: ','💡 Best reply: ')+esc(step[2][step[3]])}<br><small>${esc(deStep?deStep[1]:step[4])}</small></div>${kanjiHelp(step[2][step[3]],data[0])}<button id="dialogYourVoice" class="btn secondary wide">${L('🔊 Antwort anhören','🔊 Listen to reply')}</button><button id="dialogNext" class="btn wide" style="margin-top:10px">${c.pos===total-1?L('Ergebnis ansehen','See result'):L('Weiter →','Next →')}</button>`:''}<button id="dialogLeave" class="btn secondary wide" style="margin-top:10px">${L('← Zurück zu den Dialogen','← Back to dialogues')}</button></section>`;$('#dialogSpeak').onclick=()=>speakJapanese(step[0]);$('#dialogSlow').onclick=()=>speakJapanese(step[0],0.7);bindKaraokeControls('dialog','dialog',()=>dialogKaraokeLines(data),renderConversation);$('#dialogLeave').onclick=()=>{stopKaraoke();conversation=null;renderDialogues()};view.querySelectorAll('[data-dialog-answer]').forEach(b=>b.onclick=()=>{if(c.selected!==null)return;c.selected=c.order[Number(b.dataset.dialogAnswer)];const ok=c.selected.correct;if(ok)c.score++;playFeedback(ok);renderConversation();scheduleAutoNext(ok,'#dialogNext')});if(c.selected!==null){$('#dialogYourVoice').onclick=()=>speakJapanese(step[2][step[3]]);$('#dialogNext').onclick=()=>{c.pos++;c.selected=null;c.order=null;renderConversation()}}bindMineButtons(view)}

// Wortschatz-Ausbau: neue thematische Sets mit Lesung und deutscher Bedeutung.
