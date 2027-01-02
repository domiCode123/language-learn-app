'use strict';const KEY='nihongo_v2';const units=[
{id:'hira',icon:'🌸',title:deText("de.i74.63a7a6c8a734"),desc:deText("de.i74.28a19ab8d90d"),items:[['あ','a','a'],['い','i','i'],['う','u','u'],['え','e','e'],['お','o','o'],['か','ka','ka'],['き','ki','ki'],['く','ku','ku'],['け','ke','ke'],['こ','ko','ko'],['さ','sa','sa'],['し','shi','shi'],['す','su','su'],['せ','se','se'],['そ','so','so']]},
{id:'kata',icon:'🔤',title:deText("de.i74.ff92aee95ad0"),desc:deText("de.i74.1789a130ce3f"),items:[['ア','a','a'],['イ','i','i'],['ウ','u','u'],['エ','e','e'],['オ','o','o'],['カ','ka','ka'],['キ','ki','ki'],['ク','ku','ku'],['ケ','ke','ke'],['コ','ko','ko'],['サ','sa','sa'],['シ','shi','shi']]},
{id:'words',icon:'🍡',title:deText("de.i74.5416eb6e19e8"),desc:deText("de.251033518678"),items:[['ねこ',deText("de.p0.8c3d19e4e024"),'neko'],['いぬ',deText("de.p0.0e80fd31dfbc"),'inu'],['みず',deText("de.f9d96ea6c488"),'mizu'],['おちゃ',deText("de.p0.7ba792adcbec"),'ocha'],['ほん',deText("de.p0.d3645cfcf470"),'hon'],['やま',deText("de.c77f8b3a7afa"),'yama'],['そら',deText("de.p0.a3d8e72bcc32"),'sora'],['ともだち',deText("de.p0.46a090c4517d"),'tomodachi'],['ありがとう',deText("de.p0.888d82266f67"),'arigatou'],['はい',deText("de.p0.283c735c8901"),'hai'],['いいえ',deText("de.p0.70bb813787b6"),'iie'],['おはよう',deText("de.p0.f81b664457ac"),'ohayou']]},
{id:'sentences',icon:'💬',title:deText("de.89299b8644c9"),desc:deText("de.i74.b09a893f1a87"),items:[['こんにちは',deText("de.37006b8816cc"),'konnichiwa'],['こんばんは',deText("de.p0.791ebe8827ec"),'konbanwa'],['おやすみなさい',deText("de.p0.ff2690828061"),'oyasuminasai'],['おげんきですか',deText("de.p0.bd84e35a34a1"),'ogenki desu ka'],['げんきです',deText("de.p0.136c2d248af0"),'genki desu'],['すみません',deText("de.p0.f56c05bad16b"),'sumimasen'],['おねがいします',deText("de.82116f0232ab"),'onegaishimasu'],['またね',deText("de.p0.7eb8d72e2a12"),'mata ne'],['わかりません',deText("de.b61cfbdab5e5"),'wakarimasen'],['だいじょうぶです',deText("de.67221b2350bd"),'daijoubu desu']]},
{id:'grammar',icon:'🧩',title:deText("de.i74.654a9f4b9d98"),desc:deText("de.i74.8ca03d582776"),items:[['わたしは がくせいです',deText("de.680e04f40da6"),'watashi wa gakusei desu'],['これは ほんです',deText("de.53ebfb0edbc0"),'kore wa hon desu'],['これは なんですか',deText("de.282f58758533"),'kore wa nan desu ka'],['ねこが います',deText("de.6d9c6bbccd50"),'neko ga imasu'],['みずを のみます',deText("de.185208b1ad34"),'mizu o nomimasu'],['にほんごを べんきょうします',deText("de.4eb39667498f"),'nihongo o benkyou shimasu'],['これは わたしの ほんです',deText("de.bf3a1640f8d6"),'kore wa watashi no hon desu'],['おちゃが すきです',deText("de.ca5fee47a05f"),'ocha ga suki desu']]}];
// Erweiterte Lernsammlung: bestehende Indizes bleiben erhalten.
const kanaRows=[['たちつてと','ta chi tsu te to'],['なにぬねの','na ni nu ne no'],['はひふへほ','ha hi fu he ho'],['まみむめも','ma mi mu me mo'],['やゆよ','ya yu yo'],['らりるれろ','ra ri ru re ro'],['わをん','wa wo n']];
const kataRows=[['スセソ','su se so'],['タチツテト','ta chi tsu te to'],['ナニヌネノ','na ni nu ne no'],['ハヒフヘホ','ha hi fu he ho'],['マミムメモ','ma mi mu me mo'],['ヤユヨ','ya yu yo'],['ラリルレロ','ra ri ru re ro'],['ワヲン','wa wo n']];
for(const [u,rows] of [[units[0],kanaRows],[units[1],kataRows]])for(const [chars,readings] of rows){const symbols=Array.from(chars),rom=readings.split(' ');symbols.forEach((symbol,i)=>u.items.push([symbol,rom[i],rom[i]]))}
const moreWords=[['りんご',deText("de.p0.df589122eac0"),'ringo'],['みかん',deText("de.p0.5a98722ef6a5"),'mikan'],['ごはん',deText("de.p0.3894fa248c61"),'gohan'],['さかな',deText("de.p0.5e2f26b18255"),'sakana'],['にく',deText("de.p0.a47b81f5324c"),'niku'],['たまご',deText("de.p0.bf1f13143286"),'tamago'],['やさい',deText("de.2b60c89c2948"),'yasai'],['くだもの',deText("de.p0.d92c177c93df"),'kudamono'],['ぎゅうにゅう',deText("de.p0.80d09f8f95e2"),'gyuunyuu'],['くるま',deText("de.p0.c614ba7c453c"),'kuruma'],['でんしゃ',deText("de.p0.795d5b1c673b"),'densha'],['えき',deText("de.p0.9d1a1e4c7128"),'eki'],['いえ',deText("de.p0.22b78e2d5e88"),'ie'],['へや',deText("de.p0.b044143bebaf"),'heya'],['がっこう',deText("de.p0.9ac4bb0469fe"),'gakkou'],['せんせい',deText("de.p0.0c06825a8ae7"),'sensei'],['がくせい',deText("de.9332ba67845b"),'gakusei'],['かぞく',deText("de.p0.674e9d39f3b0"),'kazoku'],['はは',deText("de.p0.6ee7a40a27c1"),'haha'],['ちち',deText("de.p0.98bb217df4be"),'chichi'],['あに',deText("de.eab16b91cb16"),'ani'],['あね',deText("de.e717de4428a3"),'ane'],['おとうと',deText("de.01819eef2a4c"),'otouto'],['いもうと',deText("de.6cbff6ab544f"),'imouto'],['あさ',deText("de.p0.789c42c4f96c"),'asa'],['ひる',deText("de.p0.67d6e59c2985"),'hiru'],['よる',deText("de.p0.7898087a7ae3"),'yoru'],['きょう',deText("de.4039fd1ec270"),'kyou'],['あした',deText("de.9e8de56b2d95"),'ashita'],['きのう',deText("de.p0.919025eab667"),'kinou'],['いま',deText("de.a7e45d6daa63"),'ima'],['とけい',deText("de.p0.1c78be3b65a1"),'tokei'],['あか',deText("de.p0.ab9513c76404"),'aka'],['あお',deText("de.p0.c2ca4aa6bbc1"),'ao'],['しろ',deText("de.a1e4f98386d1"),'shiro'],['くろ',deText("de.p0.4b436dc5eb76"),'kuro'],['おおきい',deText("de.e088b812980a"),'ookii'],['ちいさい',deText("de.p0.ac1ad65ace4f"),'chiisai'],['あたらしい',deText("de.1a8bb4a1e4a2"),'atarashii'],['ふるい',deText("de.p0.e974d5c675d0"),'furui'],['たかい',deText("de.p0.cf89a62a4851"),'takai'],['やすい',deText("de.5aed1e03fb2c"),'yasui'],['あつい',deText("de.611899e12d0e"),'atsui'],['さむい',deText("de.p0.6af77b9a8bb2"),'samui'],['おいしい',deText("de.p0.b5a9cf0528ed"),'oishii'],['はやい',deText("de.a868b87de30e"),'hayai'],['おそい',deText("de.4e279b9e13aa"),'osoi'],['たべる',deText("de.p0.1c3c8bc4c1fb"),'taberu'],['のむ',deText("de.p0.a78ac8354353"),'nomu'],['みる',deText("de.p0.0bccbb543188"),'miru'],['きく',deText("de.63010cc9b2bd"),'kiku'],['よむ',deText("de.p0.0e2670291e40"),'yomu'],['かく',deText("de.p0.c777453da965"),'kaku'],['はなす',deText("de.p0.6f43892e78f0"),'hanasu'],['いく',deText("de.p0.fb8a7fa5198a"),'iku'],['くる',deText("de.p0.a71908c3c2c9"),'kuru'],['かえる',deText("de.7568444764fb"),'kaeru'],['ねる',deText("de.p0.dde402c7bcf8"),'neru'],['おきる',deText("de.p0.f201e4ca5948"),'okiru'],['かう',deText("de.p0.9da27e5a5539"),'kau'],['あるく',deText("de.6c3751f2f0c5"),'aruku'],['はしる',deText("de.p0.98fcdaf35841"),'hashiru'],['あそぶ',deText("de.p0.83b699c50c92"),'asobu'],['べんきょうする',deText("de.p0.195aec5bf794"),'benkyou suru'],['しごと',deText("de.p0.5b8dd05c2cb3"),'shigoto'],['やすみ',deText("de.p0.b452499f5710"),'yasumi'],['てんき',deText("de.p0.72a9fa326d00"),'tenki'],['あめ',deText("de.p0.eb5c821caab9"),'ame'],['ゆき',deText("de.p0.056098dc63cd"),'yuki'],['かぜ',deText("de.p0.142b5758f344"),'kaze'],['はな',deText("de.p0.846bb45bc11b"),'hana'],['き',deText("de.p0.ea5e682de8b7"),'ki'],['うみ',deText("de.p0.be9491a982a7"),'umi'],['かわ',deText("de.p0.200b8c04671b"),'kawa'],['みち',deText("de.ee5a7573a751"),'michi'],['まち',deText("de.p0.0d10947f2d7d"),'machi'],['みせ',deText("de.p0.32ee84b13ece"),'mise'],['びょういん',deText("de.p0.be4ed69095ab"),'byouin'],['くすり',deText("de.p0.ab048c233b0e"),'kusuri'],['からだ',deText("de.98ecafabf322"),'karada'],['あたま',deText("de.p0.4a6cc5c8849c"),'atama'],['め',deText("de.p0.1625165224db"),'me'],['みみ',deText("de.p0.adda27da6dc1"),'mimi'],['て',deText("de.p0.c65d489c9e64"),'te'],['あし',deText("de.6651d701a836"),'ashi'],['なまえ',deText("de.p0.709a23220f2c"),'namae'],['ことば',deText("de.bcad23d69ee7"),'kotoba'],['にほん',deText("de.p0.fcf29f6cad32"),'nihon'],['にほんご',deText("de.p0.70c8c3c9835f"),'nihongo'],['えいご',deText("de.p0.edd873d673cf"),'eigo'],['すうじ',deText("de.p0.081285c835a2"),'suuji'],['ひと',deText("de.p0.7bc52b80e157"),'hito'],['こども',deText("de.p0.e00ac23f2ac2"),'kodomo'],['おとな',deText("de.p0.0d7b6822f1ba"),'otona'],['おかね',deText("de.p0.c44f0dd74368"),'okane'],['かばん',deText("de.p0.dc55c2ea41b2"),'kaban'],['くつ',deText("de.p0.1ed9597826b5"),'kutsu'],['ふく',deText("de.p0.8c2b5951c6cb"),'fuku'],['かさ',deText("de.p0.51f8c4c8e1af"),'kasa'],['でんわ',deText("de.p0.40314f882822"),'denwa'],['しゃしん',deText("de.p0.0f5e4f087245"),'shashin'],['おんがく',deText("de.p0.287efbb2acea"),'ongaku'],['えいが',deText("de.p0.b9aec1112810"),'eiga']];
units[2].items.push(...moreWords);
units[3].items.push(...[['おなまえは なんですか',deText("de.4693bacd9d8d"),'onamae wa nan desu ka'],['わたしは げんきです',deText("de.401bc87703b8"),'watashi wa genki desu'],['これは いくらですか',deText("de.9d2203d79476"),'kore wa ikura desu ka'],['えきは どこですか',deText("de.cbbbb57ebbcf"),'eki wa doko desu ka'],['もういちど おねがいします',deText("de.f231c8cd62b4"),'mou ichido onegaishimasu'],['ゆっくり はなしてください',deText("de.5fc1cd16213d"),'yukkuri hanashite kudasai'],['にほんごは すこし わかります',deText("de.e0dfb4479229"),'nihongo wa sukoshi wakarimasu'],['これを ください',deText("de.42ed502aaf6d"),'kore o kudasai'],['みずを ください',deText("de.23f9f3533dcc"),'mizu o kudasai'],['おてあらいは どこですか',deText("de.0d9a1bdcb381"),'otearai wa doko desu ka'],['いってきます',deText("de.2f3ada49a0ea"),'ittekimasu'],['いってらっしゃい',deText("de.0a4623901fb6"),'itterasshai'],['ただいま',deText("de.de7d2d7222c1"),'tadaima'],['おかえりなさい',deText("de.8094ae79b7a6"),'okaerinasai'],['いただきます',deText("de.4d166a9375e3"),'itadakimasu'],['ごちそうさまでした',deText("de.d14233ae60cd"),'gochisousama deshita'],['はじめまして',deText("de.p0.940665f336ce"),'hajimemashite'],['よろしく おねがいします',deText("de.7ca90ce10eec"),'yoroshiku onegaishimasu'],['おつかれさまです',deText("de.667c999aa057"),'otsukaresama desu'],['ちょっと まってください',deText("de.fa15aabc3e6f"),'chotto matte kudasai']]);
units[4].items.push(...[['わたしは みずを のみます',deText("de.4291d09b8143"),'watashi wa mizu o nomimasu'],['きょうは あついです',deText("de.64905cad43e9"),'kyou wa atsui desu'],['あした がっこうへ いきます',deText("de.55b943904e01"),'ashita gakkou e ikimasu'],['きのう えいがを みました',deText("de.9817aa20d9b1"),'kinou eiga o mimashita'],['ねこは かわいいです',deText("de.e44fb5e90af3"),'neko wa kawaii desu'],['この ほんは おもしろいです',deText("de.47c5172de310"),'kono hon wa omoshiroi desu'],['あの ひとは せんせいです',deText("de.cc794e36d230"),'ano hito wa sensei desu'],['わたしも いきます',deText("de.063ed06ef655"),'watashi mo ikimasu'],['おちゃと みず',deText("de.d0c36915829e"),'ocha to mizu'],['ここに いぬが います',deText("de.08720d099efd"),'koko ni inu ga imasu'],['つくえの うえに ほんが あります',deText("de.762c331553e2"),'tsukue no ue ni hon ga arimasu'],['まいにち にほんごを べんきょうします',deText("de.8afdc7da516c"),'mainichi nihongo o benkyou shimasu'],['なにを たべますか',deText("de.5fc1cfc024f4"),'nani o tabemasu ka'],['どこへ いきますか',deText("de.93767484f6d3"),'doko e ikimasu ka'],['なんじですか',deText("de.6c41cc8f6a93"),'nanji desu ka'],['いっしょに いきませんか',deText("de.p0.a8e8984e10d2"),'issho ni ikimasen ka'],['わたしは いきません',deText("de.c35706791058"),'watashi wa ikimasen'],['おいしかったです',deText("de.p0.f1ce7f7341ca"),'oishikatta desu'],['きょうは さむくないです',deText("de.d0da156f4aa0"),'kyou wa samukunai desu'],['えいがを みたいです',deText("de.f35b22218fd9"),'eiga o mitai desu']]);
// Zusätzliche Themenpakete ohne Kanji
units.push(
{id:'numbers',icon:'🔢',title:deText("de.i74.2d4018f1a610"),desc:deText("de.d9107f1840f2"),items:[['いち',deText("de.p0.d79914a27101"),'ichi'],['に',deText("de.p0.89f7b2e913c4"),'ni'],['さん',deText("de.p0.7782517f7a79"),'san'],['よん',deText("de.p0.76549157ec67"),'yon'],['ご',deText("de.4c4ef475ecb8"),'go'],['ろく',deText("de.p0.4dea3e5f654b"),'roku'],['なな',deText("de.p0.7f3e71cc099e"),'nana'],['はち',deText("de.p0.a673c13c9670"),'hachi'],['きゅう',deText("de.p0.dab3bab179ec"),'kyuu'],['じゅう',deText("de.p0.b884c2537d55"),'juu'],['じゅういち',deText("de.p0.0761330c0681"),'juuichi'],['じゅうに',deText("de.3272a05be649"),'juuni'],['にじゅう',deText("de.p0.1b3d70eda83d"),'nijuu'],['さんじゅう',deText("de.c118625a7dfe"),'sanjuu'],['ひゃく',deText("de.p0.21fdc3f8d358"),'hyaku'],['せん',deText("de.p0.9a8a3441fc6b"),'sen'],['いちじ',deText("de.8566e4828666"),'ichiji'],['にじ',deText("de.p0.a0969259c408"),'niji'],['さんじ',deText("de.p0.84cfcbe0a5aa"),'sanji'],['よじ',deText("de.p0.cdf65c6f21d9"),'yoji'],['ごじ',deText("de.dc34f767f525"),'goji'],['ろくじ',deText("de.p0.4e0ce9cdaa17"),'rokuji'],['しちじ',deText("de.p0.33b5b08cb261"),'shichiji'],['はちじ',deText("de.p0.7145d6d2a7cc"),'hachiji'],['くじ',deText("de.p0.f5a643a2953d"),'kuji'],['じゅうじ',deText("de.p0.f0ea297121d4"),'juuji'],['いちがつ',deText("de.p0.626267415e7c"),'ichigatsu'],['にがつ',deText("de.p0.9aaceea74e57"),'nigatsu'],['さんがつ',deText("de.9e2836762278"),'sangatsu'],['しがつ',deText("de.p0.a0393902db1f"),'shigatsu'],['ごがつ',deText("de.p0.afe526a6c998"),'gogatsu'],['ろくがつ',deText("de.p0.7e1115bd02bb"),'rokugatsu'],['しちがつ',deText("de.p0.aeb2d1b92e62"),'shichigatsu'],['はちがつ',deText("de.p0.69d97c5797dc"),'hachigatsu'],['くがつ',deText("de.p0.1c542e79c9b4"),'kugatsu'],['じゅうがつ',deText("de.p0.ef2a59835205"),'juugatsu'],['じゅういちがつ',deText("de.p0.3c5bf776f5ef"),'juuichigatsu'],['じゅうにがつ',deText("de.p0.dbaab22b8b0f"),'juunigatsu']]},
{id:'travel',icon:'🚆',title:deText("de.i74.b6cdae2e9274"),desc:deText("de.84214686f98e"),items:[['ひこうき',deText("de.p0.c1c0db553619"),'hikouki'],['くうこう',deText("de.p0.a20a6aeb0445"),'kuukou'],['ちかてつ',deText("de.p0.107b0dbabb0e"),'chikatetsu'],['じてんしゃ',deText("de.p0.380e219dbb6b"),'jitensha'],['きっぷ',deText("de.p0.abc1d11dd2c2"),'kippu'],['ちず',deText("de.p0.5480e7386772"),'chizu'],['みぎ',deText("de.p0.73d6715126ba"),'migi'],['ひだり',deText("de.p0.379e75c850e1"),'hidari'],['まっすぐ',deText("de.p0.949176169f5b"),'massugu'],['ここ',deText("de.p0.00cc01ace9aa"),'koko'],['そこ',deText("de.p0.2be1c2a3e2a4"),'soko'],['あそこ',deText("de.46ee0f4c23a7"),'asoko'],['どこ',deText("de.p0.d29f180f1bb0"),'doko'],['ちかい',deText("de.p0.0157b83892ba"),'chikai'],['とおい',deText("de.p0.d3ea0c412330"),'tooi'],['はやく',deText("de.87b71f745d0e"),'hayaku'],['ゆっくり',deText("de.p0.bb7537501a43"),'yukkuri'],['とまる',deText("de.p0.8e76f60a07cd"),'tomaru'],['のる',deText("de.p0.bbbb792315e5"),'noru'],['おりる',deText("de.p0.71b19485e2e2"),'oriru'],['りょこう',deText("de.p0.e1094abb8b80"),'ryokou'],['りょかん',deText("de.p0.6b6814ee4341"),'ryokan'],['ほてる',deText("de.p0.9c4ba7d047eb"),'hoteru'],['よやく',deText("de.p0.46f86ee22775"),'yoyaku'],['にもつ',deText("de.1c0f7c78f9eb"),'nimotsu']]},
{id:'food',icon:'🍜',title:deText("de.i74.8189f98bce74"),desc:deText("de.cf6cde346042"),items:[['あさごはん',deText("de.d3bf46c476be"),'asagohan'],['ひるごはん',deText("de.p0.15ffe28cea58"),'hirugohan'],['ばんごはん',deText("de.p0.61e38e15aadc"),'bangohan'],['りょうり',deText("de.7717bd22cdb2"),'ryouri'],['すし',deText("de.p0.25e2d663550b"),'sushi'],['らーめん',deText("de.p0.a742dcdcd0fc"),'raamen'],['うどん',deText("de.p0.5c4cb2480cfc"),'udon'],['そば',deText("de.p0.11b1b5ba8a85"),'soba'],['みそしる',deText("de.p0.2becc9646b2b"),'misoshiru'],['とうふ',deText("de.p0.99333209a5ff"),'toufu'],['とりにく',deText("de.4791659701d4"),'toriniku'],['ぶたにく',deText("de.p0.3dfe7a5c4bcc"),'butaniku'],['ぎゅうにく',deText("de.p0.2927f04edd0e"),'gyuuniku'],['しお',deText("de.p0.8b8e6ad9087d"),'shio'],['さとう',deText("de.p0.bddd43cc4b97"),'satou'],['しょうゆ',deText("de.5bc330fa7eea"),'shouyu'],['からい',deText("de.p0.7c86b4996371"),'karai'],['あまい',deText("de.c91668b9317a"),'amai'],['すっぱい',deText("de.p0.5faa2222a40d"),'suppai'],['にがい',deText("de.p0.23fda791fa87"),'nigai'],['おなか',deText("de.p0.fdd748ee5c4f"),'onaka'],['おなかが すきました',deText("de.eb14ecc42fa6"),'onaka ga sukimashita'],['のどが かわきました',deText("de.9f7269550065"),'nodo ga kawakimashita'],['おいしいです',deText("de.p0.f664fef8ab1e"),'oishii desu'],['おかいけい おねがいします',deText("de.16d51bcd9642"),'okaikei onegaishimasu']]},
{id:'daily',icon:'🏡',title:deText("de.i74.e3bab2dc1f66"),desc:deText("de.e2d8f8e12cf4"),items:[['あらう',deText("de.p0.220e9052e13f"),'arau'],['そうじする',deText("de.p0.dbb52052ec3d"),'souji suru'],['りょうりする',deText("de.p0.6f01d637412e"),'ryouri suru'],['はたらく',deText("de.p0.a4d48f1fb2cb"),'hataraku'],['やすむ',deText("de.p0.7e2a81809efb"),'yasumu'],['あける',deText("de.0fb51f5b765e"),'akeru'],['しめる',deText("de.b32ff7f620fa"),'shimeru'],['つける',deText("de.p0.023aad10e5ae"),'tsukeru'],['けす',deText("de.p0.b92477d914c9"),'kesu'],['すわる',deText("de.p0.fe67421cb086"),'suwaru'],['たつ',deText("de.p0.0b61bb89a89b"),'tatsu'],['まつ',deText("de.p0.56d375d11250"),'matsu'],['つかう',deText("de.p0.f17e5adf24c4"),'tsukau'],['つくる',deText("de.p0.573db070f469"),'tsukuru'],['おしえる',deText("de.0affc64de3e1"),'oshieru'],['ならう',deText("de.e63910627b7a"),'narau'],['わすれる',deText("de.p0.195a3bad1546"),'wasureru'],['おぼえる',deText("de.p0.4d008abe8e7d"),'oboeru'],['しる',deText("de.p0.dda39b56b5fe"),'shiru'],['わかる',deText("de.p0.08197a884924"),'wakaru'],['すき',deText("de.2a07539918d4"),'suki'],['きらい',deText("de.3506ce51eeeb"),'kirai'],['じょうず',deText("de.p0.1d199f970cd2"),'jouzu'],['へた',deText("de.p0.7ded2e8cb5f4"),'heta'],['たいへん',deText("de.p0.ad86f8e922f3"),'taihen']]});
const grammarNotes=[['は (wa)',deText("de.5332160563d2"),'わたしは がくせいです',deText("de.bf4679f23ead")],['です',deText("de.1962f09df8f4"),'これは ほんです',deText("de.2f87ee1c8acb")],['か',deText("de.6c4d8550b5b9"),'これは なんですか',deText("de.282f58758533")],['の',deText("de.172591d3ae45"),'わたしの ほん',deText("de.p0.4d0624114ee0")],['を (o)',deText("de.c922c6402ca5"),'みずを のみます',deText("de.67fb7f1b4f3d")],['に',deText("de.3f6fb10cb45f"),'ここに います',deText("de.d89e2d9b341c")],['で',deText("de.20040a4a613c"),'いえで べんきょうします',deText("de.e6f202baa8d4")],['が',deText("de.747d297f63b2"),'ねこが います',deText("de.b6467afd4057")],['も',deText("de.p0.1d6f3a02abb3"),'わたしも いきます',deText("de.c4997c15c503")],['と',deText("de.9185cb332262"),'おちゃと みず',deText("de.9a953e6b2bc6")],['ます / ません',deText("de.e1e49855e0c5"),'いきます / いきません',deText("de.c9f813db12be")],['ました',deText("de.eb741c75a231"),'えいがを みました',deText("de.e9e3555b6158")],['たい',deText("de.6e1a06c85523"),'みずを のみたいです',deText("de.53862af3d25c")],[deText("de.p0.da6ab8bf91cc"),deText("de.1078f5967aae"),'あたらしい ほん',deText("de.7402cea745b4")],['ありません / いません',deText("de.5fbfc6bbf1ae"),'ねこは いません',deText("de.1f25cdbb7d25")]];
grammarNotes.push(
['から',deText("de.9487858f44bd"),'あめですから、いきません',deText("de.cb5ab58c30ba")],
['けど / けれど',deText("de.f2ee7a280c75"),'むずかしいけど、たのしいです',deText("de.7778a1ce98cd")],
['ので',deText("de.325d1cffdc00"),'いそがしいので、いけません',deText("de.76fddd61477f")],
['とき',deText("de.9be559f59af8"),'ひまな とき、ほんを よみます',deText("de.2b6b4d5d9d81")],
['たり〜たりする',deText("de.83f8c3ca9cdc"),'よんだり、かいたりします',deText("de.8a8eeca15253")],
['てください',deText("de.54f0269ae9f9"),'まってください',deText("de.06b7349ea447")],
['てもいいです',deText("de.477ad5447108"),'ここに すわってもいいです',deText("de.541fd09239f0")],
['てはいけません',deText("de.f21a703b9a51"),'ここで たべてはいけません',deText("de.c1c72049b480")],
['なければなりません',deText("de.1af908c76ef0"),'べんきょうしなければなりません',deText("de.a3f6ed37cf39")],
['ことができます',deText("de.1fc283935151"),'にほんごを はなすことができます',deText("de.1d53b09c10b0")],
['ようにする',deText("de.5c8c0756e3c6"),'まいにち あるくようにしています',deText("de.716e90bc20c0")],
['かもしれません',deText("de.fe78e3229263"),'あした あめかもしれません',deText("de.p0.8b3a2963712e")],
['と おもいます',deText("de.17b6119bf01d"),'いいと おもいます',deText("de.59d6eeea9547")],
['いっぽうで',deText("de.e7e868c8b572"),'べんりです。いっぽうで、たかいです',deText("de.37a63412b578")],
['によって',deText("de.8b9894994583"),'ひとに よって ちがいます',deText("de.f0482a7ec78c")]
);
grammarNotes.push(
['ませんでした',deText("de.420c40740e6e"),'しゅくだいを しませんでした',deText("de.bf44309c904f")],
['でしょう',deText("de.1fb3f10e1916"),'あしたは はれるでしょう',deText("de.443fde8ea84f")],
['でしょうか',deText("de.2618edf475fb"),'この みちは どこへ つづくのでしょうか',deText("de.a6c11832996b")],
['つもり',deText("de.80a28980ba22"),'らいねん にほんへ いく つもりです',deText("de.7f99e4e888a1")],
['予定 (よてい)',deText("de.b0b64ad4f94a"),'らいしゅう りょこうする よていです',deText("de.a3ce6567c05c")],
['たことがある',deText("de.1db713355d0d"),'にほんへ いったことが あります',deText("de.b4ba480b6935")],
[deText("de.p0.af9602e20cbb"),deText("de.2d459726e403"),'いま ほんを よんでいます',deText("de.3972ae6ee47d")],
['てある',deText("de.7f383ab5c6c5"),'まどが あけてあります',deText("de.9ea65543c0e5")],
['ておく',deText("de.47b52e18a9bd"),'あしたの ために、よやくしておきます',deText("de.6b7f19cf37c0")],
['てみる',deText("de.150f79629d09"),'この りょうりを たべてみます',deText("de.a84637580911")],
['てしまう',deText("de.5ac8620dad66"),'さいふを わすれてしまいました',deText("de.5ccb5915502a")],
['ていく',deText("de.ad5629e5df2c"),'これから ひとが ふえていきます',deText("de.2810cb27531b")],
['てくる',deText("de.b99142f227ed"),'この まちは かわってきました',deText("de.c6a12ce0617d")],
['あげる',deText("de.9c4c0d180b9e"),'ともだちに はなを あげました',deText("de.ce3dfe1479f2")],
['くれる',deText("de.d4608df77897"),'ともだちが はなを くれました',deText("de.d11f7e809e1d")],
['てもらう',deText("de.6372439d1695"),'ともだちに にほんごを おしえてもらいました',deText("de.18892e21bd77")],
['てから',deText("de.593f2ba9be49"),'しごとが おわってから、かえります',deText("de.f58bd63003e2")],
['まえに',deText("de.2a7449cf0075"),'ねるまえに、はを みがきます',deText("de.d53b56781dcd")],
['あとで',deText("de.e13e11b71f8b"),'かえったあとで、でんわします',deText("de.e8a2ada9c487")],
['ながら',deText("de.p0.b4ddb816355c"),'おんがくを ききながら、べんきょうします',deText("de.10b1587dacf7")],
['たら',deText("de.ba4423236963"),'ひまが あったら、えいがを みます',deText("de.70c99c24e7d2")],
['なら',deText("de.6f704c711f61"),'にほんへ いくなら、はるが いいです',deText("de.0150bf75369d")],
[deText("de.0a8397656cdf"),deText("de.e23c4099eb92"),'はるに なると、さくらが さきます',deText("de.1e036d248acb")],
['ば',deText("de.0ff8e1ab472c"),'じかんが あれば、てつだいます',deText("de.be5d752156e4")],
['ても',deText("de.ce46fd1f3c4c"),'さむくても、さんぽします',deText("de.b3e5eab5cf4b")],
['しか〜ない',deText("de.7d27600ed8c8"),'みずしか のみません',deText("de.b1155ba7efd5")],
['だけでなく',deText("de.91f54b0e0fbf"),'この まちは きれいなだけでなく、しずかです',deText("de.f494ada128ec")],
[deText("de.p0.13ab5e70d715"),deText("de.323dabf792cb"),'さっき たべたばかりです',deText("de.b272a243fb36")],
['ほど',deText("de.8a6d2a62b723"),'えきまで にじゅっぷんほど かかります',deText("de.4f64723aab8b")],
['より',deText("de.5eba2f5a6fe6"),'わたしは きょうとより おおさかが すきです',deText("de.9fa0b82d1174")],
['くらい',deText("de.432187c36dbe"),'あと すこしぐらい まってください',deText("de.9ac64fb06a97")],
['について',deText("de.ea44568f7810"),'この ことばについて せつめいします',deText("de.4e2ab4319467")],
[deText("de.01f9bc0ff661"),deText("de.4ee969e1d900"),'この けっかは けいけんによるものです',deText("de.6a086f70d7b3")],
['として',deText("de.96bf23d7abce"),'かれは いしゃとして はたらいています',deText("de.p0.2b6b083f163a")],
['にとって',deText("de.c6ac32c33953"),'わたしにとって、かぞくが いちばん たいせつです',deText("de.68909d49fb3a")],
[deText("de.4ce05e3ceb45"),deText("de.528b7cd44ce8"),'この みせは やすいし、おいしいです',deText("de.ec8008c9c89a")],
[deText("de.p0.c8ee0a0a03b9"),deText("de.fbddc34d8992"),'まちを しるために、ちずを みます',deText("de.3273e30a246c")],
['ことにする',deText("de.113284aad81d"),'まいにち さんぽすることにしました',deText("de.986c51538cc2")],
['ことになる',deText("de.d3e52fcb6d4e"),'らいげつ ひっこすことになりました',deText("de.d8274f0822ac")],
[deText("de.p0.ac8fb046fded"),deText("de.3cb99805147b"),'いま でかけるところです',deText("de.190943a90e11")],
['ようになる',deText("de.f771af98dedb"),'まいにち れんしゅうして、はなせるようになりました',deText("de.84d81255e545")],
['ないで',deText("de.02c69d0b73d7"),'あさごはんを たべないで、でかけました',deText("de.b55b2df11b7e")],
['なくてもいい',deText("de.30063052a12e"),'きょうは こなくても いいです',deText("de.50ef77018d3f")],
['おかげで',deText("de.e5134934b8e0"),'せんせいのおかげで、よく わかりました',deText("de.c22346b39293")],
['せいで',deText("de.feedeb67e775"),'みちが こんでいたせいで、おくれました',deText("de.1ed67ec327e9")],
['という',deText("de.4b57f032ba0a"),'「まつり」という ことばを しっていますか',deText("de.e246dc4ead09")],
['みたい',deText("de.2dbeb88d1def"),'この くつは かるいみたいです',deText("de.89db0e299f3e")],
[deText("de.c6a316553b87"),deText("de.eabf268c67ec"),'あしたは あめらしいです',deText("de.p0.290f813988d3")],
[deText("de.p0.01fe889d96b2"),deText("de.d65035ce80cd"),'この りんごは おいしそうです',deText("de.p0.063cc83a46c7")],
['はず',deText("de.1b63e18f09af"),'もう ついたはずです',deText("de.cf59d9b59c19")]
);
grammarNotes.push(
[deText("de.2b267aaa7bdc"),deText("de.0632a3a9109f"),'きおんが あがるにつれて、さくらが さきます',deText("de.bbf69a806c15")],
['にともなって',deText("de.2436c15c27a5"),'じんこうが ふえるにともなって、みせも ふえました',deText("de.c786760aa658")],
['におうじて',deText("de.0e92e1db788f"),'ひつように おうじて、じかんを かえます',deText("de.39ed0f2ce7d7")],
['にかかわらず',deText("de.cc763ce5aa66"),'ねんれいに かかわらず、だれでも さんかできます',deText("de.5fec211504c2")],
['にわたって',deText("de.24061a480ffd"),'しゅうかんに わたって、ちょうさしました',deText("de.eb1a8a430ce1")],
['にもとづいて',deText("de.b41821fad890"),'じじつに もとづいて、はんだんします',deText("de.7dab5b12e8af")],
['をめぐって',deText("de.3dee58274e56"),'あたらしい けいかくを めぐって、はなしあいました',deText("de.54c094fd2216")],
['にくわえて',deText("de.f7bdf7171e47"),'あめに くわえて、かぜも つよくなりました',deText("de.c43d423838fb")],
['をはじめ',deText("de.18e93ff55c60"),'せんせいを はじめ、みんなが てつだいました',deText("de.b2d458d167f9")],
[deText("de.p0.44008ca20bb9"),deText("de.d4912804060f"),'この けっかからして、じゅんびが たりません',deText("de.d63a46c1a2a2")],
['にかぎって',deText("de.p0.517918be02f4"),'いそがしい ひに かぎって、でんしゃが おくれます',deText("de.7251d4edaa08")],
['にかぎり',deText("de.f87671df007e"),'きょうに かぎり、にゅうじょうりょうは いりません',deText("de.a3c91a985679")],
['をとわず',deText("de.c5b5565cc77e"),'けいけんを とわず、もうしこめます',deText("de.aab2d298763b")],
['をちゅうしんに',deText("de.cdb5d8132d10"),'えきの まわりを ちゅうしんに、まちが ひろがりました',deText("de.133f84615eca")],
['というより',deText("de.48dfbc6b1134"),'かれは しずかというより、おちついています',deText("de.14afcc2a38f6")],
['どころではない',deText("de.fd68a9b0d69a"),'いそがしくて、りょこうどころではありません',deText("de.bc973a9e8afd")],
['にしても',deText("de.9071534db1cd"),'いくにしても、はやく でましょう',deText("de.42a37f3f6952")],
['にくらべて',deText("de.236717b953aa"),'きょねんに くらべて、あめが すくないです',deText("de.739ae67a8ca0")],
['からには',deText("de.b64149d6a56c"),'やるからには、さいごまで つづけます',deText("de.82a66ca8b9c2")],
['ないかぎり',deText("de.0e5a7f4b8772"),'れんらくが ないかぎり、ここで まちます',deText("de.0c9dee355b93")],
['ことなく',deText("de.69c0875d21a0"),'やすむことなく、れんしゅうを つづけました',deText("de.108bbb5da9ee")]
);

grammarNotes.push(
['B1 · さえ〜ば',deText("de.b0acec70a2a9"),'じかんさえ あれば、てつだえます。',deText("de.38fcf0b7cc6b")],
['B1 · ばかりか',deText("de.0b23bbd07afd"),'かれは えいごばかりか、にほんごも はなせます。',deText("de.935dca215c9c")],
['B1 · まま',deText("de.ecd3206cf393"),'でんきを つけたまま ねてしまいました。',deText("de.811e189d42cc")],
['B1 · ふりをする',deText("de.e76df1aec64c"),'しらない ふりを しました。',deText("de.61a235716b3f")],
['B1 · ないことには',deText("de.df027c6b509d"),'じっさいに つかわないことには、べんりか わかりません。',deText("de.71e1a246b454")],
['B1 · わけではない',deText("de.7e9e41242362"),'にほんの りょうりが きらいな わけではありません。',deText("de.32c375032460")],
['B1 · わけがない',deText("de.17699ec77c31"),'そんな かんたんな もんだいを まちがえる わけがありません。',deText("de.2e42c3676ca1")],
['B1 · とは限らない',deText("de.ad53ab335b03"),'たかいものが いつも いいとは かぎりません。',deText("de.1e96d687b473")],
['B1 · にすぎない',deText("de.b221c2764bc3"),'これは ひとつの れいに すぎません。',deText("de.8dca909045c8")],
['B1 · ざるを得ない',deText("de.p0.d1b91958289e"),'じょうきょうを せつめいせざるを えません。',deText("de.c5793259906c")],
['B1 · にほかならない',deText("de.82adb02df909"),'この せいこうは みんなの どりょくに ほかなりません。',deText("de.079e31ab57f8")],
['B1 · にしては',deText("de.b13ab24820f8"),'はじめてにしては、とても じょうずです。',deText("de.bbfd173845a1")],
['B1 · に先立って',deText("de.2968653bb19a"),'かいぎに さきだって、しりょうを くばりました。',deText("de.8f1e9142e10b")],
['B1 · とたんに',deText("de.p0.aaa4ddb04440"),'そとに でたとたんに、あめが ふりはじめました。',deText("de.2d2f0c649394")],
['B1 · 末に',deText("de.83aa3ca0f089"),'なんども かんがえた すえに、けっしんしました。',deText("de.2c7a14f5d8cd")],
['B1 · 最中に',deText("de.da60d82c4fb4"),'しょくじの さいちゅうに、でんわが なりました。',deText("de.d1b1f1a80b92")],
['B1 · からといって',deText("de.6389d0d0b6ee"),'やすいからといって、すぐに かう ひつようは ありません。',deText("de.01e92b24f9e7")],
['B1 · というもの',deText("de.e394b12db8c5"),'しんらいというものは、たいせつです。',deText("de.186275764eb2")],
['B1 · はもちろん',deText("de.79b65426e5f2"),'にほんごは もちろん、えいごも はなせます。',deText("de.94e1c895258f")],
['B1 · ものの',deText("de.540becca935c"),'やくそくしたものの、じかんが ありませんでした。',deText("de.83f83e093946")]
);
grammarNotes.push(
['B1 · たびに',deText("de.bed4ba9f1dec"),'この うたを きくたびに、がっこうを おもいだします。',deText("de.253120880f19")],
['B1 · うちに',deText("de.58c6eadea720"),'あたたかいうちに、たべてください。',deText("de.417c132bdf58")],
['B1 · あげく',deText("de.2b7fc7eb6868"),'なんども まよったあげく、りょこうを やめました。',deText("de.6bfd3ba0b3fb")],
['B1 · ばかりに',deText("de.6eedc580360e"),'いそいだばかりに、さいふを わすれました。',deText("de.c01a8ea98f0f")],
['B1 · だけに',deText("de.64e82b8c2ba8"),'れんしゅうしただけに、いい けっかが でました。',deText("de.80e75fc24945")],
['B1 · かねない',deText("de.ac51496723cc"),'むりを すると、からだを こわしかねません。',deText("de.c72d179f19f6")],
['B1 · かねる',deText("de.4e195e9d7f3a"),'その ごそうだんには おこたえしかねます。',deText("de.fdca516c3e24")],
['B1 · ものなら',deText("de.8cb08fc7e912"),'できるものなら、むかしに もどりたいです。',deText("de.d0b8ba2b0ce0")],
['B1 · ならでは',deText("de.1216a68ba720"),'これは にほんならではの ぶんかです。',deText("de.435a6c8d3cac")],
['B1 · てばかりいる',deText("de.1986d82c0ed5"),'かれは しゅうまつに ゲームを してばかりいます。',deText("de.19e679325643")],
['B1 · っぱなし',deText("de.b55d1c6804af"),'まどを あけっぱなしに しないでください。',deText("de.077024e5bb25")],
['B1 · きり',deText("de.758b5879abda"),'かれとは あのひに あったきりです。',deText("de.1351e254b2d5")],
['B1 · とともに',deText("de.4cbe45404e96"),'じだいと ともに、くらしも かわりました。',deText("de.dc865741c510")],
['B1 · を通じて',deText("de.465f2c9a5911"),'インターネットを つうじて、せかいの ニュースを しります。',deText("de.6c402d67eb37")],
['B1 · をもとに',deText("de.c067866056b4"),'じっさいの できごとを もとに、えいがが つくられました。',deText("de.89f06f8ee817")],
['B1 · を踏まえて',deText("de.bb6e98ac4778"),'みんなの いけんを ふまえて、けっていしました。',deText("de.88ba0b163444")],
['B1 · に反して',deText("de.66c2927428bc"),'よそうに はんして、てんきは よくなりました。',deText("de.6695be511db7")],
['B1 · に対して',deText("de.899c7e811e63"),'あには しずかなのに たいして、あねは よく はなします。',deText("de.de434c3f87d4")],
['B1 · に関して',deText("de.34a15256a145"),'この けんに かんして、あとで ごれんらくします。',deText("de.d5ddda6fb8bc")],
['B1 · に応えて',deText("de.e7892501aa8c"),'おきゃくさまの ようぼうに こたえて、サービスを かいぜんしました。',deText("de.facc8829803a")],
['B1 · ことから',deText("de.94e684431e55"),'あめが つよくなったことから、しあいは ちゅうしに なりました。',deText("de.76f7a6123311")],
['B1 · から見ると',deText("de.475e36b6c3b6"),'せんもんかの たちばから みると、この けっかは ふしぜんです。',deText("de.db3a837a9bb4")],
['B1 · からすると',deText("de.1c95a8a06178"),'けいけんからすると、この しごとは むずかしいです。',deText("de.33ed709d3370")],
['B1 · に違いない',deText("de.24737a10f4a5"),'あの ひとは せんせいに ちがいありません。',deText("de.6dcd423d1a72")],
['B1 · に決まっている',deText("de.5fb757bad9c1"),'れんしゅうすれば、じょうずに なるに きまっています。',deText("de.67b89d9e9c5f")],
['B1 · というものだ',deText("de.0bf43fe171ea"),'たすけてもらったら、おれいを いうというものです。',deText("de.d45fa8d8fbc8")],
['B1 · わけにはいかない',deText("de.d223cef8f985"),'やくそくしたので、いかないわけには いきません。',deText("de.04cfc2fbc00d")],
['B1 · ないわけにはいかない',deText("de.81ebddecb18b"),'しめきりが ちかいので、きょうは はたらかないわけには いきません。',deText("de.18c00b87808d")],
['B1 · はずだった',deText("de.2efb727162d0"),'でんしゃは ごじに つくはずでした。',deText("de.afc21af2f93c")],
['B1 · べきだった',deText("de.46383a67991e"),'もっと はやく そうだんするべきでした。',deText("de.ef05862d24c3")],
['B1 · ばよかった',deText("de.6a5e811649db"),'もっと はやく でれば よかったです。',deText("de.f7a84c13f1e4")],
['B1 · てもらえる',deText("de.8917c05f5025"),'この もじを おしえてもらえますか。',deText("de.888f089ddd1d")],
['B1 · ていただけませんか',deText("de.4f4c5bef8b70"),'もういちど せつめいしていただけませんか。',deText("de.01041ca68186")],
['B1 · だけあって',deText("de.1b5dc0b556c3"),'ゆうめいな みせだけあって、りょうりが おいしいです。',deText("de.f885f0db3172")],
['B1 · どころか',deText("de.7c092848d2bb"),'やすむどころか、もっと いそがしくなりました。',deText("de.ae7859352ff1")],
['B1 · もとより',deText("de.29b75710dd64"),'あんぜんは もとより、つかいやすさも たいせつです。',deText("de.27edeaf3b1f7")],
['B1 · ばそれまで',deText("de.2c078b1e03dd"),'しんらいを うしなえば、それまでです。',deText("de.49465d355216")],
['B1 · といった',deText("de.f3d313a863a7"),'りんごや みかんといった くだものを かいました。',deText("de.e7dfe74c55c0")],
['B1 · でさえ',deText("de.c881cc632112"),'その もんだいは、せんせいでさえ すぐには とけませんでした。',deText("de.c0db9067b5bd")]
,['B1 · たところ',deText("de.fac4c4d3d2fb"),'れんらくしたところ、すぐに へんじが きました。',deText("de.783194f69610")]
);
grammarNotes.push(
['B1 · たとえ〜ても',deText("de.c72a90b0dd6c"),'たとえ まけても、さいごまで がんばります。',deText("de.b7110dc23370")],
['B1 · いくら〜ても',deText("de.d50f96696a02"),'いくら ねても、まだ ねむいです。',deText("de.1cf0ef50044d")],
['B1 · どんなに〜ても',deText("de.2944f7e302ad"),'どんなに いそがしくても、れんらくします。',deText("de.fc40aa688c48")],
['B1 · ところが',deText("de.893b5166f041"),'はやく でました。ところが、でんしゃは もう いませんでした。',deText("de.9d1a15810251")],
['B1 · ところで',deText("de.213674d34354"),'ところで、らいしゅうの よていは どうですか。',deText("de.7a0ce81df71b")],
['B1 · によれば',deText("de.73a5b2c14ae0"),'しりょうに よれば、りようしゃは ふえています。',deText("de.9dd4d7aa04c6")],
['B1 · によると',deText("de.1c510ee95b11"),'てんきよほうに よると、あしたは はれるそうです。',deText("de.p0.685c23eec96e")],
['B1 · ということだ',deText("de.958173fdb039"),'でんしゃが とまった。つまり、ちこくするということです。',deText("de.b4c4783de3df")],
['B1 · とのことだ',deText("de.1e21b0a8116e"),'ぶちょうは ごごに もどるとのことです。',deText("de.5595e226ce89")],
['B1 · と見られる',deText("de.51211baa87bf"),'こんごも じんこうは ふえると みられています。',deText("de.2ae40f086341")],
['B1 · かと思うと',deText("de.p0.edea727a50d6"),'あかちゃんは ないたかと おもうと、すぐ ねました。',deText("de.d655b1f0944c")],
['B1 · かと思ったら',deText("de.7f9e5e04d4c9"),'そらが くらくなったかと おもったら、あめが ふりだしました。',deText("de.bbf67936829c")],
['B1 · そばから',deText("de.p0.80f6a6a25042"),'ならった そばから、あたらしい ことばを わすれてしまいます。',deText("de.f20fedb16ce9")],
['B1 · ながらに',deText("de.fe729f0deabb"),'かれは うまれながらに おんがくの さいのうが ありました。',deText("de.5fa024ed467a")],
['B1 · ものを',deText("de.b14f764d1fac"),'はやく そうだんすれば よかったものを、ひとりで なやみました。',deText("de.5e0acae97487")],
['B1 · ことに',deText("de.62df28d70619"),'うれしいことに、しけんに ごうかくしました。',deText("de.5f7613a946a4")],
['B1 · ことにはならない',deText("de.9ef9b77d5ffa"),'しっているだけでは、できることには なりません。',deText("de.5973e483a66b")],
['B1 · ことにしては',deText("de.050256ecc50a"),'しょしんしゃにしては、はっぴょうが とても じょうずです。',deText("de.192929b4ebe9")],
['B1 · ところを',deText("de.4642ca228067"),'おいそがしい ところを、ありがとうございます。',deText("de.90ff256fd669")],
['B1 · に先駆けて',deText("de.c33ba7a796b8"),'ほんばんに さきがけて、れんしゅうを おこないました。',deText("de.0f9cf92a8233")],
['B1 · にかけて',deText("de.9ded2fdb6769"),'はるから なつに かけて、あめが おおくなります。',deText("de.fa32b0d62b8d")],
['B1 · に関わる',deText("de.bd78f034cbcd"),'これは みんなの せいかつに かかわる もんだいです。',deText("de.b4c69ab68a34")],
['B1 · に基づく',deText("de.1d1410e1776e"),'これは じっけんに もとづく けっかです。',deText("de.52c913de7674")],
['B1 · に沿って',deText("de.bd4ea2d40e10"),'けいかくに そって、じゅんびを すすめています。',deText("de.cd199b40fc82")],
['B1 · によっては',deText("de.31d4144f6ced"),'ばしょによっては、よる みせが しまっています。',deText("de.be638f6dea2a")],
['B1 · を中心として',deText("de.4599280c9410"),'えきまえを ちゅうしんとして、まちが にぎやかです。',deText("de.f6d0fc010a41")],
['B1 · をきっかけに',deText("de.f061d536126e"),'りょこうを きっかけに、にほんごを ならいはじめました。',deText("de.ec403cc17bfe")],
['B1 · を通して',deText("de.c409a800dc66"),'いちねんを とおして、あたたかい きこうです。',deText("de.298e5d7c3ad6")],
['B1 · という点で',deText("de.54ea55254c0d"),'かれは まじめだという てんで、しんらいされています。',deText("de.dad4d34fa75f")],
['B1 · という点から',deText("de.bfa0030f333b"),'じかんが かぎられているという てんから、べつの ほうほうを えらびました。',deText("de.31686685ac0b")],
['B1 · 何といっても',deText("de.1541dacde43b"),'なんといっても、けんこうが いちばん たいせつです。',deText("de.24415c9c5ca0")],
['B1 · まして',deText("de.900ca582844d"),'おとなでも むずかしいのだから、こどもなら まして むずかしいでしょう。',deText("de.202756b90bc8")],
['B1 · もかまわず',deText("de.154bacb4c65f"),'かれは あめも かまわず、そとへ でていきました。',deText("de.f3c6f8cac051")],
['B1 · としても',deText("de.ea2fb0cbd654"),'いまから はじめるとしても、まだ まにあいます。',deText("de.f6d3855bb67b")],
['B1 · すら〜ない',deText("de.17a266b21def"),'いそがしくて、みずを のむ じかんすら ありませんでした。',deText("de.08d81390b36e")],
['B1 · かぎりでは',deText("de.c6b43361d5e9"),'わたしが しらべた かぎりでは、まちがいは ありません。',deText("de.a4c11de095ab")],
['B1 · ようとする',deText("de.d06928b942f4"),'そとへ でようとしたら、ゆきが ふっていました。',deText("de.f69564491ba4")],
['B1 · ものだから',deText("de.ba9c4e91d438"),'でんしゃが おくれたものだから、かいぎに まにあいませんでした。',deText("de.ebabf1e32b11")],
['B1 · まい',deText("de.245c7c0c8162"),'もう おなじ まちがいは するまいと おもいます。',deText("de.4dfd81ef167b")]
);
// Wochenplan ohne festen Zeitraum, vier Lernphasen; CEFR-Stufen sind Lernziele, keine Zertifizierung.
const phases=[
 {level:'A1',focus:[deText("de.p0.a19d1e5869be"),deText("de.8ec57d9bc91a"),deText("de.cd9eb2e7ab78"),deText("de.cf869b4aa818"),deText("de.95f9e678a24e"),deText("de.a35262b9619e"),deText("de.a5e312da5a7f"),deText("de.41c9e76fc161")],focusEn:[enText("en.p0.a19d1e5869be"),enText("en.p0.5fd6e51e858c"),enText("en.p0.2804ff8dc919"),enText("en.p0.f042bd36af9c"),enText("en.p0.18f713d92575"),enText("en.p0.aaec4d15f4fa"),enText("en.p0.3f7b703d66a3"),enText("en.p0.c6712579869d")]},
 {level:'A2',focus:[deText("de.d6dcd1b8ccc0"),deText("de.83afec8b3199"),deText("de.66f81cf73774"),deText("de.b6b8b9a681ac"),deText("de.75a1f6686c4e"),deText("de.b0e59de8f70d"),deText("de.p0.5d16b32dec32"),deText("de.41c9e76fc161")],focusEn:[enText("en.p0.3a947c61039d"),enText("en.p0.1da48584e4c3"),enText("en.p0.af423ae7bd43"),enText("en.p0.c0ff1dc78b78"),enText("en.p0.8f6bc00cc0e3"),enText("en.p0.f4838d9447ca"),enText("en.p0.05de4051419d"),enText("en.p0.c6712579869d")]},
 {level:deText("de.6fe47403b272"),focus:[deText("de.e8a90262f033"),deText("de.29ec384ef131"),deText("de.6f303f12c12f"),deText("de.a619233294d0"),deText("de.9eefba44420d"),deText("de.p0.3c40d65d2bea"),deText("de.be987b5d5a01"),deText("de.41c9e76fc161")],focusEn:[enText("en.p0.e0e5fe3fcd3e"),enText("en.p0.e43d51d208e8"),enText("en.p0.3f5cf5b69da7"),enText("en.p0.0dfb4826ae39"),enText("en.p0.734347d4da30"),enText("en.p0.2c9b1561ddc9"),enText("en.p0.7f814d01a779"),enText("en.p0.c6712579869d")]},
 {level:deText("de.2b5b9b1b49df"),focus:[deText("de.p0.1adb7abbe7d1"),deText("de.87042a56222c"),deText("de.7a99ab1ce46a"),deText("de.p0.9ab799ae0414"),deText("de.a5a6f331d75c"),deText("de.4ac350b2c378"),deText("de.d63297a08dea"),deText("de.41c9e76fc161")],focusEn:[enText("en.p0.18848d8a73be"),enText("en.p0.5896c89c76e9"),enText("en.p0.95626c696ccf"),enText("en.p0.9a3ead3db016"),enText("en.p0.7f933bf9e42c"),enText("en.p0.06afef5a2f3d"),enText("en.p0.efaf83e90eb0"),enText("en.p0.c6712579869d")]}
];
const writingPrompts=[
 [deText("de.p0.69b30e1b641b"),enText("en.p0.685c4ed9f7d9")],
 [deText("de.ee6bde2dc5a1"),enText("en.p0.1fe75a79569d")],
 [deText("de.149a2b849c3f"),enText("en.p0.09756dd2292a")],
 [deText("de.9aa0e3d3286e"),enText("en.p0.da1d9fdce638")],
 [deText("de.9370686a2d5c"),enText("en.p0.765eff8c09eb")],
 [deText("de.96738833bddb"),enText("en.p0.b497317ee8c8")],
 [deText("de.970e2e10e192"),enText("en.p0.5f781f633d4d")],
 [deText("de.ad5a51d16825"),enText("en.p0.901a02fd218e")],
 [deText("de.0b450e1301f4"),enText("en.p0.466ff7be36d8")],
 [deText("de.2a9809caebb9"),enText("en.p0.c5df62328b32")],
 [deText("de.663083deddb0"),enText("en.p0.95bbb07d3e14")],
 [deText("de.5ce8e24b1d42"),enText("en.p0.fd0795565862")],
 [deText("de.59e9877007e4"),enText("en.p0.f9397b2c9751")],
 [deText("de.3cc5a151c671"),enText("en.p0.6b4f707191eb")],
 [deText("de.3de04272d2b1"),enText("en.p0.f50fda0737f7")],
 [deText("de.60c8677787dd"),enText("en.p0.4fbd18694602")]
];
// Ein Thema pro Woche. Nach dem letzten Thema wiederholen sich die B2-Themen.
function weekInfo(w){const all=phases.flatMap(p=>(isEn()?p.focusEn:p.focus).map(topic=>({phase:p,topic}))),last=phases[phases.length-1].focus.length;return all[w<=all.length?w-1:all.length-last+(w-all.length-1)%last]}
// Die Woche läuft nicht nach Kalender: Weiter geht es erst per Knopf.
function weekNumber(){if(!Number.isInteger(state.week)||state.week<1){const start=state.startDate||today();state.week=Math.floor(Math.max(0,Math.floor((new Date(today()+'T12:00:00')-new Date(start+'T12:00:00'))/86400000))/7)+1;save()}return state.week}
function weekProgress(w){return (state.weeks||{})[w]||{}}
// === Feature: Geführte Lernpläne („Roter Faden“) ===
const STUDY_PLANS=[
 {id:'travel14',icon:'✈️',titleDe:deText("de.p0.2a97a7d8e552"),titleEn:enText("en.5ceeef99dd1d"),descDe:deText("de.b7c9ea027ebd"),descEn:enText("en.c8ff3fa03cd5"),days:[
  {tDe:deText("de.9b96b39aaa32"),tEn:enText("en.86394420fca8"),unit:'everyday_phrases',tab:'travelGuide'},
  {tDe:deText("de.p0.134e6bee7b5b"),tEn:enText("en.7c544d145e98"),unit:'numbers',tab:'numListen'},
  {tDe:deText("de.p0.3751a6bb3853"),tEn:enText("en.a7f471307aab"),unit:'food',tab:'scenarios'},
  {tDe:deText("de.41fb00bd1829"),tEn:enText("en.ebce0b617623"),unit:'everyday_food',tab:'scenarios'},
  {tDe:deText("de.p0.4c984537ac95"),tEn:enText("en.0f7d3195e38c"),unit:'shopping',tab:'signs'},
  {tDe:deText("de.p0.ad4484b77269"),tEn:enText("en.c5bdb4af46b9"),unit:'travel2',tab:'dialogue'},
  {tDe:deText("de.p0.e81f0a18e7b2"),tEn:enText("en.02438eb7b94a"),unit:'transport',tab:'scenarios'},
  {tDe:deText("de.p0.c3c2601d46ed"),tEn:enText("en.c3c2601d46ed"),unit:'travel',tab:'scenarios'},
  {tDe:deText("de.p0.3b6bf7ac63e1"),tEn:enText("en.50a771cbcad7"),unit:'weekdays',tab:'numListen'},
  {tDe:deText("de.946c8b3367b0"),tEn:enText("en.89d842628006"),unit:'sent_daily',tab:'grammar'},
  {tDe:deText("de.832e600b5a8c"),tEn:enText("en.3b7d4ff92bbd"),unit:'sent_out',tab:'travelGuide'},
  {tDe:deText("de.p0.5d8400d57aee"),tEn:enText("en.b979a95c7341"),unit:'colors',tab:'signs'},
  {tDe:deText("de.p0.e35317fdbe3c"),tEn:enText("en.25cd9d046b8b"),unit:'body',tab:'scenarios'},
  {tDe:deText("de.2cc07708a70c"),tEn:enText("en.46af83991add"),unit:'sent_daily',tab:'exams'}
 ]},
 {id:'a1_30',icon:'🌱',titleDe:deText("de.p0.5fa006bda2cd"),titleEn:enText("en.72f9c7f30e99"),descDe:deText("de.61b9eb07e7bd"),descEn:enText("en.a4fd3e4cb889"),days:[
  {tDe:deText("de.p0.6455a6f46887"),tEn:enText("en.daed11a5c214"),unit:'hira',tab:'canvas'},
  {tDe:deText("de.p0.54c31aa1da2b"),tEn:enText("en.b9ad678fb5e2"),unit:'kata',tab:'canvas'},
  {tDe:deText("de.64127e3e18f6"),tEn:enText("en.ceac2062d935"),unit:'everyday_phrases',tab:'flashcards'},
  {tDe:deText("de.p0.9217faf3016f"),tEn:enText("en.7e53821f70ae"),unit:'numbers',tab:'numListen'},
  {tDe:deText("de.p0.1e3648a4fb37"),tEn:enText("en.c345ff5da025"),unit:'weekdays',tab:'numListen'},
  {tDe:deText("de.p0.7ea41f73655b"),tEn:enText("en.69779eaa62f0"),unit:'family2',tab:'flashcards'},
  {tDe:deText("de.p0.cbc26356bd47"),tEn:enText("en.35b259290ec3"),unit:'food',tab:'dialogue'},
  {tDe:deText("de.82b848372061"),tEn:enText("en.cd3fe5575c6e"),unit:'everyday_food',tab:'scenarios'},
  {tDe:deText("de.p0.662b2b21d5ea"),tEn:enText("en.672ccac78c95"),unit:'colors',tab:'flashcards'},
  {tDe:deText("de.8d8897087c68"),tEn:enText("en.6428c22518b3"),unit:'travel2',tab:'dialogue'},
  {tDe:deText("de.p0.197eae242e62"),tEn:enText("en.426e9fb73698"),unit:'verbs2',tab:'conjugator'},
  {tDe:deText("de.p0.2e6656c5a43e"),tEn:enText("en.5e03a746fc02"),unit:'feelings',tab:'conjugator'},
  {tDe:deText("de.p0.8c2b5951c6cb"),tEn:enText("en.d31d367bc5c7"),unit:'clothing',tab:'flashcards'},
  {tDe:deText("de.p0.a95e1c564974"),tEn:enText("en.752ce15145e4"),unit:'transport',tab:'scenarios'},
  {tDe:deText("de.p0.56f2ff446f2f"),tEn:enText("en.7c0da98e6c67"),unit:'hobbies',tab:'reading'},
  {tDe:deText("de.p0.9624ad7640e3"),tEn:enText("en.8974b071cb17"),unit:'shopping',tab:'signs'},
  {tDe:deText("de.p0.72a9fa326d00"),tEn:enText("en.284af3e8882b"),unit:'weather2',tab:'dialogue'},
  {tDe:deText("de.p0.5c312467f6a4"),tEn:enText("en.cc9fe5175bda"),unit:'home',tab:'flashcards'},
  {tDe:deText("de.20b340354afb"),tEn:enText("en.e1108ad43cff"),unit:'body',tab:'scenarios'},
  {tDe:deText("de.p0.6776d094cfa1"),tEn:enText("en.6fd3c19b711c"),unit:'school2',tab:'reading'},
  {tDe:deText("de.57a64880d104"),tEn:enText("en.e832e5ab70a7"),unit:'sent_daily',tab:'grammar'},
  {tDe:deText("de.401f89ed5cbe"),tEn:enText("en.0484b8fd49c4"),unit:'sent_out',tab:'grammar'},
  {tDe:deText("de.p0.acb7d17f0690"),tEn:enText("en.724b56fc8d1c"),unit:'travel',tab:'travelGuide'},
  {tDe:deText("de.p0.12f850a9e354"),tEn:enText("en.85b4724ef356"),unit:'food',tab:'signs'},
  {tDe:deText("de.fb547e8a90b3"),tEn:enText("en.fc630617e21b"),unit:'sent_daily',tab:'drills'},
  {tDe:deText("de.bea40ec0047d"),tEn:enText("en.5496803bd7a5"),unit:'everyday_phrases',tab:'dialogue'},
  {tDe:deText("de.38bc1210f660"),tEn:enText("en.4eb87fd73c4c"),unit:'sent_out',tab:'reading'},
  {tDe:deText("de.fcf22a9ba521"),tEn:enText("en.39938f1fbf50"),unit:'verbs2',tab:'dictation'},
  {tDe:deText("de.p0.75405b7877d7"),tEn:enText("en.f9d3422dc7fb"),unit:'feelings',tab:'games'},
  {tDe:deText("de.8467a2c2bfdb"),tEn:enText("en.6faa1cc7fd0a"),unit:'sent_daily',tab:'exams'}
 ]},
 {id:'n5_sprint',icon:'🏁',titleDe:deText("de.p0.73de4dea8d2c"),titleEn:enText("en.73de4dea8d2c"),descDe:deText("de.6a49eb16a373"),descEn:enText("en.30ecb4272a65"),days:[
  {tDe:deText("de.p0.0470285875df"),tEn:enText("en.0370a088c3d8"),unit:'verbs2',tab:'conjugator'},
  {tDe:deText("de.p0.963b1659e102"),tEn:enText("en.b6a0d450d659"),unit:'feelings',tab:'drills'},
  {tDe:deText("de.p0.2bc81aa8370e"),tEn:enText("en.94b1a03e2d58"),unit:'numbers',tab:'numListen'},
  {tDe:deText("de.7e2a8365bd55"),tEn:enText("en.3f6924d34049"),unit:'sent_opinions',tab:'grammar'},
  {tDe:deText("de.34c126a83a27"),tEn:enText("en.c44c9deb4716"),unit:'sent_daily',tab:'flashcards'},
  {tDe:deText("de.p0.0bbed2dc0479"),tEn:enText("en.746f1bde1c15"),unit:'sent_out',tab:'grammar'},
  {tDe:deText("de.p0.9821f566717d"),tEn:enText("en.1cab63f8bdc9"),unit:'shopping',tab:'signs'},
  {tDe:deText("de.p0.bf1517f9e92b"),tEn:enText("en.793bac18fe2b"),unit:'travel',tab:'dialogue'},
  {tDe:deText("de.p0.b87860626eb4"),tEn:enText("en.a5ee4d566e56"),unit:'travel2',tab:'reading'},
  {tDe:deText("de.bf95c1e9fa46"),tEn:enText("en.beb1b8fc1608"),unit:'transport',tab:'dictation'},
  {tDe:deText("de.p0.2ae65277bc18"),tEn:enText("en.71c9f92a3425"),unit:'sent_daily',tab:'writing'},
  {tDe:deText("de.p0.2ea9dcc206b6"),tEn:enText("en.08b9301065bf"),unit:'sent_out',tab:'commuter'},
  {tDe:deText("de.p0.8f4096e4958c"),tEn:enText("en.983f9f750db4"),unit:'verbs2',tab:'blitz'},
  {tDe:deText("de.a89abc6b6c79"),tEn:enText("en.dc3cb5237efe"),unit:'sent_opinions',tab:'exams'}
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
 return `<section class="card" id="studyPlansCard"><h2>${tr("ui.c4999f5d7e1e")}</h2><p class="muted" style="font-size:13px">${tr("ui.411afe1693b7")}</p><div style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0">${STUDY_PLANS.map(p=>`<button type="button" class="btn ${p.id===plan.id?'':'secondary'}" style="min-height:44px;padding:6px 11px;font-size:13px" data-sp-pick="${p.id}">${p.icon} ${esc(pTitle(p))}</button>`).join('')}</div><p style="margin:6px 0 4px;font-size:14px"><b>${plan.icon} ${esc(pTitle(plan))}</b> — <span class="muted">${esc(pDesc(plan))}</span></p><div class="row" style="font-size:13px;margin-bottom:4px"><span>${tr("ui.2c79d4c8784b")}</span><b>${doneSet.size}/${plan.days.length} ${tr("ui.f8e4cc7a46a9")}</b></div>${progress(doneSet.size,plan.days.length)}${nextDay?`<div class="feedback" style="margin:10px 0;padding:12px"><span class="pill">${tr("ui.04042a013c98")}: ${nextNum}</span><h3 style="margin:6px 0 8px">${esc(dTitle(nextDay))}</h3><div style="display:flex;gap:6px;flex-wrap:wrap">${unitExists(nextDay.unit)?`<button type="button" class="btn" style="min-height:44px;padding:6px 12px" data-sp-unit="${esc(nextDay.unit)}">📚 ${tr("ui.86002673c961")}</button>`:''}<button type="button" class="btn secondary" style="min-height:44px;padding:6px 12px" data-sp-tab="${esc(nextDay.tab)}">▶ ${tr("ui.3bcbbc03094f")}</button><button type="button" class="btn secondary" style="min-height:44px;padding:6px 12px" data-sp-done="${nextNum}">✅ ${tr("ui.9c4a39c516cf")}</button></div></div>`:`<div class="feedback" style="margin:10px 0;text-align:center"><b>🎉 ${tr("ui.ac62ac196f8a")}</b></div>`}<details><summary style="cursor:pointer;font-weight:700;padding:6px 0">${tr("ui.6d65a07df471")} (${plan.days.length})</summary>${plan.days.map((d,i)=>{const dn=i+1,isD=doneSet.has(dn);return `<div class="plan-day-row${isD?' done':''}"><button type="button" style="all:unset;cursor:pointer;flex:1;font-size:13.5px;min-height:44px;display:flex;align-items:center;gap:6px" data-sp-done="${dn}">${isD?'✅':'⬜'} <b>${tr("ui.3bdc33473c4b")} ${dn}:</b> ${esc(dTitle(d))}</button><button type="button" class="btn secondary" style="min-height:44px;min-width:44px;padding:3px 9px;font-size:12px" data-sp-tab="${esc(d.tab)}">›</button></div>`}).join('')}</details></section>`;
}
function renderRoadmap(){const w=weekNumber(),info=weekInfo(w),done=Object.values(state.weeks||{}).filter(v=>v&&v.quiz&&v.write&&v.listen).length,quests=weeklyQuests(w),qDone=quests.filter(q=>q.done).length,lvl=info.phase.level,lvlShort=lvl.startsWith('B2')?'B2':lvl.startsWith('B1')?'B1':lvl;view.innerHTML=`${subBackBtn('more')}${renderStudyPlansHtml()}<section class="card hero"><span class="pill">📅 ${tr("ui.0aab7bfa0ed1")} ${w} · ${esc(levelLabel(lvl))}</span><h2 style="margin-top:12px">${esc(info.topic)}</h2><p>${tr("ui.597382032cd6")}</p><p class="muted">${done} ${tr("ui.a385ef718e3a")} · ${qDone}/${quests.length} ${tr("ui.74d6b71bd8d7")}</p></section><section class="card"><h2>🎯 ${tr("ui.2dbbd732e32a")} (${qDone}/${quests.length})</h2>${quests.map(q=>`<div style="margin:9px 0"><div class="row" style="font-size:14px"><span>${q.done?'✅':'⬜'} ${esc(q.label)}</span><b>${Math.min(q.cur,q.target)}/${q.target}</b></div>${progress(q.cur,q.target)}</div>`).join('')}<p class="muted" style="font-size:13px">${(state.weekBonus||{})[w]?tr("ui.88e2352b38a3"):tr("ui.79c26b4c81f2")}</p></section><section class="card"><h2>${tr("ui.ce5a49c9adc8")} (${lvlShort})</h2><div class="grid"><button class="btn secondary" id="rmLearn">📚 ${tr("ui.54ca479c1bc7")} (${lvlShort})</button><button class="btn secondary" id="rmDialog">🗣️ ${tr("ui.76220caeb83b")} (${lvlShort})</button><button class="btn secondary" id="rmRead">📖 ${tr("ui.f8d91a1642f0")} (${lvlShort})</button><button class="btn secondary" id="rmWrite">✍️ ${tr("ui.89246163c1c8")} (${lvlShort})</button></div></section><section class="card"><h2>${tr("ui.6bca4fe74751")}</h2><p>${tr("ui.7e14e3752430")}</p><p><b>🎧 ${tr("ui.96aa1c8171b3")}</b> ${tr("ui.7947b7d8c249")}</p><p><b>✍️ ${tr("ui.0e2368cc91af")}</b> ${esc(localePair(...writingPrompts[Math.min(writingPrompts.length-1,Math.floor((w-1)/2))]))}</p><div class="grid"><button class="btn secondary" data-mark="quiz">${weekProgress(w).quiz?'✅':'⬜'} ${tr("ui.d9d2f33d6684")}</button><button class="btn secondary" data-mark="listen">${weekProgress(w).listen?'✅':'⬜'} ${tr("ui.a9809579b07a")}</button><button class="btn secondary" data-mark="write">${weekProgress(w).write?'✅':'⬜'} ${tr("ui.7ae2739ae6d7")}</button><button class="btn secondary" id="journal">📝 ${tr("ui.bf7403038ea3")}</button></div><p class="muted">${tr("ui.cea297af4501")}</p><button id="weekNext" class="btn wide">${tr("ui.66c44643fd27")}</button>${w>1?`<button id="weekPrev" class="btn secondary wide" style="margin-top:10px">${tr("ui.6c28e25fceef")}</button>`:''}</section><section class="card"><h2>${tr("ui.6e70241e176b")}</h2>${phases.map(p=>`<div style="padding:12px 0;border-bottom:1px solid #a79aa833"><b>${esc(levelLabel(p.level))}</b><p class="muted">${esc((isEn()?p.focusEn:p.focus).join(' · '))}</p></div>`).join('')}</section>`;view.querySelectorAll('[data-sp-pick]').forEach(b=>b.onclick=()=>{activeStudyPlanId=b.dataset.spPick;renderRoadmap()});view.querySelectorAll('[data-sp-done]').forEach(b=>b.onclick=()=>{togglePlanDay(activeStudyPlanId,Number(b.dataset.spDone));renderRoadmap()});view.querySelectorAll('[data-sp-unit]').forEach(b=>b.onclick=()=>{const u=units.find(x=>x.id===b.dataset.spUnit);if(u){selectedUnit=u;render()}});view.querySelectorAll('[data-sp-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.spTab;render()});$('#rmLearn').onclick=()=>{levelFilter=lvlShort;tab='learn';render()};$('#rmDialog').onclick=()=>{dialogFilter=lvl;tab='dialogue';render()};$('#rmRead').onclick=()=>{readingFilter=lvl;tab='reading';render()};$('#rmWrite').onclick=()=>{writingFilter=lvl;tab='writing';render()};view.querySelectorAll('[data-mark]').forEach(b=>b.onclick=()=>{state.weeks=state.weeks||{};state.weeks[w]=state.weeks[w]||{};state.weeks[w][b.dataset.mark]=!state.weeks[w][b.dataset.mark];save();renderRoadmap()});$('#weekNext').onclick=()=>{state.week=w+1;save();renderRoadmap()};if(w>1)$('#weekPrev').onclick=()=>{state.week=w-1;save();renderRoadmap()};$('#journal').onclick=()=>{tab='journal';render()}}
// Punkt 24 & 25: Strukturierte Schreibaufgaben (A1–B2) und regelbasiertes lokales Schreibfeedback.
const writingTasks=[
 {id:'w_a1_1',level:'A1',title:deText("de.i74.c82eb9536fb3"),prompt:deText("de.ce569c859bcc"),minSentences:3,minChars:25,hints:[['わたしは 〜です。',deText("de.c0bd65b67bab")],['〜から きました。',deText("de.de79a7f1252f")],['〜が すきです。',deText("de.8a920dc01815")]],targetParticles:['は','が'],sample:'わたしは まりです。どいつから きました。おんがくが すきです。よろしく おねがいします。'},
 {id:'w_a1_2',level:'A1',title:deText("de.i74.ee56d9ed5606"),prompt:deText("de.e6ac6e89e9df"),minSentences:3,minChars:30,hints:[['あさ 〜じに おきます。',deText("de.b03050377cbc")],['〜を たべます。',deText("de.9ea87db0dc78")],['よる 〜ます。',deText("de.p0.5780afdfb411")]],targetParticles:['に','を'],sample:'あさ しちじに おきます。ぱんと たまごを たべます。ごごは にほんごを べんきょうします。よるは じゅういちじに ねます。'},
 {id:'w_a1_3',level:'A1',title:deText("de.i74.474a2b8e4082"),prompt:deText("de.25c7b8216b7a"),minSentences:3,minChars:25,hints:[['〜が すきです。',deText("de.8a920dc01815")],['とても おいしいです。',deText("de.69be64c88a95")],['〜を のみます。',deText("de.28a7c28c23a4")]],targetParticles:['が','を'],sample:'わたしは すしが すきです。さかなは とても おいしいです。おちゃも よく のみます。'},
 {id:'w_a1_4',level:'A1',title:deText("de.i74.2b6e5f48dc36"),prompt:deText("de.c9d852833ee9"),minSentences:3,minChars:25,hints:[['かぞくは 〜にんです。',deText("de.p0.0ec4d632b456")],['ちちは 〜です。',deText("de.289cd6f90ac3")],['ははは 〜です。',deText("de.70aad17a6eab")]],targetParticles:['は','と'],sample:'わたしの かぞくは よにんです。ちちは いしゃです。ははは せんせいです。あにと わたしは がくせいです。'},
 {id:'w_a2_1',level:'A2',title:deText("de.ef3e39858948"),prompt:deText("de.81b259159952"),minSentences:4,minChars:40,hints:[['せんしゅうまつ 〜ました。',deText("de.f3bf8b67d90c")],['ともだちと 〜ました。',deText("de.cfe95ec581d1")],['とても たのしかったです。',deText("de.36e78ce32fc3")]],targetParticles:['と','を','に'],sample:'せんしゅうまつ ともだちと こうえんへ いきました。しゃしんを たくさん とりました。そのあとで かふぇで けーきを たべました。とても たのしかったです。'},
 {id:'w_a2_2',level:'A2',title:deText("de.i74.9e9c5191944e"),prompt:deText("de.d41e3765c06f"),minSentences:4,minChars:40,hints:[['らいげつ 〜へ いきます。',deText("de.5a1c02ebfb79")],['でんしゃで 〜。',deText("de.897e3c76871e")],['〜たいです。',deText("de.65c63f7e2d73")]],targetParticles:['へ','で','を'],sample:'らいげつ きょうとへ いきます。しんかんせんで いどうします。ふるい おてらを みたいです。おいしい りょうりも たべたいです。'},
 {id:'w_a2_3',level:'A2',title:deText("de.i74.d14076814d44"),prompt:deText("de.3fd1ef49c581"),minSentences:3,minChars:35,hints:[['まっすぐ いってください。',deText("de.p0.b2891107bbd3")],['みぎに まがってください。',deText("de.p0.c139eb41add4")],['〜の となりに あります。',deText("de.p0.1f44de03fdec")]],targetParticles:['を','に','の'],sample:'えきを でて、まっすぐ いってください。ふたつめの かどで みぎに まがります。かふぇは こうえんの となりに あります。'},
 {id:'w_a2_4',level:'A2',title:deText("de.890032f5378a"),prompt:deText("de.caf5494c1de6"),minSentences:3,minChars:35,hints:[['いっしょに 〜ませんか。',deText("de.p0.468db43b888b")],['〜は どうですか。',deText("de.9c0bcc9a6f1e")],['たのしみに しています。',deText("de.e6aa90e05cda")]],targetParticles:['に','を','か'],sample:'どようびに いっしょに えいがを みませんか。ごご さんじは どうですか。つごうが よかったら れんらくしてください。'},
 {id:'w_b1_1',level:deText("de.6fe47403b272"),title:deText("de.cca6bb7b5c3f"),prompt:deText("de.94f3918a8cae"),minSentences:4,minChars:55,hints:[['はじめは 〜でしたが、',deText("de.p0.4ba7246a9d1a")],['〜おかげで、',deText("de.p0.ecba75d62f15")],['〜と おもいました。',deText("de.07509f8dc786")]],targetParticles:['が','から','ので'],sample:'せんげつ はじめて にほんごで でんわを しました。はじめは とても きんちょうしましたが、あいてが ゆっくり はなして くれました。その おかげで、だいじな ことを つたえる ことが できました。すこし じしんが つきました。'},
 {id:'w_b1_2',level:deText("de.6fe47403b272"),title:deText("de.177761aa0a36"),prompt:deText("de.950f125d0f8e"),minSentences:4,minChars:60,hints:[['さいきん 〜で こまっています。',deText("de.af6c226bc9d0")],['まず 〜てみます。',deText("de.bf2131a8193f")],['さらに 〜ほうがいいです。',deText("de.4480dfe80a14")]],targetParticles:['で','を','に'],sample:'さいきん まいにち じかんが たりなくて こまっています。まず、あさに やるべき ことを みっつだけ きめる ように します。さらに、すまほの つうちを けす じかんを つくれば しゅうちゅうできる と おもいます。'},
 {id:'w_b1_3',level:deText("de.6fe47403b272"),title:deText("de.5917d68c5773"),prompt:deText("de.663083deddb0"),minSentences:4,minChars:55,hints:[['わたしは 〜が いいと おもいます。',deText("de.ddf3d10e6888")],['なぜなら 〜からです。',deText("de.p0.8fb08fb96cd2")],['それに 〜ことも できます。',deText("de.5a7250640680")]],targetParticles:['は','が','から'],sample:'わたしは しゅうまつに としょかんで どくしょするのが すきです。しずかで おちついて かんがえられる からです。それに、あたらしい ことばや かんがえかたを まなぶ ことも できます。これからも つづけたい です。'},
 {id:'w_b1_4',level:deText("de.6fe47403b272"),title:deText("de.i74.4b32b7d9b94d"),prompt:deText("de.47507eb20a50"),minSentences:4,minChars:55,hints:[['この ものがたりは 〜についてです。',deText("de.ec30ead50281")],['しゅじんこうは 〜。',deText("de.p0.7c75fe28889b")],['いちばん たいせつな てんは 〜です。',deText("de.7eedbf35b090")]],targetParticles:['は','の','を'],sample:'きのう よんだ ほんは がいこくごの べんきょうに ついてです。たんごを おぼえる だけでなく、まいにち こえに だす ことが たいせつだと かいて ありました。しっぱいを おそれずに つづける ことが せいちょうに つながります。わたしも あしたから ためして みます。'},
 {id:'w_b2_1',level:deText("de.2b5b9b1b49df"),title:deText("de.b05c34815b5d"),prompt:deText("de.3e2abcadaf2e"),minSentences:4,minChars:70,hints:[['いっぽうで、',deText("de.p0.e404e38b12b7")],['〜という 利点が あります。',deText("de.93c7d802a508")],['したがって、',deText("de.p0.25ea6185d48e")]],targetParticles:['は','が','を','に'],sample:'ざいたくきんむには 通勤時間を 節約できる という りてんが あります。いっぽうで、どうりょうと 対話する 機会が 減る という 課題も あります。そのため、ぎょうむの 内容に おうじて しゅっしゃと ざいたくを 組み合わせる ことが ごうりてきです。'},
 {id:'w_b2_2',level:deText("de.2b5b9b1b49df"),title:deText("de.50f7334f6d05"),prompt:deText("de.f52d567f12de"),minSentences:4,minChars:70,hints:[['〜だけでなく、〜も 必要です。',deText("de.b8dc6be77797")],['〜に もとづいて、',deText("de.e643be0603fd")],['じぞくかのうな',deText("de.p0.a31a5523b36e")]],targetParticles:['は','の','を','で'],sample:'かんきょうもんだいの かいけつには、こじんの しょうひこうどう だけでなく、せいふの せいさくや きぎょうの ぎじゅつかくしんも ふかけつです。しげんを ながく つかう しくみを 整える ことで、じぞくかのうな しゃかいに ちかづけます。'},
 {id:'w_b2_3',level:deText("de.2b5b9b1b49df"),title:deText("de.i74.d9764cb35819"),prompt:deText("de.11152f4794cd"),minSentences:4,minChars:70,hints:[['もし 〜なら、',deText("de.p0.1690d9f27902")],['〜べきだと おもいます。',deText("de.13478718d167")],['〜につれて、',deText("de.8ea163b7cbc9")]],targetParticles:['が','を','に','と'],sample:'もし こうきょうこうつうの 利便性が もっと たかまれば、くるまへの いぞんを へらす ことが できます。てつどうもうと じてんしゃのみちを 連携させる べきだと おもいます。そうすれば、じゅうたいも おんしつこうかがすも 少しずつ 改善する でしょう。'},
 {id:'w_b2_4',level:deText("de.2b5b9b1b49df"),title:deText("de.i74.abdf0dd512f8"),prompt:deText("de.ccecdcfb2b20"),minSentences:5,minChars:85,hints:[['まず、',deText("de.p0.48ecb74b6d67")],['しかし、',deText("de.p0.3ff26e02b548")],['けつろんとして、',deText("de.p0.13ceb781f76d")]],targetParticles:['は','が','を','に','で'],sample:'じんこうちのうの かつようは しゃかいの こうりつを おおきく たかめています。まず、単純な じむさぎょうを じどうかできる 点は とても ゆうようです。しかし、こじんじょうほうの ほごや はんだんの とうめいせいは じゅうような 課題です。したがって、ぎじゅつの しんぽと りんりきじゅんの 整備を 同時に すすめる べきだと 考えます。'}
];
function evaluateJapaneseWriting(text,task=null){
 const raw=String(text||'').trim();
 if(!raw)return{score:0,stats:{chars:0,sentences:0,hira:0,kata:0,kanji:0,latin:0,particles:[],polite:0,vocab:0},good:[],tips:[tr("ui.65983b4428c3")]};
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
 if(jaCount===0){tips.push(tr("ui.300ccbb0681a"))}
 else{
  score+=20;
  if(latin/Math.max(1,chars)>0.35)tips.push(tr("ui.7768bb6cf3ef"));
  else{score+=10;good.push(tr("ui.bc7ac6732709"))}
 }
 if(sentences>=minS){score+=20;good.push(tr("ui.8b1aa8ee0893", [sentences, minS], [sentences, minS]))}
 else tips.push(tr("ui.6fbbb5a46e07", [sentences, minS], [sentences, minS]));
 if(chars>=minC){score+=15;good.push(tr("ui.316b421ba62c", [chars, minC], [chars, minC]))}
 else tips.push(tr("ui.0025d1cd9ce3", [chars, minC], [chars, minC]));
 const endsOk=/[。？！]$/.test(raw);
 if(endsOk){score+=10;good.push(tr("ui.986a941a1a6b"))}
 else tips.push(tr("ui.fa67eb8741fe"));
 if(particles.length>=2){score+=15;good.push(tr("ui.cbcf54bbc375", [particles.slice(0,8).join('、')], [particles.slice(0,8).join('、')]))}
 else tips.push(tr("ui.9598cfe84b2f"));
 if(task&&Array.isArray(task.targetParticles)){
  const missP=task.targetParticles.filter(p=>!raw.includes(p));
  if(missP.length===0)good.push(tr("ui.46c285e84ca2", [task.targetParticles.join('、')], [task.targetParticles.join('、')]));
  else tips.push(tr("ui.19e1a6312435", [missP.join('、')], [missP.join('、')]));
 }
 if(polite>=1){score+=10;good.push(tr("ui.d940d7bd93ae", [polite], [polite]))}
 else tips.push(tr("ui.ba17c0165ecc"));
 if(task&&task.level===deText("de.2b5b9b1b49df")&&kanji===0)tips.push(tr("ui.9c4eb58fafe8"));
 else if(task&&(task.level==='A1'||task.level==='A2')&&kanji===0&&jaCount>0)good.push(tr("ui.b70f640a2c62"));
 if(vocab>=2)good.push(tr("ui.928e6dee0857", [vocab], [vocab]));
 if(repetitive){
  score=Math.min(score,50);
  tips.push(tr("ui.e2a9ef6cc694"));
 }
 return{score:Math.min(100,score),stats:{chars,sentences,hira,kata,kanji,latin,particles,polite,vocab},good,tips};
}
function renderWritingFeedbackHtml(fb){
 if(!fb)return'';
 return `<div class="feedback" role="status" style="margin-top:12px"><div class="row"><b>🔎 ${tr("ui.f7053f068200")}</b><span class="pill">${fb.score} %</span></div><p class="muted" style="font-size:12px;margin:6px 0 8px">${fb.stats.sentences} ${tr("ui.0c8626046e7e")} · ${fb.stats.chars} ${tr("ui.d046e72d301f")} · ${fb.stats.particles.length} ${tr("ui.50316b2c83aa")} · ${fb.stats.kanji} Kanji · ${fb.stats.polite}× ${tr("ui.4a93882a9498")}</p>${fb.good.length?`<div style="margin:6px 0"><b>✅ ${tr("ui.79dfdacd3bb0")}</b><ul style="margin:4px 0;padding-left:20px">${fb.good.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}${fb.tips.length?`<div style="margin:6px 0"><b>💡 ${tr("ui.94dc5dc25f3b")}</b><ul style="margin:4px 0;padding-left:20px">${fb.tips.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}<small class="muted">${tr("ui.c04ff55a4aea")}</small></div>`;
}
let writingId=null,writingFilter='',writingFeedback=null,writingShowSample=false;
function renderWriting(){
 const doneMap=state.writingDone||{};
 if(!writingId){
  if(writingFilter&&!isLevelEnabled(writingFilter))writingFilter='';
  const enabledW=writingTasks.filter(t=>isLevelEnabled(t.level));
  const doneCount=enabledW.filter(t=>doneMap[t.id]).length;
  const filters=[['',tr("ui.2ba206ff3be0")],...[['A1','A1'],['A2','A2'],[deText("de.6fe47403b272"),'B1'],[deText("de.2b5b9b1b49df"),'B2']].filter(([v])=>isLevelEnabled(v))];
  const list=enabledW.filter(t=>!writingFilter||t.level===writingFilter);
  view.innerHTML=`${subBackBtn('practice')}<section class="card"><h2>${tr("ui.0352787c4341")}</h2><p class="muted">${enabledW.length} ${tr("ui.85da5faa3716")} ${doneCount}/${enabledW.length} ${tr("ui.cba8acfe5b7b")}</p><div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0">${filters.map(([val,label])=>`<button class="btn ${val===writingFilter?'':'secondary'}" style="padding:8px 12px;min-height:44px" data-wf="${val}" aria-pressed="${val===writingFilter}">${label}</button>`).join('')}</div><div class="grid">${list.map(t=>{const saved=doneMap[t.id],we=writingEn(t);return `<button class="lesson" data-wt="${t.id}"><b>${saved?'✅':'✍️'} ${esc(we?we.title:t.title)}</b><small>${esc(levelLabel(t.level))}${saved&&Number.isFinite(saved.score)?' · '+saved.score+' %':''}</small></button>`}).join('')}</div></section>`;
  view.querySelectorAll('[data-wf]').forEach(b=>b.onclick=()=>{writingFilter=b.dataset.wf;renderWriting()});
  view.querySelectorAll('[data-wt]').forEach(b=>b.onclick=()=>{writingId=b.dataset.wt;writingFeedback=null;writingShowSample=false;renderWriting()});
  return;
 }
 const task=writingTasks.find(t=>t.id===writingId)||writingTasks[0],we=writingEn(task);
 const prev=doneMap[task.id]||{};
 const draftText=typeof prev.text==='string'?prev.text:'';
 view.innerHTML=`<section class="card"><button id="wBack" class="btn secondary sub-back">${tr("ui.d92bd06d8187")}</button><div class="row"><span class="pill">✍️ ${esc(levelLabel(task.level))}</span><span class="muted">${tr("ui.922fb485bc6b")} ${task.minSentences} ${tr("ui.0c8626046e7e")} · ${task.minChars} ${tr("ui.d046e72d301f")}</span></div><h2 style="margin-top:10px">${esc(we?we.title:task.title)}</h2><p>${esc(we?we.prompt:task.prompt)}</p><div class="muted" style="font-size:13px;margin:8px 0"><b>${tr("ui.db9fbc30cfd3")}</b></div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">${task.hints.map(([jp,de],i)=>{const hTxt=we&&we.hints&&we.hints[i]?we.hints[i]:de;return `<button class="btn secondary" style="padding:6px 10px;min-height:44px;font-size:13px" data-whint="${i}" title="${esc(hTxt)}">${esc(jp)} <small style="opacity:.75">(${esc(hTxt)})</small></button>`}).join('')}</div><textarea id="writingInput" rows="7" style="width:100%;padding:14px;border:1px solid var(--border);border-radius:14px;background:var(--surface);color:inherit;resize:vertical" placeholder="わたしは ...">${esc(draftText)}</textarea><label style="margin:6px 0"><input id="wImeToggle" type="checkbox" ${state.imeEnabled?'checked':''}> ${tr("ui.audit.liveRomaji")}</label><p class="muted" id="wCounter" style="font-size:13px;margin:6px 0 12px"></p><div class="grid"><button id="wCheck" class="btn">${tr("ui.f85e825b908c")}</button><button id="wSave" class="btn secondary">${tr("ui.a683d81eda6d")}</button><button id="wSpeak" class="btn secondary">${tr("ui.7475efa4a351")}</button><button id="wSample" class="btn secondary">${tr("ui.08cd8c0d6465")}</button></div><div id="wFeedback">${renderWritingFeedbackHtml(writingFeedback)}</div>${writingShowSample?`<div class="feedback" style="margin-top:12px"><b>${tr("ui.08cd8c0d6465")}</b><p lang="ja" style="font-size:18px;line-height:1.8;margin:6px 0">${esc(task.sample)}</p>${task.level===deText("de.2b5b9b1b49df")?kanjiHelp(task.sample,deText("de.2b5b9b1b49df")):task.level===deText("de.6fe47403b272")?kanjiHelp(task.sample,deText("de.6fe47403b272")):''}<button id="wSampleSpeak" class="btn secondary" style="min-height:44px;padding:7px 12px">${tr("ui.b5675522cdc0")}</button></div>`:''}</section>`;
 const ta=$('#writingInput'),updCnt=()=>{const v=ta.value.trim(),c=v.replace(/\s+/g,'').length,s=v?v.split(/[。？！\n]+/).map(x=>x.trim()).filter(Boolean).length:0;$('#wCounter').textContent=`${s} ${tr("ui.0c8626046e7e")} · ${c} ${tr("ui.d046e72d301f")}`};
 updCnt();ta.oninput=updCnt;attachIme(ta);if($('#wImeToggle'))$('#wImeToggle').onchange=e=>{state.imeEnabled=e.target.checked;save()};
 $('#wBack').onclick=()=>{writingId=null;writingFeedback=null;writingShowSample=false;renderWriting()};
 view.querySelectorAll('[data-whint]').forEach(b=>b.onclick=()=>{const txt=task.hints[Number(b.dataset.whint)][0],pos=ta.selectionStart??ta.value.length;ta.value=ta.value.slice(0,pos)+txt+ta.value.slice(ta.selectionEnd??pos);ta.focus();updCnt()});
 $('#wCheck').onclick=()=>{writingFeedback=evaluateJapaneseWriting(ta.value,task);$('#wFeedback').innerHTML=renderWritingFeedbackHtml(writingFeedback)};
 $('#wSave').onclick=()=>{const txt=ta.value.slice(0,5000),fb=evaluateJapaneseWriting(txt,task);writingFeedback=fb;state.writingDone=state.writingDone||{};const firstGood=!state.writingDone[task.id]?.xpAwarded&&fb.score>=60;state.writingDone[task.id]={text:txt,score:fb.score,updatedAt:new Date().toISOString(),xpAwarded:!!(state.writingDone[task.id]?.xpAwarded||firstGood)};if(firstGood)state.xp+=20;if(firstGood||txt.trim().length>=15)streak();recordActivity('writings',1,firstGood?20:0);save();$('#wFeedback').innerHTML=renderWritingFeedbackHtml(fb);notifyUser(firstGood?tr("ui.8a7cd29350f7"):tr("ui.fead181451af"))};
 $('#wSpeak').onclick=()=>{if(ta.value.trim())speakJapanese(ta.value.trim())};
 $('#wSample').onclick=()=>{const cur=ta.value;writingShowSample=!writingShowSample;state.writingDone=state.writingDone||{};state.writingDone[task.id]={...(state.writingDone[task.id]||{}),text:cur};renderWriting()};
 if($('#wSampleSpeak'))$('#wSampleSpeak').onclick=()=>speakJapanese(task.sample);
}
let journalWeek=null,journalSearch='',journalFeedback=null;
const MOODS=[['gut',deText("de.p0.f9b0e52de54e"),enText("en.p0.aad7f498ede1")],['knifflig',deText("de.p0.007fee67b4b8"),enText("en.p0.08ed06e08506")],['motiviert',deText("de.p0.fc807d520675"),enText("en.p0.cb1ca05ec4a5")],['muede',deText("de.92d210e641b9"),enText("en.p0.46edcd77cdd0")]];
function renderJournal(){
 const curW=weekNumber();
 if(!Number.isInteger(journalWeek)||journalWeek<1)journalWeek=curW;
 const w=journalWeek;
 const meta=(state.journalMeta||{})[w]||{};
 const text=(state.journal||{})[w]||'';
 const savedWeeks=[...new Set(Object.keys(state.journal||{}).map(Number).filter(n=>Number.isInteger(n)&&n>0&&(state.journal[n]||'').trim().length>0))].sort((a,b)=>b-a);
 const q=journalSearch.trim().toLowerCase();
 const matches=savedWeeks.filter(wk=>!q||String(wk).includes(q)||(state.journal[wk]||'').toLowerCase().includes(q));
 const promptText=localePair(...writingPrompts[Math.min(writingPrompts.length-1,Math.floor((w-1)/2))]);
 view.innerHTML=`${subBackBtn('more')}<section class="card"><div class="row"><h2>📝 ${tr("ui.f8a8f830d27d")}</h2><span class="pill">${tr("ui.0aab7bfa0ed1")} ${w}</span></div><div class="row" style="gap:8px;margin:10px 0"><button id="jPrev" class="btn secondary" ${w<=1?'disabled':''} style="flex:1;min-height:44px">← ${tr("ui.0aab7bfa0ed1")} ${Math.max(1,w-1)}</button><button id="jCur" class="btn ${w===curW?'':'secondary'}" style="min-height:44px;padding:8px 12px">${tr("ui.53fe57f06c4c")} (${curW})</button><button id="jNext" class="btn secondary" style="flex:1;min-height:44px">${tr("ui.0aab7bfa0ed1")} ${w+1} →</button></div><div class="feedback" style="font-size:13px"><b>${tr("ui.ca9429688979")}</b> ${esc(promptText)}</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0">${MOODS.map(([k,deL,enL])=>`<button class="btn ${meta.mood===k?'':'secondary'}" style="padding:6px 10px;min-height:44px;font-size:13px" data-jmood="${k}">${localePair(deL,enL)}</button>`).join('')}</div><label for="entry">${tr("ui.bec7938322dd")}${meta.updatedAt?` <small class="muted">(${tr("ui.9a63731c38e9")} ${esc(formatBackupDate(meta.updatedAt))})</small>`:''}</label><textarea id="entry" rows="10" style="width:100%;padding:14px;border:1px solid var(--border);border-radius:14px;background:var(--surface);color:inherit;resize:vertical" placeholder="わたしは ...">${esc(text)}</textarea><p class="muted" id="jCounter" style="font-size:13px;margin:6px 0 12px"></p><div class="grid"><button id="saveEntry" class="btn">💾 ${tr("ui.b6a0ea4aba4b")}</button><button id="jCheck" class="btn secondary">🔎 ${tr("ui.b0d437ed2be6")}</button><button id="jSpeak" class="btn secondary">🔊 ${tr("ui.84eac7b7551e")}</button><button id="jCopy" class="btn secondary">📋 ${tr("ui.5c2a9afe4647")}</button></div><button id="jExportTxt" class="btn secondary wide" style="margin-top:10px">⬇ ${tr("ui.44dcc45a6f14")}</button><div id="jFeedback">${renderWritingFeedbackHtml(journalFeedback)}</div><button id="backRoad" class="btn secondary wide" style="margin-top:12px">← ${tr("ui.4d663e535bda")}</button></section><section class="card"><h3>🔍 ${tr("ui.1a77c3280755")} (${savedWeeks.length})</h3><input id="jSearch" type="search" placeholder="${tr("ui.7cdf5edb1295")}" value="${esc(journalSearch)}" style="width:100%;padding:10px 12px;border:1px solid var(--border);border-radius:12px;background:var(--surface);color:inherit;margin-bottom:10px"><div id="jSearchResults"></div></section>`;
 const ta=$('#entry'),upd=()=>{const v=ta.value.trim(),c=v.replace(/\s+/g,'').length,s=v?v.split(/[。？！\n]+/).map(x=>x.trim()).filter(Boolean).length:0;$('#jCounter').textContent=`${s} ${tr("ui.0c8626046e7e")} · ${c} ${tr("ui.d046e72d301f")}`};
 const drawJournalMatches=()=>{const box=$('#jSearchResults');if(!box)return;const jq=journalSearch.trim().toLowerCase(),hits=savedWeeks.filter(wk=>!jq||String(wk).includes(jq)||(state.journal[wk]||'').toLowerCase().includes(jq));box.innerHTML=hits.length?hits.map(wk=>{const m=(state.journalMeta||{})[wk]||{},ml=MOODS.find(x=>x[0]===m.mood);const snippet=(state.journal[wk]||'').trim().replace(/\s+/g,' ').slice(0,90);return `<button class="hub-item" style="margin-bottom:8px;min-height:60px;padding:12px" data-jopen="${wk}"><span class="hub-body"><b>${tr("ui.0aab7bfa0ed1")} ${wk}${ml?' · '+localePair(ml[1],ml[2]):''}</b><small>${esc(snippet)}${snippet.length>=90?'…':''}</small></span><span class="hub-arrow">›</span></button>`}).join(''):`<p class="muted">${tr("ui.bb24ec662e98")}</p>`;box.querySelectorAll('[data-jopen]').forEach(b=>b.onclick=()=>{journalWeek=Number(b.dataset.jopen);journalFeedback=null;renderJournal()})};
 drawJournalMatches();
 upd();ta.oninput=upd;
 $('#jPrev').onclick=()=>{journalWeek=Math.max(1,w-1);journalFeedback=null;renderJournal()};
 $('#jCur').onclick=()=>{journalWeek=curW;journalFeedback=null;renderJournal()};
 $('#jNext').onclick=()=>{journalWeek=w+1;journalFeedback=null;renderJournal()};
 view.querySelectorAll('[data-jmood]').forEach(b=>b.onclick=()=>{state.journalMeta=state.journalMeta||{};state.journalMeta[w]={...(state.journalMeta[w]||{}),mood:b.dataset.jmood};save();renderJournal()});
 $('#saveEntry').onclick=()=>{state.journal=state.journal||{};state.journal[w]=ta.value.slice(0,15000);state.journalMeta=state.journalMeta||{};state.journalMeta[w]={...(state.journalMeta[w]||{}),updatedAt:new Date().toISOString()};if(ta.value.trim().length>=15){state.weeks=state.weeks||{};state.weeks[w]=state.weeks[w]||{};state.weeks[w].write=true;recordActivity('writings',1,0);streak()}save();renderJournal();notifyUser(tr("ui.f9ad71b147a7"))};
 $('#jCheck').onclick=()=>{journalFeedback=evaluateJapaneseWriting(ta.value,null);$('#jFeedback').innerHTML=renderWritingFeedbackHtml(journalFeedback)};
 $('#jSpeak').onclick=()=>{if(ta.value.trim())speakJapanese(ta.value.trim())};
 $('#jCopy').onclick=async()=>{try{await navigator.clipboard.writeText(ta.value);notifyUser(tr("ui.7858b319120a"))}catch{notifyUser(tr("ui.95799b01dd5b"))}};
 $('#jExportTxt').onclick=()=>{const keys=Object.keys(state.journal||{}).map(Number).filter(n=>Number.isInteger(n)&&state.journal[n]).sort((a,b)=>a-b);const out=keys.map(wk=>`=== ${tr("ui.0aab7bfa0ed1")} ${wk} ===\n${state.journal[wk]}\n`).join('\n');const blob=new Blob([out||tr("ui.f29af209f213")],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='nihongo-journal-'+today()+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1200)};
 $('#jSearch').oninput=e=>{journalSearch=e.target.value;drawJournalMatches()};
 $('#backRoad').onclick=()=>{tab='roadmap';render()};
}

// Didaktischer Lektionenmotor: Einführung -> Lernkarten -> Abruf -> Ergebnis.
const lessonNotes={
 hira:[deText("de.p0.ba1d0a643c81"),deText("de.07ae275df928"),'あ',deText("de.p0.86f7e437faa5"),enText("en.vocabFacts.460.meaning"),enText("en.p0.39d3d023ee12"),enText("en.p0.86f7e437faa5")],
 kata:[deText("de.p0.6842e5a77888"),deText("de.42518215e13b"),'ア',deText("de.p0.86f7e437faa5"),enText("en.vocabFacts.461.meaning"),enText("en.p0.32f5d4512a6e"),enText("en.p0.86f7e437faa5")],
 words:[deText("de.2eb1f0a05ca5"),deText("de.fb815931e921"),'ねこ',deText("de.p0.8c3d19e4e024"),enText("en.p0.70d079d0e98c"),enText("en.p0.223bdb6a5f01"),enText("en.p0.9d989e8d27dc")],
 sentences:[deText("de.p0.4720c21d10e2"),deText("de.a516fbd585f7"),'こんにちは',deText("de.37006b8816cc"),enText("en.p0.e7bdf5f09791"),enText("en.p0.4c651cbc3cf7"),enText("en.p0.f7ff9e8b7bb2")],
 grammar:[deText("de.p0.0cafa9035ed7"),deText("de.8801e9e3c2ab"),'みずを のみます',deText("de.185208b1ad34"),enText("en.p0.53ebd9ff30e1"),enText("en.p0.91bb8d014901"),enText("en.p0.11c18a6caabb")],
 numbers:[deText("de.cd9eb2e7ab78"),deText("de.b1c85f3916bf"),'じゅうに',deText("de.3272a05be649"),enText("en.p0.2804ff8dc919"),enText("en.p0.f4e0172ebce4"),enText("en.p0.b521f9394fab")],
 travel:[deText("de.p0.bb36694bdee1"),deText("de.baebf71e5e03"),'みぎ',deText("de.p0.73d6715126ba"),enText("en.p0.77195551022e"),enText("en.p0.8a2e9d15f8c8"),enText("en.p0.d27a1f117712")],
 food:[deText("de.p0.7db0c2c1767e"),deText("de.0d649b32d729"),'みずを ください',deText("de.23f9f3533dcc"),enText("en.p0.45b1fbc6acea"),enText("en.p0.a491ce9e801a"),enText("en.p0.7d6b30a89532")],
 daily:[deText("de.p0.197eae242e62"),deText("de.6f8503038522"),'のむ',deText("de.p0.a78ac8354353"),enText("en.p0.857bcc7ef3e6"),enText("en.p0.3f13cd21fa7a"),enText("en.p0.aa685ddf9939")]
};
let lesson=null;
function lessonCount(u){return Math.ceil(u.items.length/5)}
function lessonKey(u,n){return itemId(u,n*5)}
function lessonPassed(u,n){return !!(state.lessonDone||{})[lessonKey(u,n)]}
function lessonName(u,n){return `${unitTitle(u)} · ${tr("ui.be3b223b1ee1")} ${n+1}`}
function beginLesson(u,n){lesson={unit:u,n,stage:'intro',card:0,answers:[],selected:null};renderLesson()}
function lessonItems(){return lesson.unit.items.slice(lesson.n*5,lesson.n*5+5)}
function renderLesson(){if(!lesson)return;const l=lesson,u=l.unit,items=lessonItems(),raw=lessonNotes[u.id],note=raw?(isEn()?[raw[4],raw[5],raw[2],raw[6]]:raw):[unitTitle(u),tr("ui.6b29faed28e6"),items[0][0],wordMeaning(u,l.n*5)],title=esc(lessonName(u,l.n));
 if(l.stage==='intro'){view.innerHTML=`<section class="card hero"><span class="pill">📖 ${tr("ui.c3280afc43e2")} · 1/4</span><h2 style="margin-top:14px">${title}</h2><h3>${esc(note[0])}</h3><p>${esc(note[1])}</p><div class="feedback"><b>${esc(note[2])}</b><br>${esc(note[3])}</div><p>${tr("ui.9caf104b9d6c", [items.length], [items.length])}</p><button id="lessonNext" class="btn wide">${tr("ui.c3d221baee5e")}</button></section>`;$('#lessonNext').onclick=()=>{l.stage='cards';renderLesson()};return}
 if(l.stage==='cards'){const cIdx=l.n*5+l.card,i=items[l.card],cKey=itemId(u,cIdx),bm=isBookmarked(cKey),cDe=wordMeaning(u,cIdx),cRom=wordRomaji(u,cIdx);view.innerHTML=`<section class="card"><span class="pill">🃏 ${tr("ui.42554d9ac07b")} · 2/4</span><h2 style="margin-top:14px">${title}</h2>${progress(l.card,items.length)}<div class="question">${esc(i[0])}</div>${kanjiWordHelp(u,cIdx)}<p style="text-align:center">${esc(cRom)}</p><div class="feedback" style="text-align:center;font-size:20px"><b>${esc(cDe)}</b></div>${exampleHtml(u,cIdx)}<div class="row" style="gap:8px"><button id="cardSpeak" class="btn secondary" style="flex:1">${tr("ui.c547bb40f5d2")}</button><button id="cardBm" class="btn secondary" aria-label="${tr("ui.d284d8ede14f")}" aria-pressed="${bm}">${bm?tr("ui.63d33c176be1"):tr("ui.3ce1000afc26")}</button><button id="cardEdit" class="btn secondary" type="button" aria-label="${tr("ui.10885ef98850")}">✏️</button></div><p class="muted">${tr("ui.89260e28d641")}</p><button id="cardNext" class="btn wide">${l.card===items.length-1?tr("ui.2ad358656d8a"):tr("ui.b09fec83829f")}</button></section>`;$('#cardSpeak').onclick=()=>speakJapanese(i[0]);$('#cardBm').onclick=()=>{toggleBookmark(cKey);renderLesson()};$('#cardEdit').onclick=()=>openVocabEditModal(cKey,()=>renderLesson());$('#cardNext').onclick=()=>{l.card++;if(l.card>=items.length){l.stage='test';l.card=0}renderLesson()};return}
 if(l.stage==='test'){if(l.card>=items.length){l.stage='result';renderLesson();return}const tIdx=l.n*5+l.card,i=items[l.card],mDe=wordMeaning(u,tIdx),reverse=l.card%2===1,answer=reverse?i[0]:mDe,pool=[...new Set(u.items.map((x,ix)=>reverse?x[0]:wordMeaning(u,ix)).filter(x=>x!==answer))],options=l.options||(l.options=rand([answer,...rand(pool).slice(0,3)]));const selected=l.selected;view.innerHTML=`<section class="card"><span class="pill">🧠 ${tr("ui.8451d2154423")} · 3/4</span><h2 style="margin-top:14px">${title}</h2>${progress(l.card,items.length)}<p class="muted" style="text-align:center">${reverse?tr("ui.9c0153e1883a"):tr("ui.239baaa73bde")}</p><div class="question">${esc(reverse?mDe:i[0])}</div>${kanjiWordHelp(u,tIdx)}<div style="text-align:center">${reverse&&selected===null?'':`<button id="testSpeak" class="btn secondary">${tr("ui.ddf514d231f1")}</button>`}</div><div class="answers">${options.map((x,n)=>`<button data-choice="${n}" class="answer ${selected!==null?(x===answer?'correct':x===selected?'wrong':''):''}" ${selected!==null?'disabled':''}>${esc(x)}</button>`).join('')}</div>${selected!==null?`<div class="feedback">${selected===answer?tr("ui.f625096ca0e2"):tr("ui.aa6be33901d2")+esc(answer)}</div><button id="testNext" class="btn wide">${l.card===items.length-1?tr("ui.d0b95e48d987"):tr("ui.db6316e9f815")}</button>`:''}</section>`;if($('#testSpeak'))$('#testSpeak').onclick=()=>speakJapanese(i[0]);view.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{if(l.selected!==null)return;l.selected=options[Number(b.dataset.choice)];const ok=l.selected===answer;l.answers.push(ok);state.total++;if(ok){state.correct++;state.xp+=10;if(!state.done[u.id])state.done[u.id]=[];if(!state.done[u.id].includes(i[0]))state.done[u.id].push(i[0])}else{const key=itemId(u,tIdx);state.miss[key]=(state.miss[key]||0)+1}scheduleReview(itemId(u,tIdx),ok);pushRecentResult(ok);recordActivity('answers',1,ok?10:0);streak();save();renderLesson()});if(selected!==null)$('#testNext').onclick=()=>{l.card++;l.selected=null;l.options=null;renderLesson()};return}
 const score=l.answers.filter(Boolean).length,passed=score>=Math.ceil(items.length*.8);if(passed&&!lessonPassed(u,l.n)){state.lessonDone=state.lessonDone||{};state.lessonDone[lessonKey(u,l.n)]=true;recordActivity('lessons',1,0);save()}
 view.innerHTML=`<section class="card hero" style="text-align:center"><span class="pill">🏁 ${tr("ui.1ad95289adf4")} · 4/4</span><div style="font-size:48px;margin:14px">${passed?'🏆':'💪'}</div><h2>${passed?tr("ui.c4679b205b46"):tr("ui.ba9ff2bea406")}</h2><p>${score}/${items.length} ${tr("ui.98a56f9235e8")} · ${Math.round(score/items.length*100)} %</p><p>${passed?tr("ui.4974c8362247"):tr("ui.a12dcc915af8")}</p><button id="lessonAction" class="btn wide">${passed?tr("ui.33e9124d0cdf"):tr("ui.49b5f763b2d4")}</button><button id="lessonExit" class="btn secondary wide" style="margin-top:10px">${tr("ui.2ba205138352")}</button></section>`;$('#lessonAction').onclick=()=>{const n=l.n,unit=l.unit;lesson=null;if(passed&&n+1<lessonCount(unit))beginLesson(unit,n+1);else if(passed){tab='learn';render()}else beginLesson(unit,n)};$('#lessonExit').onclick=()=>{lesson=null;tab='learn';render()}
}
function renderLessonList(u){const totalLessons=lessonCount(u),passedLessons=Array.from({length:totalLessons},(_,n)=>n).filter(n=>lessonPassed(u,n)).length,learned=(state.done[u.id]||[]).length,mastered=u.items.filter((_,i)=>{const r=(state.reviewSchedule||{})[itemId(u,i)];return r&&r.step>=3}).length;view.innerHTML=`<section class="card"><div class="row"><h2>${u.icon} ${esc(unitTitle(u))}</h2><button id="lessonBack" class="btn secondary">${tr("ui.827bed4dde52")}</button></div><p class="muted">${tr("ui.3e813a30ed1c")}</p><div class="feedback"><b>${passedLessons}/${totalLessons} ${tr("ui.4c282ff6f5a5")}</b><br><small>${learned}/${u.items.length} ${tr("ui.faeac23e96b3")} · ${mastered} ${tr("ui.c3c6aeca6943")}</small><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"><a class="ext-pill" href="${ytSearchUrl('japanese '+u.title+' listening')}" target="_blank" rel="noopener noreferrer">▶ YouTube: ${tr("ui.5b6e41c4f917")}</a><a class="ext-pill" href="${ytmSearchUrl('japanese '+u.title)}" target="_blank" rel="noopener noreferrer">🎵 ${tr("ui.audit.ytMusic")}</a></div></div><div class="grid">${Array.from({length:lessonCount(u)},(_,n)=>`<button class="lesson" data-lesson="${n}"><b>${lessonPassed(u,n)?'✅':'📖'} ${tr("ui.be3b223b1ee1")} ${n+1}</b><small>${esc(u.items[n*5][0])} ${tr("ui.8c34bade5240")} ${esc(u.items[Math.min(u.items.length-1,n*5+4)][0])}</small><br><small>${lessonPassed(u,n)?tr("ui.a0f79b59ee10"):tr("ui.05b23c15210e")}</small></button>`).join('')}</div></section>`;$('#lessonBack').onclick=()=>{selectedUnit=null;tab='learn';render()};view.querySelectorAll('[data-lesson]').forEach(b=>b.onclick=()=>beginLesson(u,Number(b.dataset.lesson)))}

// Originale Lesetexte: Kanji-frei, aufsteigend nach Komplexität.
const stories=[
['A1','はじめまして','わたしは まりです。にほんごを べんきょうしています。ねこが すきです。まいにち ほんを よみます。',deText("de.p0.1f57c120a576"),[deText("de.p0.83d20d4db356"),deText("de.p0.2b84dcb56a25"),deText("de.p0.f92538731878")],deText("de.p0.83d20d4db356")],
['A1','あさ','あさ ろくじに おきます。みずを のみます。ななじに あさごはんを たべます。それから がっこうへ いきます。',deText("de.82e18ec2ec19"),[deText("de.p0.2a5543b8c326"),deText("de.p0.877fcaaf2936"),deText("de.p0.b4497a60eed8")],deText("de.p0.877fcaaf2936")],
['A1','ともだち','わたしの ともだちは けんです。けんは おんがくが すきです。どようびに いっしょに えいがを みます。',deText("de.p0.38af684d7f21"),[deText("de.f736c71d096a"),deText("de.p0.23bbbaca67e8"),deText("de.p0.de210adba382")],deText("de.f736c71d096a")],
['A1','おみせ','きょう みせに いきます。りんごと みかんを かいます。りんごは あかいです。みかんは あまいです。',deText("de.c7be7b5a0160"),[deText("de.cd25e7bcc911"),deText("de.e8663f45ed10"),deText("de.fd1812c1f705")],deText("de.cd25e7bcc911")],
['A2','きのうの こと','きのうは あめでした。だから いえで えいがを みました。えいがは とても おもしろかったです。よるは りょうりを しました。',deText("de.3d84917d7d7e"),[deText("de.p0.1b4a4527f523"),deText("de.p0.19acb27519b5"),deText("de.p0.32f634880d0a")],deText("de.p0.1b4a4527f523")],
['A2','りょこうの よてい','らいしゅう ともだちと りょこうに いきます。でんしゃで うみへ いきます。あさ はやく でます。ほてるは もう よやくしました。',deText("de.9a08df70bf33"),[deText("de.42b73ed6f5b6"),deText("de.45a8542298dc"),deText("de.c328a24a64d7")],deText("de.42b73ed6f5b6")],
['A2','あたらしい しごと','あたらしい しごとは いそがしいですが、たのしいです。まいにち たくさんの ひとと はなします。まだ むずかしい ことも ありますが、すこしずつ なれています。',deText("de.f9aade9ef59f"),[deText("de.1d57d886076c"),deText("de.2118d23e4efa"),deText("de.p0.cfcacda50657")],deText("de.1d57d886076c")],
['A2','たべもの','わたしは からい りょうりが すきですが、いもうとは からい ものを たべません。だから いっしょに たべる ときは、からくない りょうりを えらびます。',deText("de.aae7ac583892"),[deText("de.p0.9376f64b22a4"),deText("de.fd5b9f8a3ea8"),deText("de.p0.a9768a6a08ee")],deText("de.p0.9376f64b22a4")],
[deText("de.6fe47403b272"),'ひっこし','せんげつ あたらしい まちに ひっこしました。はじめは みちが わからなくて こまりました。でも となりの ひとが しんせつに おしえてくれたので、いまは あんしんして くらしています。',deText("de.d4f0aa9cac45"),[deText("de.33defd9b8de8"),deText("de.24aad9389972"),deText("de.fb9e7017cfca")],deText("de.33defd9b8de8")],
[deText("de.6fe47403b272"),'べんきょうの しかた','にほんごを べんきょうするとき、ことばを おぼえるだけでは たりません。まいにち すこしでも はなしたり、きいたり することが たいせつだと おもいます。まちがえても つづける つもりです。',deText("de.b0f0503f2342"),[deText("de.456a1fe32ce4"),deText("de.9dfd8fef9477"),deText("de.p0.e1a22d9bd9da")],deText("de.456a1fe32ce4")],
[deText("de.6fe47403b272"),'まちの こうつう','この まちでは くるまを つかう ひとが おおいです。しかし、でんしゃや じてんしゃを つかえば、こうつうの もんだいが すこし へるかもしれません。わたしは できるだけ あるくように しています。',deText("de.1611c60a071b"),[deText("de.593a5085da79"),deText("de.p0.18ebb1f211e5"),deText("de.p0.4bfca5b4dd13")],deText("de.593a5085da79")],
[deText("de.2b5b9b1b49df"),'はたらきかた','いえで はたらくことには、じかんを じゆうに つかえるという よい てんが あります。いっぽうで、ほかの ひとと はなす きかいが へるという もんだいも あります。どちらが よいかは、しごとの ないようや ひとの せいかくに よって ちがうでしょう。',deText("de.3181db09b162"),[deText("de.41a64298a138"),deText("de.859cbfe802b9"),deText("de.6dbc64f279c6")],deText("de.41a64298a138")],
[deText("de.2b5b9b1b49df"),'ことばと ぶんか','がいこくごを まなぶことは、ことばの いみを おぼえることだけでは ありません。その ことばを つかう ひとたちの かんがえかたや ぶんかを しる きっかけにも なります。ただし、ひとりひとりの かんがえかたが おなじだと きめつけないことも たいせつです。',deText("de.f8bd887737f6"),[deText("de.f8ed36ab6497"),deText("de.1017ab770dfd"),deText("de.121a3395cc94")],deText("de.f8ed36ab6497")],
[deText("de.2b5b9b1b49df"),'べんりさと かんきょう','べんりな せいかつを もとめる いっぽうで、かんきょうへの えいきょうも かんがえる ひつようが あります。たとえば、ものを すぐに すてるのではなく、なおして つかうという せんたくしも あります。すべてを かえることは むずかしくても、ちいさな こうどうを つづけることには いみが あると おもいます。',deText("de.21e828ea4a1b"),[deText("de.p0.b2415eae4e29"),deText("de.p0.a0163f2b1771"),deText("de.p0.e0c617cd3dec")],deText("de.p0.b2415eae4e29")]
];
// Erweiterung auf 204 Lesetexte (Indizes 0–13 bleiben unverändert). Format: Niveau|Titel|Text|Frage|Opt0;Opt1;Opt2|Index
const extraStoriesRaw=deText("de.064b59036fce").trim();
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
   if(!seen.has(jp)){const ov=vocabOverride(itemId(u,i));seen.set(jp,{jp,de:(ov&&ov.de)||it[1],en:(ov&&ov.en)||enWords[jp]||'',rom:wordRomaji(u,i),lvl:wordLevel(u,i)})}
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
 ['かもしれません',deText("de.690e389e8053"),enText("en.p0.ef9e30d84275")],
 ['ませんでした',deText("de.bf8287296e49"),enText("en.p0.fc1c5d68fb3d")],
 ['ましょうか',deText("de.p0.313be9ab8ff4"),enText("en.p0.d5ec49c8a76a")],
 ['ください',deText("de.312262ebb27d"),enText("en.p0.f275f75d05cd")],
 ['ています',deText("de.p0.2b7ab8d119ee"),enText("en.p0.011313c238b6")],
 ['たいです',deText("de.cb4e586a91e0"),enText("en.p0.dbd3b24ccebd")],
 ['でした',deText("de.6e870e9e41b3"),enText("en.p0.611a74b80b66")],
 ['ません',deText("de.c6fa1ffb1255"),enText("en.p0.13b33bae192e")],
 ['ました',deText("de.bdefdca1fb0d"),enText("en.p0.daa8cdcf9cb9")],
 ['です',deText("de.f808b991a2f3"),enText("en.p0.0541b51f7672")],
 ['ます',deText("de.654f32f13856"),enText("en.p0.70289f6b7a1c")],
 ['ので',deText("de.p0.e721996ec3f3"),enText("en.p0.c88339f005cd")],
 ['から',deText("de.p0.c42ce182b71a"),enText("en.p0.d3c282265f77")],
 ['まで',deText("de.p0.1094cd06521b"),enText("en.p0.928aa6f1edaf")],
 ['けど',deText("de.p0.b84d36c84a69"),enText("en.p0.bd7d154d3b8f")],
 ['は',deText("de.p0.b2f1380a1e86"),enText("en.p0.04335d35ecc4")],
 ['が',deText("de.p0.ae6137d38601"),enText("en.p0.5dd46ff93920")],
 ['を',deText("de.p0.41b05720e1ae"),enText("en.p0.2f7b73007e5f")],
 ['に',deText("de.a66f926bbe5f"),enText("en.p0.5b9a23a86bfa")],
 ['で',deText("de.p0.13a8caa1a1e0"),enText("en.p0.a7a286483a9c")],
 ['へ',deText("de.p0.6f7cc3046371"),enText("en.p0.fd8e45bac7d3")],
 ['と',deText("de.d6eaa9f303b0"),enText("en.p0.bd110dca7538")],
 ['も',deText("de.p0.3ae54a2721b4"),enText("en.p0.8c36509bca41")],
 ['の',deText("de.448539ba04df"),enText("en.p0.0a735b5fb64c")],
 ['か',deText("de.p0.2e4bccb00f59"),enText("en.p0.b89d0f67ece9")]
];
function vocabHelpMeaning(entry){
 return isEn()?(entry.en||tr("ui.7be13e9a5d6e")):entry.de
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
      ['', tr("ui.2ba206ff3be0")],
      ...[['A1', 'A1'], ['A2', 'A2'], [deText("de.6fe47403b272"), 'B1'], [deText("de.2b5b9b1b49df"), 'B2']]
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
function drawReadingListGrid() {
  const grid = $('#readingListGrid');
  if (!grid) return;
  const { list } = readingListModel();
  const doneMap = state.readDone || {};
  grid.innerHTML = list.map(({story,index})=>`<button class="lesson" data-story="${index}"><b>${doneMap[index]?'✅':'📘'} ${esc(story[1])}</b><small>${esc(levelLabel(story[0]))} · ${tr("ui.8bec96b6d001")} ${index+1}</small></button>`).join('')||`<p class="empty">${tr("ui.b880cb94f6b1")}</p>`;
  grid.querySelectorAll('[data-story]').forEach(b => b.onclick = () => {
    readingIndex = Number(b.dataset.story);
    readingAnswered = null;
    readingShowVocab = false;
    readingShowAnalysis = false;
    renderReading()
  })
}
function renderReadingList() {
  const {
    enabled,
    doneCount,
    filters
  } = readingListModel();
  view.innerHTML = `${subBackBtn('practice')}<section class="card"><h2>${tr("ui.f2e32b6e915f")}</h2><p class="muted">${enabled.length} ${tr("ui.b73210323ab4")} · ${doneCount}/${enabled.length} ${tr("ui.1fd1044d316b")}</p><div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0">${filters.map(([val,label])=>`<button class="btn ${val===readingFilter?'':'secondary'}" style="padding:8px 12px;min-height:44px" data-read-filter="${val}" aria-pressed="${val===readingFilter}">${label}</button>`).join('')}</div><input id="readingSearch" class="cat-search" type="search" value="${esc(readingQuery)}" placeholder="${tr("ui.75a368ec0ca9")}" style="margin-bottom:10px"><div id="readingListGrid" class="grid"></div></section>`;
  drawReadingListGrid();
  bindReadingListActions()
}
function bindReadingListActions() {
  const rs = $('#readingSearch');
  if (rs) rs.oninput = e => {
      readingQuery = e.target.value;
      drawReadingListGrid()
  };
  view.querySelectorAll('[data-read-filter]').forEach(b => b.onclick = () => {
    readingFilter = b.dataset.readFilter;
    renderReading()
  });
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
  view.innerHTML = `<section class="card"><button id="readingBack" class="btn secondary">${tr("ui.3f371bdfb8ba")}</button><p class="muted">${esc(levelLabel(t[0]))} · ${tr("ui.d071a8d7a924")} ${readingIndex+1}/${stories.length}</p><h2>${esc(t[1])}</h2><div class="feedback" lang="ja" style="font-size:21px;line-height:1.9"><span data-k-scope="reading">${karaokeLinesHtml(splitSentencesJa(t[2]),'reading')}</span></div>${kanjiHelp(t[2],t[0])}<div class="row" style="gap:8px"><button id="readingSpeak" class="btn secondary" style="flex:1">${tr("ui.e610fc1b5af5")}</button><button id="readingSlow" class="btn secondary">${tr("ui.b9b15b58c5ea")}</button></div>${karaokeControlsHtml('read','reading',tr("ui.2ec1a3fc8fc5"))}<div class="row" style="gap:8px;margin-top:8px"><button id="toggleVocab" class="btn ${readingShowVocab?'':'secondary'}" style="flex:1" aria-pressed="${readingShowVocab}">${tr("ui.10ba345b540e")}</button><button id="toggleAnalysis" class="btn ${readingShowAnalysis?'':'secondary'}" style="flex:1" aria-pressed="${readingShowAnalysis}">${tr("ui.3a613dca8878")}</button></div><button id="openInParser" class="btn secondary wide" style="margin-top:8px">${tr("ui.501315c3d229")}</button>${readingShowVocab?`<div class="feedback" style="margin-top:12px"><b>${tr("ui.ab0b08cb491c")} (${vocab.length})</b>${vocab.length?vocab.map((v,i)=>`<div class="row" style="padding:7px 0;border-bottom:1px solid #a79aa822"><div style="flex:1;min-width:140px"><b lang="ja">${esc(v.jp)}</b> <span class="pill" style="font-size:11px;padding:2px 7px">${esc(v.lvl)}</span>${state.romaji?`<br><small class="muted">${esc(v.rom)}</small>`:''}<br><small>${esc(vocabHelpMeaning(v))}</small></div><button class="btn secondary" style="padding:6px 10px;min-height:44px;min-width:44px" data-rvoc="${i}" aria-label="${tr("ui.c6b5bd7bf7b6")}">🔊</button></div>`).join(''):`<p class="muted">${tr("ui.92ae51db31c5")}</p>`}</div>`:''}${readingShowAnalysis?`<div class="feedback" style="margin-top:12px"><b>${tr("ui.3652feee2a66")} (${analysis.length})</b>${analysis.map((s,si)=>`<div style="padding:10px 0;border-bottom:1px solid #a79aa833"><div class="row" style="gap:8px"><b lang="ja" style="flex:1">${esc(s.sent)}</b><button class="btn secondary" style="padding:5px 9px;min-height:44px;min-width:44px" data-rsent="${si}" aria-label="${tr("ui.540a55eaa22a")}">🔊</button>${mineBtnHtml(s.sent,'','', ' data-mine-needs-meaning="1"')}</div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">${s.chunks.map(c=>`<span style="display:inline-block;padding:5px 8px;border-radius:10px;background:var(--surface);border:1px solid var(--border);font-size:13px"><b lang="ja">${esc(c.raw)}</b>${c.role?`<br><small style="color:var(--accent)">${esc(c.role)}</small>`:''}${c.hit?`<br><small class="muted">${esc(vocabHelpMeaning(c.hit))}</small>`:''}</span>`).join('')}</div></div>`).join('')}</div>`:''}<h3 style="margin-top:24px">${esc(sQ)}</h3><div class="answers">${sOpts.map((x,i)=>`<button data-reading="${i}" class="answer ${readingAnswered!==null?(i===sAnsIdx?'correct':i===readingAnswered?'wrong':''):''}" ${readingAnswered!==null?'disabled':''}>${esc(x)}</button>`).join('')}</div>${readingAnswered!==null?`<div class="feedback">${readingAnswered===sAnsIdx?tr("ui.f625096ca0e2"):tr("ui.aa6be33901d2")+esc(sAns)}</div><button id="readingNext" class="btn wide">${readingIndex+1===stories.length?tr("ui.773c217ae5d7"):tr("ui.9b56fdf260e1")}</button>`:''}</section>`;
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
  {label:tr("ui.d353d0480564"),cur:wa.answers||0,target:30},
  {label:tr("ui.168e43629e89"),cur:wa.lessons||0,target:2},
  {label:tr("ui.996bdc73ac4e"),cur:(wa.dialogues||0)+(wa.listenings||0),target:2},
  {label:tr("ui.313e45441c1c"),cur:wa.readings||0,target:2},
  {label:tr("ui.3196ac90ef4c"),cur:wa.writings||0,target:1}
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
 const list=[
  {ico:'🌱',name:tr("ui.badge.firstStep.name"),desc:tr("ui.badge.firstStep.desc"),ok:learned>=10},
  {ico:'📚',name:tr("ui.badge.words100.name"),desc:tr("ui.badge.words100.desc"),ok:learned>=100},
  {ico:'🌸',name:tr("ui.badge.words500.name"),desc:tr("ui.badge.words500.desc"),ok:learned>=500},
  {ico:'🏆',name:tr("ui.badge.words1000.name"),desc:tr("ui.badge.words1000.desc"),ok:learned>=1000},
  {ico:'🔥',name:tr("ui.badge.streak3.name"),desc:tr("ui.badge.streak3.desc"),ok:Math.max(activeStreak(),state.bestStreak||0)>=3},
  {ico:'⚡',name:tr("ui.badge.streak7.name"),desc:tr("ui.badge.streak7.desc"),ok:Math.max(activeStreak(),state.bestStreak||0)>=7},
  {ico:'🗣️',name:tr("ui.badge.dialogs5.name"),desc:tr("ui.badge.dialogs5.desc"),ok:dDone>=5},
  {ico:'📖',name:tr("ui.badge.reads10.name"),desc:tr("ui.badge.reads10.desc"),ok:rDone>=10},
  {ico:'✍️',name:tr("ui.badge.writes3.name"),desc:tr("ui.badge.writes3.desc"),ok:wDone>=3},
  {ico:'🎧',name:tr("ui.badge.listen5.name"),desc:tr("ui.badge.listen5.desc"),ok:lDone>=5},
  {ico:'🧠',name:tr("ui.badge.mastered50.name"),desc:tr("ui.badge.mastered50.desc"),ok:rs.mastered>=50},
  {ico:'🎯',name:tr("ui.badge.dailyGoal.name"),desc:tr("ui.badge.dailyGoal.desc"),ok:tp.done}
 ];
 const eeN=Object.keys(state.easterEggs||{}).length;
 if(eeN>0)list.push({ico:'🥚',name:tr("ui.badge.secret.name",[eeN],[eeN]),desc:tr("ui.badge.secret.desc"),ok:eeN>=3});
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
 {level:'A1',code:'A1',useKanji:false,desc:deText("de.4579bed306c6"),descEn:enText("en.e32078ef72fb"),writeTask:{level:'A1',prompt:deText("de.ab4acfbed906"),promptEn:enText("en.386f538dfb8c"),minSentences:3,minChars:25,targetParticles:['は','が']}},
 {level:'A2',code:'A2',useKanji:false,desc:deText("de.c95a287b97b2"),descEn:enText("en.56d903b7755f"),writeTask:{level:'A2',prompt:deText("de.261f0644ca9f"),promptEn:enText("en.e7d371edb3f4"),minSentences:4,minChars:40,targetParticles:['に','を','で']}},
 {level:deText("de.6fe47403b272"),code:'B1',useKanji:false,desc:deText("de.7471b437b5da"),descEn:enText("en.4fa320ae8625"),writeTask:{level:deText("de.6fe47403b272"),prompt:deText("de.fbb177f31677"),promptEn:enText("en.e5e7498f044c"),minSentences:4,minChars:55,targetParticles:['が','から']}},
 {level:deText("de.2b5b9b1b49df"),code:'B2',useKanji:true,desc:deText("de.45ef4cb9e741"),descEn:enText("en.a06cfd8bbe24"),writeTask:{level:deText("de.2b5b9b1b49df"),prompt:deText("de.b71f09e72740"),promptEn:enText("en.08022d5d552f"),minSentences:5,minChars:80,targetParticles:['は','が','を','に']}}
];
function b2KanjiRaw(item){if(item[0]==='せいかく'&&item[1]===deText("de.b22382c1a9e6"))return'{性格|せいかく}';return B2_KANJI[item[0]]||''}
function b2KanjiSurface(item){const k=b2KanjiRaw(item);return k?k.replace(/\{([^|]+)\|[^}]+\}/g,'$1'):item[0]}
function b2KanjiRubyHtml(item){const k=b2KanjiRaw(item);return k?esc(k).replace(/\{([^|]+)\|([^}]+)\}/g,'<ruby>$1<rt>$2</rt></ruby>'):esc(item[0])}
const JLPT_MAP={A1:'N5',A2:'N4',B1:'N3',B2:'N2',[deText("de.6fe47403b272")]:'N3',[deText("de.2b5b9b1b49df")]:'N2'};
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
  recs.push({text:tr("ui.b1c9574544ff", [level, detail.vocab, detail.vocabTotal, uNames.length?tr("ui.exam.rec.especially",[uNames.join(', ')]):'']),btn:tr("ui.50cc5edb2692", [code], [code]),act:'learn',val:code});
 }
 if(detail.listenTotal&&detail.listen<detail.listenTotal){
  recs.push({text:tr("ui.4dd74b6b9ee3", [level, detail.listen, detail.listenTotal], [level, detail.listen, detail.listenTotal]),btn:tr("ui.6ca1adeb0457", [code], [code]),act:'listen',val:code});
 }
 if(detail.readTotal&&detail.read<detail.readTotal){
  recs.push({text:tr("ui.b1f540b77c3f", [level, detail.read, detail.readTotal], [level, detail.read, detail.readTotal]),btn:tr("ui.3ecfc2fcc055", [code], [code]),act:'read',val:level});
 }
 if((detail.writeScore||0)<70){
  recs.push({text:tr("ui.1ff137cfb0e1", [level, detail.writeScore||0], [level, detail.writeScore||0]),btn:tr("ui.d11d29f7d0e4", [code], [code]),act:'write',val:level});
 }
 if(!recs.length){
  const nextLv=code==='A1'?'A2':code==='A2'?'B1':code==='B1'?'B2':'';
  if(nextLv)recs.push({text:tr("ui.e28534c5a132", [level, detail.pct], [level, detail.pct]),btn:tr("ui.ed0afd345d80", [nextLv], [nextLv]),act:'learn',val:nextLv});
  else recs.push({text:tr("ui.b6fd5a4fb651", [detail.pct], [detail.pct]),btn:tr("ui.c55d5c0e623b"),act:'review',val:''});
 }
 return recs;
}
function buildGlobalRecommendations(){
 const recs=[],probs=problemKeys().length,due=dueKeys().length;
 if(probs>=3)recs.push({text:tr("ui.3908410c01a5", [probs], [probs]),btn:tr("ui.f1ea45469f84"),act:'problems',val:''});
 else if(due>=5)recs.push({text:tr("ui.a2bf887cf216", [due], [due]),btn:tr("ui.dbf4ff99db89"),act:'review',val:''});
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
  recs.push({text:tr("ui.cd3fab072f12", [target, lb[target].done, lb[target].total], [target, lb[target].done, lb[target].total]),btn:tr("ui.50cc5edb2692", [target], [target]),act:'learn',val:target});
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
 view.innerHTML=`${subBackBtn('more')}<section class="card"><h2>🎯 ${tr("ui.056cdd2ac306")} (${activeLevelsLabel()} · JLPT N5–N2)</h2><p class="muted">${tr("ui.08b7e17a965d")}</p><label style="margin:6px 0 12px"><input id="examTimerToggle" type="checkbox" ${examTimerEnabled?'checked':''}> ⏱️ ${tr("ui.26550e2c06fa")}</label><div class="grid">${visiblePlans.map(({p,i})=>{const d=(state.examDetails||{})[p.level];const sub=d?`${d.passed?'✅':'🔁'} ${d.pct} % · ${d.vocab}/${d.vocabTotal} ${tr("ui.64eb0578303e")} · ${d.listen}/${d.listenTotal} ${tr("ui.2165ac438a15")} · ${d.read}/${d.readTotal} ${tr("ui.5c54ff3d6535")}`:tr("ui.7678d0e019df");return `<button class="lesson" data-exam="${i}"><b>${esc(levelWithJlpt(p.level))}${p.useKanji?' (Kanji)':''}</b><small>${esc(localePair(p.desc,p.descEn))}</small><br><small><b>${esc(sub)}</b></small></button>`}).join('')}</div></section><section class="card"><h2>💡 ${tr("ui.ec7263f01857")}</h2>${gRecs.map((r,i)=>`<div class="feedback" style="margin:8px 0"><p style="margin:0 0 8px">${esc(r.text)}</p><button class="btn secondary" style="min-height:44px;padding:7px 12px" data-grec="${i}">${esc(r.btn)}</button></div>`).join('')}</section>`;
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
  view.innerHTML=`<section class="card"><div class="row"><span class="pill">${esc(levelWithJlpt(e.plan.level))} · ${tr("ui.3593fe3efee1")}</span>${timerHtml}<span class="muted">${e.pos+1}/${e.vocabQs.length}</span></div>${progress(e.pos,stepTotal)}<p class="muted" style="text-align:center">${reverse?tr("ui.815d98007fc2"):tr("ui.5058c3d66ebd")}</p><div class="question"${reverse?'':' lang="ja"'}>${esc(reverse?mn:showSurface)}</div>${reverse&&e.selected===null?'':`<button id="examAudio" class="btn secondary wide">${tr("ui.ddf514d231f1")}</button>`}${!reverse&&e.plan.code==='B1'&&state.kanjiHelp?kanjiWordHelp(q.u,q.j):''}<div class="answers">${e.options.map((x,n)=>`<button class="answer ${e.selected!==null?(x===answer?'correct':x===e.selected?'wrong':''):''}" data-exam-answer="${n}" ${e.selected!==null?'disabled':''}>${esc(x)}</button>`).join('')}</div>${e.selected!==null?`<div class="feedback">${e.selected===answer?tr("ui.f625096ca0e2"):tr("ui.b039a5cdb932")+esc(answer)}<br><small>${e.plan.useKanji?b2KanjiRubyHtml(item)+' · ':''}${esc(item[0])} · ${esc(wordRomaji(q.u,q.j))}</small></div><button id="examNext" class="btn wide">${tr("ui.db6316e9f815")}</button>`:''}<button id="examAbort" class="btn secondary wide" style="margin-top:10px">${tr("ui.3570dba1a855")}</button></section>`;
  if($('#examAudio'))$('#examAudio').onclick=()=>speakJapanese(item[0]);
  $('#examAbort').onclick=()=>{stopExamTimer();exam=null;renderExams()};
  view.querySelectorAll('[data-exam-answer]').forEach(b=>b.onclick=()=>{if(e.selected!==null)return;e.selected=e.options[Number(b.dataset.examAnswer)];const ok=e.selected===answer;if(ok)e.vocabScore++;else e.wrongUnits[q.u.id]=(e.wrongUnits[q.u.id]||0)+1;playFeedback(ok);renderExam()});
  if(e.selected!==null)$('#examNext').onclick=()=>{e.pos++;e.selected=null;e.options=null;renderExam()};
  return;
 }
 if(e.stage==='listen'){
  if(e.pos>=e.listenQs.length){e.stage='read';e.pos=0;e.selected=null;e.played=false;renderExam();return}
  const t=e.listenQs[e.pos],le=listeningEn(t),lTrans=le?le[1]:t[4],lQ=le?le[2]:t[5],lOpts=le?le[3]:t[6],stepNow=e.vocabQs.length+e.pos,ok=e.selected===t[7];
  view.innerHTML=`<section class="card"><div class="row"><span class="pill">${esc(levelWithJlpt(e.plan.level))} · ${tr("ui.f5801b6f91d7")}</span>${timerHtml}<span class="muted">${e.pos+1}/${e.listenQs.length}</span></div>${progress(stepNow,stepTotal)}<p class="muted" style="text-align:center">${tr("ui.94d1d18d5eab")}</p><div class="row" style="gap:8px;margin:10px 0"><button id="exPlay" class="btn" style="flex:1">${tr("ui.ddf514d231f1")}</button><button id="exSlow" class="btn secondary" style="flex:1">${tr("ui.b9b15b58c5ea")}</button></div><h3 style="margin-top:14px">${esc(lQ)}</h3><div class="answers">${lOpts.map((opt,n)=>`<button class="answer ${e.selected!==null?(n===t[7]?'correct':n===e.selected?'wrong':''):''}" data-ex-l="${n}" ${e.selected!==null?'disabled':''}>${esc(opt)}</button>`).join('')}</div>${e.selected!==null?`<div class="feedback">${ok?tr("ui.f625096ca0e2"):tr("ui.b039a5cdb932")+esc(lOpts[t[7]])}<br><small lang="ja">${esc(t[3])}</small><br><small>${esc(lTrans)}</small></div>${e.plan.useKanji?kanjiHelp(t[3],deText("de.2b5b9b1b49df")):''}<button id="examNext" class="btn wide">${tr("ui.db6316e9f815")}</button>`:''}<button id="examAbort" class="btn secondary wide" style="margin-top:10px">${tr("ui.3570dba1a855")}</button></section>`;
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
  view.innerHTML=`<section class="card"><div class="row"><span class="pill">${esc(levelWithJlpt(e.plan.level))} · ${tr("ui.f24778f2edc7")}</span>${timerHtml}<span class="muted">${e.pos+1}/${e.readQs.length}</span></div>${progress(stepNow,stepTotal)}<h3 style="margin-top:10px">${esc(s[1])}</h3><div class="feedback" lang="ja" style="font-size:19px;line-height:1.9">${esc(s[2])}</div>${e.plan.useKanji?kanjiHelp(s[2],deText("de.2b5b9b1b49df")):e.plan.code==='B1'?kanjiHelp(s[2],deText("de.6fe47403b272")):''}<h3>${esc(sQ)}</h3><div class="answers">${sOpts.map((opt,n)=>`<button class="answer ${e.selected!==null?(opt===sAns?'correct':opt===e.selected?'wrong':''):''}" data-ex-r="${n}" ${e.selected!==null?'disabled':''}>${esc(opt)}</button>`).join('')}</div>${e.selected!==null?`<div class="feedback">${ok?tr("ui.f625096ca0e2"):tr("ui.b039a5cdb932")+esc(sAns)}</div><button id="examNext" class="btn wide">${tr("ui.db6316e9f815")}</button>`:''}<button id="examAbort" class="btn secondary wide" style="margin-top:10px">${tr("ui.3570dba1a855")}</button></section>`;
  $('#examAbort').onclick=()=>{stopExamTimer();exam=null;renderExams()};
  view.querySelectorAll('[data-ex-r]').forEach(b=>b.onclick=()=>{if(e.selected!==null)return;e.selected=sOpts[Number(b.dataset.exR)];const hit=e.selected===sAns;if(hit)e.readScore++;playFeedback(hit);renderExam()});
  if(e.selected!==null)$('#examNext').onclick=()=>{e.pos++;e.selected=null;renderExam()};
  return;
 }
 if(e.stage==='writing'){
  const wt=e.plan.writeTask;
  view.innerHTML=`<section class="card"><div class="row"><span class="pill">${esc(levelWithJlpt(e.plan.level))} · ${tr("ui.2c22e5426ef4")}</span>${timerHtml}<span class="muted">${tr("ui.922fb485bc6b")} ${wt.minSentences} ${tr("ui.0c8626046e7e")} · ${wt.minChars} ${tr("ui.d046e72d301f")}</span></div>${progress(stepTotal-1,stepTotal)}<h2 style="margin-top:10px">✍️ ${tr("ui.45eb9f0e6b3a")}</h2><p>${esc(localePair(wt.prompt,wt.promptEn))}</p><textarea id="examWriting" rows="8" style="width:100%;padding:14px;border:1px solid var(--border);border-radius:14px;background:var(--surface);color:inherit;resize:vertical" placeholder="にほんごで かいてください">${esc((state.examWriting||{})[e.plan.level]||'')}</textarea><p class="muted" style="font-size:12px">${tr("ui.aa86d4e8a582")}</p><button id="examFinish" class="btn wide">${tr("ui.98b914454387")}</button><button id="examAbort" class="btn secondary wide" style="margin-top:10px">${tr("ui.3570dba1a855")}</button></section>`;
  $('#examAbort').onclick=()=>{stopExamTimer();exam=null;renderExams()};
  $('#examFinish').onclick=()=>finishExam(false);
  return;
 }
 const d=e.detail||{vocab:e.vocabScore,vocabTotal:e.vocabQs.length,listen:e.listenScore,listenTotal:e.listenQs.length,read:e.readScore,readTotal:e.readQs.length,writeScore:e.writeScore,pct:0,passed:false,weakUnits:[]};
 const recs=buildExamRecommendations(d,e.plan.level);
 if(d.pct>=90&&!e._eeFired){e._eeFired=true;triggerConfetti('gold')}
 view.innerHTML=`<section class="card hero" style="text-align:center"><span class="pill">🏁 ${esc(levelWithJlpt(e.plan.level))}-${tr("ui.360c24e7ba76")}${d.timedOut?tr("ui.fba34c5cb7a9"):''}</span><div class="question">${d.pct} %</div><h2>${d.passed?tr("ui.ce6ff556b3eb"):tr("ui.59f39d3f5288")}</h2><div class="grid" style="margin:12px 0"><div class="stat"><strong>${d.vocab}/${d.vocabTotal}</strong><small>${tr("ui.b0dd7a8ea7ef")}</small></div><div class="stat"><strong>${d.listen}/${d.listenTotal}</strong><small>${tr("ui.97e9d58f6709")}</small></div><div class="stat"><strong>${d.read}/${d.readTotal}</strong><small>${tr("ui.f8d91a1642f0")}</small></div><div class="stat"><strong>${d.writeScore} %</strong><small>${tr("ui.89246163c1c8")}</small></div></div><p class="muted" style="font-size:12px">${tr("ui.4b4b1c8fbb4b")}</p></section>${renderWritingFeedbackHtml(e.writeFb)}<section class="card"><h2>💡 ${tr("ui.ec7263f01857")}</h2>${recs.map((r,i)=>`<div class="feedback" style="margin:8px 0"><p style="margin:0 0 8px">${esc(r.text)}</p><button class="btn secondary" style="min-height:44px;padding:7px 12px" data-erec="${i}">${esc(r.btn)}</button></div>`).join('')}<button id="examExit" class="btn wide" style="margin-top:10px">${tr("ui.6fdf08774144")}</button></section>`;
 view.querySelectorAll('[data-erec]').forEach(b=>b.onclick=()=>{const r=recs[Number(b.dataset.erec)];runRecAction(r.act,r.val)});
 $('#examExit').onclick=()=>{stopExamTimer();exam=null;renderExams()};
}

// Erweiterte thematische Wortschatzlektionen. Format: Japanisch | Deutsch | Romaji.
const vocabularyPacks=[
['nature','🌿',deText("de.p0.688e79b28322"),deText("de.9eb769a44879")],
['home','🛋️',deText("de.030a70d9ca01"),deText("de.4f5d0c4fc99d")],
['body','🩺',deText("de.20b340354afb"),deText("de.d511cf7a55a0")],
['feelings','💭',deText("de.ec2535585570"),deText("de.7f6d382d8b67")],
['society','🏙️',deText("de.p0.e3339d4367ff"),deText("de.6be9196052ff")],
['work','💼',deText("de.p0.efeecae85a7b"),deText("de.6a4f8e6d4b45")],
['media','📱',deText("de.p0.fcea0856f44c"),deText("de.6b0ad568a142")],
['thinking','🧠',deText("de.p0.2761eb110007"),deText("de.3e6842d5dbba")],
['relationships','🤝',deText("de.p0.d3e96135cbc8"),deText("de.f747be50e061")],
['abstract','🧭',deText("de.p0.75f94f30b252"),deText("de.c575b822bb7b")]
];
for(const [id,icon,title,raw] of vocabularyPacks){const items=raw.split(';').map(row=>row.split('|'));units.push({id,icon,title,desc:deText("de.i74.5e5d4496d279"),items})}

// Interaktive Gesprächssimulationen. Jede Szene enthält drei Gesprächsschritte.
const conversations=[
['A1',deText("de.6ba51535efd7"),[
['いらっしゃいませ。なにに しますか。',deText("de.p0.23d833a257c9"),['おちゃを ください。','いえに かえります。','あしたは あめです。'],0,deText("de.16a7acc5f80d")],
['あたたかい おちゃですか。つめたい おちゃですか。',deText("de.bed43af89621"),['つめたい おちゃを おねがいします。','でんしゃに のります。','ほんを よみます。'],0,deText("de.ed963a8fe07a")],
['ほかに なにか ありますか。',deText("de.eadf6e451e5d"),['いいえ、だいじょうぶです。','きのうは げつようびです。','わたしは ねこです。'],0,deText("de.p0.76cd2a961cc8")]]],
['A1',deText("de.p0.cbcbbd69f417"),[
['はじめまして。おなまえは なんですか。',deText("de.03d0b6ba4c06"),['わたしは まりです。','みずを のみます。','ここは えきです。'],0,deText("de.268606825263")],
['どこから きましたか。',deText("de.bc31909236f9"),['どいつから きました。','あおい くるまです。','いぬが います。'],0,deText("de.9b52b68997fe")],
['よろしく おねがいします。',deText("de.b1e21b24c37c"),['こちらこそ、よろしく おねがいします。','いいえ、たべません。','みぎに まがります。'],0,deText("de.p0.9d0cd3b0b0cb")]]],
['A1',deText("de.bfd303b98257"),[
['すみません。えきは どこですか。',deText("de.197cb6e5e2cd"),['まっすぐ いってください。','おいしいです。','ねこが すきです。'],0,deText("de.p0.b2891107bbd3")],
['ここから とおいですか。',deText("de.ccc664629a91"),['いいえ、ちかいです。','わたしは がくせいです。','きのう たべました。'],0,deText("de.71385a8eab12")],
['ありがとうございます。',deText("de.p0.2f74ab25bac2"),['どういたしまして。','じゅうにがつです。','あした いきますか。'],0,deText("de.p0.a6f3aa585a5c")]]],
['A2',deText("de.p0.436d68286ccc"),[
['ごよやくは ありますか。',deText("de.e4da75e207ee"),['はい、よやくしました。','きょうは さむいです。','これは りんごです。'],0,deText("de.b769918cc540")],
['おなまえを おねがいします。',deText("de.4ee50cbb61a7"),['たなかです。','にほんごを よみます。','あさごはんを たべます。'],0,deText("de.p0.ddcc3fb1fc1a")],
['こちらが おへやの かぎです。',deText("de.e0041ac8069c"),['ありがとうございます。','みぎに まがってください。','いくらですか。'],0,deText("de.p0.2f74ab25bac2")]]],
['A2',deText("de.39c028ac6d78"),[
['どうしましたか。',deText("de.p0.637b018962ee"),['あたまが いたいです。','この ほんは あかいです。','えいがが すきです。'],0,deText("de.08bfeb94bb54")],
['いつから いたいですか。',deText("de.p0.ad2c40461085"),['きのうからです。','あした いきます。','みずを ください。'],0,deText("de.p0.d1a9d20c828c")],
['ゆっくり やすんでください。',deText("de.7fee6740b6a7"),['はい、そうします。','でんしゃは どこですか。','それは いぬです。'],0,deText("de.a80569638f4e")]]],
['A2',deText("de.p0.47070f7e46a5"),[
['どようびに いっしょに えいがを みませんか。',deText("de.332e07da3be8"),['いいですね。','みぎです。','あめが ふります。'],0,deText("de.p0.b8f30e31c0b4")],
['なんじが いいですか。',deText("de.p0.db082ac94df3"),['さんじは どうですか。','みずが すきです。','ほんが あります。'],0,deText("de.d7ba17544f0d")],
['じゃあ、さんじに あいましょう。',deText("de.p0.e29fd59c339e"),['たのしみに しています。','きのうは たべました。','これは いくらですか。'],0,deText("de.e6aa90e05cda")]]],
[deText("de.6fe47403b272"),deText("de.33aa5ff34067"),[
['この しごとは いつまでに できますか。',deText("de.c7e69b23de16"),['あしたまでに できると おもいます。','おちゃを ください。','きょうは いい てんきです。'],0,deText("de.aa8a8770f22d")],
['なにか もんだいが ありますか。',deText("de.p0.c71c9e83b759"),['じかんが たりないかもしれません。','ここに ねこが います。','あさごはんを たべます。'],0,deText("de.d6e1f5765a81")],
['どうしたら いいと おもいますか。',deText("de.p0.39019b711f9b"),['まず ゆうせんじゅんいを きめましょう。','あしたは にちようびです。','みぎに まがります。'],0,deText("de.063db1910482")]]],
[deText("de.6fe47403b272"),deText("de.1c0492f4dc72"),[
['いえで はたらくことを どう おもいますか。',deText("de.9675451b3c71"),['じかんを せつやくできると おもいます。','おかねを ください。','ここは としょかんです。'],0,deText("de.b0ab348bc43b")],
['でも、もんだいも ありますよね。',deText("de.b52fe2f4833c"),['はい、ひとと はなす きかいが へります。','はい、ねこが います。','はい、あめです。'],0,deText("de.5fee64408502")],
['どうすれば いいでしょうか。',deText("de.4b60c6f10f0f"),['ときどき みんなで あうと いいでしょう。','りんごを たべましょう。','えきに いきましょう。'],0,deText("de.2027f948c5f2")]]],
[deText("de.6fe47403b272"),deText("de.6fe8a772c09d"),[
['でんしゃが おくれています。',deText("de.95468ce414fa"),['ほかの いきかたを しらべましょう。','おちゃが すきです。','きょうは げつようびです。'],0,deText("de.13994b14e0e5")],
['ばすも ありません。',deText("de.p0.8fc618e22c9c"),['たくしーを つかうのは どうですか。','ほんを よみます。','にほんごは むずかしいです。'],0,deText("de.37689abdd909")],
['それは たかすぎるかもしれません。',deText("de.3964f681f324"),['では、すこし まちましょう。','あかい りんごです。','わたしは がくせいです。'],0,deText("de.p0.d34491694ab6")]]],
[deText("de.2b5b9b1b49df"),deText("de.b05c34815b5d"),[
['あたらしい ぎじゅつは せいかつを よくすると おもいますか。',deText("de.e5700f0d9fcf"),['べんりに なる いっぽうで、もんだいも あります。','きのう えいがを みました。','おちゃを のみます。'],0,deText("de.p0.c05608beb7e5")],
['どんな もんだいが ありますか。',deText("de.p0.a093826e22f7"),['じょうほうの あんぜんを かんがえる ひつようが あります。','ねこは かわいいです。','えきは みぎです。'],0,deText("de.2bc79cb39dcb")],
['では、どう つかうべきでしょうか。',deText("de.p0.80aab315ffb1"),['りてんと けってんを くらべて きめるべきです。','あさごはんを たべます。','にほんごを べんきょうします。'],0,deText("de.ce31ea26899b")]]],
[deText("de.2b5b9b1b49df"),deText("de.50f7334f6d05"),[
['かんきょうの ために なにが できるでしょうか。',deText("de.b0ae06f2aed6"),['まず むだを へらすことが たいせつです。','みずを ください。','きょうは さむいです。'],0,deText("de.p0.8882a697295f")],
['ひとりの こうどうに いみが ありますか。',deText("de.a7799c9fc324"),['ちいさな こうどうでも、つづければ いみが あります。','ねこが すきです。','えきは どこですか。'],0,deText("de.b9ce1cabafef")],
['ほかに どんな ほうほうが ありますか。',deText("de.561cec37613b"),['ものを ながく つかうことも ひとつの ほうほうです。','あしたは かようびです。','この ほんは おもしろいです。'],0,deText("de.cb4df0016391")]]],
[deText("de.2b5b9b1b49df"),deText("de.d8549fcbf89d"),[
['がいこくごを まなぶ いみは なんでしょうか。',deText("de.c0230346d542"),['ほかの ぶんかを りかいする きっかけに なります。','あさごはんを たべます。','えきに いきます。'],0,deText("de.6d174d1281bc")],
['ことばだけ おぼえれば じゅうぶんですか。',deText("de.e0f5e663f00c"),['いいえ、つかう ばめんも しる ひつようが あります。','はい、みずが あります。','はい、ねこが います。'],0,deText("de.b230d45d08cf")],
['どうやって れんしゅうすれば いいですか。',deText("de.92cf472f9dce"),['よんだり、きいたり、はなしたり すると いいです。','りんごを かいます。','くるまで いきます。'],0,deText("de.75cf2534b469")]]]
];
// Stufe 3 (Punkte 19 & 20): Erweiterung auf 108 Dialoge; Indizes 0–11 bleiben unverändert.
conversations.push(
['A1',deText("de.a78b69af37cf"),[
['いらっしゃいませ。どの ぱんに しますか。',deText("de.p0.2b316ba88994"),['この あんぱんを ひとつ ください。','いま ごじです。','えきは あそこです。'],0,deText("de.59e45db2bacf")],
['ふくろは いりますか。',deText("de.f5220fcd1c84"),['はい、おねがいします。','いぬは かわいいです。','きのうは あめでした。'],0,deText("de.f9aef4a84969")],
['ぜんぶで にひゃくえんです。',deText("de.db52402bc470"),['はい、どうぞ。ありがとうございます。','こんにちは、はじめまして。','わたしは せんせいです。'],0,deText("de.45a870d56d19")]]],
['A1',deText("de.9165ec16d416"),[
['りんごは どこですか。',deText("de.1a3db97f88e5"),['あちらの みぎです。','おやすみなさい。','やまは たかいです。'],0,deText("de.8d0366c9b5c2")],
['この みかんは あまいですか。',deText("de.a22d65788d6a"),['はい、とても あまいです。','でんわは くろいです。','じゅうがつです。'],0,deText("de.4e7c5ccae55b")],
['いくつ かいますか。',deText("de.p0.8a030386daad"),['みっつ ください。','とけいが すきです。','がっこうへ いきます。'],0,deText("de.24e0d1ba807c")]]],
['A1',deText("de.p0.2bffb4d57a51"),[
['どこまで いきますか。',deText("de.p0.5e8a5cd79598"),['しんじゅくまで おねがいします。','おちゃを のみます。','きょうは あついです。'],0,deText("de.29a23f54cd34")],
['かたみちですか、おうふくですか。',deText("de.0e4030da4cd5"),['かたみちで おねがいします。','しろい くつです。','ははは いしゃです。'],0,deText("de.072484147f67")],
['きっぷは こちらです。',deText("de.b37902310ef9"),['ありがとうございます。','いいえ、ちがいます。','さむくないです。'],0,deText("de.p0.2f74ab25bac2")]]],
['A1',deText("de.86da2dffc90a"),[
['きょうは いい てんきですね。',deText("de.9f2d03a56c77"),['はい、そらが あおいですね。','これは わたしの ほんです。','おなかが すきました。'],0,deText("de.86f549b0b9d2")],
['あしたも はれますか。',deText("de.e7e37166e0b7"),['いいえ、あしたは あめです。','ねこが にひき います。','にほんごを べんきょうします。'],0,deText("de.p0.60c4d7b502ae")],
['かさを もったほうが いいですね。',deText("de.c61afdc777b6"),['はい、そうします。','さんじに たべます。','ここが へやです。'],0,deText("de.a80569638f4e")]]],
['A1',deText("de.584615d35cf7"),[
['しゅみは なんですか。',deText("de.f5051e8032c1"),['おんがくを きくことです。','ここは びょういんです。','きょうは かようびです。'],0,deText("de.6a869c698f0e")],
['どんな おんがくが すきですか。',deText("de.1cb82b030957"),['しずかな おんがくが すきです。','おおきい いえです。','あした かえります。'],0,deText("de.5c7777571c79")],
['よく しゃしんも とりますか。',deText("de.24f0adcdfbdd"),['はい、しゅうまつに とります。','いいえ、りんごです。','でんしゃは はやいです。'],0,deText("de.p0.e362454c0d07")]]],
['A1',deText("de.6893f1e2ba20"),[
['すみません、いま なんじですか。',deText("de.f6d14ffcf5c0"),['ごぜん くじです。','ちいさい いぬです。','あたらしい かばんです。'],0,deText("de.fcb69df08b29")],
['じゅぎょうは なんじからですか。',deText("de.4d167a6fc701"),['くじはんからです。','あしたは やすみです。','みぎへ いってください。'],0,deText("de.p0.cd0213e81254")],
['まだ じかんが ありますね。',deText("de.e653ba153ed3"),['はい、ゆっくり いきましょう。','いいえ、みせです。','ごはんを たべます。'],0,deText("de.p0.2e0424037e25")]]],
['A1',deText("de.p0.160eaa25526d"),[
['でんわばんごうを おしえてください。',deText("de.5fceb1d20823"),['はい、ぜろきゅうぜろの…です。','ここは こうえんです。','さかなが おいしいです。'],0,deText("de.p0.c78511a16016")],
['もういちど おねがいします。',deText("de.92ec23f1d843"),['ゆっくり いいますね。','きょうは さむいです。','あおい くるまです。'],0,deText("de.fd36c00a6765")],
['わかりました。ありがとう。',deText("de.p0.1dc6687041b8"),['あとで れんらくしますね。','にほんは とういです。','おやすみなさい。'],0,deText("de.c46dc600ed52")]]],
['A1',deText("de.p0.34bf19d6c464"),[
['かぞくは なんにんですか。',deText("de.e641f6e2018f"),['よにんです。ちちと ははと あにが います。','さんじです。','にじゅうえん です。'],0,deText("de.1b0c79a6644c")],
['おにいさんは おいくつですか。',deText("de.0f3e8463e12f"),['にじゅうごさいです。','おおきい やまです。','ぎゅうにゅうを のみます。'],0,deText("de.095c55eee46a")],
['みんなで なにを しますか。',deText("de.p0.b279889e6f66"),['しゅうまつに ごはんを たべます。','ここには ありません。','みどりの かさです。'],0,deText("de.p0.fcd367f2630f")]]],
['A1',deText("de.f0d7586257a3"),[
['おはよう。しゅくだいは しましたか。',deText("de.ec78c384ed6d"),['はい、きのうの よるに しました。','いいえ、とけいです。','ここは まちです。'],0,deText("de.p0.afd0845388fd")],
['むずかしかったですか。',deText("de.p0.735371f02b83"),['すこし むずかしかったです。','あかい はなです。','ねこが ねています。'],0,deText("de.e3ce75737a5c")],
['あとで いっしょに みましょうか。',deText("de.ab461e66b61d"),['はい、おねがいします。','いえへ かえりました。','おちゃは あついです。'],0,deText("de.f9aef4a84969")]]],
['A1',deText("de.103e2c2bb33a"),[
['にほんごの ほんは どこに ありますか。',deText("de.140abd84ed3a"),['にかいの ひだりに あります。','あしたは どようびです。','やさいが やすいです。'],0,deText("de.1893299bc78e")],
['この ほんを かりても いいですか。',deText("de.96e5a2d0e4c8"),['はい、にかいまで どうぞ。','いいえ、あめが ふります。','それは くつです。'],0,deText("de.7c93387f655c")],
['いつまでですか。',deText("de.p0.57190ad084c6"),['にしゅうかんです。','ごご いちじです。','とても おいしいです。'],0,deText("de.2ec85d3291fd")]]],
['A1',deText("de.de267fbdce98"),[
['こんにちは。てがみを おくりたいです。',deText("de.82b42f5e6d76"),['どいつへ おくりますか。','あさごはんを たべますか。','ここは がっこうですか。'],0,deText("de.p0.032ebc153b1e")],
['はい、どいつまで おねがいします。',deText("de.a36f66c5f2e0"),['ふなびんと こうくうびんが あります。','いぬが すきです。','やまへ いきます。'],0,deText("de.4f8dbf2f6e41")],
['こうくうびんで おねがいします。',deText("de.fa71be31c01d"),['かしこまりました。こちらへ どうぞ。','どういたしまして。','はじめまして。'],0,deText("de.14ed70d226f7")]]],
['A1',deText("de.b4e14198d8f3"),[
['いらっしゃいませ。どうしましたか。',deText("de.p0.18f072fcfa1c"),['かぜを ひきました。','しゃしんを みました。','えいごを はなします。'],0,deText("de.4cbd9ae6543a")],
['ねつは ありますか。',deText("de.i74.a3ed68738d11"),['いいえ、ねつは ありません。','はい、ほんです。','あしたは もくようびです。'],0,deText("de.13764668707b")],
['この くすりを よるに のんでください。',deText("de.ee9c2d711877"),['はい、わかりました。','これは いくらですか。','おなかが すきました。'],0,deText("de.p0.b9e3b8e3f36a")]]],
['A1',deText("de.3a8f4a0fbdf4"),[
['ごちゅうもんは おきまりですか。',deText("de.620eebe3a356"),['らーめんを ふたつ おねがいします。','くるまを かいます。','かわで あそびます。'],0,deText("de.f77e54c695b3")],
['おのみものは いかがですか。',deText("de.a3d8b90ced03"),['みずを ください。','へやは せまいです。','せんせいは げんきです。'],0,deText("de.77b2ab5a6ee6")],
['しょうしょう おまちください。',deText("de.8d1af77d5ceb"),['はい、ありがとうございます。','さようなら、また あした。','ここは としょかんです。'],0,deText("de.p0.b10379a5623c")]]],
['A1',deText("de.81dd260b8b37"),[
['おかいけい おねがいします。',deText("de.44b92e2aa578"),['せんごひゃくえんに なります。','あしたは やすみです。','えきは ちかいです。'],0,deText("de.dfd06020aaf0")],
['かーどは つかえますか。',deText("de.610d87d13e70"),['はい、つかえます。','いいえ、いぬです。','あめが ふりました。'],0,deText("de.6add2aaf3a85")],
['ありがとう ございました。',deText("de.p0.2f74ab25bac2"),['ごちそうさまでした。','おやすみなさい。','いってきます。'],0,deText("de.a81ed3d2d492")]]],
['A1',deText("de.112af3e65bb0"),[
['その しゃつは すてきですね。',deText("de.e1cf2e50ff93"),['ありがとうございます。あたらしいです。','きのう べんきょうしました。','ここは びょういんです。'],0,deText("de.941b3d8d1d49")],
['ほかの いろも ありますか。',deText("de.p0.b16c53afb8e3"),['はい、しろと くろが あります。','はい、ごじに いきます。','はい、ごはんが あります。'],0,deText("de.35b67fbe1669")],
['しろを みてみたいです。',deText("de.94a36e612beb"),['こちらです。どうぞ。','わかりますか。','また あいましょう。'],0,deText("de.dc55f2f92680")]]],
['A1',deText("de.p0.e601ae6be9e8"),[
['たんじょうび、おめでとうございます。',deText("de.40e79d28341d"),['ありがとうございます。うれしいです。','いいえ、わかりません。','みぎに まがります。'],0,deText("de.9da5d97872de")],
['きょうは なにか しますか。',deText("de.8d4a62d3c1c1"),['ともだちと けーきを たべます。','しんかんせんに のります。','あめが ふります。'],0,deText("de.9743f5f53e76")],
['たのしい いちにちに なると いいですね。',deText("de.bc0e5ab62e10"),['はい、たのしみます。','ここは みせです。','とけいは ふるいです。'],0,deText("de.896f8309877d")]]],
['A1',deText("de.24a2a8b495c3"),[
['すぽーつは すきですか。',deText("de.1bec30533f69"),['はい、さっかーが すきです。','いいえ、りんごです。','ここは へやです。'],0,deText("de.6229f7913fe2")],
['いつ れんしゅうしますか。',deText("de.27775c002a99"),['どようびの あさに します。','あまい けーきです。','でんわは くろいです。'],0,deText("de.p0.425f1ea6821a")],
['いっしょに やりましょうか。',deText("de.p0.7af70081ebb7"),['ぜひ、よろしく おねがいします。','きのうは さむかったです。','みかんは おいしいです。'],0,deText("de.df7d304beaf3")]]],
['A1',deText("de.da87145b2215"),[
['いま なにを きいていますか。',deText("de.9dbfb719d2cc"),['にほんの おんがくです。','しおと さとうです。','おおきい やまです。'],0,deText("de.p0.d90a7dd9cfd2")],
['その うたは おもしろいですか。',deText("de.2522ec309ed3"),['はい、とても すきです。','いいえ、つくえです。','あしたは げつようびです。'],0,deText("de.4ee2e5e809fa")],
['わたしにも おしえてください。',deText("de.c1172dc31b20"),['あとで なまえを おくります。','いま にじです。','うみは ひろいです。'],0,deText("de.58e31fe37138")]]],
['A1',deText("de.p0.07b09d82032e"),[
['ぺっとを かっていますか。',deText("de.9e2af66118af"),['はい、いぬが いっぴき います。','いいえ、でんしゃです。','おんがくを ききます。'],0,deText("de.b8b6a5f70ace")],
['なまえは なんですか。',deText("de.1ea37ff70c3f"),['ぽちです。','あしたです。','あかです。'],0,deText("de.p0.bb2fe29008a1")],
['まいにち さんぽしますか。',deText("de.f429df89cfe4"),['はい、あさと よるに いきます。','いいえ、にほんごです。','ここは こうえんです。'],0,deText("de.7d9803b90f23")]]],
['A1',deText("de.70ae3cc6bd09"),[
['へやは ひろいですか。',deText("de.8d9b67247b71"),['はい、あかるくて ひろいです。','いいえ、あめが あります。','さんじから です。'],0,deText("de.38a837632a23")],
['えきから とおいですか。',deText("de.9f32eaf659d2"),['あるいて ごふんです。','りんごが みっつです。','ははは やさしいです。'],0,deText("de.8cfd5a8ea345")],
['それは べんりですね。',deText("de.aec8307d1ffb"),['はい、とても すきです。','さかなを たべます。','しろい かさです。'],0,deText("de.383f0c344cba")]]],
['A1',deText("de.d3bf46c476be"),[
['あさごはんは なにを たべましたか。',deText("de.0e717c35d7ca"),['ぱんと たまごを たべました。','がっこうへ いきました。','しんぶんを かいました。'],0,deText("de.ed953d416b5d")],
['なにを のみましたか。',deText("de.bfb6db17cd80"),['ぎゅうにゅうを のみました。','いぬと あそびました。','しゃしんを とりました。'],0,deText("de.e89085385bdc")],
['もう おなかは いっぱいですか。',deText("de.8357a9d77a6c"),['はい、ごちそうさまでした。','いいえ、あしたです。','ここは としょかんです。'],0,deText("de.3f08a53f91df")]]],
['A1',deText("de.p0.b7e43b378fe6"),[
['この ばすは えきへ いきますか。',deText("de.00f682e401a6"),['はい、いきますよ。','いいえ、ねこです。','いま あついです。'],0,deText("de.3169dcaa33b1")],
['どこで おりますか。',deText("de.0da6cb9ef0f1"),['つぎの つぎで おりてください。','あまい おちゃです。','しゅうまつに みます。'],0,deText("de.ec90f6019843")],
['いくらですか。',deText("de.p0.8f1d209a94eb"),['にひゃくえん です。','よじはん です。','たなか です。'],0,deText("de.p0.0bd5592d9c2d")]]],
['A1',deText("de.3cb10dd9a252"),[
['はなが きれいですね。',deText("de.669815bd4537"),['はい、とても きれいですね。','いいえ、みずを のみます。','きょうは すいようびです。'],0,deText("de.2565b4b43a6a")],
['すこし すわりましょうか。',deText("de.p0.60ee2c737246"),['いいですね、そうしましょう。','くるまを みます。','ほんを かきます。'],0,deText("de.932018830d8a")],
['しゃしんを とっても いいですか。',deText("de.ed5323de16a2"),['はい、どうぞ。','いいえ、みぎです。','さむくないです。'],0,deText("de.3b55a746b6a7")]]],
['A1',deText("de.p0.a2897e3d8ae6"),[
['もう いく じかんです。',deText("de.b50f1d13103e"),['きょうは ありがとう ございました。','おなかが すきました。','あたらしい くつです。'],0,deText("de.1c41f7be3837")],
['また らいしゅう あいましょう。',deText("de.0f12b121e368"),['はい、たのしみに しています。','いいえ、にほんごです。','ここは みせです。'],0,deText("de.1e4616682287")],
['きを つけて かえってください。',deText("de.p0.0b64e9815493"),['はい、またね。','いただきます。','はじめまして。'],0,deText("de.p0.759cbe127092")]]],
['A2',deText("de.p0.ba8aeb02f814"),[
['はい、みどりびょういんです。',deText("de.5a5cad520a7c"),['あしたの よやくを おねがいしたいです。','あたらしい かばんを かいたいです。','きのう えいがを みました。'],0,deText("de.8f27eeeb2074")],
['ごぜんと ごご、どちらが いいですか。',deText("de.8e02d0384589"),['ごごの さんじごろが いいです。','でんしゃの きっぷを かいました。','おちゃの ほうが すきです。'],0,deText("de.b81c4a45da1f")],
['かしこまりました。おなまえを おねがいします。',deText("de.b010b7d0f0d5"),['やまだ けんです。よろしく おねがいします。','えきは まっすぐ いった ところです。','この くすりは にがいですね。'],0,deText("de.p0.c7dce2328935")]]],
['A2',deText("de.840c6829b3c6"),[
['すみません、おおさかへ いくには のりかえが ひつようですか。',deText("de.23925baeda37"),['はい、つぎの えきで のりかえてください。','いいえ、きのう もう みました。','とても おいしかったですよ。'],0,deText("de.8729565dad94")],
['なんばんせんへ いけば いいですか。',deText("de.7909b5ed1c97"),['よんばんせんへ いってください。','まいにち さんぽしています。','にほんごは すこし わかります。'],0,deText("de.ad4692f97b0e")],
['のりかえの じかんは ありますか。',deText("de.514708a04f91"),['じゅっぷん あるので、だいじょうぶですよ。','あしたは やすみでは ありません。','わたしは くるまを もっていません。'],0,deText("de.943c93e0d4cf")]]],
['A2',deText("de.p0.5c1e9aabe7d4"),[
['この へやを かりたいのですが、やちんは いくらですか。',deText("de.bff5ddf4746b"),['つきに ろくまんえん です。','きのうから あめが ふっています。','えいごを ならっています。'],0,deText("de.c34e21953f81")],
['えきまで どのくらい かかりますか。',deText("de.227e6ee42eed"),['じてんしゃで はっぷんぐらいです。','おんがくが いちばん すきです。','でんわばんごうを わすれました。'],0,deText("de.5c5b994df78c")],
['らいしゅう へやを みることは できますか。',deText("de.060e3d0b1a2c"),['はい、どようびの ごごは いかがですか。','いいえ、さかなは たべません。','きょうは とても さむいですね。'],0,deText("de.e6c7aac1b8b5")]]],
['A2',deText("de.p0.406b39be985e"),[
['この にもつを おおさかまで おくりたいです。',deText("de.d5c6dd945bcb"),['なかに われものは ありますか。','きょうの てんきは どうですか。','どこで べんきょうしましたか。'],0,deText("de.p0.c42bc14c74f6")],
['いいえ、ふくと ほんだけです。',deText("de.cd0197b2923d"),['それでは、こちらに じゅうしょを かいてください。','それなら、びょういんへ いったほうが いいです。','では、あさごはんを たべましょう。'],0,deText("de.11ee60e84546")],
['いつ とどきますか。',deText("de.p0.94ec78d353d9"),['あさっての ごぜんに とどきます。','きのう えきで あいました。','あおい しゃつを きています。'],0,deText("de.3ffa0c8178f8")]]],
['A2',deText("de.4e05b0ec5645"),[
['よやくの じかんを かえてほしいのですが。',deText("de.7d6fb3fbe99d"),['いつに かえたいですか。','どこから きましたか。','だれと はなしましたか。'],0,deText("de.d7bef3bbd16b")],
['しちじから はちじに おねがいできますか。',deText("de.263200608a5d"),['はい、はちじに へんこうできます。','いいえ、かさは いりません。','すこし むずかしい ほんです。'],0,deText("de.efb7ff43c75e")],
['ありがとう。たすかりました。',deText("de.a5bd6c8917d0"),['おまちして おります。','おつかれさまでした。','いってらっしゃい。'],0,deText("de.f451cb58647d")]]],
['A2',deText("de.2b912a065b52"),[
['ぎんこうの こうざを つくりたいです。',deText("de.d199cd131f0f"),['みぶんしょうめいしょを おもちですか。','あしたの かいぎに でますか。','どの りょうりが すきですか。'],0,deText("de.57ec644ec630")],
['はい、ぱすぽーとが あります。',deText("de.01d37d725aae"),['では、この かみに おなまえと じゅうしょを かいてください。','じゃあ、でんしゃで かえりましょう。','それで、えいがは おもしろかったです。'],0,deText("de.d73e159fe3e7")],
['かーどは すぐ もらえますか。',deText("de.da12cb913c8b"),['いっしゅうかんほどで ごじたくに とどきます。','きょうは ごじに おわります。','あめが ふりそうですね。'],0,deText("de.097c1e25932d")]]],
['A2',deText("de.cc8115b8e36d"),[
['きょうは どのように きりましょうか。',deText("de.d42cdeb0711f"),['みじかく してください。','あまく してください。','おおきく かいてください。'],0,deText("de.0a8905507d36")],
['まえがみも きりますか。',deText("de.deffcb7df5e2"),['はい、めにかからないように おねがいします。','はい、まいにち べんきょうしています。','いいえ、くるまは ありません。'],0,deText("de.edda518f9e6d")],
['これで いかがですか。',deText("de.68ec6f440671"),['とても いいです。ありがとうございます。','すこし からいです。','えきは すぐ そこです。'],0,deText("de.p0.53cddc8f49fe")]]],
['A2',deText("de.f46dfb9d5f20"),[
['つぎの えいがは なんじから はじまりますか。',deText("de.631c1f19f7b4"),['ろくじ にじゅっぷんからです。','にしゅうかん まえからです。','さんばんせんから です。'],0,deText("de.p0.7ed2ab81431f")],
['せきは どこが いいですか。',deText("de.9942c2230a73"),['まんなかの うしろの ほうが いいです。','あしたの あさに いきます。','りんごの ほうが やすいです。'],0,deText("de.6f1ac48b067d")],
['ぽっぷこーんも かいますか。',deText("de.p0.731f5f45990e"),['いいですね、はんぶんこしましょう。','いいえ、くすりを のみました。','きのう かえりました。'],0,deText("de.p0.b19fd402181a")]]],
['A2',deText("de.p0.09b878a61693"),[
['らいしゅうの にちようび、うみへ いきませんか。',deText("de.44eb0c8ad263"),['いいですね。どうやって いきますか。','わかりません。だれですか。','おなかが すきました。'],0,deText("de.p0.ca2ab27c492d")],
['でんしゃで いちじかんほど かかります。',deText("de.1788ce424015"),['じゃあ、あさ はやく しゅっぱつしましょう。','それで、きのう かいました。','でも、ほんが ありません。'],0,deText("de.82e130c8e71c")],
['おべんとうを つくって いきましょうか。',deText("de.1e112455b8d0"),['はい、こうえんで たべると たのしいですね。','いいえ、しごとが あります。','ここは びょういんです。'],0,deText("de.1cb16655bcae")]]],
['A2',deText("de.df62095c0fc1"),[
['こんや ごはんを いっしょに たべませんか。',deText("de.961798d875a6"),['すみません、きょうは ちょっと ようじが あって…。','はい、きのう たべました。','とても おいしい ところです。'],0,deText("de.e35d1208e4fc")],
['そうですか。また こんどに しましょうか。',deText("de.f6dd36deec83"),['はい、らいしゅうなら あいています。','いいえ、みせが とおいです。','きょうは とても あついです。'],0,deText("de.acf84148623a")],
['では、らいしゅうの きんようびは どうですか。',deText("de.ee6c5ec43289"),['いいですね。その ひに しましょう。','ちがいます。みずを ください。','はい、でんしゃです。'],0,deText("de.04b604b11e17")]]],
['A2',deText("de.p0.2a6cb222b8b6"),[
['ともだちの たんじょうびの ぷれぜんとを さがしています。',deText("de.34cfcbd55cd2"),['どんな ものが すきな ひとですか。','いくつ くつを もっていますか。','いつ かいしゃへ いきますか。'],0,deText("de.p0.3e7d9fa79647")],
['こーひーを のむのが すきです。',deText("de.p0.668fad722d3b"),['それでは、この まぐかっぷは いかがですか。','それでは、この かさを どうぞ。','それでは、えきで まってください。'],0,deText("de.dd4fa790c094")],
['きれいですね。つつんで もらえますか。',deText("de.2a5d0b6e6f70"),['はい、りぼんも つけますね。','いいえ、あしたは やすみです。','ここは にかいです。'],0,deText("de.9b8e1a77532c")]]],
['A2',deText("de.p0.8021ab977596"),[
['すみません、でんしゃの なかに かさを わすれました。',deText("de.16e4e5b2e469"),['どんな かさでしたか。','どこで かいましたか。','だれと きましたか。'],0,deText("de.71fb81c5d995")],
['くろくて、もちてが きで できています。',deText("de.262e80560ce7"),['おしらべしますね。なんじごろの でんしゃでしたか。','おいしいですね。もうひとつ ください。','いいですね。いっしょに いきましょう。'],0,deText("de.0c929862d9c1")],
['しちじはんごろです。',deText("de.p0.74e44e1896ae"),['ありましたよ。こちらで かくにんしてください。','あしたは はれでしょう。','この ほんは たかいです。'],0,deText("de.91ebcd27b303")]]],
['A2',deText("de.p0.c73224861068"),[
['ぱそこんの ちょうしが わるいです。',deText("de.0d8ea19fe8a9"),['どんな もんだいが ありますか。','どんな たべものが すきですか。','どちらが はやいですか。'],0,deText("de.ef12b55941b6")],
['いんたーねっとに つながりません。',deText("de.09fc9124bc81"),['いちど でんげんを きって、もういちど いれてみてください。','いちど ごはんを たべてから いきましょう。','いちど せんせいに かってください。'],0,deText("de.c48a9a1e06db")],
['あ、つながりました。ありがとうございます。',deText("de.71b9ac813055"),['よかったです。また こまったら いってください。','さようなら、いい りょこうを。','おめでとうございます。'],0,deText("de.5906304a6170")]]],
['A2',deText("de.49f6cdb8f50d"),[
['つぎに やさいを ちいさく きります。',deText("de.ed5559e6716a"),['どのくらいの おおきさに きりますか。','どのくらいの じかんが かかりますか。','どちらの ばすに のりますか。'],0,deText("de.4c81b0eed859")],
['ひとくちの おおきさで だいじょうぶです。',deText("de.5d61643aabb2"),['わかりました。その あとで なにを しますか。','わかりました。どこで おりますか。','わかりました。いくらですか。'],0,deText("de.p0.a790ad9fe293")],
['あぶらを いれて、ごふんほど いためてください。',deText("de.a05a9c0f1213"),['はい、いい においが してきましたね。','はい、とても さむくなってきましたね。','はい、あめが たくさん ふりましたね。'],0,deText("de.59c72194a268")]]],
['A2',deText("de.c4499ac21804"),[
['こんにちは。となりに ひっこしてきた けんです。',deText("de.6de05a5421e4"),['はじめまして。よろしく おねがいします。','おつかれさまです。さきに かえります。','ごちそうさまでした。おいしかったです。'],0,deText("de.135a3db16f26")],
['ごみの ひは いつですか。',deText("de.bbcdcf848414"),['もえる ごみは げつようびと もくようびです。','きのうの よるに みました。','えきの まえの みせです。'],0,deText("de.57d47e04abd8")],
['おしえて くださり、ありがとう ございます。',deText("de.d23255c6d647"),['ほかに わからないことが あったら、きいてくださいね。','もっと はやく あるいたほうが いいですよ。','あしたは かぜが つよくなりますよ。'],0,deText("de.c08771f0cc0b")]]],
['A2',deText("de.p0.3bc01baa3cab"),[
['にゅーすで きょうの よるは たいふうが くると いっていました。',deText("de.280b5b3b00e1"),['ほんとうですか。まどを しめたほうが いいですね。','ほんとうですか。うみへ およぎに いきましょう。','ほんとうですか。せんたくを たくさん しましょう。'],0,deText("de.d1363b8792bc")],
['でんしゃも とまるかもしれません。',deText("de.253af54bbff6"),['それなら、きょうは はやく かえりましょう。','それなら、あした たくさん かいます。','それなら、でんわを きりましょう。'],0,deText("de.1b756446c74b")],
['かさより れいんこーとの ほうが あんぜんですよ。',deText("de.9196cb54a585"),['はい、そうします。ありがとう。','いいえ、いぬが います。','じゃあ、おやすみなさい。'],0,deText("de.5efcb57d384d")]]],
['A2',deText("de.p0.6542bdc07db0"),[
['じてんしゃを いちにち かりたいです。',deText("de.d2f6db354eeb"),['はい、ごひゃくえん です。なんじまでに かえしますか。','いいえ、えきは あそこです。','とても ふるい まちです。'],0,deText("de.311bfb0e13d7")],
['ごごの ごじごろに かえします。',deText("de.194b23a8a1a0"),['わかりました。かぎは こちらです。','わかりました。りょうりは おいしいです。','わかりました。じゅぎょうは なかです。'],0,deText("de.310acf9b3d49")],
['ちずも ありますか。',deText("de.7f929a81cf24"),['はい、むりょうで どうぞ。','はい、あしたです。','いいえ、ねます。'],0,deText("de.b6d9014a07c4")]]],
['A2',deText("de.p0.94e5113e7d0f"),[
['としょかんの かーどを つくりたいです。',deText("de.331196d7303d"),['この かみに おなまえと でんわばんごうを かいてください。','その りんごを ふくろに いれてください。','あの でんしゃに のって ください。'],0,deText("de.83d8cf1f5084")],
['きょうから ほんを かりられますか。',deText("de.9871fa6916bd"),['はい、ごさつまで にしゅうかん かりられます。','いいえ、おちゃは つめたいです。','きのう ともだちと あいました。'],0,deText("de.7da64545b0ab")],
['しーでぃーも かりられますか。',deText("de.p0.468ac2c51b0c"),['はい、さんまいまで できますよ。','いいえ、あしたは やすみです。','よく わかりますね。'],0,deText("de.eaa3b6653e0c")]]],
['A2',deText("de.d3e6046c37da"),[
['すみません、この りょうりに たまごは はいっていますか。',deText("de.188ab93ca9df"),['はい、すこし はいっています。','はい、とても あついです。','いいえ、さんばんめです。'],0,deText("de.2c538c66190a")],
['たまごの あれるぎーが あるので、ほかのが いいです。',deText("de.a14f5562cf72"),['それなら、やさいの うどんが おすすめです。','それなら、かさを わすれないでください。','それなら、きのう いきましょう。'],0,deText("de.31c1291faebf")],
['それに はいっていませんか。',deText("de.ee1715ae4724"),['はい、だいじょうぶです。おもちしますね。','いいえ、おなまえを おねがいします。','はい、えいがを みます。'],0,deText("de.9d444c97d41b")]]],
['A2',deText("de.d80b683d7b62"),[
['かばんが とても おもいですね。',deText("de.b26d4549d026"),['そうなんです。ほんを たくさん いれました。','そうなんです。あしたは はれです。','そうなんです。ごはんを たべました。'],0,deText("de.3d6b22678332")],
['てつだいましょうか。',deText("de.3e464e23059b"),['ありがとうございます。たすかります。','すみません、わかりません。','いいですね、たべましょう。'],0,deText("de.bb765a77d36b")],
['ろっかに あずけることも できますよ。',deText("de.370ad32650cb"),['それは べんりですね。そうします。','それは おいしいですね。かいます。','それは たかいですね。あしたです。'],0,deText("de.0b47b04a4f18")]]],
['A2',deText("de.78e71aef88f8"),[
['びじゅつかんへ いきたいのですが、この ちずで どこですか。',deText("de.af08d8b4bcf3"),['この おおきい こうえんの となりに あります。','きのうの しんぶんに かいてあります。','らいげつの かれんだーに あります。'],0,deText("de.f6adeaa9e71e")],
['あるいて いけますか。',deText("de.7c34c7b5331d"),['はい、じゅうごふんぐらいで つきますよ。','いいえ、にほんごが わかりません。','はい、おちゃを ください。'],0,deText("de.p0.1bbc5b89f12e")],
['とちゅうに こんびには ありますか。',deText("de.ad9756256753"),['はい、ふたつめの かどに あります。','はい、かようびに あきます。','いいえ、しおが ありません。'],0,deText("de.b89a8e5aec4b")]]],
['A2',deText("de.e0c5ade56608"),[
['にほんごの こーすを さがしています。',deText("de.70aa78dda229"),['どのくらいの れべるですか。','どのくらいの かかくですか。','どのくらいの おおきさですか。'],0,deText("de.6d0b161bd57f")],
['ひらがなは よめますが、かいわは まだ むずかしいです。',deText("de.2278eee4afe9"),['では、しょきゅうの かいわくらすが いいでしょう。','では、だいがくの びょういんが いいでしょう。','では、えきの きたぐちが いいでしょう。'],0,deText("de.48af1be62d71")],
['いっしゅうかんに なんかい ありますか。',deText("de.p0.8628cc38441a"),['かようびと きんようびの よるに あります。','きのうの あさに ありました。','せんげつから やすみです。'],0,deText("de.847421c148ae")]]],
['A2',deText("de.p0.69496664e56e"),[
['もくようびの やくそくですが、すこし おそく なります。',deText("de.9c110c34a61b"),['なんじごろに つきそうですか。','なにを かってきますか。','どこで やすみますか。'],0,deText("de.26636698357b")],
['ろくじはんに なりそうです。',deText("de.3ae38641a20a"),['わかりました。えきの まえで まっています。','わかりました。みずを たくさん のみます。','わかりました。あした かえります。'],0,deText("de.daa6ec434f7c")],
['おまたせして すみません。',deText("de.24df5728dc5a"),['きに しないでください。ゆっくり きてね。','おめでとうございます。よかったですね。','どういたしまして。こちらこそ。'],0,deText("de.p0.4dbee33a52d4")]]],
['A2',deText("de.p0.61c510a2a847"),[
['きのうは にもつを はこんでくれて、ありがとう。',deText("de.a3585dc7b176"),['いいえ、どういたしまして。げんきですか。','はい、とても むずかしいですね。','すみません、もういちど いってください。'],0,deText("de.p0.e8071fe254dc")],
['おかげで はやく おわりました。',deText("de.f26b69997056"),['それは よかったです。また いつでも いってください。','それは ざんねんです。あした いきましょう。','それは たかいです。やめておきましょう。'],0,deText("de.b3536caa6672")],
['こんど こーひーを おごりますね。',deText("de.9ab603c8165a"),['わあ、たのしみに しています。','いいえ、えいがは みません。','きょうは いい てんきですね。'],0,deText("de.234539832145")]]]
);
conversations.push(
[deText("de.6fe47403b272"),deText("de.0f982f167103"),[
['らいしゅうの はっぴょうについて、しりょうの じゅんびは すすんでいますか。',deText("de.7cac9d0aae7b"),['きほんてきな こうせいは できましたが、すうじの かくにんが まだです。','はっぴょうの ばしょは もう おぼえていますが、でんしゃが おそいです。','きのうの かいぎは ながかったので、しりょうを よむのは やめました。'],0,deText("de.d3ce201ae4d7")],
['すうじの でーたは いつごろ そろう よていですか。',deText("de.p0.5b8726f79388"),['あしたの ごぜんちゅうには ぶちょうから とどくと おもいます。','すうじは たぶん じゅうようではないので、あとで けしても いいです。','せんしゅうの けっかを そのまま つかえば、かくにんは いりません。'],0,deText("de.217c79e6917f")],
['もし おくれたら、どう たいおうしますか。',deText("de.77b71e00f256"),['さきに せつめいぶぶんだけ おわらせて、すうじは さいごに いれます。','おくれたら みんなに れんらくしないで、はっぴょうを ちゅうしします。','でーたが こなくても、じぶんで てきとうに すうじを つくります。'],0,deText("de.7ad7f51cd446")],
['では、もくようびに いちど れんしゅうする じかんを とりましょうか。',deText("de.1291ea6be208"),['はい、ごご にじから かいぎしつを よやくしておきます。','いいえ、れんしゅうすると きんちょうするので、ぶっつけほんばんで いきます。','もくようびは かいぎが おおいですが、だまって きくだけに します。'],0,deText("de.a77b591561b4")]]],
[deText("de.6fe47403b272"),deText("de.p0.93b2289d01a3"),[
['えきに ちかい へやと、しずかな へやの どちらを ゆうせんしたいですか。',deText("de.188c8e53c56f"),['まいにち つうきんするので、えきから とほ じゅっぷんいないが いいです。','えきは つかわないつもりですが、ちかいほうが へやが せまいです。','しずかな へやは ふべんなので、どこでも おなじだと おもいます。'],0,deText("de.e37f9ea3ceac")],
['やちんは どのくらいまで かんがえていますか。',deText("de.185ff0160a91"),['かんりひも ふくめて、はちまんえん いないに おさえたいです。','やちんは やすければ やすいほど いいので、にまんえんが きぼうです。','しずかなら いくらでも かまいませんし、けいやくも いりません。'],0,deText("de.3e2a48af7fa8")],
['この ちくに ふたつ こうほが ありますが、しらべてみましょうか。',deText("de.p0.3770f4c7172e"),['ぜひ おねがいします。にちあたりと しゅうへんの みせも しりたいです。','あまり いみがないので、しゃしんだけ みて きめてしまいます。','しゅうへんは どうでも いいので、かぎだけ さきに わたしてください。'],0,deText("de.d24b84055d43")],
['どようびの あさ じゅうじに、ないけんを いれても よろしいですか。',deText("de.35939fe0674b"),['はい、つごうが いいです。ひつような もちものが あれば おしえてください。','その じかんは だいじょうぶですが、ちこくして いっても いいですか。','ないけんは いらないので、けいやくしょだけ おくってください。'],0,deText("de.4da1e164e45f")]]],
[deText("de.6fe47403b272"),deText("de.1dc752644345"),[
['きのう とどいた しょうひんに きずが ありました。',deText("de.b971c71db68c"),['もうしわけ ありません。おさしつかえ なければ、しょうひんの ばんごうを おしえてください。','それは ざんねんですね。でも、きずは あまり めだたないと おもいますよ。','おきゃくさまの せきにんでは ないですか。まずは こしょうした りゆうを いってください。'],0,deText("de.221fab214e7e")],
['ちゅうもんばんごうは にーさんよんごー です。',deText("de.p0.d6b6f779ffff"),['かくにんできました。あたらしい ものと こうかんさせて いただけますか。','ばんごうは わかりましたが、しらべるのに いっかげつ かかります。','あした おみせまで ごじぶんで はこんで いただけますか。'],0,deText("de.2148e5b1d0af")],
['はい、おねがいします。ただ、へいじつは ひるま いえに いません。',deText("de.6585553db8bf"),['それでは、よるの はいたつか しゅうまつに おとどけする ことは かのうです。','それでは、げんかんの まえに いちしゅうかん おいておきます。','それなら、こうかんを とりけすことに しましょうか。'],0,deText("de.44fdbfce7fd0")],
['しゅうまつの ごぜんちゅうで おねがいできますか。',deText("de.cab9e85229c9"),['かしこまりました。どようびの くじから じゅうにじの あいだで てはいします。','かしこまりました。きょうの まよなかに すぐ おくります。','わかりました。りょうきんは にじゅうに はらって ください。'],0,deText("de.9f1d95704991")]]],
[deText("de.6fe47403b272"),deText("de.a95d4aa70aff"),[
['ここ みっかかん、せきが とまらず、からだが だるいです。',deText("de.20d2509742ef"),['ねつは はかりましたか。また、のどの いたみや ずつうは ありますか。','せきだけなら だいじょうぶなので、あしたも はたらいて いいですよ。','なにか たべたものが わるかったのかもしれませんが、くすりは だせません。'],0,deText("de.e64dee01bb03")],
['きのうは さんじゅうななどごぶ あり、のども すこし いたみます。',deText("de.f14a32f4d620"),['ねんのため けんさを して、ういるすの かんせんが ないか しらべましょう。','それは たぶん つかれだけなので、けんさは しなくて いいでしょう。','あしたまでに けっかが でませんが、きょうから うんどうを はじめてください。'],0,deText("de.5e8a661f2e06")],
['くすりを のむ ときに、きを つけることは ありますか。',deText("de.6c9b9389836e"),['ねむく なる ことがあるので、うんてんの まえは のまないでください。','きかなくても いいので、いちどに にかいぶん のんでおいてください。','おさけと いっしょに のめば、こうかが はやく でますよ。'],0,deText("de.0fe07b3f45b5")],
['もし よくならなかったら、いつ また くれば いいですか。',deText("de.a02d1ad5c2d9"),['みっか たっても かわらなければ、もういちど じゅしんしてください。','いっかげつほど まって、それでも なおらなければ でんわしてください。','よくならなくても、くすりだけ かって ようすを みてください。'],0,deText("de.b7a63cfd67a5")]]],
[deText("de.6fe47403b272"),deText("de.p0.9163499e7845"),[
['いまの ところ、ちょくせつ あう じかんが なかなか つくれませんね。',deText("de.194cac9c3c34"),['おんらいんで みじかい うちあわせを しゅうに いっかい ひらきませんか。','あえないなら、それぞれ かってに つくって、ていしゅつするまえに あわせましょう。','みんな いそがしいので、だれか ひとりが ぜんぶ やってください。'],0,deText("de.604b1693cb21")],
['いいですね。ただ、しりょうの きょうゆうほうほうも きめておきたいです。',deText("de.abbf5e7421fc"),['きょうつうの ふぉるだを つかって、なまえに ひづけを いれましょう。','めーるで まいかいべつべつの ふぁいるを おくりあうのが わかりやすいです。','かみで いんさつして、じかい あう ときに わたしましょう。'],0,deText("de.79385b9ef586")],
['やくわりぶんたんは どう しますか。',deText("de.af05141311cb"),['ちょうさ、ぶんしょうさくせい、すらいどづくりに わけるのが いいとおもいます。','だれが なにを するか きめずに、きがついた ひとが やるほうほうで いきましょう。','さいしょから おわりまで、ぜんいんで おなじ ぶぶんを かきましょう。'],0,deText("de.5791e20b1b03")],
['では、つぎの みーてぃんぐまでに それぞれの ドラフトを だせますか。',deText("de.d2d45b42a891"),['はい、もくようびの よるまでに ふぉるだへ あっぷろーどします。','いいえ、みーてぃんぐの あとで かんがえはじめる つもりです。','まだ やくわりが きまっていないので、らいげつまで まちましょう。'],0,deText("de.021c66e646b0")]]],
[deText("de.6fe47403b272"),deText("de.cc94413bac12"),[
['あたらしい ほうほうに かえるのは、いまは はやいのでは ないでしょうか。',deText("de.ed654e4c6ead"),['たしかに ふあんも ありますが、まず ちいさく ためしてみるのは どうですか。','わたしの あんは ぜったいに ただしいので、はんたいいけんは ききません。','かえるのが いやなら、これからの かいぎにも でなくて いいです。'],0,deText("de.26e62ff7c04b")],
['ちいさく ためすなら、どの ぎょうむから はじめますか。',deText("de.p0.89b9bd3e952a"),['えいきょうが すくない しゃないの しりょうせいりから はじめるのが あんぜんです。','いちばん じゅうような おきゃくさまとの けいやくで ためしましょう。','だれにも しらせずに、すべての ぎょうむを いっきに かえましょう。'],0,deText("de.0f6f23986325")],
['どのくらい ためせば、こうかが わかると おもいますか。',deText("de.a68566e12e9b"),['にしゅうかんぐらい つづけて、じかんや ミスの すうを くらべましょう。','いちにちだけ やってみて、だめなら すぐに やめましょう。','いちねんかんは けっかを みないで、ただ つづけてみましょう。'],0,deText("de.30de7176ecbf")],
['その けっかを みて、みんなで ほんかくどうにゅうを きめることに しましょう。',deText("de.bd15ad89dd4a"),['さんせいです。もんだいも せいりして、こうへいに はんだんしましょう。','いいえ、けっかに かかわらず、らいしゅうから ぜんぶ どうにゅうしましょう。','やっぱり もとの ほうほうが いいので、てすとも やめておきましょう。'],0,deText("de.48db3e794214")]]],
[deText("de.6fe47403b272"),deText("de.017b31919388"),[
['すみません、たいふうの せいで しんかんせんが うんきゅうに なりました。',deText("de.2e7b98f4f918"),['あしたの びんに へんこうすることは できますか。','きょうは てんきが いいので、すぐ うごきますよね。','でんしゃが こないなら、きっぷを すてても いいですか。'],0,deText("de.70a3006c17f9")],
['はい、てすうりょうは かかりません。ごぜんのごびんは あいています。',deText("de.712eb030dcb7"),['では、いちばん はやい ごぜんの しんかんせんを おねがいします。','では、あしたの よるの でんしゃの ほうが がんばれます。','きっぷが かわっても、せきばんごうは おなじで いいですよね。'],0,deText("de.d76f26a8be29")],
['まどがわと つうろがわ、どちらが ごきぼうですか。',deText("de.26c58ad086be"),['まどがわが あいていれば、そちらを おねがいします。','うしろの ほうは こわいので、うんてんせきに すわりたいです。','どちらでも いいですが、にもつを わすれないように してください。'],0,deText("de.9eb99a256546")],
['はらいもどしを したい ばあいの てつづきも おしえてください。',deText("de.047d08d08d96"),['えきの まどぐちか、かうときに つかった あぷりから できます。','はらいもどしは できないので、らいねんの りょこうで つかってください。','たいふうが おわったら、けいさつへ とどけに いってください。'],0,deText("de.3a187643536b")]]],
[deText("de.6fe47403b272"),deText("de.a2be3d81a9fc"),[
['しょうらいの ために、まいつき すこしずつ ちょきんしたいと かんがえています。',deText("de.0a20c3a935bd"),['まいつき どのくらいの がくを つみたてたいですか。','いまの しょとくより おおく つかったほうが いいですよ。','ちょきんは ぜんぶ げんきんで いえに おくのが いちばんです。'],0,deText("de.6c1eeada3e7e")],
['にまんえんぐらいなら、むりなく つづけられそうです。',deText("de.f4b2fecb72e5"),['じどうてきに べつの こうざへ うつす ほうほうが わすれにくくて べんりです。','むりを してでも、じゅうまんえん つみたてるべきです。','つぎの つきだけ たくさん いれて、あとは なにも しないほうが いいです。'],0,deText("de.8b80209cac6e")],
['りそくや てすうりょうは どう なっていますか。',deText("de.da14101b05f4"),['この こーすは ふりこみてすうりょうが むりょうで、りそくも すこし つきます。','てすうりょうは まいつき たかくなりますが、せつめいは ありません。','りそくの かわりに、まえより おかねが へることが あります。'],0,deText("de.231f3dd9a56e")],
['わかりました。いったん せつめいしょを もって かえって、かんがえます。',deText("de.3e740b04b57a"),['はい、ごふめいな てんが あれば、いつでも そうだんして ください。','いますぐ けいやくしないと、こんご こうざが つくれなくなりますよ。','かみが もったいないので、せつめいしょは わたせません。'],0,deText("de.bf66411526c9")]]],
[deText("de.6fe47403b272"),deText("de.p0.7709887d6c03"),[
['こんげつの まちの まつりに、わたしたちの さーくるも さんかしますよね。',deText("de.adf32422aa83"),['はい、たべものの ぶーすを だす ことに なりました。','いいえ、まつりは さくねんで おわったはずですが。','さんかは しますが、だれが いっても かまいません。'],0,deText("de.eadb2876032e")],
['てつだって くれる メンバーは たりていますか。',deText("de.p0.132f5c9c8c24"),['いまの ところ ろくにんしか いないので、あと ふたり ほしいです。','じゅうにん いますが、あつまりすぎて こまっています。','だれも くる よていが ないのに、ぶーすは もっていきます。'],0,deText("de.f7b40f2bf8f8")],
['かさいや けがの たいさくも ひつようだと おもいます。',deText("de.4d535155632f"),['そうですね。しょうかきと きゅうきゅうばこの いちを かくにんしておきましょう。','だいじょうぶですよ。たいさくは しなくても、たぶん おきません。','けがをした ひとは、そのまま いえに かえってもらえば いいです。'],0,deText("de.62995e59dec4")],
['では、つぎの どようびに じゅんびの れんらくを ぜんいんに おくります。',deText("de.8a79c7327b59"),['ありがとう。わたしも かいものりすとを つくって おきますね。','よく わからないので、れんらくは おくらなくても いいです。','じゅんびは とうじつの あさに はじめても まにあいますよ。'],0,deText("de.b704bbe461a0")]]],
[deText("de.6fe47403b272"),deText("de.f52933db251c"),[
['すみません、よる おそくの せんたくきは きんじょの めいわくに なりますか。',deText("de.8764ba70370b"),['はい、くじを すぎると おとが ひびきやすいので、ひかえた ほうが いいです。','いいえ、よなか にじに まわしても、だれにも きこえません。','きにしていたら せいかつできないので、いつでも つかって いいです。'],0,deText("de.1b41b53c0354")],
['ごみだしは なにか るーるが ありますか。',deText("de.9a116c3c104c"),['ぶんべつして、あさの はちじまでに していの ばしょへ だしてください。','よるの うちに だして おけば、だれでも もちかえれます。','すべての ごみを ひとつの ふくろに いれるほうが らくです。'],0,deText("de.c7d068dddc58")],
['しゅうまつに ともだちを よぶ ことも ありますが、だいじょうぶですか。',deText("de.e295fc631da8"),['はい、おとが おおきく なりすぎなければ、もんだいありません。','いいえ、ともだちは いっさい へやに いれては いけません。','なんにん よんでも いいので、よるまで うたって ください。'],0,deText("de.acc828370b89")],
['ていねいに おしえてくださり、ありがとうございます。',deText("de.96bdada0e34e"),['どういたしまして。こまったことが あれば、いつでも こえを かけてください。','もう おしえたので、つぎからは じぶんで しらべてください。','るーるを まもらない ひとは、すぐ ひっこしてください。'],0,deText("de.fc7c8183d59a")]]],
[deText("de.6fe47403b272"),deText("de.p0.595e5554c0df"),[
['しごとで にほんごを つかう ひつようが でてきました。',deText("de.9640ec8eda49"),['かいわと めーるの どちらを じゅうてんてきに まなびたいですか。','にほんごは かんじだけ おぼえれば、しごとで すぐ つかえます。','しごとなら べんきょうする まえに、かいしゃを やめたほうが いいです。'],0,deText("de.f95eb25c581a")],
['まずは でんわの うけこたえと、ていねいな ひょうげんを おぼえたいです。',deText("de.95fbc8ef5239"),['それなら、けいごと びじねすかいわの くらすが ぴったりです。','それなら、こどもの ための えほんの くらすが おすすめです。','でんわは むずかしいので、ずっと めーるだけにして ください。'],0,deText("de.f6195688e076")],
['いっしゅうかんに どのくらいの じかんが ひつようですか。',deText("de.bf5155a2f8c0"),['じゅぎょう いがいに、にしじかんぐらい ふくしゅうできると のびやすいです。','じゅぎょうに でるだけで じゅうぶんなので、ふくしゅうは いりません。','まいにち ごじかん べんきょうしないと、ぜったいに おぼえられません。'],0,deText("de.77e10880cf0d")],
['たいけんれっすんを もうしこめますか。',deText("de.2019524fe81f"),['はい、こちらの ふぉーむから らいしゅうの わくを えらべます。','たいけんは できませんが、いちねんぶんを まえもって はらって ください。','いますぐ てすとに ごうかくしないと、はいれません。'],0,deText("de.b36d4d162934")]]],
[deText("de.6fe47403b272"),deText("de.p0.03b951b9d832"),[
['らいげつから しゅうに にかい、ざいたくきんむを ためしても いいでしょうか。',deText("de.a02b22516e9e"),['はい、ぎょうむに ししょうが なければ、しゅうのかようびと もくようびは どうですか。','ざいたくきんむは だれにも ゆるしていないので、ぜったいに むりです。','かいしゃに こないなら、きゅうりょうは はんぶんに なります。'],0,deText("de.c7057de891ec")],
['しゅっしゃする ひとの れんらくは どのように すれば いいですか。',deText("de.55f6a780820f"),['あさの はじめと しゅうりょうじに、ちゃっとで すすみぐあいを ほうこくしてください。','れんらくは しないで、しゅうまつに まとめて せつめいしてください。','でんわに でなくても いいので、すきな じかんに はたらいてください。'],0,deText("de.ca9bc98ff0bf")],
['いんたーねっとの あんぜんせいは きを つける べきですか。',deText("de.179f46821e6a"),['はい、こうきょうの わいふぁいは つかわず、じたくの かいせんを つかってください。','だいじょうぶです。かふぇの むりょうわいふぁいで ひみつしりょうを ひらいてください。','ぱすわーどは おぼえやすいように、みんなと おなじに してください。'],0,deText("de.3ed89eeb9e47")],
['わかりました。しゅうに いちどの ていれいかいぎは しゅっしゃします。',deText("de.9abb2397c371"),['ありがとうございます。つごうが かわったら、まえもって そうだんしてください。','それは めんどくさいので、ていれいかいぎも なしに しましょう。','しゅっしゃしなくても いいですが、しりょうは かみで おくってください。'],0,deText("de.52db182b7f02")]]],
[deText("de.6fe47403b272"),deText("de.p0.9bcb3a608319"),[
['さいきん、つねに じかんが たりなくて、あせってしまいます。',deText("de.387285c8391f"),['まいあさ、その ひに やるべき ことを みっつだけ しぼってみませんか。','すべての よていを いっきに こなすため、すいみんを けずりましょう。','けいかくを たてずに、おもいついた じゅんばんに やるのが いいです。'],0,deText("de.5e619e06a032")],
['めーるや つうちを みてしまうと、しゅうちゅうが きれてしまいます。',deText("de.85f90cbd998d"),['つうちを いちじきって、めーるを みる じかんを いちにち にかいに きめると いいです。','つうちは すぐ へんじしないと いけないので、つねに おんにしておきましょう。','ぱそこんを とじて、いちにちじゅう べつの ことを しましょう。'],0,deText("de.e3315f9d4706")],
['きゅうけいは どのくらいの ひんどで とるべきですか。',deText("de.p0.2bf16ae9ee6b"),['ごじゅっぷんほど しゅうちゅうしたら、じゅっぷん やすむと のうが つかれにくいです。','きゅうけいは じかんの むだなので、ひるまで いっきに つづけるべきです。','じゅっぷん はたらくごとに、いちじかん やすむと いいです。'],0,deText("de.b9c87e6acd6e")],
['まずは あしたから いっしゅうかん、この やりかたを ためしてみます。',deText("de.bfe1706cf076"),['いいですね。うまく いかなかった ところも めもしておくと、かいぜんできます。','いちにちで できなければ、もう やめたほうが いいですよ。','ひとに せつめいしないで、こっそり かえてみましょう。'],0,deText("de.1fe6b4d8e32e")]]],
[deText("de.6fe47403b272"),deText("de.p0.0d558604ec65"),[
['たんごは おぼえているのに、かいわに なると でてきません。',deText("de.bf806aff4e57"),['たんご だけでなく、みじかい れいぶんごと こえに だして れんしゅうすると いいです。','もんだいは たんごの かずが たりないことなので、もっと いっきに あんきしましょう。','かいわは むずかしいので、よむ れんしゅうだけに しぼりましょう。'],0,deText("de.170663f037e4")],
['まちがえるのが こわくて、なかなか はなせません。',deText("de.891e677bb548"),['かんぺきに はなそうと せず、まず つたえる ことを もくひょうに しましょう。','まちがえるなら、ぜんぶ おぼえるまで だまっている ほうが いいです。','ぶんぽうを いっぺんに かんぺきにしてから、はじめて かいわしましょう。'],0,deText("de.b87f2576a5b0")],
['ききとりは どんな きょうざいが あっていますか。',deText("de.d94d8a26ec52"),['じぶんが はちわりぐらい わかる ながさの おんせいを くりかえし きくと いいです。','いちばん はやい にゅーすだけ きけば、すぐなれますよ。','じまくを つけて、おとを けしたまま みるのが いちばんです。'],0,deText("de.4d4f7354f59d")],
['なるほど。まいにち じゅっぷんだけでも つづけてみます。',deText("de.1b0a7dd9f0cf"),['けいぞくが いちばんの ちかみちです。おうえんして いますよ。','じゅっぷんでは いみが ないので、さいてい さんじかん やりましょう。','つかれるので、いっかげつに いっかいだけで いいです。'],0,deText("de.f2cf4821b84c")]]],
[deText("de.6fe47403b272"),deText("de.p0.9f19564a544b"),[
['ちいきの こどもたちに べんきょうを おしえる ぼらんてぃあに きょうみが あります。',deText("de.f63480c5be04"),['けいけんは ありますか。なくても、きほんの せつめいから ていねいに おしえます。','けいけんが ないと、ぜったいに さんかできません。','おしえる かわりに、ぜんぶ しゅくだいを やってあげてください。'],0,deText("de.b77978130c2d")],
['どの かもくを たんとうする ことが おおいですか。',deText("de.021ad4442db8"),['こくごや さんすうの ほじょが おおく、わからない ところを いっしょに かんがえます。','だいがくの せんもんかもくだけを おしえる ひつようが あります。','おしえるよりも、えいがを ながして みせるだけです。'],0,deText("de.ea571bd81959")],
['しゅうに いっかい、どようびの ごぜんだけ さんかできますか。',deText("de.fb96782279c2"),['はい、むりのない はんいで つづけて いただけるのが いちばん たすかります。','いいえ、まいにち こられないなら、ほかの ひとを さがします。','どようびは しけんが あるので、ぜんぶ かわりに やってください。'],0,deText("de.4e2aee6652a7")],
['ぜひ けんがくを おねがいしたいです。',deText("de.92d175165117"),['かしこまりました。つぎの どようび、くじに こうみんかんへ おこしください。','けんがくは だめですが、なにも しらないまま はじめてください。','それなら、らいねんの まつりまで まってください。'],0,deText("de.f8461611c69a")]]],
[deText("de.6fe47403b272"),deText("de.p0.33b72f0e8d50"),[
['だいどころの じゃぐちから、すこしずつ みずが もれています。',deText("de.e3c5fbac02fe"),['いつごろから ですか。また、ゆかまで ぬれて いますか。','みずは ちょっとだけなら もれても だいじょうぶですよ。','ごじぶんで じゃぐちを ぜんぶ とりかえて おいてください。'],0,deText("de.5e6662f2a0f4")],
['きのうの よるからです。したに たおるを おいて います。',deText("de.6806c0a7438a"),['おうきゅうしょちを ありがとうございます。しゅうりぎょうしゃを てはいします。','たおるが あれば、しゅうりは らいねんでも いいですね。','その まま じゃぐちを ぜんぶ あけて ようすを みてください。'],0,deText("de.c83b586f5236")],
['しゅうりひようは わたしの ふたんに なりますか。',deText("de.8153bc6237a1"),['つうじょうの しようによる こしょうなら、おおやさんの ふたんです。','どんな りゆうでも、すべて にゅうきょしゃが はらって ください。','ひようは くじびきで きめることに しています。'],0,deText("de.02cafd871712")],
['あすの ごご、たちあう ことが できます。',deText("de.099da49fbd43"),['わかりました。じかんが きまりしだい、でんわで ごれんらくします。','では、だれも いない ときに かってに はいって おきます。','あすは やすみなので、いつ くるかは いえません。'],0,deText("de.24f26916aa51")]]],
[deText("de.6fe47403b272"),deText("de.9eab47551c8a"),[
['さいきん、つかれやすくて、あさ おきるのが つらいです。',deText("de.000efe351f10"),['しょくじは まいにち きちんと とれていますか。やさいや たんぱくしつは たりていますか。','あさ おきられないなら、ひるまで ねていても かまいません。','つかれるときは、こーひーを いちにちに じゅっぱい のめば いいです。'],0,deText("de.a94e12811b92")],
['いそがしい ひは、こんびにの ぱんだけで すませることが おおいです。',deText("de.8028d4158b48"),['みそしるや さかな、やさいの おかずを すこし たすと、ばらんすが よくなります。','それなら、おかしを ふやせば えねるぎーが たりますよ。','よるごはんを ぬいて、あさだけ たくさん たべるべきです。'],0,deText("de.53279aef3369")],
['すいみんも じゅうようですよね。',deText("de.024d20cdecc6"),['はい、ねる いちじかんまえは すまほを みないように すると、ねむりやすくなります。','いいえ、ねるまえに つよい ひかりを あびたほうが、ぐっすり ねむれます。','しゅうまつに まとめて じゅうごじかん ねれば、へいじつは みじかくて いいです。'],0,deText("de.05ef610b6b16")],
['まずは ひるごはんと ねる じかんから みなおしてみます。',deText("de.fa9a9ba99aa0"),['ちいさな へんかでも つづければ、かならず ちょうしが よくなって いきます。','それでは おそいので、あしたから ぜんぶ かんぺきにしてください。','やっぱり めんどくさいので、いままでどおりで いいでしょう。'],0,deText("de.b1ba8a5b86fa")]]],
[deText("de.6fe47403b272"),deText("de.p0.ba44c9f2feb3"),[
['あたらしい しょくばへは、でんしゃと じてんしゃの どちらで いくべきでしょうか。',deText("de.e8c118ad2b3f"),['きょりと てんきを かんがえて、かいてきな ほうを えらぶと いいです。','あめでも ゆきでも、ぜったいに じてんしゃで いくべきです。','でんしゃは おかねが かかるので、まいにち あるいて にじかん かけましょう。'],0,deText("de.8aa61b6b536a")],
['じてんしゃだと さんじゅっぷんで、でんしゃだと じゅうごふん かかります。',deText("de.a40f8838408f"),['はれのひだけ じてんしゃにして、あめのひや つかれたひは でんしゃでは どうですか。','じゅうごふんの ちがいは おおきいので、じてんしゃは うるべきです。','でんしゃは いつも おくれるので、じてんしゃを ふたつ かいましょう。'],0,deText("de.03ff93fb7408")],
['ていきけんを かうと、どのくらい やすくなりますか。',deText("de.2dc367cc63b9"),['しゅうに よっか いじょう でんしゃに のるなら、ていきけんの ほうが おとくです。','いっしゅうかんに いっかいしか のらないなら、ていきけんが ぜったい やすいです。','ていきけんは いつも きっぷより たかくなります。'],0,deText("de.p0.2dc4cde20fb9")],
['まずは いっかげつ つうきんして、じっさいの じんぐあいも みてみます。',deText("de.6cfd1fa8ffd4"),['それが げんじつてきですね。ひつようになれば あとで ちょうせいしましょう。','それでは おそすぎるので、いますぐ ねんかんていきを かってください。','どうせ かわらないので、かんがえないで いいです。'],0,deText("de.56637dec8bab")]]],
[deText("de.6fe47403b272"),deText("de.p0.7bd905224643"),[
['らいげつの こくさいこうりゅういべんとは、どのくらいの にんずうが よそうされますか。',deText("de.d6129bf70503"),['もうしこみが はちじゅうにんほど なので、ひゃくにんぶんの せきを じゅんびします。','にじゅうにんしか こないのに、せんにんの かいじょうを かります。','にんずうは かんがえずに、とうじつ みてから きめましょう。'],0,deText("de.903ba0f2c20b")],
['あんないや ぱんふれっとは なにで つくりますか。',deText("de.9015f970ab92"),['にほんごと えいご、さらに やさしい にほんごの ばーじょんも あると しんせつです。','にほんごだけで かいて、わからない ひとには じぶんで しらべてもらいます。','もじは いっさい つかわず、しゃしんだけで せつめいしましょう。'],0,deText("de.d8e02eee3d8b")],
['うけつけの ながれで きをつける てんは ありますか。',deText("de.7c5fcde587ba"),['こんざつを ふせぐため、なまえの あいうえおじゅんで れつを ふたつに わけましょう。','うけつけは ひとりに まかせて、ほかは だれも てつだわない ようにします。','なまえの かくにんを やめて、そのまま みんな とおしましょう。'],0,deText("de.50d333da1627")],
['では、とうじつの じゅうじに かいじょうの まえで しゅうごうしましょう。',deText("de.26adbfffa00e"),['りょうかいです。じゅんびすけじゅーるも あとで きょうゆうしますね。','おそくなるかもしれませんが、れんらくは しなくても いいですよね。','その ひは べつの ようじがあるので、いかずに おわらせます。'],0,deText("de.adceda5b4f8c")]]],
[deText("de.6fe47403b272"),deText("de.7b15f57096ca"),[
['まえの しょくばでは、どのような ぎょうむを たんとうしていましたか。',deText("de.cde11b3e5114"),['こきゃくたいおうと、しりょうの さくせいを おもに たんとうしていました。','まえの かいしゃの ことは、あまり おぼえていません。','たのしい しごとだけ えらんで、むずかしい ものは さけていました。'],0,deText("de.bf478ef6cbee")],
['ごじしんの つよみは なんだと おもいますか。',deText("de.10f93b8a2456"),['あいての はなしを ていねいに きき、もんだいを せいりして かいけつできる てんです。','だれよりも おそくまで のこって、きゅうけいを とらない てんです。','じぶんの やりかたを かえない ので、まわりの いけんは あまり ききません。'],0,deText("de.1f5ef557bac3")],
['なぜ この かいしゃに おうぼされたのですか。',deText("de.p0.75b4910b7989"),['こくさいかの すすめかたに きょうかんし、じぶんの けいけんを いかせると かんじたからです。','えきから ちかくて、きゅうりょうが そこそこ よかった からです。','ほかの かいしゃに ぜんぶ おちたので、ここに してみました。'],0,deText("de.24738f4d9c4e")],
['さいごに、なにか しつもんは ありますか。',deText("de.763c3455333c"),['はい、にゅうしゃごの けんしゅうせいどについて、おしえていただけますか。','いいえ、はやく かえりたいので、しつもんは ありません。','あしたから やすんでも いいかどうか、ききたいです。'],0,deText("de.f99110426364")]]],
[deText("de.6fe47403b272"),deText("de.p0.4f113bedd573"),[
['きのうの はっぴょう、じゅんびが よく されていて わかりやすかったです。',deText("de.33a165e7cf48"),['ありがとうございます。ただ、じかんの はいぶんは どうでしたか。','どうせ よくなかったので、ほめなくても いいですよ。','きくひとが わからなくても、わたしの せきにんでは ありません。'],0,deText("de.p0.b029b4683521")],
['はんぶんを すぎたあたりで、すこし はやぐちに なっていたと おもいます。',deText("de.66b9ccce2da2"),['なるほど。つぎは ずを ひとつ へらして、ゆっくり はなしてみます。','はやく はなすのは わたしの こせいなので、なおしません。','じゃあ、つぎからは ぜんぶ かんそうなしで よみあげます。'],0,deText("de.386b454c46ee")],
['さいごの まとめすらいどは、てきせつに ようてんが せいりされていました。',deText("de.p0.d43bb78ea67b"),['うれしいです。ていあんしていただいた てんも、つぎに いれたいです。','べつに てきとうに つくったので、とくにくふうは ありません。','もう はっぴょうは おわったので、ふりかえる ひつようは ありません。'],0,deText("de.c637e3198d1d")],
['いい かいぜんになりそうですね。また いつでも きいてください。',deText("de.5fdee625da81"),['はい、おせわに なります。よろしく おねがいします。','もう きかないので、じぶんで やってみます。','ありがとうございます。それでは かいぎは ちゅうしですね。'],0,deText("de.2bb1387465da")]]],
[deText("de.6fe47403b272"),deText("de.66f8d0b2d147"),[
['さいきん でんきだいが たかくなってきて、こまっています。',deText("de.bae1b9ad1dd1"),['えあこんの おんどせっていを いちど みなおすと、かなり かわりますよ。','でんきを まったく つかわないで、くらやみで すごすしか ありません。','てれびと ぱそこんを つねに つけっぱなしにする ほうが やすいです。'],0,deText("de.f26635be2948")],
['れいぞうこや しょうめいで、きを つける てんは ありますか。',deText("de.683acd165dcb"),['れいぞうこに ものを つめすぎず、へやを でるときは こまめに けすことです。','れいぞうこの どあは いつも すこし あけておくと いいです。','でんきゅうは ふるくても、そのまま つかいのが いちばん やすいです。'],0,deText("de.e7508a659403")],
['たいきでんりょくも きにした ほうが いいですか。',deText("de.2980450ced3c"),['はい、つかわない ときは すいっちつきの たっぷで きると べんりです。','いいえ、でんげんを きると きかいが すぐ こわれてしまいます。','それは こうじょうだけの もんだいで、かていには かんけいありません。'],0,deText("de.e483c0b26864")],
['できる ことから すこしずつ やってみます。',deText("de.f0ae56d4817b"),['むりの ない はんいなら、ながく つづけられて こうかも おおきいです。','いっぺんに ぜんぶ やらないと、いちえんも さがりません。','でんきだいより、かいたい ものを ゆうせんしましょう。'],0,deText("de.f3dd5083e0de")]]],
[deText("de.6fe47403b272"),deText("de.aa1ba6f8b933"),[
['あさから よるまで、すまほで にゅーすばかり みてしまいます。',deText("de.697f511ffe99"),['じょうほうは たいせつですが、みすぎると きもちも つかれてしまいますよね。','もっと たくさん みたほうが、あたまが よくなるので だいじょうぶです。','にゅーすは すべて うそなので、みる かちは まったく ありません。'],0,deText("de.3e6c4b6840f1")],
['ほんとうかどうか、まよう じょうほうも おおいですよね。',deText("de.p0.20d8e8c4d3cf"),['ひとつの きじだけで はんだんせず、しんらいできる じょうほうげんを いくつか くらべましょう。','タイトルが おもしろければ、なかみを よまずに しんじて いいです。','ともだちが おくってきた ものなら、かならず せいかくです。'],0,deText("de.0760fb245b78")],
['みない じかんを つくるには、どうすれば いいですか。',deText("de.p0.78bef50c18a5"),['ねる まえは べつの へやに すまほを おくなど、るーるを きめるのが こうかてきです。','がまんする きもちさえ あれば、るーるは いりません。','てれびと すまほを どうじに つけて、はやく おわらせましょう。'],0,deText("de.3e8b83a35781")],
['まずは ばんごはんの あとは みないことに してみます。',deText("de.6e744c198cbd"),['いいですね。かわりに どくしょや さんぽの じかんも たのしめそうです。','それでは たりないので、いちしゅうかん ぜんぶ けして ください。','どうせ むりなので、あきらめて しまいましょう。'],0,deText("de.29d4796aa643")]]],
[deText("de.6fe47403b272"),deText("de.11527f01017f"),[
['きのう かった この せーたーですが、さいずが すこし ちいさかったです。',deText("de.a256ac8c709d"),['れしーとを おもちですか。みしようであれば、さいずを こうかんできます。','きってしまった ものでも、かまいませんよ。','さいずを みなかった おきゃくさまの せきにんです。'],0,deText("de.7170c384c2ec")],
['はい、たぐも ついた ままです。',deText("de.a55a505ae82d"),['ありがとうございます。えるさいずの ざいこを かくにんしてきますね。','たぐが ついているなら、こうかんはできません。','おなじ さいずしか ないですが、もういちまい かいますか。'],0,deText("de.b2dfa73bf82b")],
['もし ざいこが なかったら、どう なりますか。',deText("de.db5c42c71d3d"),['たてんから とりよせるか、ごきぼうなら はらいもどしも かのうです。','その ばあいは、あきらめて もって かえってもらいます。','べつの しょうひんを ふたつ かわないと いけません。'],0,deText("de.a64efc84c2cf")],
['とどくのに なんにちぐらい かかりますか。',deText("de.p0.2066040c1e41"),['みっかから よっかほどで、おみせに とどきます。','だいたい ろっかげつ ぐらい みておいて ください。','あしたの あさ ごじに じたくへ はこびます。'],0,deText("de.af5ba31b02bd")]]],
[deText("de.6fe47403b272"),deText("de.p0.9830789bef6a"),[
['この しょうひんは すこし たかいですが、ながく つかえる と かいてあります。',deText("de.82ddfc5ae1b7"),['やすい ものを なんども かいなおすより、けっきょく おとくに なることも あります。','やすい ものが いちばん すぐれているので、たかい ものは かうべきでは ありません。','ながく つかうと ふるく なるので、まいとし かいかえる ほうがいいです。'],0,deText("de.8c15645b20be")],
['しゅうりが できるかどうかも かくにんしたいです。',deText("de.bca8f93c3508"),['そうですね。ぶひんが こうかんできる ものなら、こわれても あんしんです。','こわれたら すてれば いいので、しゅうりは かんがえなくても だいじょうぶです。','しゅうりは たかいので、こわれた ばあい かならず むだに なります。'],0,deText("de.345a6df565d0")],
['まいばっぐを もってくると、なにか とくてんは ありますか。',deText("de.f9f3e8043933"),['ふくろだいが せつやくでき、ごみも へらす ことが できます。','なにも かわらないので、ふくろを もらった ほうが べんりです。','まいばっぐは つかわない ほうが、おみせが よろこびます。'],0,deText("de.3589a338fbad")],
['では、ひんしつと ほしょうを くらべてから きめることに します。',deText("de.16890daf2752"),['それが いちばん なっとくできる えらびかたですね。','そんなに じかんを かけるのは もったいないですよ。','いちばん めだつ いろの ものを すぐ かいましょう。'],0,deText("de.5e15e78b0753")]]],
[deText("de.6fe47403b272"),deText("de.57276aa3c6e6"),[
['こんどの きんようび、みんなで しょくじを しますが、おみせは きまりましたか。',deText("de.4f740b5de0f6"),['まだ こうほが みっつ あるので、よさんと ばしょで しぼりましょう。','おみせは どこでも いいので、よやくせずに じゅうににんで いきましょう。','いちばん とおい おみせを えらんで、じかんが なくなれば やめます。'],0,deText("de.760dcfa65564")],
['さかなが にがてな ひとも いますよね。',deText("de.b28b687151a6"),['たしかに。やさいや にくの めにゅーも ほうふな おみせが あんしんですね。','その ひとだけ べつの おみせで たべて、あとで あわせましょう。','さかなしか ない おみせに して、みんなに なれてもらいましょう。'],0,deText("de.1bd1d83f8491")],
['よさんは ひとり どのくらいに しますか。',deText("de.ab6e59bba30c"),['のみものも ふくめて、よんせんえん ぜんごなら さんかしやすいと おもいます。','ひとり いちまんえんに すれば、だれでも きがるに こられます。','よさんは きめないで、そのばで いちばん たかい ものを たのみましょう。'],0,deText("de.e8393018f5e4")],
['わかりました。よやくできたら、ちずを つけて みんなに しらせます。',deText("de.2216cb5ba0c7"),['ありがとう。きんようび、たのしみに していますね。','ちずは いらないので、なまえも おしえなくて いいです。','よやくは とりやめて、でんわだけ しておきましょう。'],0,deText("de.8d74e1e17d2f")]]]
);
conversations.push(
[deText("de.2b5b9b1b49df"),deText("de.99105d08c94b"),[
['ていあんいただいた けいやくじょうけんについて、のうきを いちしゅうかん みじかく できますか。',deText("de.3da9d7f81c23"),['せいさんけいかくを ちょうせいすれば かのうですが、ひように ついて さいかくにんが ひつようです。','けいやくの じょうけんは まだ よんでいませんが、たいてい あとで かわるものです。','のうきを ながく すれば、きっと おきゃくさまも まんぞくするでしょう。'],0,deText("de.26606ce12003")],
['ひようの へんこうが あるなら、こんきょと うちわけを しめしてください。',deText("de.71f4a976488e"),['きゅうな ぶひんちょうたつと ざんぎょうひようの ぞうかを ぐたいてきに だいあんとして しめします。','ひようは いったん ざっくり きめて、けいやくの あとで じゆうに 請求します。','りゆうは とくに ありませんが、たかい ほうが あんぜんかと おもいました。'],0,deText("de.6275c7e9aa99")],
['りえきだけでなく、ひんしつほしょうの きじゅんも 維持できますか。',deText("de.eb44dd3883e9"),['はい、せいひんけんさの こうていは けずらず、あんぜんかんりを てっていします。','じかんが たりないので、ひんしつけんさは こんかいだけ しょうりゃくします。','ひんしつが さがっても、あとで しゅうりすれば もんだいありません。'],0,deText("de.5b8b35a735ad")],
['では、ほうりつじょうの せきにんはんいも ぶんしょで めいかくに しておきましょう。',deText("de.b628a7907c9b"),['さんせいです。そうほうの ごかいの ない ように、けいやくしょの ぶんめんを 確認しましょう。','ぶんしょは めんどうなので、こうとうの やくそくだけで すすめる ほうが はやいです。','せきにんの はんいは こまった ときに 相談すれば いいと おもいます。'],0,deText("de.e5b7765299cb")],
['つぎの こうしょうは らいしゅうの かようびに、修正あんを もとに おこないましょう。',deText("de.9f80bf5bbca0"),['りょうかいです。げつようびまでに じょうほうを きょうゆうし、ごういを めざします。','しゅうせいあんは 当日に みれば じゅうぶんなので、まえもって おくりません。','らいしゅうは いそがしいので、けいやくを そのまま 確定してしまいましょう。'],0,deText("de.216abd046b95")]]],
[deText("de.2b5b9b1b49df"),deText("de.p0.8ffe7e86fb02"),[
['よさんと じんざいに かぎりが あるため、すべての かだいを どうじに すすめることは できません。',deText("de.2aa3f73bef8d"),['こうかと きんきゅうせいを くらべて、ゆうせんじゅんいを さだめる べきです。','すべての あんけんを 少しずつ やって、どれも 終わらせない ほうが こうへいです。','まず いちばん おもしろそうな かだいから きがるに はじめましょう。'],0,deText("de.b3d9330ed96a")],
['どの しひょうを つかって ひょうかするのが だとうだと おもいますか。',deText("de.fc740660fadd"),['こきゃくまんぞくどと、ちょうきしゅうえきへの こうけんを じくに はんだんしたいです。','たんとうしゃの けんかいだけで、すうじは いっさい みずに きめるのが いいです。','かかった じかんが ながい ものを、いつも いちばん じゅうように します。'],0,deText("de.f208553b2b44")],
['ちゅうだんする ぎょうむに たいして、しょくばから ふまんが でるかもしれません。',deText("de.f697ec196ca1"),['はい、けっていの こんきょと こんごの よていを とうめいせいを もって せつめいしましょう。','ふまんを きかない ように、しらせずに けいかくを へんこうするのが あんぜんです。','はんたいする ひとには、べつの ぶしょへ うつって もらうしか ありません。'],0,deText("de.ab5bb7938480")],
['だいあんとして、いちぶの ぎょうむを がいぶいたくする ことも 検討できますね。',deText("de.5699399d7c8c"),['ひようたいこうかを しらべた うえで、じょうほうせきにんの めんも かくにんすべきです。','がいぶいたくなら なにも 考えずに、すべてを まかせても もんだいありません。','ひようが どうであっても、しゃないだけで がんばるのが つねに ただしいです。'],0,deText("de.6fe72ca2204a")],
['では、ぶんせきけっかを まとめて、らいしゅうの けいえいかいぎで ていあんします。',deText("de.def0a56dc119"),['ありがとうございます。はつげんしやすい ように、ようてんと りすくも そえてください。','けっかだけで いいので、りすくは わざわざ かかなくても いいでしょう。','かいぎを やめて、めーるいちつうで けっていしてしまいましょう。'],0,deText("de.ca0c72d149eb")]]],
[deText("de.2b5b9b1b49df"),deText("de.99d1b3c19682"),[
['じんこうちのうの かつようが すすむ いっぽうで、こじんじょうほうの ほごが かだいに なっています。',deText("de.e97c51533ceb"),['べんりさを おいかける だけでなく、あんごうつうしんや りようきやくの 整備が ふかけつです。','ぎじゅつが すすむなら、こじんの ひみつは きにしなくても かまいません。','すべての じょうほうを こうかいすれば、あんぜんせいも しぜんに たかまります。'],0,deText("de.685b441282b3")],
['でーたしゅうせきの はんいは、どこまで みとめる べきでしょうか。',deText("de.p0.40df5465326f"),['もくてきに ひつような さいしょうげんに して、ほんにんの どういを えるべきです。','しょうらい つかうかもしれない ので、すべての こうどうを 記録するべきです。','どういは めんどうなので、せつめいなしで じどうてきに あつめるのが はやいです。'],0,deText("de.12eb2933e226")],
['はんだんの とうめいせいを たもつには、なにが もとめられますか。',deText("de.813ffdc6fc81"),['あいてが りかいできる せつめいせきにんと、にんげんによる さいしゅうかくにんです。','けっかが よければ、なぜ そう なったかは だれにも しらされなくて いいです。','すべてを きかいに まかせ、ひとは はんだんに かかわらない ようにします。'],0,deText("de.8f40b252ef95")],
['もんだいが おきた ばあいの たいおうたいせいも ひつようですね。',deText("de.772473600887"),['はい、しすてむしょうがいに そなえた じょうほうかいじと、しんらい回復の 手順が じゅうようです。','もんだいが おきたら、だれにも いわずに こっそり しゅうせいするべきです。','ぎじゅつに せきにんを おわせ、かいしゃは たいおうしないのが ほうりつてきです。'],0,deText("de.396945156624")],
['けっきょく、ぎじゅつと りんりの ばらんすが しゃかいの しんらいを ささえますね。',deText("de.645fbb3a102c"),['まさに そのとおりで、せいさくや せいどせっけいも あわせて みなおす ひつようが あります。','りんりを かんがえすぎると、ぎじゅつかくしんは すべて とまって しまいます。','しんらいは あとから ついてくるので、まずは じゆうに かいはつすれば いいです。'],0,deText("de.b40c7f7749c6")]]],
[deText("de.2b5b9b1b49df"),deText("de.p0.16d68ee9423f"),[
['おんしつこうかがすさくげんの もくひょうを たっせいするには、なにが ゆうせんでしょうか。',deText("de.7cdd502a13af"),['さいせいかのうえねるぎーの きょうきゅうかくだいと、しょうえねたいさくの りょうりつです。','かりょくはつでんを ふやしつづけながら、もくひょうは ひとことで すませることです。','ひとりひとりの どりょくだけで、せいさくや きぎょうの かいかくは ふようです。'],0,deText("de.b380dd2620d2")],
['かんきょうぜいや はいしゅつきせいには、はんたいいけんも ありますよね。',deText("de.de9f9fc3ed30"),['はい、ちゅうしょうきぎょうへの ふたんや、ぶっかへの えいきょうを こうりょすべきです。','はんたいする ひとは かんきょうを むししているので、いけんは きかなくて いいです。','きせいを きびしく すればするほど、けいざいせいちょうも かならず あがります。'],0,deText("de.c5b360a05e29")],
['ふたんを やわらげる ぐたいてきな せいさくは ありますか。',deText("de.ba8bdbeb677a"),['だんかいてきな どうにゅうと、かんきょうぎじゅつへの とうしゆうぐうを くみあわせます。','ぜんぶを 翌日から きんしにして、たいおうできない かいしゃは 閉鎖させます。','ふたんの かわりに、はいしゅつりょうの せいげんを ぜんぶ やめてしまいます。'],0,deText("de.11cd6c47b79c")],
['しゅうへんこくとの きょうりょくが かかせない りゆうは なんでしょうか。',deText("de.f8f3d84126dc"),['きこうへんどうは こっきょうを こえて おこるため、こくさいきょうていが こうかてきだからです。','じこくだけ どりょくすれば、せかいの おんどは じどうてきに さがるからです。','こくさいかいぎは じかんが かかるため、たんきで はんだんする ほうが いいです。'],0,deText("de.ca56375f478a")],
['だつたんそしゃかいへ むけて、ちょうきてきな してんが じゅうようですね。',deText("de.339d301de465"),['そのとおりです。かんきょうと けいざいの じぞくかのうせいを どうじに おいかけるべきです。','たんきの りえきだけを ゆうせんし、しょうらいの ことは 次の せだいに まかせましょう。','もくひょうは どうせ まにあわないので、さくげんを あきらめる ほうが げんじつてきです。'],0,deText("de.267604ef7b89")]]],
[deText("de.2b5b9b1b49df"),deText("de.55284bf3ae5e"),[
['としの じんこうしゅうちゅうに ともない、じゅうたくかかくが じょうしょうしています。',deText("de.487a6504665b"),['こうきょうじゅうたくの せいびや、ちほうの まちづくりと あわせて たいさくすべきです。','かかくが あがることは けいざいに いいので、まったく たいさくはいりません。','としに すむ ひとは たかい やちんを はらえるので、しえんは ふようです。'],0,deText("de.e1605b1c1200")],
['こうがいかや かそちいきの もんだいには どう むきあうべきでしょうか。',deText("de.1baeed408720"),['てつどうもうや こうきょうこうつうの 維持により、ちいきの きのうを つなぐ べきです。','ひとが すくない ちいきは、すべて きょうつうの こうえんに してしまえば いいです。','くうこうだけ たくさん つくれば、じんこうは しぜんに かいふくします。'],0,deText("de.068b6c987fae")],
['たてものの たいしんせいや ぼうさいも わすれられませんね。',deText("de.9ba6a285c18a"),['はい、きじゅんに もとづいた たいしんほきょうと、ほしゅてんけんが ふかけつです。','あたらしい たてものは じしんに つよいので、てんけんは しなくても あんしんです。','ひようが たかいので、ふるい じゅうたくは そのまま のこしておくのが いいです。'],0,deText("de.cb9ea8b5277a")],
['じゅうきょかんきょうを たもつには、じゅうみんの さんかも じゅうようですか。',deText("de.4b3bccaa1b72"),['もちろんです。としけいかくの だんかいから いけんを とりいれると、なっとくかんが たかまります。','せんもんかだけで きめるほうが はやいので、じゅうみんの こえは さまたげです。','いけんが おおすぎると けいかくが すすまないので、はなしあいは やめます。'],0,deText("de.1d8439d4f2a6")],
['けいざいかっせいかと せいかつの しつの りょうりつが かぎに なりますね。',deText("de.1d19c782b8d3"),['はい、ちいきの ぶんかや まちなみほぞんも、としの たいせつな しげんです。','けいざいさえ のびれば、しずかさや みどりは すべて なくして かまいません。','としさいせいは たてものを おおきく することだけが もくてきです。'],0,deText("de.e2ac41a18114")]]],
[deText("de.2b5b9b1b49df"),deText("de.p0.443f2af90203"),[
['こうれいかしゃかいに ともない、いりょうひふたんの ぞうかが 深刻に なっています。',deText("de.967b4954e388"),['よぼういがくの 強化と、いりょうしげんの こうりつてきな はいぶんが ひつようです。','びょうきに なる ひとを へらすより、しんりょうひを ぜんぶ あげる べきです。','いりょうほけんせいどを はいしし、じこふたんだけに すれば 解決します。'],0,deText("de.49eb284a0a47")],
['ちいきいりょうでの じんざいぶそくに、どんな 対策が ありますか。',deText("de.1f88ac82740e"),['えんかくしんりょうの どうにゅうと、いりょうじんざいの はいちかいぜんが こうかてきです。','地方の びょういんを すべて とじて、としの だいびょういんに あつめます。','いりょうじゅうじしゃの ろうどうじかんを さらに のばして たいおうします。'],0,deText("de.79c74c6ce189")],
['かんじゃの けんりと あんぜんを まもる しくみも だいじですね。',deText("de.1fae34c81acc"),['はい、しんりょうほうしんの せつめいと、かんじゃの どういを てっていすべきです。','いしゃが はんだんすれば じゅうぶんなので、かんじゃへの せつめいは 省きます。','ちりょうの せんたくしは ひとつだけに して、まよわない ようにします。'],0,deText("de.1eaa480341cb")],
['いりょうでーたの かつようと ぷらいばしーは どう りょうりつさせますか。',deText("de.335bc4f6df30"),['とくめいかと あんごうかを おこない、アクセスけんげんを きびしく かんりします。','けんきゅうのためなら、だれの なまえが ついていても じゆうに こうかいできます。','あんぜんのため、でーたの 活用は いっさい 禁止すべきです。'],0,deText("de.1ef74cf4c500")],
['しすてむだけでなく、けんこうきょういくの ひろがりも こうかが おおきいですね。',deText("de.dae42457826f"),['そのとおりです。せいかつしゅうかんの みなおしが、ちょうき的な 負担けいげんに つながります。','きょういくは じかんが かかりすぎるので、くすりの かいはつだけで じゅうぶんです。','けんこうは うんに よる ものなので、よぼうには いみが ありません。'],0,deText("de.b87076247e48")]]],
[deText("de.2b5b9b1b49df"),deText("de.0c6d0c8a007d"),[
['しょうしかと こうれいかに より、ろうどうりょくじんこうの げんしょうが つづいています。',deText("de.0a15ba967991"),['じょせいしゅうぎょうや こうれいしゃのかつやくを 支える せいどづくりが いそがれます。','ひとが たりない ばあいは、せいさんを へらす しか ほうほうは ありません。','わかものの ろうどうじかんを にばいに すれば、しぜんに かいけつします。'],0,deText("de.4f00bd2a3d81")],
['ひせいきこようと しょとくさいの かくだいにも けねんが ありますね。',deText("de.139e2ce8a2c1"),['こようきかいの びょうどうと、しょくぎょうくんれんせいどの じゅうじつが もとめられます。','かくさが ひろがっても、きょうそうが つよく なるので もんだいありません。','ひせいきの じんざいは くんれんしなくても いいと かんがえています。'],0,deText("de.f5057fb45aa5")],
['しょくばの たようせいは、きぎょうに とって どんな いみが ありますか。',deText("de.b18fde7cb96c"),['ちがう してんが あつまることで、ぎじゅつかくしんや もんだいかいけつの 力が高まります。','いけんが あわなく なるので、おなじ はいけいの ひとだけで そろえるほうが いいです。','たようせいは こうこくの ためだけで、ぎょうむには かんけいありません。'],0,deText("de.be8718ec0623")],
['ぎょうむこうりつを あげる ために、デジタル化は どう いちづけますか。',deText("de.26d3582d7ac2"),['たんじゅんな じむを じどうかして、ひとが 創造的な ぎょうむに しゅうちゅうする ためです。','すべての しごとを きかいに うつし、しゃいんを へらす ことだけが ねらいです。','でじたるかは むずかしいので、ふるい かみの しかたを まもる ほうが あんぜんです。'],0,deText("de.6761ac2f8e2a")],
['はたらきやすい しょくばかいかくは、ていちゃく率にも つながりますね。',deText("de.0811a637a050"),['はい、こうせいな 評価と しょくぎょうりんりが、ちょうき的な せい長を ささえます。','ていちゃくりつは きゅうりょうだけで きまるので、かんきょうは かんけいありません。','しょくいんが すぐ いれかわった ほうが、あたらしい いけんが いつも でます。'],0,deText("de.fa64fdf31e1d")]]],
[deText("de.2b5b9b1b49df"),deText("de.p0.c737547668a6"),[
['これからの きょういくに もとめられるのは、ちしきの あんきだけではないですね。',deText("de.75f58cb44d88"),['じぶんで 課題を発見し、ろんりてきに かんがえぬく 力も たいせつです。','しけんの てんすうさえ たかければ、せつめいりょくは なくても だいじょうぶです。','きょうかしょを すべて そのまま おぼえるのが、いちばん 効率的です。'],0,deText("de.986d2976e106")],
['だいがくかくさや きょういくきかいの ふびょうどうには どう たいおうしますか。',deText("de.27072a131c10"),['しょうがくきんの かくだいや、オンラインきょうざいの かつようが ゆうこうです。','きょういくは じこせきにんなので、しえんは ぜんぶ やめる べきです。','すべての だいがくを ひとつに とうごうすれば、かくさは きえます。'],0,deText("de.1436926fdd60")],
['しょうがいがくしゅうが じゅうように なっている りゆうは なんでしょうか。',deText("de.p0.4c32a3ae7e96"),['しゃかいや ぎじゅつの へんかが はやく、はたらきはじめてからも まなび直しが ひつようだからです。','がっこうを そつぎょうしたら、もう べんきょうする いみは ほとんど ないからです。','しょうがいがくしゅうは しゅみのためだけで、しごとには やくだちません。'],0,deText("de.fa2c281d2423")],
['がくしゅうしゃしゅたいの じゅぎょうは、評価が むずかしく ないですか。',deText("de.6209704c10d4"),['たしかに てんすうだけでは はかりにくいため、プロセスや はっぴょうを ふくめた 評価が いります。','評価が むずかしいなら、むかしどおり いちにちじゅう 講義する ほうが いいです。','しけんを なくして、出席だけ みて ごうかくに すれば いいでしょう。'],0,deText("de.f21d3a45c2ba")],
['せんせいの ふたんけいげんも、改革を すすめる うえで ふかけつですね。',deText("de.29c94a306e6b"),['はい、じむさぎょうの せいりと きょういくけんきゅうの じかんかくほが たいせつです。','かいかくの しごとは ぜんぶ せんせいの じかんがいに やってもらえば いいです。','ひとを ふやさずに じゅぎょうかずだけ ふやすのが いいです。'],0,deText("de.38690abb2b6b")]]],
[deText("de.2b5b9b1b49df"),deText("de.p0.71c985035776"),[
['しじょうきょうそうが きびしく なり、あたらしい せいちょうせんりゃくが ひつようです。',deText("de.2b60861769a0"),['きぞんの こきゃくきばんを まもりながら、しんきぶんやへの とうしを 段階的に すすめましょう。','りすくを さける ために、すべてを いまの まま いっさい かえずに つづけます。','しじょうちょうさを せずに、すぐ かいがいへ だいきぼに しんしゅつします。'],0,deText("de.59cb4ec34b7c")],
['しんきじぎょうを 評価する きじゅんは なにが いいですか。',deText("de.c9a97635e6a1"),['しじょうきぼ、しゅうえきせい、そして じしゃの つよみとの 適合性を くみあわせます。','いちばん はやっている ぶんやなら、りえきりつは 考えずに しんしゅつします。','しゃちょうの ちょっかんだけで きめるのが、いちばん せいかくです。'],0,deText("de.8a9a57a5b752")],
['ざいむあんていせいを たもちながら、とうしを おこなうには？',deText("de.9bec7514f9dc"),['しきんけいかくを めいかくにし、りすくぶんさんと そんえきぶんきてんの かくにんが じゅうようです。','ざんだかを かくにんせず、かりいれを ふやせるだけ ふやして とうしします。','とうしは すべて あきらめて、げんきんを ぜんぶ ためておく ほうが いいです。'],0,deText("de.f84084e61673")],
['きぎょうていけいや れんけいの かのうせいは どう みますか。',deText("de.d02c56acf919"),['たがいの ぎじゅつや はいそうもうを いかせれば、しじょうしんにゅうが はやくなります。','他社と 協力すると ひみつが もれるので、かならず どくりつだけで すすめるべきです。','ていけいは けいやくの 確認が めんどうなので、メリットは ありません。'],0,deText("de.9e1339a13aaf")],
['では、ちゅうきけいかくの ドラフトを しじょうちょうさけっかと ともに ていしゅつします。',deText("de.700709e0d5e6"),['ありがとうございます。きぎょうりんりと とうめいせいの てんも 盛り込んでください。','ちょうさけっかは 省いて、りえきの 目標すうじだけ 大きく かいてください。','ドラフトは 不要なので、すぐに しんきじぎょうを かいししましょう。'],0,deText("de.6e3baccac885")]]],
[deText("de.2b5b9b1b49df"),deText("de.6d3857474f99"),[
['きゅうな しすてむしょうがいに より、一部で さーびすが ていししています。',deText("de.946dc63abca1"),['まず げんいんの ちょうさと、りようしゃへの じんそくな じょうほうかいじを ゆうせんしましょう。','げんいんが わかるまで、おきゃくさまには なにも いわずに だまっていましょう。','だれが わるいか さがすことが、いちばん さいしょに やるべき ことです。'],0,deText("de.bb3fad40d34f")],
['ふっきゅうまでの じかんは どのくらいと みこまれますか。',deText("de.8a28ec3bb3c3"),['いちじ的な だいたいしゅだんで うごかし、ほんかくふっきゅうの 見通しを にじかんごとに ほうこくします。','だいじょうぶなので、あしたに なれば かってに なおると つたえておきます。','はっきり わからないので、いちねんかかる かも しれないと いいます。'],0,deText("de.082102d5bd22")],
['こきゃくからの といあわせが しゅうちゅうした ときの たいおうは？',deText("de.3638096b26fb"),['よく ある しつもんを こうかいし、そうだんまどぐちの じんいんを いちじ的に ふやします。','でんわの せんを きって、しずかに なるまで まちます。','すべての といあわせに、おなじ みじかい 文面で こたえず に おきます。'],0,deText("de.e3c86fc37f6b")],
['さいはつぼうしの ために、どんな きろくを のこすべきですか。',deText("de.d8951678968a"),['発生から ふっきゅうまでの じけいれつと、けいかくした 改善さくを さいがいきろくに まとめます。','こわい けいけんは はやく わすれる ほうが いいので、きろくは のこしません。','たんとうしゃの せいにして、しくみの 見直しは しません。'],0,deText("de.93fedf0b7317")],
['ふだんからの ひなんくんれんと ほしゅてんけんが、いざという ときに 効きますね。',deText("de.449299db52c7"),['まったく そのとおりで、ききかんりけいかくを ねんに いっかいは みなおすべきです。','もんだいが おきた ことが ないなら、くんれんは じかんの むだです。','けいかくは いちど つくれば、じゅうねんかん かえなくて いいです。'],0,deText("de.ffd1e08a3004")]]],
[deText("de.2b5b9b1b49df"),deText("de.p0.00bcf298ce3c"),[
['この ろんぶんの けつろんは、そのまま しんらいしても いいでしょうか。',deText("de.727dcebbf52f"),['まず ひょうほんすうと ちょうさしゅほうを 確認し、再現性があるか みるべきです。','タイトルが 魅力的であれば、なかみの ぶんせきは 読まなくても いいです。','有名な ひとが かいた ものなら、ぎもんを もつ 必要は ありません。'],0,deText("de.9b0f9fbac1ad")],
['そうかんかんけいと いんがかんけいが こんどうされている てんが きになります。',deText("de.1aa2da789ef0"),['するどい してきですね。ほかに えいきょうする かんきょうへんすうも 検証すべきです。','ふたつが 同時に うごくなら、かならず ひとつが げんいんです。','ことばの ちがいは たいしたことが ないので、そのまま 結論にして いいです。'],0,deText("de.af1d2c8654e0")],
['しゅうしろんぶんや さんこうぶんけんとの ひかくは おこないましたか。',deText("de.6d238c2fff58"),['はい、ぶんけんちょうさを かさねて、むじゅんする けっかも 確認しました。','じぶんの 仮説に あう けっかだけ えらんで、ほかは みませんでした。','さんこうぶんけんは ふるいので、ぜんぶ はずして いいと おもいます。'],0,deText("de.a0a7643006fe")],
['すうちかいせきで ゆういさが でた 場合も、じっしつ的な いみは べつですよね。',deText("de.3d55e50d14a5"),['そのとおりです。とうけいてきな すうじだけでなく、げんばでの ゆうようせいも はんだんします。','ゆういささえ あれば、どんな ちいさな 差でも おおきな せいかです。','すうじが むずかしい ときは、かんじょうてきな いんしょうで きめます。'],0,deText("de.e915fcc4eda8")],
['では、ひかくけんしょうを ふくめた うえで、さいしゅうけっかを ほうこくしましょう。',deText("de.1c54c7f84a25"),['はい、げんかいてんも しょうじきに しるせば、ろんりてきな せっとく力が たかまります。','げんかいてんを かくと 弱く みえるので、いい ところだけ かきます。','けんしょうは あとまわしにして、すぐ げんこうを しゅっぱんしましょう。'],0,deText("de.08647317f3d4")]]],
[deText("de.2b5b9b1b49df"),deText("de.p0.629b71d4a0f7"),[
['でんりょくしょうひが ぞうかする なか、あんていした きょうきゅうを どう たもちますか。',deText("de.ac1c2985fcb5"),['はつでんせつびの たようかと、ちくでんしすてむの 導入を くみあわせる べきです。','せきたんしげんだけに たよれば、しょうらいも ずっと あんしんです。','でんりょくふそくに なったら、こうじょうと いえを ぜんぶ とめるしか ありません。'],0,deText("de.72eadccbe392")],
['たいようこうはつでんや ふうりょくはつでんには、てんこうの 影響が ありますね。',deText("de.0ab254b36e2c"),['そのため、そうでんせんの 整備と、ねつこうりつの いい じゅようちょうせいが ふかけつです。','てんきに 左右される ため、さいせいかのうえねるぎーは すべて やめるべきです。','はつでんりょうは いつも おなじなので、かぜや たいようは かんけいありません。'],0,deText("de.3bf1bfb99455")],
['でんりょくじゆうかは、りようしゃに どんな えいきょうを あたえましたか。',deText("de.p0.e41e8e7ff356"),['せんたくしが ふえた いっぽうで、かかくへんどうや せいさくの かだいの 理解も いります。','だれでも むりょうで でんきが つかえる ように なりました。','えらぶ かいしゃが ひとつに なって、かかくも あがりませんでした。'],0,deText("de.d6e90005df34")],
['げんゆゆにゅうへの いぞんを へらす いみも おおきいですね。',deText("de.a1675e701517"),['はい、あんぜんほしょうの かんてんからも、こくないしげんの かつようが じゅうようです。','ゆにゅうした ほうが いつでも やすいので、いぞんして いても もんだいありません。','しげんは 無限に あるので、きに する 必要は ありません。'],0,deText("de.f8fe598e6225")],
['かんきょうふかと 経済性の ばらんすを、こうへいに はんだんしたいですね。',deText("de.9be89d48ee2f"),['はい、とうめいせいの ある でーたを もとに、こくみん的な たいわを すすめましょう。','どちらか かたほうだけ えらべば、議論は いりません。','コストだけ 下がれば、かんきょうへの えいきょうは むしして いいです。'],0,deText("de.cd249d161109")]]],
[deText("de.2b5b9b1b49df"),deText("de.51b140fed38b"),[
['でんとうぶんかや むけいぶんかざいを、つぎの せだいに どう つたえていきますか。',deText("de.c7efb4e6de92"),['ぶんかしせつでの てんじだけでなく、たいけんや きょういくとの れんけいが じゅうようです。','むかしの ものは ふるいので、しぜんに なくなっても かまいません。','しゃしんだけ のこせば、じっさいの けいしょうは ふようです。'],0,deText("de.2c9c3b126869")],
['こうてきしえんを おこなう ばあい、ひょうげんの じゆうは どう まもるべきですか。',deText("de.2ebf28bf6728"),['せいじてきな ちゅうりつせいをつらぬき、しゅさいしゃが いない 審査を こころがけます。','しえんする 側の 好みに あわない さくひんは、すべて 禁止すべきです。','ぶんかには じゆうが ありすぎるので、政府が 内容を 全部 きめます。'],0,deText("de.2f36c1215ce4")],
['ちいきぶんかと かんこうを むすびつける とりくみは どう みますか。',deText("de.3df03ce55654"),['しゅうえきが ほぜんひに つながる いっぽうで、過度の こんざつへの たいさくも いります。','かんこうきゃくは くるだけで いいので、ちいきの せいかつは かんがえなくて いいです。','でんとうを かんこうようだけに 単純化して、ほんらいの いみは けしましょう。'],0,deText("de.d35ddb793e35")],
['どくしゃそうや 若い せだいの 関心を たかめる くふうは？',deText("de.8c2660b67307"),['でじたる化や ほんやくを すすめて、こくさい的な こうりゅうを ひろげます。','あたらしい ばいたいを さけて、かみの ほんだけを ずっと まもります。','興味がない ひとは しかたがないので、せんでんは ぜんぶ やめます。'],0,deText("de.92ec6f07334a")],
['ぶんかてきかちを ながい めであたためる しせいが もとめられますね。',deText("de.a36cd9a71488"),['はい、たんき的な 利益だけでなく、しゃかいの ゆたかさとして 評価すべきです。','すぐ おかねに ならない ぶんかは、とうしする かちが ありません。','げいじゅつは しゅみの せかいなので、しゃかいとは かんけいありません。'],0,deText("de.998c93865e43")]]],
[deText("de.2b5b9b1b49df"),deText("de.e0a6938f4938"),[
['いんたーねっとつうはんの ぞうかに つれて、けいやくトラブルも ふえています。',deText("de.e24152d372cf"),['ひょうじの めいかくかと、しょうひしゃしえんの まどぐちきょうかが ひつようです。','かう がわが すべて わるいので、きせいする ひつようは ありません。','きまりを 読まない ひとの ために、かいしゃが たいおうする 必要は ありません。'],0,deText("de.14cdf7a2ef2a")],
['かがくや せいぞうぶつせきにんの せつめいは、どのくらい ぐたいてきであるべきですか。',deText("de.87abdf84d9a1"),['てすうりょうや かいしゅうほうほうまで、だれにでも わかる 言葉で 示すべきです。','ちいさい もじで かいて おけば、せきにんは すべて まぬがれます。','ひつような ときだけ でんわで こたえ、うぇぶには のせなくても いいです。'],0,deText("de.f2aaaae4fadf")],
['こじんにんしょうや けいやくかくにんの しょりも だいじですね。',deText("de.a96b09d83539"),['はい、でんしけいやくでも どういの 記録と 取り消し手順を 整えるべきです。','ぱすわーどさえ いらなければ、てつづきが はやくて いちばんです。','いんたーねっとでは けいやくが 有効に ならない ため、かくにんは ふようです。'],0,deText("de.b56eeb170cd7")],
['きぎょうがわに とって、ほごせいさくを まもる いみは なんでしょうか。',deText("de.6c30b501ec11"),['こきゃくしんらいの けいせいと、ぶらんどかちの 向上に ちょくせつ つながります。','コストが かさむだけなので、ほうりつの ぎりぎりで やっていくべきです。','こきゃくは やすければ なんでも かうため、しんらいは あまり じゅうようではないです。'],0,deText("de.c46859c14a1a")],
['こうへいな しじょうを まもる ことが、ちょうき的な 成長の どだいですね。',deText("de.2a6244a718e6"),['まさに そのとおりで、せいどの 見直しと じょうほうこうかいが かぎになります。','じゆうに やれば よくなり、しじょうの ルールは ない ほうが いいです。','しょうひしゃと きぎょうは いつも 対立する ものなので、協力は できません。'],0,deText("de.ef387d21d2fd")]]],
[deText("de.2b5b9b1b49df"),deText("de.eef6a4d8b567"),[
['じょうほうが あふれる じだいに、市民に もとめられる 力とは なんでしょうか。',deText("de.aa4c075d0479"),['こんきょと しょうこを 確認し、しゅかんてきな 意見と じじつを わけて 考える 力です。','おおく シェアされている じょうほうほど ただしいと はんだんする 力です。','めんどうな はなしは さけて、みじかい どうがだけ みる 力です。'],0,deText("de.6ef0e6d790b4")],
['うわさや ごかいが 拡散しやすい りゆうは なんでしょうか。',deText("de.ddba57b42f3e"),['かんじょうてきな はんのうを さそう 表現や、アルゴリズムの えいきょうが あります。','ひとが いつも ろんりてきに かんがえすぎる からです。','でーたを よく よむ ひとが おおすぎる からです。'],0,deText("de.a8a32a26fa1f")],
['ほうどうきかんの やくわりは どのように かわって きましたか。',deText("de.ed9c251cce22"),['はやさ だけでなく、さいかくにんの てっていと せいじの とうめいせいへの 貢献が もとめられます。','しゅざいを やめて、えすえぬえすの とうこうを そのまま 流せば じゅうぶんです。','すべての きじを いちにちで 消す ように なりました。'],0,deText("de.a85664e8c649")],
['がっこうで おこなう きょういくでは、なにを おしえるべきですか。',deText("de.ce2bb46c74de"),['いんようの ルールや、ちてきざいさんほご、そして 情報源の ひかく方法です。','てきとうな きじを そのまま 写して はっぴょうする やりかたです。','いんたーねっとは すべて きけんなので、いっさい つかわない 方法です。'],0,deText("de.c71320ba5e94")],
['ぎろんを ふかめる ために、あいての たちばへの きょうかんも だいじですね。',deText("de.f918623f4796"),['はい、ひはんだけでなく、たいわを 通じて 相互理解を めざすべきです。','あいての いけんは すべて ひていして、じぶんの しゅちょうだけ おしとおします。','ちがう 考えの ひととは、はなしあわない ほうが あんぜんです。'],0,deText("de.14bcc9f2333a")]]],
[deText("de.2b5b9b1b49df"),deText("de.p0.949849689a2b"),[
['大量しょうひの しくみから、じゅんかんがたけいざいへ うつるには なにが 必要ですか。',deText("de.e1ab00e7843e"),['せいひんの せっけいだんかいから、しゅうりしやすさや りさいくるりつを 組み込む ことです。','できた ごみを ぜんぶ 海に はこべば、もんだいは 解決します。','うりあげを ふやすため、わざと こわれやすく つくる ことです。'],0,deText("de.24f8cecbd716")],
['しげんせいさんせいを たかめる ぐたいてきな とりくみは ありますか。',deText("de.b3f426055a97"),['さんぎょうはいきぶつの さいりようや、しげんの シェアリングが こうかてきです。','ざいりょうを おおめに かって、あまった ものは ぜんぶ すてることです。','りさいくるは 費用がかかるので、あたらしい しげんだけ ほりつづけます。'],0,deText("de.51de8e22cb17")],
['きぎょうが かんきょうかいけいを おこなう いみは なんでしょうか。',deText("de.9f12ec88ea48"),['かんきょうふかの ていげん状況を すうちで 把握し、とうし家への せつめいに いかせます。','ほうこくしょを あつく 見せるためだけの、けいしき的な 作業です。','りえきを かくすために つかう ひみつの しりょうです。'],0,deText("de.8d65b58d8477")],
['しょうひしゃの こうどうへんようも だいじですよね。',deText("de.5fc347b055c6"),['はい、ながく つかう しゅうかんや、りぺあサービスの 選択が しじょうを うごかします。','ひとりひとりの せんたくは 影響が ないため、きに しなくて いいです。','あたらしい しょうひんを まいつき かいなおすのが、けいざいには いちばんです。'],0,deText("de.c87fe8e03e82")],
['せいふと きぎょう、しみんが 連携して はじめて けっかが でますね。',deText("de.239e9430d662"),['はい、きせいと 技術革新、そして せいかつの くふうを あわせて すすめましょう。','だれか ひとりの せきにんに してしまえば、ほかは 休んで いいです。','かんきょうの ことは むずかしいので、せつめいなしで きめましょう。'],0,deText("de.866fc193dac5")]]],
[deText("de.2b5b9b1b49df"),deText("de.p0.45651910e664"),[
['こくさいもんだいの かいけつには、たこくかんの たいわが 不可欠ですね。',deText("de.73170469f980"),['はい、文化てきりかいを ふかめ、きょうつうもくひょうに むけて こうしょうする ひつようが あります。','じこくの りえきだけ おしとおせば、こくさいきょうりょくは しぜんに すすみます。','がいこうかんけいは じかんが かかるため、じょうやくは すべて 破棄すべきです。'],0,deText("de.8c437db9d22d")],
['ぼうえききょうていを むすぶ ときの 課題は なんでしょうか。',deText("de.b38fae2210dd"),['かんぜいの ていげんと、こくないのうぎょうや ろうどう者の ほごの ばらんすです。','すべての もの を むぜいで ゆにゅうすれば、だれにも ふまんは でません。','あいての くにの じじょうは しる 必要が ありません。'],0,deText("de.2bb4e20424db")],
['じんどうしえんや かいはつえんじょで きをつける てんは？',deText("de.27fb36bb3500"),['げんちの ニーズに おうじて、じりつを ささえる しくみづくりを 目指します。','あいての いけんを きかずに、余った ぶっしを おくりつづけます。','いちじきだけ おかねを だして、そのごの 確認は しません。'],0,deText("de.011905132907")],
['こくさいきかんの とうめいせいや 改革も ぎろんされていますね。',deText("de.6ea18fb4a38a"),['はい、せかいきぼの 課題に たいおうするため、せいどせっけいの みなおしが いります。','こくさいきかんは かえられない ため、議論しても いみが ありません。','ひょうけつを なくして、ひとつの くにだけで 決定するべきです。'],0,deText("de.a02f8a3c0bfe")],
['へいわいじかつどうを つづけるうえで、いちばん たいせつな しせいは？',deText("de.29f85cba2b65"),['ちいきの ひとびととの しんらいけいせいと、こくさいほうの そんちょうです。','たいわを しないで、つよい ことばだけで 抑える ことです。','きんちょうが たかまったら、すぐに ぜんいんが はなれて かえることです。'],0,deText("de.f6aa9e49b947")]]],
[deText("de.2b5b9b1b49df"),deText("de.87be9905d352"),[
['えいぎょうぶと かいはつぶの あいだで、のうきの 認識が くいちがっています。',deText("de.c01c833b403b"),['まず りょうほうの しゅちょうを せいりし、きょうつうの もくひょうを さいかくにんしましょう。','かいはつぶが おそい せいにして、えいぎょうぶの いけんだけ 採用します。','だれが わるいか みんなの前で 厳しく せめる べきです。'],0,deText("de.c6a65a9b3ddf")],
['ぎょうむの たいりつが かんじょうてきに なった ときは、どう しますか。',deText("de.ac317e241ba5"),['いったん れいせいに なる じかんを おき、じじつと でーたに もとづいて はなしあいます。','もっと こえを おおきく して、どちらが 正しいか 競争させます。','きまずい ので、そのもんだいは みなかった ことに します。'],0,deText("de.7c78d723494d")],
['げんばからの ていあんを とりいれる しくみは ありますか。',deText("de.bea01beb10dc"),['はい、ていれいの きょうぎの ばを つくり、ていあんの 採否りゆうも 共有します。','うえから きめた ことに たいして、げんばから いけんを だすのは 禁止です。','ていあんは あつめるだけで、へんじは する必要は ありません。'],0,deText("de.4b9398395cce")],
['さい発を ふせぐには、けいやくや ぎょうむの 境界を どう すべきですか。',deText("de.877a1ea5af34"),['せきにんしゃと しめきりを ぶんしょで めいかくに し、しんちょくを かくにんしあいます。','すべてを あいまいにしておけば、だれかが きづいた ときに やります。','じかんの かかる 確認は 省き、そのばしのぎで たいおうします。'],0,deText("de.674d573311cb")],
['たいりつを 建設的な 改善へ かえることが、りーだーの やくわりですね。',deText("de.ddbf87390543"),['はい、おたがいの しんらいを そこなわずに、ごういけいせいを めざす ことが たいせつです。','たいりつが ゼロに なるまで、あたらしい ことは しない ほうが いいです。','いつも おなじ ほうが はんだんすれば、議論は いりません。'],0,deText("de.734c6b4fd9ae")]]],
[deText("de.2b5b9b1b49df"),deText("de.p0.64ee16da158d"),[
['わかものの じゅうたくふたんが おもく、せいかつの 安定に えいきょうしています。',deText("de.d60381ab54ca"),['ちんたいじゅうたくの ほじょや、こうきょうじゅうたくの きょうきゅうかくだいが 議論されています。','わかものは しょとくが ひくいので、いなかへ ひっこすしか ありません。','やちんが あがるほど せいかつも ゆたかに なると かんがえます。'],0,deText("de.141c80c22780")],
['とちりようの きせいを ゆるめる ことには、どんな りすくが ありますか。',deText("de.a185c8b41329"),['としこうつうの こんざつや、じゅうきょかんきょうの 悪化が おきる おそれが あります。','きせいを なくせば、みどりも じどうてきに ふえて いきます。','とちかかくは いつも 一定なので、えいきょうは ありません。'],0,deText("de.0bf645a3b29f")],
['あきやの かつようは、ちいきかっせいかにも やくだちますか。',deText("de.be65cdce6873"),['はい、かいしゅうして こうきょうしせつや 移住者むけの じゅうたくに する じれいが あります。','あきやは すべて 危険なので、そのまま ほうちしておくのが いいです。','ふるい たてものに かちはないため、こわす ほかに みちは ありません。'],0,deText("de.c64521bb21d9")],
['じゅうたくの こうりつ的な いじには、どんな しえんが ありますか。',deText("de.a34b8daa1ac2"),['だんねつざいや 省えねたいさくの かいしゅうに たいする ほじょせいどが ゆうこうです。','かいしゅうは むだづかいなので、こわれた まま すみ続けるべきです。','電気代は 変わらない ため、だんねつに いみは ありません。'],0,deText("de.95d29144f3fd")],
['じゅうたくは 市場の しょうひんであると 同時に、せいかつの きばんですよね。',deText("de.b00d9d267beb"),['まさに そうです。けいざいの こうりつと、しゃかいてきほうせつの りょうてんから 考えましょう。','もうかるか どうかだけで はんだんし、せいかつの 安定は むしします。','せいかつの ことだけ 考えて、ざいむけいかくは わすれて いいです。'],0,deText("de.p0.e29c22d6cce1")]]],
[deText("de.2b5b9b1b49df"),deText("de.a482ad58dd5a"),[
['ぎょうせいの てつづきが まだ 紙や はんこに たよっていて、じかんが かかります。',deText("de.fc101d242243"),['おんらいんしんせいと でんししょうめいの 整備により、こじんの ふたんを へらせます。','かみの しょるいを さらに ふやせば、あんぜんせいが たかまります。','でじたるかは むずかしいので、いっさい 変える 必要は ありません。'],0,deText("de.e4a127f5c59c")],
['こうれいしゃなど、でじたるに なれていない ひとへの はいりょは？',deText("de.c436524386ae"),['まどぐちたいおうも 残しつつ、やさしい あんないと しえんを じゅうじつさせます。','なれていない ひとは しかたないので、てつづきを あきらめてもらいます。','すべての ひとに、きょうじゅうに あぷりの つかいかたを 強制します。'],0,deText("de.ff4abaa84ff0")],
['しすてむを とうごうする 際の さいだいの 課題は なんでしょうか。',deText("de.c5d2dc1621e8"),['きょうつうきばんの せっていと、じょうほうせきにんや あんぜんかんりの てってい です。','でーたを ぜんぶ ひとつの ふぁいるに いれるだけで 完了します。','そうさせいは あとまわしにし、見た目だけ あたらしく します。'],0,deText("de.2d6bb563697a")],
['ちほうざいせいの ふたんを へらす くふうは ありますか。',deText("de.6fa46a0c6997"),['ふくすうの しちょうそんで きょうどうの しくみを 運営すれば、こすとを 抑えられます。','すべての まちが べつべつに だいきぼな しすてむを つくるべきです。','ひようを けずるため、あんぜんたいさくを すべて 省略します。'],0,deText("de.p0.8f1d2ae530ea")],
['べんりさだけでなく、こうきょうせいへの しんらいが せいこうの かぎですね。',deText("de.7fe66fdc2f68"),['はい、ぎょうせいかいかくの 目的と こうかを わかりやすく 説明すべきです。','かいはつさえ 終われば、じゅうみんへの せつめいは 不要です。','てつづきは いつも むずかしくしておく ほうが、せいどが まもられます。'],0,deText("de.4c31d570a1d9")]]],
[deText("de.2b5b9b1b49df"),deText("de.f1dff41ab089"),[
['いでんしそうさや さいせいりょうほうの しんぽは、おおいなる きぼうを もたらしています。',deText("de.6bb2691aeb3b"),['いっぽうで、せいめいりんりや ちょうき的な あんぜんせいの ぎろんも 不可欠です。','ぎじゅつが できるなら、りんりの もんだいは かんがえなくて いいです。','あたらしい ちりょうは すべて きけんなので、けんきゅうを 全面きんしにします。'],0,deText("de.ed0a53d16e27")],
['どうぶつじっけんの ありかたは、どう かわって きていますか。',deText("de.475321fc1a28"),['どうぶつふくしの 観点から、さいしょうげんに 抑え、だいたいほうほうの かいはつを 進めています。','けっかを はやく えるため、ひつようのない じっけんも 増やす べきです。','りんりてきな 配慮は いっさい なく、じゆうに おこなえます。'],0,deText("de.69084f97a281")],
['いでんしじょうほうの とりあつかいで、とくに 気をつける てんは？',deText("de.36c029229ba1"),['さべつや ふせいな りようを ふせぐため、きびしい ほごきじゅんと どういが 必要です。','びょうきを 予防するため、だれでも じゆうに しらべられる べきです。','かぞくの じょうほうでも、せつめいなしで かいしゃへ ていきょうできます。'],0,deText("de.e0757b77c6b7")],
['かがくしゃの けんきゅうりんりを まもるには、なにが じゅうようですか。',deText("de.4e53b1f12c99"),['どくりつした 審査の しくみと、こうへいな じょうほうかいじが もとめられます。','けんきゅうしゃの 良心だけに まかせ、チェックは いっさい しません。','けっかが わるければ、すうじを 修正して はっぴょうします。'],0,deText("de.c943606e3798")],
['しゃかい全体で 納得の いく さいせんを 探りつづけることが たいせつですね。',deText("de.98f2d1d0705f"),['はい、かがくの せつめいと しみんの たいわを くりかえす ことが じゅうようです。','せんもんかだけで 秘密裏に 決定するほうが あんぜんです。','しゃかいの いけんは いつも 変わるため、議論する いみが ありません。'],0,deText("de.2face224ea35")]]],
[deText("de.2b5b9b1b49df"),deText("de.010676b29c7b"),[
['としこうつうの じゅうたいと はいしゅつりょうを へらすには、なにが こうかてきですか。',deText("de.708197f9d56a"),['こうきょうこうつうの 利便性を たかめ、じてんしゃや とほとの 連携を つよめる ことです。','どうろを せまく せずに、くるまの かずだけ もっと ふやす ことです。','でんしゃの うんちんを さげては いけないので、かかくを あげつづけます。'],0,deText("de.be98ea4a9ef9")],
['いどうせいの かくほは、こうれいしゃや しょうがいしゃにも じゅうようですよね。',deText("de.747222a958ab"),['はい、段差の 解消や わかりやすい 案内により、だれでも あんしんして うごけます。','いどうできない ひとは、ずっと いえに いる ほうが あんぜんです。','えきの せつびかいぜんは 費用が たかいので、さきおくりにします。'],0,deText("de.ff66b8ff93d1")],
['こうつうじゅようの よそくに、でーたぶんせきは どう やくだちますか。',deText("de.5eda31ecba4e"),['じかんたいごとの こんざつを はあくし、うんこうけいかくを 最適化できます。','でーたを つかうと、ばすの じこくひょうを つくる 必要が なくなります。','かこの けいこうは いつも かわらないため、分析は いりません。'],0,deText("de.5c71d2488643")],
['ちほうの てつどうもうを どう 維持するかも おおきな もんだいです。',deText("de.0a48b5422371"),['りようりつだけでなく、まちの きそ的な いどうしゅだんとして 評価すべきです。','あかじの ろせんは すべて すぐに はいしすれば、もんだいは 解決します。','りようしゃが いなくても、たいさくなしで はしりつづける だけです。'],0,deText("de.c6f487f6dc9d")],
['あんぜんと かんきょう、こすとを 総合的に みた けいかくが 必要ですね。',deText("de.065a30f08b88"),['そのとおりです。ながい じかんじくで 地域の すがたを えがくことが たいせつです。','どれか ひとつの 要因だけで きめれば、計画は かんたんです。','しゅだんは どうでも いいので、はやく こうじを はじめましょう。'],0,deText("de.d3dbe1212c73")]]],
[deText("de.2b5b9b1b49df"),deText("de.bdea6f77173e"),[
['この だいきぼ ぷろじぇくとの よさんは、ちゅうき的に 見ても 妥当でしょうか。',deText("de.b4389c881461"),['そうしゅうにゅうと 運用ひよう、さらに 予備ひを ふくめて しんちょうに 確認すべきです。','さいしょの としの 費用だけ 足りていれば、あとの ことは きにしません。','よさんは いつも ふえるものなので、あらかじめ 計算しなくても いいです。'],0,deText("de.7aeaed9e9f20")],
['きんりへんどうや ぶっかの じょうしょうは、どのくらい 見込んでいますか。',deText("de.77c3d4c44d67"),['ふくすうの しなりおを よういし、しゅうしへの えいきょうを シミュレーションしています。','いまの きんりは ずっと かわらない と 前提して います。','わるい しなりおは 不安に なるので、あえて つくって いません。'],0,deText("de.0e329b4efae4")],
['しきんちょうたつの ほうほうには、どんな せんたくしが ありますか。',deText("de.846c69fac561"),['じこしほん、かりいれ、こうきょうの ほじょきんを くみあわせて 最適化します。','いちばん りそくの たかい かりいれだけで、すべて 調達します。','しきんが なくても、きせいで あつめる ことは いつでも できます。'],0,deText("de.7a75345331ae")],
['とうしかいしゅうの 見込みが おくれた 場合の たいおうは？',deText("de.fa5892e81fab"),['段階ごとに けいえいしひょうを 確認し、ひつようなら けいかくを 縮小・修正します。','おくれても おなじ けいかくを むりに つづけ、そんしつを ひろげます。','てったいするのは はずかしいので、さいごまで かくしとおします。'],0,deText("de.9c0f596bea7f")],
['ざいむの とうめいせいが、とうし家との しんらいを まもりますね。',deText("de.a1acfd0bb801"),['はい、せいかくな けっさんほうこくと、りすくの かいじを てっていしましょう。','いい すうじだけ 公開し、わるい こうもくは けして しまいます。','ほうこくは ねんに いちどではなく、ぷろじぇくとの 終了後だけで いいです。'],0,deText("de.2d7ce3e3e4b2")]]],
[deText("de.2b5b9b1b49df"),deText("de.3c97b67232b4"),[
['ほんじつの はっぴょうでは、けんきゅうの 独創性を どこに おきましたか。',deText("de.0149ed580bc0"),['かこの けんきゅうで ぬけていた ちょうきの かんさつでーたを、ぶんせきした てんです。','かこの ろんぶんを そのまま まとめ直した ところが 強みです。','だれも 読まない むずかしい ことばを おおく つかった てんです。'],0,deText("de.f2f08a00f273")],
['ちょうさたいしょうの せんたくに かたよりは ありませんでしたか。',deText("de.306f4d1bcad5"),['ちいきと ねんれいの ばらつきを 意識しましたが、一部で じょうけんの 限界が あります。','まったく 限界は なく、せかいじゅうに そのまま 当てはまります。','あつめやすい ひとだけ えらびましたが、とくにもんだいは ないです。'],0,deText("de.b776b3a82cb8")],
['かせつに あわなかった けっかは、どう とりあつかいましたか。',deText("de.a1c7882f5b07"),['かくさずに 比較し、べつの よういんが はたらいた 可能性を 考察しました。','けっかが わるかった ため、でーたから はずしてしまいました。','かせつの ほうが ただしいので、けっかの せつめいは 省きました。'],0,deText("de.e72e64a79387")],
['こんごの けんきゅうかだいとしては、なにを 考えていますか。',deText("de.22b00f3e1d22"),['ほかの ぶんやとの きょうどうけんきゅうを 通じ、モデルの 精度を 高めたいです。','もう かんぺきなので、これから しらべる ことは ありません。','けっかを いったん 忘れて、まったく べつの てーまに かえます。'],0,deText("de.3f2fa0fc4db3")],
['きちょうな ごしつもん、ありがとうございました。ひきつづき 検証を 進めます。',deText("de.53cd5d3b108e"),['しつもんの 要点を めもして、ろんぶんの 修正に いかしていきます。','しつもんは おぼえられない ため、このまま ていしゅつします。','ごしつもんは けんきゅうと かんけいないので、おわります。'],0,deText("de.8cc187f55f1d")]]]
);
let conversation=null,dialogFilter='',dialogQuery='';
function renderDialogues(){if(dialogFilter&&!isLevelEnabled(dialogFilter))dialogFilter='';const doneMap=state.dialogDone||{},enabledC=conversations.map((c,i)=>({c,i})).filter(({c})=>isLevelEnabled(c[0])),doneCount=enabledC.filter(({i})=>doneMap[i]).length,filters=[['',tr("ui.2ba206ff3be0")],...[['A1','A1'],['A2','A2'],[deText("de.6fe47403b272"),'B1'],[deText("de.2b5b9b1b49df"),'B2']].filter(([v])=>isLevelEnabled(v))];view.innerHTML=`${subBackBtn('practice')}<section class="card"><h2>${tr("ui.374bc34ed9e9")}</h2><p class="muted">${enabledC.length} ${tr("ui.8a702bda3184")} · ${doneCount}/${enabledC.length} ${tr("ui.751d26c1bae1")}</p><div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0">${filters.map(([val,label])=>`<button class="btn ${val===dialogFilter?'':'secondary'}" style="padding:8px 12px;min-height:44px" data-dialog-filter="${val}" aria-pressed="${val===dialogFilter}">${label}</button>`).join('')}</div><input id="dialogSearch" class="cat-search" type="search" value="${esc(dialogQuery)}" placeholder="${tr("ui.4abe64ff0424")}" style="margin-bottom:10px"><div id="dialogListGrid" class="grid"></div></section>`;const drawDialogs=()=>{const grid=$('#dialogListGrid');if(!grid)return;const dq=dialogQuery.trim().toLowerCase(),list=enabledC.filter(({c,i})=>{const de=dialogueEn(i);return(!dialogFilter||c[0]===dialogFilter)&&(!dq||(c[1]+' '+(de?de[0]:'')).toLowerCase().includes(dq))});grid.innerHTML=list.map(({c,i})=>{const de=dialogueEn(i);return `<button class="lesson" data-conversation="${i}"><b>${doneMap[i]?'✅':'💬'} ${esc(de?de[0]:c[1])}</b><small>${esc(levelLabel(c[0]))} · ${c[2].length} ${tr("ui.c96812940a81")}</small></button>`}).join('')||`<p class="empty">${tr("ui.97d5f9bb6a7e")}</p>`;grid.querySelectorAll('[data-conversation]').forEach(b=>b.onclick=()=>{conversation={index:Number(b.dataset.conversation),pos:0,score:0,selected:null};renderConversation()})};drawDialogs();const ds=$('#dialogSearch');if(ds)ds.oninput=e=>{dialogQuery=e.target.value;drawDialogs()};view.querySelectorAll('[data-dialog-filter]').forEach(b=>b.onclick=()=>{dialogFilter=b.dataset.dialogFilter;renderDialogues()})}
function renderConversation(){const c=conversation;if(!c)return;const data=conversations[c.index],de=dialogueEn(c.index),dTitle=de?de[0]:data[1],total=data[2].length;if(c.pos>=total){const done=c.score===total;if(done){state.dialogDone=state.dialogDone||{};if(!state.dialogDone[c.index]){state.dialogDone[c.index]=true;state.xp+=30;recordActivity('dialogues',1,30)}streak();save()}view.innerHTML=`<section class="card hero" style="text-align:center"><h2>${done?tr("ui.b0c2f4a23107"):tr("ui.ba409ca2041e")}</h2><p>${c.score}/${total} ${tr("ui.ab419befd5a9")}</p><button id="dialogRetry" class="btn wide">${tr("ui.6aacbaf0c781")}</button><button id="dialogBack" class="btn secondary wide" style="margin-top:10px">${tr("ui.43090cacd385")}</button></section>`;$('#dialogRetry').onclick=()=>{stopKaraoke();c.pos=0;c.score=0;c.selected=null;c.order=null;renderConversation()};$('#dialogBack').onclick=()=>{stopKaraoke();conversation=null;renderDialogues()};return}
const step=data[2][c.pos],deStep=de&&de[1]&&de[1][c.pos]?de[1][c.pos]:null,options=step[2].map((x,i)=>({text:x,correct:i===step[3]}));if(!c.order)c.order=rand(options);view.innerHTML=`<section class="card"><span class="pill">${esc(levelLabel(data[0]))} · ${esc(dTitle)} · ${c.pos+1}/${total}</span>${progress(c.pos,total)}<div class="feedback"><b>🧑 ${esc(step[0])}</b><br><small>${esc(deStep?deStep[0]:step[1])}</small></div>${kanjiHelp(step[0],data[0])}<div class="row" style="gap:8px"><button id="dialogSpeak" class="btn secondary" style="flex:1">${tr("ui.6d430fd0161d")}</button><button id="dialogSlow" class="btn secondary">${tr("ui.b9b15b58c5ea")}</button>${mineBtnHtml(step[0],deStep?deStep[0]:step[1],'')}</div>${karaokeControlsHtml('dialog','dialog',tr("ui.07f71ff1cdda"))}${dialogKaraokeBoxHtml(data)}<p class="muted">${tr("ui.804a017276f4")}</p><div class="answers">${c.order.map((o,i)=>`<button class="answer ${c.selected!==null?(o.correct?'correct':o.text===c.selected.text?'wrong':''):''}" data-dialog-answer="${i}" ${c.selected!==null?'disabled':''}>${esc(o.text)}</button>`).join('')}</div>${c.selected!==null?`<div class="feedback">${c.selected.correct?tr("ui.6db7cc1299c3"):tr("ui.e8aff117c6c0")+esc(step[2][step[3]])}<br><small>${esc(deStep?deStep[1]:step[4])}</small></div>${kanjiHelp(step[2][step[3]],data[0])}<button id="dialogYourVoice" class="btn secondary wide">${tr("ui.c466179a8c10")}</button><button id="dialogNext" class="btn wide" style="margin-top:10px">${c.pos===total-1?tr("ui.f755105bdeae"):tr("ui.db6316e9f815")}</button>`:''}<button id="dialogLeave" class="btn secondary wide" style="margin-top:10px">${tr("ui.e81da31892cf")}</button></section>`;$('#dialogSpeak').onclick=()=>speakJapanese(step[0]);$('#dialogSlow').onclick=()=>speakJapanese(step[0],0.7);bindKaraokeControls('dialog','dialog',()=>dialogKaraokeLines(data),renderConversation);$('#dialogLeave').onclick=()=>{stopKaraoke();conversation=null;renderDialogues()};view.querySelectorAll('[data-dialog-answer]').forEach(b=>b.onclick=()=>{if(c.selected!==null)return;c.selected=c.order[Number(b.dataset.dialogAnswer)];const ok=c.selected.correct;if(ok)c.score++;playFeedback(ok);renderConversation();scheduleAutoNext(ok,'#dialogNext')});if(c.selected!==null){$('#dialogYourVoice').onclick=()=>speakJapanese(step[2][step[3]]);$('#dialogNext').onclick=()=>{c.pos++;c.selected=null;c.order=null;renderConversation()}}bindMineButtons(view)}

// Wortschatz-Ausbau: neue thematische Sets mit Lesung und deutscher Bedeutung.
