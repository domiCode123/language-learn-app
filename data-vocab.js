'use strict';
const nextPacks=[
['colors','🎨',deText("de.p0.662b2b21d5ea"),deText("de.a77202bdb3e2")],
['clothing','👕',deText("de.p0.2bd3a65ab9d1"),deText("de.9222cd713792")],
['transport','🚦',deText("de.p0.eb7f96e785ce"),deText("de.1b17d4e9f278")],
['hobbies','🎸',deText("de.p0.56f2ff446f2f"),deText("de.d0fc03db04f6")],
['shopping','🛒',deText("de.p0.9624ad7640e3"),deText("de.7990c24380f2")],
['time2','⏰',deText("de.a0507e55868d"),deText("de.288e70dd0fdf")],
['verbs2','⚡',deText("de.p0.53db05b8735e"),deText("de.c9bc9c00de18")],
['adverbs','🔀',deText("de.p0.95d8bda5ad01"),deText("de.fc4db282f04a")],
['school2','🎒',deText("de.56de22b15cec"),deText("de.34b66679c201")],
['geography','🗺️',deText("de.p0.0b4e9056f015"),deText("de.67db4bd00e5f")]
];
for(const [id,icon,title,raw] of nextPacks){units.push({id,icon,title,desc:deText("de.10de6c8861df"),items:raw.split(';').map(x=>x.split('|'))})}

const extraPacks=[
['weekdays','📆',deText("de.p0.27adeabb9638"),deText("de.3e7abcbfe045")],
['quantities','🔢',deText("de.a7b99f88135b"),deText("de.93c9e42296f9")],
['kitchen2','🥕',deText("de.p0.cf7edcec8d4c"),deText("de.8ed290c560e0")],
['cooking','🍳',deText("de.3d2187bd71c0"),deText("de.1f36fb1b18b0")],
['jobs','🧑‍💼',deText("de.p0.981d4ebdc6a5"),deText("de.140769779984")],
['office','📎',deText("de.faaf91e16028"),deText("de.3fccdb79b1e2")],
['emotions2','❤️',deText("de.87c9dd5c4f8a"),deText("de.3d94425ca354")],
['environment2','♻️',deText("de.p0.70883e27795e"),deText("de.dfdcc92f0b0f")],
['communication2','🗨️',deText("de.p0.9e4f6287491d"),deText("de.2b0902065999")],
['technology2','🖥️',deText("de.p0.f88e05e4f853"),deText("de.f299111d45ac")]
];
for(const [id,icon,title,raw] of extraPacks)units.push({id,icon,title,desc:deText("de.i74.5894b05fc56c"),items:raw.split(';').map(x=>x.split('|'))});

const milestonePacks=[
['animals2','🐾',deText("de.p0.45f03d353e6f"),deText("de.3594795d0373")],
['plants','🌺',deText("de.p0.810ba851c56d"),deText("de.f8de6f76dbdf")],
['housework','🧹',deText("de.p0.34769c871243"),deText("de.7cda68243825")],
['family2','👨‍👩‍👧',deText("de.p0.85411146aa1e"),deText("de.132518a68a2a")],
['health2','🏥',deText("de.p0.bd66c4cb8b28"),deText("de.02aaba2b0da0")],
['economy2','💹',deText("de.p0.4a67ce469b0b"),deText("de.05505204ab3d")],
['arts','🎭',deText("de.p0.a4b81ea146e8"),deText("de.f6911f0c6dde")],
['science2','🔬',deText("de.p0.3851c7400a06"),deText("de.aea382eae7b2")],
['politics2','🏛️',deText("de.p0.b29f0c9d7fe6"),deText("de.0191863f665b")],
['weather2','🌧️',deText("de.p0.d237e98bad4b"),deText("de.6db069c67943")],
['travel2','🧳',deText("de.p0.0aa5ec925a37"),deText("de.9708fc09f2e9")],
['language2','📝',deText("de.p0.080f2b354730"),deText("de.bd54f744521f")]
];
for(const [id,icon,title,raw] of milestonePacks)units.push({id,icon,title,desc:deText("de.4f92487bed25"),items:raw.split(';').map(x=>x.split('|'))});

units.push(
{id:'music2',icon:'🎼',title:deText("de.i74.193c5f28eb15"),desc:deText("de.i74.effdfe528688"),items:deText("de.5b5fe41c7845").split(';').map(x=>x.split('|'))},
{id:'community2',icon:'🏘️',title:deText("de.i74.247dd9c99c49"),desc:deText("de.76ad3e2eaf7c"),items:deText("de.d22f7ff124e8").split(';').map(x=>x.split('|'))});

// Stage 2: curated thematic expansion; existing indices remain unchanged.
const advancedPacks=[
['legal','⚖️',deText("de.bdab18b03fdd"),deText("de.53c5a55d1164")],
['psychology','🧠',deText("de.p0.9c63bc4f1122"),deText("de.cfafc80db48e")],
['business','📊',deText("de.b15fce8a477b"),deText("de.20e7188a2ae9")],
['emergency','🚨',deText("de.ea3a60ef5a70"),deText("de.fcbc8a497708")],
['architecture','🏗️',deText("de.p0.91b240573a68"),deText("de.1379b9e0311a")],
['agriculture','🌾',deText("de.p0.979ab0842f06"),deText("de.add9d0ef4d4d")],
['education3','🎓',deText("de.p0.cf7b62240911"),deText("de.b41777423b61")],
['relationships3','🤲',deText("de.p0.f312c0a10007"),deText("de.9a3ace13639e")],
['literature','📚',deText("de.p0.b9684ec9a50e"),deText("de.10a43a618310")],
 ['logic','🧩',deText("de.p0.5012acac15b1"),deText("de.c5ec190e86b5")]
];
advancedPacks.push(
 ['appliances3','🔌',deText("de.d9ad01eb301a"),deText("de.b8d913fc0e99")],
 ['cityservices3','🏢',deText("de.f49cd5a2e911"),deText("de.23751609907c")],
 ['digital3','💻',deText("de.5d35417aa84c"),deText("de.60a42538d206")],
 ['materials3','🧱',deText("de.44aec18b2473"),deText("de.p0.3142f8f1c4ed")]
);
advancedPacks.push(
 ['crafttools3','🛠️',deText("de.47ec8c0d529a"),deText("de.d42d92d98e02")],
 ['farming3','🚜',deText("de.p0.3c8c206489af"),deText("de.0976831f6ff7")],
 ['postal3','📮',deText("de.32e96ca6aa5a"),deText("de.4de3f34ea27d")],
 ['weatherobs3','🌡️',deText("de.e26898c36932"),deText("de.a7a0627aef50")]
);
for(const [id,icon,title,raw] of advancedPacks)units.push({id,icon,title,desc:deText("de.i74.256b5f6228ec"),items:raw.split(';').map(x=>x.split('|'))});
units.find(u=>u.id==='technology2').items.push(
 ['ぱそこん',deText("de.p0.924645b3e345"),'pasokon'],['たぶれっと',deText("de.p0.fabcacd2a76a"),'taburetto'],['すまーとふぉん',deText("de.p0.f9ae10397ed6"),'sumaatofon'],['へっどほん',deText("de.627f316ca9af"),'heddohon'],['まいく',deText("de.p0.40e983281b63"),'maiku'],['かめら',deText("de.p0.83008f45ae90"),'kamera'],['れんず',deText("de.p0.5cc9bce977d1"),'renzu'],['ばってりー',deText("de.p0.eb1df8432f35"),'batterii'],['じゅうでんき',deText("de.697ec118fccb"),'juudenki'],['けーぶる',deText("de.p0.184fd2f574c3"),'keeburu'],['さーばー',deText("de.p0.cb0cb170d106"),'saabaa'],['くらうど',deText("de.p0.df07c138a36e"),'kuraudo'],['でーたほご',deText("de.p0.606838b24795"),'deetahogo'],['ういるす',deText("de.p0.ce2a7ab5e47e"),'uirusu'],['しすてむこうしん',deText("de.p0.10a6d59f6441"),'shisutemu koushin'],['そざい',deText("de.p0.87685607da6c"),'sozai'],['へんしゅう',deText("de.p0.ba5ec78ade01"),'henshuu'],['きょうゆう',deText("de.p0.f89b5b180dd7"),'kyouyuu'],['じどうほぞん',deText("de.25ce6eec9a1a"),'jidou hozon'],['ふぁいあうぉーる',deText("de.p0.499a2d45e5f0"),'faia uooru'],['あくせす',deText("de.p0.9da2ff19f3c7"),'akusesu'],['けんげん',deText("de.p0.d9d5de00c80d"),'kengen'],['しょうにん',deText("de.p0.32b8913af4b7"),'shounin'],['ふくごうにんしょう',deText("de.p0.e1bf1ddba6c2"),'fukugou ninshou'],['じょうほうろうえい',deText("de.p0.e85d054887f5"),'jouhou rouei']
);
units.find(u=>u.id==='travel2').items.push(
 ['きっさてん',deText("de.p0.7d6408613397"),'kissaten'],['しゅくはくしせつ',deText("de.p0.17df29edb428"),'shukuhaku shisetsu'],['よやくばんごう',deText("de.p0.1d05592b4a29"),'yoyaku bangou'],['よやくかくにん',deText("de.2560be918369"),'yoyaku kakunin'],['へやのかぎ',deText("de.cb4cf18f6ded"),'heya no kagi'],['あんないじょ',deText("de.p0.9f8422134cc9"),'annaijo'],['りょこうがいしゃ',deText("de.81cca7197ba2"),'ryokougaisha'],['りょこうしゃ',deText("de.p0.03af49445053"),'ryokousha'],['かんこうあんない',deText("de.p0.ac53357442e5"),'kankou annai'],['しゅっぱつじこく',deText("de.p0.cc035e8963dc"),'shuppatsu jikoku'],['とうちゃくじこく',deText("de.p0.949dd8cb12ab"),'touchaku jikoku'],['しゅっぱつび',deText("de.p0.043ba9bf3160"),'shuppatsubi'],['きこく',deText("de.0f495f7ba6ca"),'kikoku'],['きゅうこう',deText("de.p0.62725449abcd"),'kyuukou'],['かくえきていしゃ',deText("de.p0.200f7c0fc7d2"),'kakueki teisha'],['おうふくきっぷ',deText("de.113cb7b14eb9"),'oufuku kippu'],['かたみちきっぷ',deText("de.p0.2c81707a1d20"),'katamichi kippu'],['していせき',deText("de.p0.783e894f1e20"),'shiteiseki'],['じゆうせき',deText("de.f08fe4cfb01b"),'jiyuuseki'],['まどがわ',deText("de.p0.6c29f7699fe2"),'madogawa'],['つうろがわ',deText("de.p0.db4805d5b50f"),'tsuurogawa'],['にもつあずかり',deText("de.fc274b3c324a"),'nimotsu azukari'],['てにもつ',deText("de.87087f20ed9e"),'tenimotsu'],['りょひ',deText("de.p0.198869940607"),'ryohi'],['しゅっちょう',deText("de.p0.69a102b0dcfe"),'shucchou']
);
units.find(u=>u.id==='animals2').items.push(
 ['ぱんだ',deText("de.p0.65c91fe4e3e7"),'panda'],['こあら',deText("de.p0.74ae77190d30"),'koara'],['かんがるー',deText("de.edb8383f8c88"),'kangaruu'],['らくだ',deText("de.p0.09512edaf634"),'rakuda'],['さい',deText("de.p0.c76e8d4511c3"),'sai'],['かば',deText("de.p0.ea364b21276c"),'kaba'],['しまうま',deText("de.p0.b2d43dc84d9f"),'shimauma'],['ひょう',deText("de.p0.3ee924e59f48"),'hyou'],['ちーたー',deText("de.p0.68dfa6ccc1fa"),'chiitaa'],['ごりら',deText("de.p0.7fcea8011036"),'gorira'],['ちんぱんじー',deText("de.p0.fcabcb77c842"),'chinpanjii'],['おらんうーたん',deText("de.p0.0f830635e0e7"),'oran-uutan'],['あざらし',deText("de.p0.157d39945062"),'azarashi'],['あしか',deText("de.f06c289afc00"),'ashika'],['らっこ',deText("de.p0.9521aaabf632"),'rakko'],['ぺんぎん',deText("de.p0.d255187f06e2"),'pengin'],['ふくろう',deText("de.p0.0bf8ac381426"),'fukurou'],['わし',deText("de.p0.48cee5d1d320"),'washi'],['たか',deText("de.p0.92a0cd556bef"),'taka'],['つる',deText("de.p0.419b8e200bd2"),'tsuru'],['はくちょう',deText("de.p0.66d7bf27fbe6"),'hakuchou'],['ふらみんご',deText("de.p0.649aa7306270"),'furamingo'],['おうむ',deText("de.p0.7f07776eb234"),'oumu'],['かも',deText("de.p0.428dfe4b2c63"),'kamo'],['はと',deText("de.p0.4b4498a15d5a"),'hato']
);
units.find(u=>u.id==='words').items.push(
 ['ゆうがた',deText("de.57e8e6dcae7d"),'yuugata'],['まいにち',deText("de.d917bd48be73"),'mainichi'],['まいあさ',deText("de.p0.a8efe4a8f2cc"),'maiasa'],['まいばん',deText("de.p0.7ab1e4e101cb"),'maiban'],['あさって',deText("de.9ebb2c8d319f"),'asatte'],['おととい',deText("de.p0.7c53d657b885"),'ototoi'],['ひるやすみ',deText("de.p0.46b63896eadd"),'hiruyasumi'],['おやつ',deText("de.p0.fdb0d7f5002b"),'oyatsu'],['ちかく',deText("de.9b5351d70ca7"),'chikaku'],['となり',deText("de.p0.c60b3ee3eb8b"),'tonari'],['まえ',deText("de.p0.0cefae1f60df"),'mae'],['うしろ',deText("de.p0.017d1c51098b"),'ushiro'],['うえ',deText("de.79aeb4dea393"),'ue'],['した',deText("de.p0.9c214525fb3e"),'shita'],['なか',deText("de.p0.51b2137b2ab7"),'naka'],['そと',deText("de.84afdee24ee1"),'soto'],['つぎ',deText("de.bae5ab2b0eed"),'tsugi'],['さいしょ',deText("de.p0.bd622ee47c20"),'saisho'],['さいご',deText("de.p0.718e418da187"),'saigo'],['ひるごろ',deText("de.p0.5a155abf8d8e"),'hirugoro'],['よるごろ',deText("de.p0.2971c106ca82"),'yorugoro'],['しずか',deText("de.i74.d29898d82af9"),'shizuka'],['たいせつ',deText("de.p0.d6e6b4a2a3e9"),'taisetsu'],['あかるい',deText("de.p0.a5cec7af5f7a"),'akarui'],['くらい',deText("de.p0.3e2f251af3f3"),'kurai']
);
units.find(u=>u.id==='words').items.push(
 ['こめ',deText("de.p0.c44fc7c2b2d3"),'kome']
);
units.find(u=>u.id==='shopping').items.push(
 ['かいものけん',deText("de.p0.581c14d04f98"),'kaimono ken'],['ふくろだい',deText("de.7dbf508b8720"),'fukuro dai'],['むりょうこうかん',deText("de.p0.c0e2c420d49b"),'muryou koukan'],['しょうひんほしょう',deText("de.p0.dae41c14a45c"),'shouhin hoshou'],['はいそうじょうきょう',deText("de.p0.4d4d9cc2bd0c"),'haisou joukyou'],['つうはんさいと',deText("de.p0.e4cde41e043b"),'tsuuhan saito'],['かいものよやく',deText("de.p0.6c6373f14eb6"),'kaimono yoyaku'],['しょうひんきげん',deText("de.p0.844a01c093c7"),'shouhin kigen'],['ちゅうもんばんごう',deText("de.p0.e1cb25123dfb"),'chuumon bangou'],['りょうきんせってい',deText("de.794e1899b5dd"),'ryoukin settei']
);
units.find(u=>u.id==='environment2').items.push(
 ['かんきょうふか',deText("de.p0.c42b9bdf96e5"),'kankyou fuka'],['かんきょうひょうか',deText("de.p0.7269a7c63dcf"),'kankyou hyouka'],['かんきょうかんり',deText("de.p0.bf2601fd4dc9"),'kankyou kanri'],['かんきょうほうしん',deText("de.p0.0f94823716ab"),'kankyou houshin'],['かんきょうもくひょう',deText("de.p0.d8fbc221e198"),'kankyou mokuhyou'],['かんきょうきょうてい',deText("de.p0.a8e76be2f954"),'kankyou kyoutei'],['かんきょうきょうりょく',deText("de.p0.11137e0302e3"),'kankyou kyouryoku'],['かんきょうじょうほう',deText("de.p0.7f3918614490"),'kankyou jouhou'],['かんきょうきろく',deText("de.p0.dd89500356a7"),'kankyou kiroku'],['かんきょうかつどう',deText("de.9dceb4ef1644"),'kankyou katsudou'],['しぜんかんきょう',deText("de.9b2cc3a0ecb3"),'shizen kankyou'],['しぜんしげん',deText("de.fac9248b8132"),'shizen shigen'],['しげんかつよう',deText("de.p0.25c5a6c34c14"),'shigen katsuyou'],['しげんじゅんかん',deText("de.p0.1ef9979f0362"),'shigen junkan'],['こうじょうはいすい',deText("de.p0.25f0077845d3"),'koujou haisui'],['はいきぶつしょり',deText("de.p0.4f01222e6ce2"),'haikibutsu shori'],['おせんげん',deText("de.p0.63f7987b9706"),'osen gen'],['だいきぼかいはつ',deText("de.54875fc40ca3"),'daikibo kaihatsu'],['しぜんさいせい',deText("de.p0.3a164aaf8d61"),'shizen saisei'],['しんりんほぜん',deText("de.p0.8ac1f1bcef21"),'shinrin hozen'],['うみのほご',deText("de.p0.ede4892fabaf"),'umi no hogo'],['せいたいけいほぜん',deText("de.128b612c17fb"),'seitaikei hozen'],['きこうたいさく',deText("de.08a538c1aefc"),'kikou taisaku'],['おんだんかたいさく',deText("de.d70d577cb5da"),'ondanka taisaku'],['かんきょうきじゅんち',deText("de.p0.c9d6fbb2832a"),'kankyou kijunchi'],['かんきょうほうれい',deText("de.p0.d99ea2371c71"),'kankyou hourei'],['かんきょうぜいせい',deText("de.p0.3be83d74043e"),'kankyou zeisei'],['こうがいぼうし',deText("de.p0.5f57d812c4c0"),'kougai boushi'],['たいきおせん',deText("de.p0.13b6073bafd3"),'taiki osen'],['すいおせん',deText("de.p0.a467cff605ba"),'sui osen'],['どじょうおせん',deText("de.p0.1477df1abe7b"),'dojou osen'],['おんしつこうか',deText("de.p0.6f58f8c85080"),'onshitsu kouka']
);
units.find(u=>u.id==='words').items.push(
 ['としょかん',deText("de.p0.d75732b84793"),'toshokan'],['ぎんこう',deText("de.p0.9e89988cc3fb"),'ginkou'],['ゆうびんきょく',deText("de.p0.4928520b5dc6"),'yuubinkyoku']
);
units.find(u=>u.id==='hobbies').items.push(
 ['じゅうどう',deText("de.p0.850fdd86e9d3"),'juudou'],['けんどう',deText("de.p0.73eac407e708"),'kendou'],['からて',deText("de.p0.ac64c57f13ca"),'karate'],['きゅうどう',deText("de.p0.87d0de1b1279"),'kyuudou'],['すもう',deText("de.p0.bfc8f183d939"),'sumou'],['たいそう',deText("de.p0.a0c276ba75b4"),'taisou'],['すけーと',deText("de.p0.8361bab93bbd"),'sukeeto'],['すのーぼーど',deText("de.p0.4c62ed739e3d"),'sunooboodo'],['さいくりんぐ',deText("de.p0.8f60a5524b26"),'saikuringu'],['ぱずる',deText("de.p0.62705e180483"),'pazuru'],['おりがみ',deText("de.p0.b9533586f2fc"),'origami'],['てづくり',deText("de.p0.ab3601567697"),'tedzukuri'],['どくしょかい',deText("de.p0.70c1f7bc1f8c"),'dokusho kai'],['えんげきぶ',deText("de.p0.58f5574a4f73"),'engekibu'],['がっしょう',deText("de.p0.ccfb1d9e648e"),'gasshou'],['がっきれんしゅう',deText("de.c53e5413ac43"),'gakki renshuu'],['やまのぼり',deText("de.p0.98ae19ee212e"),'yamanobori'],['はなみ',deText("de.66df0dda4ead"),'hanami'],['ぼーどげーむ',deText("de.p0.00628119b41b"),'boodo geemu'],
);
units.find(u=>u.id==='community2').items.push(
 ['ちいきこうりゅう',deText("de.4c73a2ebcaf4"),'chiiki kouryuu'],['じゅうみんかつどう',deText("de.dd2215388246"),'juumin katsudou'],['ちいきじゅうみん',deText("de.p0.31d1587c91a8"),'chiiki juumin'],['じゅうみんそうかい',deText("de.p0.1f60630d38e6"),'juumin soukai'],['ちいきしゃかい',deText("de.p0.212ccc0d8bd8"),'chiiki shakai'],['ちいきふくし',deText("de.23f8acafd253"),'chiiki fukushi'],['みんせいいいん',deText("de.p0.4eaa30f521c8"),'minsei iin'],['しゃかいふくしし',deText("de.p0.42757a9ff4d4"),'shakai fukushishi'],['こどもしえん',deText("de.c713ab90f1dc"),'kodomo shien'],['こうれいしゃふくし',deText("de.1e1f4060dd33"),'koureisha fukushi'],['しょうがいしゃしえん',deText("de.318e566fe0c9"),'shougaisha shien'],['せいかつそうだん',deText("de.p0.fa3243b673f6"),'seikatsu soudan'],['ふくししせつ',deText("de.p0.e58a3d41b667"),'fukushi shisetsu'],['しえんきん',deText("de.8e392e3eb187"),'shienkin'],['きょうどうくみあい',deText("de.p0.4a49c07f0591"),'kyoudou kumiai'],['ちいきぼらんてぃあ',deText("de.p0.02fc3d71ee60"),'chiiki borantia'],['じゅうみんさんか',deText("de.d0ec00afdd0a"),'juumin sanka'],['ちいきぎょうせい',deText("de.p0.6f52ac26e623"),'chiiki gyousei'],['こうみんかんこうざ',deText("de.6265e2e0c9d8"),'kouminkan kouza'],['ちいきかつどうほうこく',deText("de.e946f8a9eafd"),'chiiki katsudou houkoku'],['しみんこうざ',deText("de.207019976999"),'shimin kouza'],['こうきょうこうつう',deText("de.045fb8e92909"),'koukyou koutsuu'],['こうきょうしせつ',deText("de.7f88ebfbf360"),'koukyou shisetsu'],['しみんかつどう',deText("de.38ed452da7c4"),'shimin katsudou'],['みんかんだんたい',deText("de.p0.0c595df3c9cf"),'minkan dantai'],['かつどうきょてん',deText("de.p0.614a331cc67e"),'katsudou kyoten'],['ちいききょういく',deText("de.p0.8102b8086667"),'chiiki kyouiku'],['じゅうみんいしき',deText("de.7f7f7329756d"),'juumin ishiki'],['こうきょうりえき',deText("de.39c4e895bd94"),'koukyou rieki'],['ふくしせいさく',deText("de.p0.b1f11d1c0418"),'fukushi seisaku'],['ちいきしげん',deText("de.p0.71d1bbb70dc9"),'chiiki shigen'],['たすけあいかつどう',deText("de.p0.9adab7a7268e"),'tasukeai katsudou'],['こうれいしゃかい',deText("de.p0.50e797bcc3a2"),'koureisha shakai'],['しゃかいさんか',deText("de.p0.9a710c6d6d73"),'shakai sanka'],['ちいきかだい',deText("de.p0.3a0478193ce6"),'chiiki kadai'],['こうきょうさーびす',deText("de.a6958a7526c2"),'koukyou saabisu']
);
units.find(u=>u.id==='economy2').items.push(
 ['けいざいせいちょう',deText("de.p0.709031686ba2"),'keizai seichou'],['けいざいきき',deText("de.p0.1b4017484b0c"),'keizai kiki'],['けいざいかつどう',deText("de.542fbc27b1a7"),'keizai katsudou'],['けいざいこうぞう',deText("de.p0.681da39799d9"),'keizai kouzou'],['けいざいせいさく',deText("de.p0.4d8d49b0d1ab"),'keizai seisaku'],['こくないそうせいさん',deText("de.p0.128c7f32533a"),'kokunai souseisan'],['こくみんしょとく',deText("de.p0.571e6c9578f6"),'kokumin shotoku'],['こくさいしゅうし',deText("de.p0.85231a43dcd8"),'kokusai shuushi'],['ぼうえきしゅうし',deText("de.p0.dde828c78b72"),'boueki shuushi'],['かわせれーと',deText("de.p0.6f47a1b5cdcd"),'kawase reeto'],['きんりせいさく',deText("de.p0.1fdf9be74487"),'kinri seisaku'],['こうきょうさい',deText("de.p0.175cb460414e"),'koukyou sai'],['こっこさい',deText("de.p0.a4d77ac31692"),'kokkosai'],['しゃさいはっこう',deText("de.99be419efb36"),'shasai hakkou'],['しじょうきんり',deText("de.p0.862736a55e52"),'shijou kinri'],['きんゆうきき',deText("de.p0.294b0116ff7d"),'kinyuu kiki'],['けいきへんどう',deText("de.p0.fd8531dedd85"),'keiki hendou'],['こようしゃすう',deText("de.122135a34f26"),'koyoushasuu'],['ろうどうじゅよう',deText("de.a8cbad43adc9"),'roudou juyou'],['しょうひしゃぶっか',deText("de.p0.e167a44b3cfe"),'shouhisha bukka'],['ぶっかしすう',deText("de.p0.3b5e4cfc9852"),'bukka shisuu']
);
units.find(u=>u.id==='architecture').items.push(
 ['けんちくせっけい',deText("de.p0.e81b86019cf7"),'kenchiku sekkei'],['けんちくかくにん',deText("de.4f4835e32e8e"),'kenchiku kakunin'],['けんちくきょか',deText("de.p0.20244a939426"),'kenchiku kyoka'],['けんちくきじゅんほう',deText("de.p0.6b300a5bf34f"),'kenchiku kijun hou'],['けんちくし',deText("de.p0.3c3eab47634a"),'kenchikushi'],['こうぞうせっけい',deText("de.p0.5483d8c73b24"),'kouzou sekkei'],['せっけいず',deText("de.p0.ae47dbe25f29"),'sekkeizu'],['しようしょ',deText("de.p0.3bd9b27e881a"),'shiyousho'],['こうじけいかく',deText("de.p0.fb6b43a967af"),'kouji keikaku'],['こうじきかん',deText("de.p0.4765c7dc5031"),'kouji kikan'],['けんせつひ',deText("de.p0.b2e1f948a1c8"),'kensetsuhi'],['けんちくひ',deText("de.5946cb16af99"),'kenchikuhi'],['こうじひ',deText("de.p0.51d23dd682e8"),'koujihi'],['かんりひ',deText("de.p0.4e24c7f8d074"),'kanrihi'],['たてものかんり',deText("de.7e52858ae4ff"),'tatemono kanri'],['しゅうぜんひ',deText("de.p0.2fcd746542ad"),'shuuzenhi'],['たいしんほきょう',deText("de.326087d7a804"),'taishin hokyou'],['かべしん',deText("de.p0.8ac677517b65"),'kabe shin'],['こうぞうぶざい',deText("de.p0.42c85612255b"),'kouzou buzai'],['こうじじょうけん',deText("de.p0.6f2b417746a4"),'koujijouken'],['けんせつぎょう',deText("de.p0.6456056721d2"),'kensetsugyou']
);
units.find(u=>u.id==='words').items.push(
 ['こうちゃ',deText("de.p0.ee97b671338d"),'koucha']
);
units.find(u=>u.id==='shopping').items.push(
 ['しなだし',deText("de.f31e7f013fee"),'shinadashi'],['しょうひんしゅるい',deText("de.p0.ef45c96d8f52"),'shouhin shurui'],['しょうひんしょうさい',deText("de.p0.74a010fe80f7"),'shouhin shousai'],['てんぽ',deText("de.199097299375"),'tenpo'],['ねっとつうはん',deText("de.p0.c5388fa6b2d6"),'netto tsuuhan'],['しはらいきげん',deText("de.p0.b69a82374f14"),'shiharai kigen'],['はっそうび',deText("de.p0.07ba349f9a43"),'hassoubi'],['とりおき',deText("de.p0.7967a3b20d13"),'torioki'],['しょうひんかんり',deText("de.p0.56d71c14f0c8"),'shouhin kanri'],['しょくひんうりば',deText("de.p0.d66c7d329c92"),'shokuhin uriba']
);
units.find(u=>u.id==='technology2').items.push(
 ['しょうひょう',deText("de.p0.f1c0eeb3f0d9"),'shouhyou'],['とくちょう',deText("de.p0.6dfa7afe185d"),'tokuchou'],['ふきゅう',deText("de.p0.b8369c894d64"),'fukyuu'],['りようじょうきょう',deText("de.p0.7ac21f5c2861"),'riyou joukyou'],['りようきやく',deText("de.p0.ac5f4d6dc38f"),'riyou kiyaku'],['たいおうきしゅ',deText("de.p0.63f2ac586add"),'taiou kishu'],['ぷろぐらむげんご',deText("de.p0.3f08efa81c43"),'puroguramu gengo'],['げんごしょり',deText("de.p0.846eefb6e71e"),'gengo shori'],['おーぷんそーす',deText("de.p0.650fabe787a8"),'oopun soosu'],['じっそう',deText("de.p0.f2d1d867b689"),'jissou'],['かいはつかんきょう',deText("de.p0.ec0f39b3ad25"),'kaihatsu kankyou'],['じどうか',deText("de.p0.791a1f4d1d62"),'jidouka'],['せいごうせい',deText("de.p0.324dc5094674"),'seigousei'],['そうごうせい',deText("de.daede7586628"),'sougousei'],['しんごう',deText("de.p0.27bed13a88c6"),'shingou'],['でーたしょり',deText("de.p0.ec4514246002"),'deeta shori'],['でーたしゅうしゅう',deText("de.p0.afad823ac9b2"),'deeta shuushuu'],['しすてむかんり',deText("de.p0.8cd9de33f9dd"),'shisutemu kanri'],['そうさせい',deText("de.p0.5d28079c7d90"),'sousasei'],['あくせすせい',deText("de.5bbb059ac3c0"),'akusesusei'],['たいきゅうせい',deText("de.p0.b395a0b04ad4"),'taikyuu sei'],['おうとうせい',deText("de.9b29b563a30c"),'outousei'],['かくちょうせい',deText("de.p0.b4892855952c"),'kakuchousei'],['きょうゆうかのう',deText("de.p0.8940bc3fee1b"),'kyouyuu kanou'],['でんしけんしょう',deText("de.a29bdaea1379"),'denshi kenshou'],['けんさくきのう',deText("de.p0.274d2cbde3ce"),'kensaku kinou'],['じょうほうか',deText("de.p0.275314053a6a"),'jouhouka'],['でんしけいさん',deText("de.p0.3d483f926d55"),'denshi keisan'],['あぷりけーしょん',deText("de.p0.dee432dc4fe5"),'apurikeeshon'],['ふごうか',deText("de.6ed2c10359b0"),'fugouka'],['でんししょり',deText("de.p0.d323ef32011e"),'denshi shori'],['そうごうしすてむ',deText("de.p0.7bce014fc403"),'sougou shisutemu'],['じょうほうきょうゆう',deText("de.p0.6c3b788400d7"),'jouhou kyouyuu'],['しすてむこうちく',deText("de.p0.aa8d797f60dd"),'shisutemu kouchiku'],['でーたれんけい',deText("de.93483d518155"),'deeta renkei']
);
units.find(u=>u.id==='food').items.push(
 ['おにぎり',deText("de.21aba370057b"),'onigiri'],['やきそば',deText("de.p0.6e736c233288"),'yakisoba']
);
units.find(u=>u.id==='shopping').items.push(
 ['しんぴん',deText("de.p0.d82496e015ad"),'shinpin'],['ちゅうこ',deText("de.p0.1520d8480252"),'chuuko'],['しなぎれ',deText("de.f096a6a669e8"),'shinagire'],['しょうひんだな',deText("de.p0.28d59b9b49d0"),'shouhin dana'],['さいずひょう',deText("de.09487425ee1d"),'saizuhyou'],['いろちがい',deText("de.p0.043e7e760050"),'irochigai'],['しちゃくしつ',deText("de.p0.ea12e23f1817"),'shichakushitsu'],['むりょうはいたつ',deText("de.p0.ad802133aa91"),'muryou haitatsu'],['しゅうり',deText("de.p0.9b660848b316"),'shuuri'],['しょうひんけん',deText("de.p0.e4b88b7d83f4"),'shouhinken'],['ぎふとかーど',deText("de.p0.0b300c21df27"),'gifuto kaado'],['ぽいんと',deText("de.bf354a7fcce6"),'pointo'],['かいものかご',deText("de.p0.05b56703c02b"),'kaimono kago'],['しょうひんせつめい',deText("de.p0.afee8b67b547"),'shouhin setsumei']
);
units.find(u=>u.id==='office').items.push(
 ['しょくいんしつ',deText("de.p0.d9b2a40aa887"),'shokuinshitsu'],['きんむひょう',deText("de.p0.76f3db2fe1ce"),'kinmuhyou'],['しゅうぎょうきそく',deText("de.p0.04529a864a0a"),'shuugyou kisoku'],['しょくむけいれき',deText("de.p0.25dee3a95e84"),'shokumu keireki'],['きゅうよめいさい',deText("de.p0.a799e383df77"),'kyuuyo meisai'],['たいむかーど',deText("de.p0.064ac70a4d42"),'taimu kaado'],['しゅうろう',deText("de.7ee5fd4a94a2"),'shuurou'],['きゅうしょく',deText("de.p0.70211bb2408f"),'kyuushoku'],['さいしゅうめんせつ',deText("de.c8e5306e9557"),'saishuu mensetsu'],['しょくばたいけん',deText("de.p0.2ff86b8b1a39"),'shokuba taiken'],['ぎょうむないよう',deText("de.p0.57de48a2daf1"),'gyoumu naiyou'],['しょくむぶんたん',deText("de.p0.f784a8fde388"),'shokumu buntan'],['こうむ',deText("de.p0.3c8bc1f0f489"),'koumu'],['ひきつぎしょ',deText("de.2e7713102d81"),'hikitsugisho'],['しょくばふっき',deText("de.c9a9dabdc943"),'shokuba fukki'],['しゅっちょうひ',deText("de.p0.198869940607"),'shucchouhi'],['しょくむけんげん',deText("de.cf37c99ea90d"),'shokumu kengen'],['こうせいひ',deText("de.p0.b93f179eabb1"),'kouseihi'],['かんりしょく',deText("de.1b101aed1462"),'kanrishoku'],['しょくちょう',deText("de.p0.ccdb4435ba88"),'shokuchou'],['ぶちょう',deText("de.p0.622fda4f4b9b"),'buchou'],['かちょう',deText("de.p0.7c09c5640fb0"),'kachou'],['しゅにん',deText("de.p0.0cd952f7014f"),'shunin'],['しょくばのきまり',deText("de.p0.b5f301c18823"),'shokuba no kimari'],['こうじょうせい',deText("de.p0.48c0d074567b"),'koujousei'],['ぎょうむれんらく',deText("de.p0.d0fd16d2d274"),'gyoumu renraku'],['きゅうかしんせい',deText("de.p0.e81f6cb7f6dc"),'kyuuka shinsei'],['しゅっきんりつ',deText("de.p0.df224504b8ed"),'shukkinritsu'],['たいしょくきん',deText("de.p0.ca0f063586ed"),'taishokukin'],['しょくぎょうくんれん',deText("de.p0.ab0d6a1dbba3"),'shokugyou kunren'],['じんじひょうか',deText("de.p0.652ec92d48ad"),'jinji hyouka'],['しょくいんかいぎ',deText("de.p0.c64d6b5f10c4"),'shokuin kaigi'],['きぎょうねんきん',deText("de.p0.384bfd4dd294"),'kigyou nenkin'],['きゅうよたいけい',deText("de.6d6f7a773fbf"),'kyuuyo taikei']
);
units.find(u=>u.id==='psychology').items.push(
 ['じこけってい',deText("de.p0.a3bc004af70b"),'jiko kettei'],['じこちょうせい',deText("de.p0.28354d3d4049"),'jiko chousei'],['しこうけいこう',deText("de.p0.231e0c6f3836"),'shikou keikou'],['しこうりょく',deText("de.2fc1735617ee"),'shikouryoku'],['にんちてき',deText("de.p0.8c9e536bc57a"),'ninchiteki'],['かんじょうてき',deText("de.p0.a62089c71d1d"),'kanjouteki'],['りせいてき',deText("de.p0.0482d1f1e059"),'riseiteki'],['ちょっかん',deText("de.p0.9998a35d5b98"),'chokkan'],['けいけんち',deText("de.p0.644bde7bb6ba"),'keikenchi'],['せんたくし',deText("de.db177ec9a6b1"),'sentakushi'],['きょうせい',deText("de.fc9fa41809f5"),'kyousei'],['どうちょう',deText("de.989e108ffb46"),'douchou'],['はんどう',deText("de.p0.ccb137d3aa91"),'handou'],['じこぼうえい',deText("de.p0.2790afbb2dc2"),'jiko bouei'],['しんりてき',deText("de.p0.274e9eb180f6"),'shinriteki'],['かんじょうはんのう',deText("de.p0.a5bcfbac92b4"),'kanjou hannou'],['しんりてきあんてい',deText("de.caff4a137b6c"),'shinriteki antei'],['しんりてきふたん',deText("de.p0.b3c6751d4b83"),'shinriteki futan'],['じこかん',deText("de.p0.a60e3591347a"),'jikokan'],['たしゃりかい',deText("de.ed2b1b45bace"),'tasha rikai'],['かんじょうせいぎょ',deText("de.p0.aa4f50aff401"),'kanjou seigyo'],['しこうかいろ',deText("de.p0.4436bb364d87"),'shikou kairo'],['けつだんりょく',deText("de.dd07a250f036"),'ketsudanryoku'],['しゅうちゅうりょく',deText("de.ce8edd8bb231"),'shuuchuuryoku'],['きおくりょく',deText("de.a29a897c1535"),'kiokuryoku']
);
units.find(u=>u.id==='architecture').items.push(
 ['けんちくようしき',deText("de.p0.d6e02d0f8335"),'kenchiku youshiki'],['でんとうけんちく',deText("de.p0.169b8bd908dc"),'dentou kenchiku'],['きんだいけんちく',deText("de.p0.67c4e6304b12"),'kindai kenchiku'],['こうきょうけんちく',deText("de.c906bae4e1ce"),'koukyou kenchiku'],['じゅうたくけんちく',deText("de.p0.b1c51e906b08"),'juutaku kenchiku'],['けんちくせいげん',deText("de.p0.a823c3345517"),'kenchiku seigen'],['けんちくきじゅん',deText("de.p0.82b043f8e039"),'kenchiku kijun'],['たいしんせっけい',deText("de.p0.b3f23a8ea06a"),'taishin sekkei'],['ぼうさいせっけい',deText("de.p0.3d059c64dc84"),'bousai sekkei'],['かんきょうせっけい',deText("de.p0.c5a2093d6f1f"),'kankyou sekkei'],['こうぞうぶつ',deText("de.p0.78d0f55f4379"),'kouzoubutsu'],['こうぞうざい',deText("de.p0.f3dae2c33f50"),'kouzouzai'],['けんちくめんせき',deText("de.dc660f3d2b56"),'kenchiku menseki'],['のべゆかめんせき',deText("de.c6917051b644"),'nobe yukamenseki'],['たてものほぜん',deText("de.6bc5542800c1"),'tatemono hozen'],['ほしゅてんけん',deText("de.p0.2ddc08e3f856"),'hoshu tenken'],['かいそうこうじ',deText("de.p0.e1f8d5433e30"),'kaisou kouji'],['こうぞうきょうど',deText("de.p0.2f21c3a0e120"),'kouzou kyoudo'],['じゅうたくせつび',deText("de.p0.028bb16b4f93"),'juutaku setsubi'],['ぼうかせつび',deText("de.p0.f26a104db51f"),'bouka setsubi'],['だんねつざい',deText("de.8689b647b5d0"),'dannetsuzai'],['けつろたいさく',deText("de.p0.723c54753935"),'ketsuro taisaku'],['しょうめいけいかく',deText("de.p0.2945674563d8"),'shoumei keikaku'],['はいすいせつび',deText("de.2c283d9bd62a"),'haisui setsubi'],['たてものしんさ',deText("de.83598186b993"),'tatemono shinsa']
);
units.find(u=>u.id==='words').items.push(
 ['てぬぐい',deText("de.p0.4469cee31cdb"),'tenugui'],['ふくろ',deText("de.p0.f061df4ec0a8"),'fukuro'],['たおる',deText("de.p0.4469cee31cdb"),'taoru']
);
units.find(u=>u.id==='shopping').items.push(
 ['おとりよせ',deText("de.6bbd9586a23a"),'otoriyose'],['しなもの',deText("de.p0.24ec2f23ae0c"),'shinamono'],['はいそうび',deText("de.p0.6f7059d2c841"),'haisoubi'],['おおがたてん',deText("de.3d38abdc85c2"),'oogataten'],['せんもんてん',deText("de.93524069cd89"),'senmonten'],['ふくろづめ',deText("de.1cf897a1c703"),'fukurozume'],['しょくひん',deText("de.p0.2690c19ae208"),'shokuhin'],['しょうみきげん',deText("de.p0.0931ea87c481"),'shoumikigen'],['ほしょう',deText("de.p0.0056af41d670"),'hoshou'],['しゅうのう',deText("de.p0.b5cbb12dbde1"),'shuunou'],['かいものりれき',deText("de.p0.d40157b2686d"),'kaimono rireki'],['しはらいほうほう',deText("de.p0.0c7b526fa7d6"),'shiharai houhou'],['しょうひんせんたく',deText("de.p0.b4cc850c57eb"),'shouhin sentaku'],['せいさん',deText("de.p0.cbe8cede8d21"),'seisan'],['かかくひょう',deText("de.p0.f929dc890ba9"),'kakakuhyou'],['しょうひんばんごう',deText("de.p0.332a1130a70c"),'shouhin bangou'],['へんぴんきげん',deText("de.800d4f2710fd"),'henpin kigen']
);
units.find(u=>u.id==='office').items.push(
 ['じんじかんり',deText("de.p0.207131b2f9d2"),'jinji kanri'],['じんじいどう',deText("de.p0.b68f9190a604"),'jinji idou'],['じんじこうか',deText("de.p0.652ec92d48ad"),'jinji kouka'],['しょくばけんしゅう',deText("de.p0.fa10fb84857b"),'shokuba kenshuu'],['しょくぎょうせんたく',deText("de.p0.ca7408575c20"),'shokugyou sentaku'],['しょくむけん',deText("de.p0.7ec8642477b6"),'shokumuken'],['しゅうぎょうじかん',deText("de.p0.70a69571a49f"),'shuugyou jikan'],['きんむたいせい',deText("de.p0.237734bc8ecc"),'kinmu taisei'],['ふれっくすせい',deText("de.p0.338a4b0caa02"),'furekkusu sei'],['じたんきんむ',deText("de.97e74dd944de"),'jitan kinmu'],['ざいたくせいど',deText("de.p0.c01d05a4c7d2"),'zaitaku seido'],['しょくばふっきしえん',deText("de.e4c7378158e9"),'shokuba fukki shien'],['しょくばない',deText("de.p0.cf1f94e44b90"),'shokuba nai'],['しょくばがい',deText("de.662efb3c8f6d"),'shokuba gai'],['けんしゅうせいど',deText("de.p0.1585a3199b3b"),'kenshuu seido'],['ひょうかせいど',deText("de.p0.733f225c76de"),'hyouka seido'],['めんだんきろく',deText("de.7dcb7b043468"),'mendan kiroku'],['しょくむぶんせき',deText("de.p0.603604c81625"),'shokumu bunseki'],['しょくぎょうのうりょく',deText("de.p0.761510fd3c37"),'shokugyou nouryoku'],['しょくばふうど',deText("de.p0.e9f5e59e1482"),'shokuba fuudo'],['きゅうよかいてい',deText("de.p0.15b687f48f82"),'kyuuyo kaitei'],['しょうよせいど',deText("de.p0.54ef12506aa5"),'shouyo seido'],['ろうどうけいやく',deText("de.p0.e8e6d9205f84"),'roudou keiyaku'],['ろうどうじょうけん',deText("de.p0.a2af60a55d5f"),'roudou jouken'],['しょくばないかくさ',deText("de.p0.f788bd9ad936"),'shokuba nai kakusa'],['しょくばのあんぜん',deText("de.p0.2fd06026c9f4"),'shokuba no anzen'],['ろうさいほけん',deText("de.p0.1c5847f3268f"),'rousai hoken'],['けんこうかんり',deText("de.p0.88d52c81c8ec"),'kenkou kanri'],['しょくいんけんしゅう',deText("de.p0.2db03b3451c4"),'shokuin kenshuu'],['ぎょうむひょうか',deText("de.p0.a32dc49acece"),'gyoumu hyouka']
);
units.find(u=>u.id==='food').items.push(
 ['にんじん',deText("de.p0.5c8b699d9802"),'ninjin'],['きゅうり',deText("de.p0.922c1b1386cd"),'kyuuri'],['とまと',deText("de.p0.24d70dda917b"),'tomato']
);
units.find(u=>u.id==='kitchen2').items.push(
 ['まないた',deText("de.p0.88d7d82312b8"),'manaita'],['ちゃわん',deText("de.p0.143c03a83428"),'chawan'],['どんぶり',deText("de.ce2ac23c730a"),'donburi'],['きゅうす',deText("de.p0.43a7c7497569"),'kyuusu'],['ふた',deText("de.p0.339ed91953b1"),'futa'],['すいとう',deText("de.p0.708561d13498"),'suitou'],['かんきり',deText("de.5c9cc1333adb"),'kankiri'],['ほうろうなべ',deText("de.p0.a99931799433"),'hourou nabe'],['しゃもじ',deText("de.75c23a354de8"),'shamoji'],['しゃくし',deText("de.2a7365849b26"),'shakushi'],['こんろ',deText("de.p0.c04bce271ec4"),'konro'],['ふらいぱん',deText("de.p0.d660ac82271e"),'furaipan'],['あくとり',deText("de.821b7eedc284"),'akutori'],['なべぶた',deText("de.p0.35658d6b3d3e"),'nabe buta']
);
units.find(u=>u.id==='health2').items.push(
 ['かんせんしょう',deText("de.p0.71f78c341473"),'kansenshou'],['よぼうせっしゅ',deText("de.p0.3cdaf51868ec"),'yobou sesshu'],['かんせんけいろ',deText("de.p0.f92d27195f3b"),'kansen keiro'],['しょうどくえき',deText("de.p0.01aafceed16c"),'shoudoku eki'],['たいおうりょく',deText("de.p0.116012a34221"),'taiouryoku'],['めんえき',deText("de.4dc503891076"),'meneki'],['めんえきりょく',deText("de.p0.2125b84de883"),'menekiryoku'],['かんせんよぼう',deText("de.adb583fc2f66"),'kansen yobou'],['しょうじょうかんり',deText("de.p0.c3d6cfdd27bd"),'shoujou kanri'],['ちりょうほう',deText("de.p0.80a18c72738d"),'chiryouhou'],['しんりょうか',deText("de.p0.cdd010648fa2"),'shinryouka'],['けんこうしんだん',deText("de.p0.949e74b7dc13"),'kenkou shindan'],['けんこうほけん',deText("de.p0.4269a9af9ad2"),'kenkou hoken'],['ほけんりょう',deText("de.p0.9aaafee20a4d"),'hokenryou'],['かんじゃすう',deText("de.p0.bf2009ece7e4"),'kanja suu'],['いりょうきかん',deText("de.p0.90c218dba34f"),'iryou kikan'],['いりょうひ',deText("de.p0.2afa493a30bb"),'iryouhi'],['にゅういんひ',deText("de.p0.226cc0d9ec97"),'nyuuinhi'],['かんご',deText("de.p0.e5797d361eab"),'kango'],['かんごきろく',deText("de.p0.24f8a46037e2"),'kango kiroku'],['しんたいけんさ',deText("de.130a74bffc9a"),'shintai kensa'],['けつえきけんさ',deText("de.p0.a65e98622b31"),'ketsueki kensa'],['にょうけんさ',deText("de.p0.267644a899cd"),'nyou kensa'],['ほうしゃせん',deText("de.p0.e57284dc8919"),'houshasen'],['ほうしゃせんちりょう',deText("de.p0.378a25344870"),'houshasen chiryou'],['とうつう',deText("de.p0.066e8c34aef8"),'toutsuu'],['かんわけあ',deText("de.p0.7cfda425c29c"),'kanwa kea'],['しょくじりょうほう',deText("de.8dc7a55afdb2"),'shokuji ryouhou'],['りはびり',deText("de.p0.e25d2d9a3843"),'rihabiri'],['こうれいしゃいりょう',deText("de.p0.eafaba048e1c"),'koureisha iryou'],['しょうにいりょう',deText("de.p0.4ab357b6ae2c"),'shouni iryou'],['いりょうそうだん',deText("de.p0.36ee6a720d4e"),'iryou soudan'],['じゅしん',deText("de.p0.cd6fddaee2a5"),'jushin']
);
units.find(u=>u.id==='food').items.push(
 ['もも',deText("de.p0.34c30ceb76a6"),'momo'],['なし',deText("de.p0.a06a31e646e0"),'nashi'],['ぶどう',deText("de.p0.f3d9931434f4"),'budou'],['いちご',deText("de.p0.968bffddd756"),'ichigo'],['すいか',deText("de.p0.0312250591ea"),'suika'],['れもん',deText("de.p0.b536af0f3d8e"),'remon'],['ばなな',deText("de.p0.2da2aaf8e0c8"),'banana'],['ぱん',deText("de.p0.5c6c55782869"),'pan'],['ちーず',deText("de.69e9331821c0"),'chiizu'],['こーひー',deText("de.p0.7d86f6bfe3d9"),'koohii']
);
units.find(u=>u.id==='kitchen2').items.push(
 ['おたま',deText("de.2a7365849b26"),'otama'],['すりばち',deText("de.f1e7af3f7cad"),'suribachi'],['おろしがね',deText("de.p0.417ee82a6619"),'oroshigane'],['あみ',deText("de.p0.2f2f74b65468"),'ami'],['ふきん',deText("de.145fed5ea1b7"),'fukin'],['みずきりかご',deText("de.p0.981e2ffa6410"),'mizukiri kago'],['けいりょうかっぷ',deText("de.p0.ce98b79b27b6"),'keiryou kappu'],['けいりょうすぷーん',deText("de.cfbdb5d8bb26"),'keiryou supuun'],['ぼうる',deText("de.4afe2e295aae"),'bouru'],['ばっと',deText("de.p0.eb8c75888f72"),'batto'],['むしき',deText("de.p0.3456fa81d30d"),'mushiki'],['やかん',deText("de.p0.6bcac3517ce9"),'yakan'],['おしぼり',deText("de.p0.cf79d08e64af"),'oshibori'],['らっぷ',deText("de.p0.11cd3f4d9b4f"),'rappu'],['あるみほいる',deText("de.p0.9b729d4c9f09"),'arumi hoiru']
);
units.find(u=>u.id==='technology2').items.push(
 ['じんこうちのう',deText("de.7d8912e13bd4"),'jinkou chinou'],['きかいがくしゅう',deText("de.p0.b7b06619d20d"),'kikai gakushuu'],['でーたべーす',deText("de.p0.f1b3ad558509"),'deetabeesu'],['じょうほうせきゅりてぃ',deText("de.p0.ea97a7a8360e"),'jouhou sekyuriti'],['さいばーこうげき',deText("de.p0.b76a2985d8d1"),'saibaa kougeki'],['ふせいあくせす',deText("de.p0.61805c28a84b"),'fusei akusesu'],['でんししょうめい',deText("de.p0.9d8d38c3f920"),'denshi shoumei'],['こじんにんしょう',deText("de.3111ca86e853"),'kojin ninshou'],['でんしけいやく',deText("de.p0.588bdf89ab71"),'denshi keiyaku'],['ぶろっくちぇーん',deText("de.p0.efe3fbaa6db3"),'burokku cheen'],['じょうほうつうしん',deText("de.89a39df736d8"),'jouhou tsuushin'],['つうしんりょう',deText("de.p0.ff2dd5c81ddb"),'tsuushin ryou'],['こうそくつうしん',deText("de.p0.8d5d086e7418"),'kousoku tsuushin'],['つうしんしょうがい',deText("de.p0.5cfe139e1d45"),'tsuushin shougai'],['でんぱ',deText("de.p0.ce404e61290d"),'denpa'],['こうせん',deText("de.p0.69b4b51d4c01"),'kousen'],['でんししょせき',deText("de.p0.7ef4e0b68cba"),'denshi shoseki'],['おんせいにんしき',deText("de.p0.c807c48781cf"),'onsei ninshiki'],['じどうほんやく',deText("de.4546ed6c974d"),'jidou honyaku'],['がぞうにんしき',deText("de.p0.d3000db4c71c"),'gazou ninshiki'],['あんぜんせい',deText("de.p0.9bea8ee87fcb"),'anzensei'],['ふくごうか',deText("de.2134f51c07cd"),'fukugouka'],['しんらいせい',deText("de.9a2b3ef7bf8c"),'shinraisei'],['かどうりつ',deText("de.p0.0d84c4982aa0"),'kadouritsu'],['でんししゅっせき',deText("de.p0.2200294ab7d2"),'denshi shusseki']
);
units.find(u=>u.id==='words').items.push(
 ['はこ',deText("de.p0.59bbcec60276"),'hako'],['しんぶん',deText("de.p0.ab438ca0b018"),'shinbun'],['ざっし',deText("de.p0.7802ca129d1a"),'zasshi'],['かみぶくろ',deText("de.7dd45acc8b4b"),'kamibukuro'],['えんぴつ',deText("de.p0.2ada35a24148"),'enpitsu'],['けしごむ',deText("de.p0.aeae28c66613"),'keshigomu'],['のーと',deText("de.p0.7b056d0700ee"),'nooto'],['はさみ',deText("de.p0.14cd975795fd"),'hasami'],['じょうぎ',deText("de.p0.b8a20136d65b"),'jougi'],['いろえんぴつ',deText("de.p0.37796d3c71e6"),'iroenpitsu'],['といれ',deText("de.p0.0f34713f900d"),'toire'],['せんめんじょ',deText("de.p0.d7da1dbb8ab6"),'senmenjo'],['すりっぱ',deText("de.p0.22e6e527868b"),'surippa'],['くし',deText("de.p0.7f811191c541"),'kushi'],['かがみ',deText("de.p0.890cf0aae2c4"),'kagami'],['かぎ',deText("de.3e92d0cd4a7f"),'kagi'],['まど',deText("de.p0.a35dca468a0b"),'mado'],['いす',deText("de.p0.79d17a4c150e"),'isu'],['でんき',deText("de.p0.603eca7210bc"),'denki'],['でんとう',deText("de.p0.ab26502a73c0"),'dentou'],['いりぐち',deText("de.p0.4dadb7f4ebb6"),'iriguchi'],['でぐち',deText("de.p0.64137e71baa2"),'deguchi'],['くつべら',deText("de.5c8f5d48c3c1"),'kutsubera'],['せっけん',deText("de.p0.7bab0bdc4005"),'sekken'],['ぞうきん',deText("de.p0.e3d6eeb95edb"),'zoukin']
);
units.find(u=>u.id==='politics2').items.push(
 ['せいじてきはんだん',deText("de.788cef466653"),'seijiteki handan'],['こうきょうとうし',deText("de.330470c608cf"),'koukyou toushi'],['せいさくゆうせんじゅんい',deText("de.6d49a4a38b91"),'seisaku yuusen jun i'],['せいさくこうか',deText("de.014466386733"),'seisaku kouka'],['せいさくじっし',deText("de.7b1af333d099"),'seisaku jisshi'],['ぎょうせいかいかく',deText("de.p0.49d78d5498e8"),'gyousei kaikaku'],['こっかせんりゃく',deText("de.p0.5fb590f666d0"),'kokka senryaku'],['ちほうせいさく',deText("de.p0.607009fcc2f4"),'chihou seisaku'],['こくさいせいじ',deText("de.p0.634cff3c7073"),'kokusai seiji'],['せいじしゅたい',deText("de.p0.fe9db7df8c38"),'seiji shutai'],['せいじてきしゅうきょう',deText("de.p0.b2b2d1ebbf41"),'seijiteki shukyou'],['せいじしんらい',deText("de.p0.ed33948eee67"),'seiji shinrai'],['せいじさんかりつ',deText("de.p0.d4f28f33238c"),'seiji sanka ritsu'],['ぎいんていすう',deText("de.e89c9a2aa089"),'giin teisuu'],['かいはつえんじょ',deText("de.p0.0afb7e3708b3"),'kaihatsu enjo'],['こくさいふんそう',deText("de.p0.a9d5f2d03a05"),'kokusai funsou'],['へいわこうしょう',deText("de.p0.ba61870bd590"),'heiwa koushou'],['こくさいほうじん',deText("de.p0.fdc0bcb3dcdb"),'kokusai houjin'],['たいがいせいさく',deText("de.1a8ec75a5ef6"),'taigai seisaku'],['こくさいじょうやく',deText("de.p0.a0c42360cf5c"),'kokusai jouyaku'],['こくさいきょうてい',deText("de.p0.4603bba9280c"),'kokusai kyoutei'],['みんしゅてき',deText("de.p0.bba4cf842081"),'minshuteki'],['せいとうせい',deText("de.62ae39484f0c"),'seitousei'],['こうきょうせいさく',deText("de.203fa01678cb"),'koukyou seisaku'],['せいじてきちゅうりつ',deText("de.1a2508d117d7"),'seijiteki chuuritsu']
);
units.find(u=>u.id==='business').items.push(
 ['きぎょうかんり',deText("de.p0.bce575effa7b"),'kigyou kanri'],['けいえいかんり',deText("de.p0.63cecca67b70"),'keiei kanri'],['とうしけいかく',deText("de.p0.5852c5e6ba28"),'toushi keikaku'],['とうしりえきりつ',deText("de.p0.6a43e7889f16"),'toushi rieki ritsu'],['しさんうんよう',deText("de.d2cda68eff9b"),'shisan unyou'],['ざいむせいさく',deText("de.p0.fa4ce2c210ad"),'zaimu seisaku'],['けいえいせんりゃく',deText("de.p0.2403f78f1f06"),'keiei senryaku'],['じぎょうぶんせき',deText("de.462a62320b9c"),'jigyou bunseki'],['そんえきぶんきてん',deText("de.p0.dce11a806b16"),'son eki bunki ten'],['こきゃくかち',deText("de.p0.9d4e694ed2d6"),'kokyaku kachi'],['しょうひんせい',deText("de.eed54424ac39"),'shouhin sei'],['せいさんせい',deText("de.7b8c23167ecc"),'seisansei'],['こすとさくげん',deText("de.p0.f432dc30bdd1"),'kosuto sakugen'],['じゅようよそく',deText("de.p0.13c75c663d45"),'juyou yosoku'],['しじょうどうこう',deText("de.p0.fc2b4cb40a68"),'shijou doukou'],['きょうきゅうりょう',deText("de.p0.a3d1f018ee61"),'kyoukyuu ryou'],['はんばいりょく',deText("de.p0.d9e70a8f641d"),'hanbairyoku'],['こうこくせんりゃく',deText("de.p0.a83af0f19ca2"),'koukoku senryaku'],['こきゃくたいおう',deText("de.p0.98b2607b94b9"),'kokyaku taiou'],['ちょうたつ',deText("de.p0.5ca711d36004"),'choutatsu'],['ざいこかんり',deText("de.p0.e70e2fd2b717"),'zaiko kanri'],['けいやくこうりつ',deText("de.p0.c597c4a5e94b"),'keiyaku kouritsu'],['ぎょうむかいぜん',deText("de.07f3e72e8820"),'gyoumu kaizen'],['きぎょうれんけい',deText("de.p0.5083300ed4d9"),'kigyou renkei'],['けいえいきばん',deText("de.p0.c72aeea9fc2f"),'keiei kiban']
);
units.find(u=>u.id==='community2').items.push(
 ['ちいきぼうさい',deText("de.p0.e690e56aed4b"),'chiiki bousai'],['ぼうさいくんれん',deText("de.7a456cc923ee"),'bousai kunren'],['じゅんかい',deText("de.p0.76fca415c85f"),'junkai'],['みまもり',deText("de.28f7a867551b"),'mimamori'],['みまもりたい',deText("de.p0.6e2770495dd4"),'mimamoritai'],['せいそうかつどう',deText("de.p0.70b9358b342a"),'seisou katsudou'],['ごみひろい',deText("de.480cd912d0b2"),'gomi hiroi'],['こうれいしゃしえん',deText("de.809ea73dae28"),'koureisha shien'],['こそだてしえん',deText("de.1d52afa1eafd"),'kosodate shien'],['こどもかい',deText("de.p0.4e375cf46157"),'kodomokai'],['あいさつうんどう',deText("de.066d44bcfbe3"),'aisatsu undou'],['こうほうし',deText("de.p0.3891d4fd11e1"),'kouhoushi'],['ちいきほうそう',deText("de.p0.2dc5ba32aec1"),'chiiki housou'],['じゅうみんひょう',deText("de.p0.82eab6b36407"),'juuminhyou'],['せたい',deText("de.p0.31c667c5512c"),'setai'],['じゅうみん',deText("de.p0.2ce5314ca567"),'juumin'],['かいちょう',deText("de.p0.80dede86a541"),'kaichou'],['やくいん',deText("de.p0.99c7b4fcdd3c"),'yakuin'],['そうかい',deText("de.p0.3aafa1803096"),'soukai'],['ぎじろく',deText("de.p0.04ddaa588edf"),'gijiroku'],['かいひ',deText("de.p0.6116f12fdd79"),'kaihi'],['こうえき',deText("de.p0.cea0465c6499"),'koueki'],['ちいきれんけい',deText("de.p0.a94eeb440a0c"),'chiiki renkei'],['たすけあい',deText("de.p0.d81309888ea7"),'tasukeai'],['ぼらんてぃあかつどう',deText("de.56b9019b58ad"),'borantia katsudou']
);
units.find(u=>u.id==='health2').items.push(
 ['ないか',deText("de.p0.ddff3fc350e6"),'naika'],['げか',deText("de.p0.524a3cffa7d7"),'geka'],['しょうにか',deText("de.p0.4ab357b6ae2c"),'shounika'],['がんか',deText("de.p0.0cce277e1c53"),'ganka'],['しか',deText("de.p0.e8b72b21e6f0"),'shika'],['せいしんか',deText("de.p0.6e2b0749572b"),'seishinka'],['びょうとう',deText("de.p0.142232aea0f5"),'byoutou'],['がいらい',deText("de.p0.9050ae109272"),'gairai'],['しんさつ',deText("de.81c6127aad07"),'shinsatsu'],['しんだん',deText("de.p0.3f1c632a028f"),'shindan'],['ちりょう',deText("de.p0.0054a6bd208d"),'chiryou'],['とうやく',deText("de.p0.c29e74fc2f01"),'touyaku'],['ふくさよう',deText("de.p0.facc2e9bda5d"),'fukusayou'],['かんじゃ',deText("de.p0.b45b428a70c2"),'kanja'],['かんごし',deText("de.p0.2e5ee6fc56ef"),'kangoshi'],['いし',deText("de.eb1fcb810243"),'ishi'],['けんおん',deText("de.p0.427eabe8dd5e"),'kenon'],['けつあつ',deText("de.p0.bd6f65dbe00a"),'ketsuatsu'],['たいおん',deText("de.8ecbc951f3b7"),'taion'],['しんぱく',deText("de.p0.c42511eb5af3"),'shinpaku'],['つういん',deText("de.5c1ba8994463"),'tsuuin'],['ほうたい',deText("de.p0.9430dee0da88"),'houtai'],['しょうどく',deText("de.p0.237ffaa57fa1"),'shoudoku'],['まんせい',deText("de.p0.dee9766bc935"),'mansei'],['きゅうせい',deText("de.p0.807430ece247"),'kyuusei']
);
units.find(u=>u.id==='office').items.push(
 ['めーる',deText("de.p0.9eeffe4b7b6e"),'meeru'],['でんわかいぎ',deText("de.p0.fceb6cbc4251"),'denwa kaigi'],['びでおかいぎ',deText("de.p0.cfc1a182004f"),'bideo kaigi'],['しゅっせきしゃ',deText("de.p0.9e33d99fe8b9"),'shusseki sha'],['けっせき',deText("de.p0.3e537fc68797"),'kesseki'],['ぎだい',deText("de.p0.d8008fbbe452"),'gidai'],['しんぎ',deText("de.p0.7dbba99eb090"),'shingi'],['けっていじこう',deText("de.p0.5ef2eca931ec"),'kettei jikou'],['ほうこくしょ',deText("de.p0.bb5597fa219c"),'houkokusho'],['ていあんしょ',deText("de.p0.effaa18cb227"),'teiansho'],['しりょう',deText("de.p0.1e879a942da8"),'shiryou'],['そえじょう',deText("de.p0.8193af0d4e6d"),'soejou'],['めいし',deText("de.p0.238a2be5220f"),'meishi'],['しゃない',deText("de.p0.7663dc026855"),'shanai'],['しゃがい',deText("de.d070c47ec839"),'shagai'],['ほんしゃ',deText("de.p0.794c4dbba1a8"),'honsha'],['してん',deText("de.p0.89e88360948c"),'shiten'],['そうむ',deText("de.p0.6f6f3011fd62"),'soumu'],['けいり',deText("de.p0.aa98cd087672"),'keiri'],['じんじ',deText("de.p0.c031b1d1d715"),'jinji'],['はっちゅう',deText("de.p0.d27dbfd4e9a1"),'hacchuu'],['のうひん',deText("de.264d924c9270"),'nouhin'],['はっそう',deText("de.p0.31e5fb297756"),'hassou'],['ざいむ',deText("de.p0.b973c62a776c"),'zaimu'],['けいえい',deText("de.2e937f551ef2"),'keiei']
);
units.find(u=>u.id==='cooking').items.push(
 ['すりおろす',deText("de.p0.030e92da4bb1"),'suriorosu'],['きざむ',deText("de.p0.3e71ee1f3ff2"),'kizamu'],['つぶす',deText("de.b0d9d2a0ca26"),'tsubusu'],['こす',deText("de.p0.95d832bb60bf"),'kosu'],['ぬる',deText("de.p0.67dd4fc841a5"),'nuru'],['つけこむ',deText("de.p0.1deddfcb216c"),'tsukekomu'],['ねかせる',deText("de.p0.da21d5bd9757"),'nekaseru'],['こねる',deText("de.p0.3666593b140d"),'koneru'],['のばす',deText("de.p0.dec42c1bf2ed"),'nobasu'],['かためる',deText("de.p0.0f2340efff0e"),'katameru'],['とかす',deText("de.4ba0252abbfd"),'tokasu'],['あわだてる',deText("de.p0.0841bfbf0c1b"),'awadateru'],['からめる',deText("de.b30c9fd6468e"),'karameru'],['ふりかける',deText("de.34735b0b586b"),'furikakeru'],['まぶす',deText("de.50af347275f2"),'mabusu'],['ひたす',deText("de.p0.059a2e575eba"),'hitasu'],['しぼる',deText("de.p0.dd5c518f2a49"),'shiboru'],['むく',deText("de.6a7ba148aa8c"),'muku'],['ほぐす',deText("de.p0.79b981b516d6"),'hogusu'],['こまぎれ',deText("de.db1ed5c3498f"),'komagire'],['みじんぎり',deText("de.p0.de9c82b8908e"),'mijingiri'],['せんぎり',deText("de.p0.adf5bef4d8cc"),'sengiri'],['うすぎり',deText("de.9fc627c55cc2"),'usugiri'],['あつぎり',deText("de.p0.09b60140bb43"),'atsugiri'],['ひとくちだい',deText("de.b238b03497aa"),'hitokuchidai']
);
units.find(u=>u.id==='environment2').items.push(
 ['かんきょうほぜん',deText("de.p0.12a94d52282d"),'kankyou hozen'],['しぜんほご',deText("de.p0.5009d58d6815"),'shizen hogo'],['しぜんさいがい',deText("de.p0.f3aab88b773b"),'shizen saigai'],['こうがい',deText("de.p0.0e443e13da19"),'kougai'],['そうおん',deText("de.4065366275be"),'souon'],['しんりんはかい',deText("de.266dbba2a1fb"),'shinrin hakai'],['さばくか',deText("de.p0.dd4d4dc183d7"),'sabakuha'],['かんきょうえいきょう',deText("de.p0.297e25c1535c"),'kankyou eikyou'],['かんきょうきじゅん',deText("de.p0.ac4013d8bed5"),'kankyou kijun'],['かんきょうもんだい',deText("de.p0.13c546303465"),'kankyou mondai'],['しげんごみ',deText("de.p0.f406c0f4e697"),'shigen gomi'],['ゆうがいぶっしつ',deText("de.p0.aa68dde943e7"),'yuugai busshitsu'],['はいすい',deText("de.p0.c5ee5f5b7671"),'haisui'],['はいきぶつ',deText("de.p0.b7c782c19ee1"),'haikibutsu'],['しょぶん',deText("de.p0.5d84f41750da"),'shobun'],['しょうきゃく',deText("de.p0.84f1edb3641f"),'shoukyaku'],['うめたて',deText("de.f1d609e7a2ac"),'umetate'],['かんきょうぜい',deText("de.p0.de1c29d82881"),'kankyou zei'],['かんきょうほう',deText("de.p0.5e97e57b350b"),'kankyou hou'],['えこかー',deText("de.p0.7a4d2d90f0eb"),'eko kaa'],['でんきじどうしゃ',deText("de.p0.9bb93cbfe031"),'denki jidousha'],['ふんじん',deText("de.p0.5bf9457d7a68"),'funjin'],['しぜんえねるぎー',deText("de.p0.77da57672ca9"),'shizen enerugii'],['しょうひでんりょく',deText("de.p0.b7044f8899c6"),'shouhi denryoku'],['かんきょうきょういく',deText("de.p0.835cbdcfc704"),'kankyou kyouiku']
);
units.find(u=>u.id==='society').items.push(
 ['こくみん',deText("de.ba7e96bc08dc"),'kokumin'],['せんきょけん',deText("de.p0.62b11d192751"),'senkyoken'],['ひょうけつ',deText("de.p0.bd17bdf20b72"),'hyouketsu'],['ぎあん',deText("de.p0.4fdbe5d47845"),'gian'],['かいせい',deText("de.789556e1cdee"),'kaisei'],['じょうれい',deText("de.p0.7fe49eb56a23"),'jourei'],['こうむいん',deText("de.p0.aba6f8ca7b9d"),'koumuin'],['しょくいん',deText("de.bcc615c67c10"),'shokuin'],['ちほう',deText("de.p0.39d8184edc44"),'chihou'],['ちほうじち',deText("de.p0.f6429f7915fe"),'chihou jichi'],['しゅうぜい',deText("de.p0.9b3d065a50fa"),'shuuzei'],['ふくし',deText("de.p0.fb605572aecd"),'fukushi'],['しゃかいほしょう',deText("de.p0.fed1269e8f22"),'shakai hoshou'],['ねんきん',deText("de.p0.c9f79d5fd8b3"),'nenkin'],['ほいく',deText("de.p0.21c261ff142e"),'hoiku'],['がくどうほいく',deText("de.p0.cef9eae1d099"),'gakudou hoiku'],['こうれいか',deText("de.ac2bf0addd14"),'koureika'],['しょうしか',deText("de.8508e748186f"),'shoushika'],['しょうがいしゃ',deText("de.fe12599d5e67"),'shougaisha'],['しゃかいふっき',deText("de.p0.b75706e1d6ac"),'shakai fukki'],['ぼうりょく',deText("de.p0.45da7c89477f"),'bouryoku'],['ぎゃくたい',deText("de.p0.7eb7085f0f2a"),'gyakutai'],['さいばん',deText("de.p0.c9f7d74ac377"),'saiban'],['こくさいしゃかい',deText("de.p0.2c22e85aede8"),'kokusai shakai'],['じんどうしえん',deText("de.0a5c35c4d5bc"),'jindou shien']
);
units.find(u=>u.id==='work').items.push(
 ['しょくば',deText("de.p0.a805200c08a4"),'shokuba'],['しょくしゅ',deText("de.p0.99ef937adde1"),'shokushu'],['しょくれき',deText("de.p0.6d53fb0ad106"),'shokureki'],['しかく',deText("de.p0.43444c5b4be0"),'shikaku'],['のうりょく',deText("de.95a34e460d55"),'nouryoku'],['せんもんせい',deText("de.p0.d7e52d623d56"),'senmonsei'],['じっせき',deText("de.p0.11dd266dcfaf"),'jisseki'],['きゅうよ',deText("de.344404037fc0"),'kyuuyo'],['しょうよ',deText("de.p0.5d2890a07b66"),'shouyo'],['ろうどうじかん',deText("de.p0.70a69571a49f"),'roudou jikan'],['きんむ',deText("de.p0.e8937855708d"),'kinmu'],['ふくぎょう',deText("de.ff6fd4fa57ec"),'fukugyou'],['ざいたくきんむ',deText("de.674892d2aaba"),'zaitaku kinmu'],['しょくばかんきょう',deText("de.p0.e927ecba5959"),'shokuba kankyou'],['ろうどうじょうけん',deText("de.p0.274b7dc18c5e"),'roudou jouken'],['さいようめんせつ',deText("de.832413cdc060"),'saiyou mensetsu'],['おうぼ',deText("de.p0.e7debb0979ac"),'oubo'],['ぼしゅう',deText("de.p0.ec3205908cc1"),'boshuu'],['こうしん',deText("de.18135888fe1f"),'koushin'],['かいこ',deText("de.p0.6f028841c365"),'kaiko'],['しゃないけんしゅう',deText("de.p0.4432cda934a6"),'shanai kenshuu'],['じこしょうかい',deText("de.p0.4a72fea003a1"),'jiko shoukai'],['めんだん',deText("de.e39f0c470682"),'mendan'],['しょくむ',deText("de.p0.71b2dd38a3c5"),'shokumu'],['ひきつぎ',deText("de.08485f3c37f6"),'hikitsugi']
);
units.find(u=>u.id==='clothing').items.push(
 ['ながそで',deText("de.ba5fdaf4f24f"),'nagasode'],['はんそで',deText("de.d4961277e82e"),'hansode'],['えり',deText("de.p0.0bb9619e2cec"),'eri'],['そで',deText("de.ef4ffbc46dd0"),'sode'],['すそ',deText("de.p0.9899abe4dd56"),'suso'],['ぽけっと',deText("de.p0.c7748e70496c"),'poketto'],['ぼたん',deText("de.p0.e8e8e0d807c2"),'botan'],['ちゃっく',deText("de.e2259bff31a2"),'chakku'],['ぬいめ',deText("de.p0.4f99530b26b0"),'nuime'],['うらじ',deText("de.p0.6a01c1688cf9"),'uraji'],['たんもの',deText("de.p0.5220a3c0642d"),'tanmono'],['きじ',deText("de.p0.7474851af613"),'kiji'],['あつで',deText("de.p0.b89e4594fe49"),'atsude'],['うすで',deText("de.baf6bdcb57fe"),'usude'],['きゅうくつ',deText("de.p0.2b919d9d05bb"),'kyuukutsu'],['ゆったり',deText("de.p0.dc039e280073"),'yuttari'],['ぴったり',deText("de.p0.b82619420387"),'pittari'],['りゅうこう',deText("de.p0.d6f88b01a843"),'ryuukou'],['しちゃく',deText("de.p0.0270954c88f7"),'shichaku'],['さいず',deText("de.de632de9c125"),'saizu'],['みずぎ',deText("de.p0.1417fc6023e9"),'mizugi'],['ぱじゃま',deText("de.p0.b2c8a348b042"),'pajama'],['ながぐつ',deText("de.p0.3e6ec96ba0a0"),'nagagutsu'],['うわぎ',deText("de.p0.9d7d9656e052"),'uwagi'],['したぎ',deText("de.383d59905f18"),'shitagi']
);
units.find(u=>u.id==='geography').items.push(
 ['ちけい',deText("de.ec22be29355e"),'chikei'],['さんみゃく',deText("de.p0.ba9d9c470ac0"),'sanmyaku'],['こうげん',deText("de.p0.9405bdbdb425"),'kougen'],['ぼんち',deText("de.p0.b5ee641984b4"),'bonchi'],['みさき',deText("de.p0.4e965a31b349"),'misaki'],['わん',deText("de.p0.e9b2e7bfa1d3"),'wan'],['ないりく',deText("de.p0.09639c4987e3"),'nairiku'],['りくち',deText("de.5d38949ed3e7"),'rikuchi'],['すいめん',deText("de.033a29e30e91"),'suimen'],['しんかい',deText("de.p0.9226edc05b29"),'shinkai'],['かいこう',deText("de.p0.4661432c7383"),'kaikou'],['さんごしょう',deText("de.p0.8cdf2ba04d69"),'sangoshou'],['さんちょう',deText("de.p0.ef88234d16b2"),'sanchou'],['ふもと',deText("de.205c256ce747"),'fumoto'],['しゃめん',deText("de.i74.a25e0d0cec87"),'shamen'],['がけ',deText("de.p0.84a1e7eb29ca"),'gake'],['いわば',deText("de.58c3f5be861b"),'iwaba'],['すいげん',deText("de.p0.1a7de588bb8e"),'suigen'],['かわぐち',deText("de.e86cea817840"),'kawaguchi'],['かわぞこ',deText("de.p0.39910add7be8"),'kawazoko'],['こうずい',deText("de.85e2d32302bb"),'kouzui'],['こうずいげん',deText("de.9b3c3824fe2f"),'kouzuigen'],['ちそう',deText("de.p0.8a64234976b9"),'chisou'],['ちひょう',deText("de.c013c908d8a0"),'chihyou'],['かんそうちたい',deText("de.p0.e25645823c0c"),'kansou chitai']
);
units.find(u=>u.id==='relationships').items.push(
 ['しんせつ',deText("de.p0.00261fc83bbd"),'shinsetsu'],['しんぼう',deText("de.p0.d5c3d177f975"),'shinbou'],['おもいやり',deText("de.df3e47622add"),'omoiyari'],['こうどう',deText("de.p0.5de7cff83850"),'koudou'],['たいど',deText("de.p0.206e0c1ec0e5"),'taido'],['しぐさ',deText("de.p0.b1aac70484e4"),'shigusa'],['ひょうじょう',deText("de.p0.6ad8dff68833"),'hyoujou'],['ほんね',deText("de.p0.396f9d8ab291"),'honne'],['たてまえ',deText("de.5504010c2ac2"),'tatemae'],['うわさ',deText("de.26d0a2a0873e"),'uwasa'],['ひみつ',deText("de.p0.71d1482fde0f"),'himitsu'],['なやみ',deText("de.p0.98c5f2dd9e79"),'nayami'],['なぐさめる',deText("de.50a3e55a6aa0"),'nagusameru'],['はげます',deText("de.p0.25341d1a75a1"),'hagemasu'],['ゆるす',deText("de.p0.1ac8daaa0e70"),'yurusu'],['ことわる',deText("de.p0.ec2b69e17815"),'kotowaru'],['うけいれる',deText("de.p0.b3e4080253fa"),'ukeireru'],['たのむ',deText("de.p0.8ffbd4c35c65"),'tanomu'],['こたえる',deText("de.p0.ec17cc36a682"),'kotaeru'],['つたえる',deText("de.b42e47afe792"),'tsutaeru'],['きく',deText("de.549c026ebfc3"),'kiku'],['うなずく',deText("de.p0.7baa5095193f"),'unazuku'],['しょうたいする',deText("de.p0.5a9005aa3021"),'shoutai suru'],['でむかえる',deText("de.b07fc1339a0b"),'demukaeru'],['みおくる',deText("de.p0.46739743054b"),'miokuru']
);
units.find(u=>u.id==='music2').items.push(
 ['ちょうし',deText("de.p0.2f74ea435911"),'choushi'],['わおん',deText("de.p0.54ba943580e1"),'waon'],['ふし',deText("de.p0.9064614b532a"),'fushi'],['ひびき',deText("de.p0.2c9982247f7b"),'hibiki'],['はく',deText("de.p0.fcf548c0726c"),'haku'],['びょうし',deText("de.7b877fb06ded"),'byoushi'],['てんぽ',deText("de.p0.899658e27a6c"),'tenpo'],['きょくちょう',deText("de.p0.551f88f21c47"),'kyokuchou'],['ちょうおん',deText("de.p0.03df71d4fc90"),'chouon'],['おんしょく',deText("de.p0.cd0197b328e1"),'onshoku'],['くちぶえ',deText("de.9552c6397c3a"),'kuchibue'],['がくてん',deText("de.p0.3de83d7abda4"),'gakuten'],['どれみ',deText("de.p0.4352a2a5a685"),'doremi'],['おんさ',deText("de.p0.9a5664d7e9fb"),'onsa'],['めとろのーむ',deText("de.p0.9c7669e9a251"),'metoronomu'],['ちゅーなー',deText("de.d0aa25a08d70"),'chuunaa'],['ぴっく',deText("de.p0.a5db195b1242"),'pikku'],['ばち',deText("de.p0.29680e931d95"),'bachi'],['ぺだる',deText("de.p0.40744d63228a"),'pedaru'],['ゆびづかい',deText("de.p0.7aa3ef46c1bc"),'yubizukai'],['れんしゅうきょく',deText("de.96c3dce8f63a"),'renshuukyoku'],['えんそうかい',deText("de.ec29c6433635"),'ensoukai'],['おんがくしつ',deText("de.p0.149a70667d0e"),'ongakushitsu'],['えんそうしゃ',deText("de.p0.84ebee0ac62f"),'ensousha'],['ひょうげんりょく',deText("de.p0.010b5727497f"),'hyougenryoku']
);
units.find(u=>u.id==='arts').items.push(
 ['すいさい',deText("de.p0.b522f5aab335"),'suisai'],['あぶらえ',deText("de.3f5ef5052aaa"),'aburae'],['にほんが',deText("de.p0.428ea7b90e38"),'nihonga'],['すみえ',deText("de.p0.444a31a84f63"),'sumie'],['ちょうこく',deText("de.p0.b236c74141ff"),'choukoku'],['ぞうけい',deText("de.p0.3ba40a6f333b"),'zoukei'],['とうげい',deText("de.24354ec706bb"),'tougei'],['やきもの',deText("de.p0.e849b9c6cffb"),'yakimono'],['しょどう',deText("de.p0.66d78c72be6b"),'shodou'],['しゃしんてん',deText("de.p0.16d3be23fce8"),'shashinten'],['びじゅつさくひん',deText("de.p0.f051081b09e2"),'bijutsu sakuhin'],['がざい',deText("de.p0.2a93fe9e7dab"),'gazai'],['えのぐ',deText("de.p0.e3550c02ec73"),'enogu'],['ふで',deText("de.p0.2d6dced7618f"),'fude'],['すずり',deText("de.p0.02f08f7fed30"),'suzuri'],['すみ',deText("de.p0.05fb5a84b850"),'sumi'],['かんしょう',deText("de.p0.f171f86a915b"),'kanshou'],['ひょうろん',deText("de.p0.6c4c86631687"),'hyouron'],['がろう',deText("de.p0.754b01a5c2e0"),'garou'],['そうてい',deText("de.p0.9fcb8ea7673e"),'soutei'],['いしょう',deText("de.2af72948ba5a"),'ishou'],['てんじ',deText("de.9480fe7c2df1"),'tenji'],['こうさく',deText("de.p0.d22e7776bb5a"),'kousaku'],['はいけい',deText("de.p0.6ea4ea25fb03"),'haikei'],['いろづかい',deText("de.p0.d15146caf8fb"),'irozukai']
);
units.find(u=>u.id==='science2').items.push(
 ['けんきゅうしゃ',deText("de.p0.43295887334c"),'kenkyuusha'],['けんきゅうきばん',deText("de.p0.7beb92d83566"),'kenkyuu kiban'],['けんきゅうひ',deText("de.p0.4d36174f6dd2"),'kenkyuuhi'],['けんきゅうかい',deText("de.p0.7c63d8fb7b97"),'kenkyuukai'],['じっけんしつ',deText("de.p0.476e45969646"),'jikkenshitsu'],['しけんかん',deText("de.p0.db6497ee1e71"),'shikenkan'],['びーかー',deText("de.p0.550ffe5a538e"),'biikaa'],['ふらすこ',deText("de.p0.37db295178e7"),'furasuko'],['ぴぺっと',deText("de.p0.b3b0e6db13ce"),'pipetto'],['けんびきょう',deText("de.p0.2fea3a361966"),'kenbikyou'],['ぼうえんきょう',deText("de.p0.9c3b2b048f72"),'bouenkyou'],['てんびん',deText("de.p0.d233ab587a95"),'tenbin'],['おんどけい',deText("de.p0.03cd0fa6ee6d"),'ondokei'],['でんりゅう',deText("de.p0.279db769f368"),'denryuu'],['でんあつ',deText("de.p0.7a792abf6a8c"),'denatsu'],['じしゃく',deText("de.p0.d7f87f222d12"),'jishaku'],['はんのう',deText("de.p0.28c69aa1df8b"),'hannou'],['しつりょう',deText("de.p0.a5d4c9da464f"),'shitsuryou'],['たいせき',deText("de.p0.9111b3c98294"),'taiseki'],['ひょうほん',deText("de.p0.132e8d438420"),'hyouhon'],['さいしゅう',deText("de.p0.64203e7f155e"),'saishuu'],['けんしょう',deText("de.7e6cf4304bec"),'kenshou'],['さいげんせい',deText("de.p0.9a1fd2057260"),'saigensei'],['ゆういさ',deText("de.p0.da24a7b7e1a7"),'yuuisa'],['ちょうさけっか',deText("de.p0.64846a9f6980"),'chousa kekka']
);
units.find(u=>u.id==='economy2').items.push(
 ['かわせ',deText("de.p0.6f47a1b5cdcd"),'kawase'],['かわせそうば',deText("de.p0.0be90a0a430a"),'kawase souba'],['てすうりょう',deText("de.cd337bfec079"),'tesuuryou'],['ふりこみ',deText("de.d5c2c1f3c6e5"),'furikomi'],['ひきだし',deText("de.p0.6c79c0ed4b83"),'hikidashi'],['ざんだか',deText("de.p0.f36b4eefb285"),'zandaka'],['つうちょう',deText("de.p0.b94efde61fff"),'tsuuchou'],['かーど',deText("de.p0.6f516c14ac9d"),'kaado'],['きんゆう',deText("de.p0.b973c62a776c"),'kinyuu'],['きんゆうきかん',deText("de.p0.f5ef315f093b"),'kinyuu kikan'],['かぶしき',deText("de.p0.bf8807badf21"),'kabushiki'],['かぶか',deText("de.p0.01510bb30202"),'kabuka'],['しょうけん',deText("de.p0.ef14673658c1"),'shouken'],['さいけん',deText("de.p0.2368b47a0d98"),'saiken'],['しさん',deText("de.369af1884fe2"),'shisan'],['ふさい',deText("de.p0.2eb66d3cb7b4"),'fusai'],['かいけい',deText("de.p0.2bcccf2188f9"),'kaikei'],['けっさん',deText("de.p0.8f97546f76b2"),'kessan'],['ぼき',deText("de.08e3c785519e"),'boki'],['げんか',deText("de.p0.2c686dd02630"),'genka'],['ぜいりつ',deText("de.p0.421e6596e32a"),'zeiritsu'],['かんぜい',deText("de.78a9e52abbca"),'kanzei'],['ゆにゅう',deText("de.p0.d6fbc9d2bdd5"),'yunyuu'],['こくさいとりひき',deText("de.p0.4159ac296e56"),'kokusai torihiki'],['けいやくしゃ',deText("de.p0.2f284ee3e13c"),'keiyakusha']
);
units.find(u=>u.id==='politics2').items.push(
 ['こっかい',deText("de.p0.0758bd8d66ea"),'kokkai'],['さんぎいん',deText("de.p0.0a4e7dee0cc2"),'sangiin'],['しゅうぎいん',deText("de.p0.8897e81befe2"),'shuugiin'],['せんきょく',deText("de.p0.5b89e50e73d3"),'senkyoku'],['せんきょかつどう',deText("de.p0.0cf4fbbb4b91"),'senkyo katsudou'],['こうやく',deText("de.p0.aa05a80e30ff"),'kouyaku'],['せいけん',deText("de.p0.9bcdbf6a3ae1"),'seiken'],['よとう',deText("de.p0.3d98ea92c419"),'yotou'],['やとう',deText("de.p0.bcf3982b7354"),'yatou'],['かくぎ',deText("de.p0.d12efd94d4d3"),'kakugi'],['だいじん',deText("de.p0.87359dd2065e"),'daijin'],['ふくしゅしょう',deText("de.p0.8dd75d85c9a4"),'fukushushou'],['しちょうそん',deText("de.p0.e67b3c8e29ce"),'shichouson'],['ちょうそん',deText("de.p0.cfa418521503"),'chouson'],['しぎかい',deText("de.p0.b25fad328c2d"),'shigikai'],['ちほうこうきょうだんたい',deText("de.731fe7e2b948"),'chihou koukyou dantai'],['こうむ',deText("de.b1ea3356970f"),'koumu'],['こうぶんしょ',deText("de.p0.58c01a56eea2"),'koubunsho'],['じょうほうこうかい',deText("de.p0.92c9fae96a19"),'jouhou koukai'],['せいじかつどう',deText("de.eeecf4503083"),'seiji katsudou'],['ろうどうくみあい',deText("de.p0.ac4e9308ed49"),'roudou kumiai'],['しみんだんたい',deText("de.fd859e3a4095"),'shimin dantai'],['こうほう',deText("de.20e273fde345"),'kouhou'],['せいさくひょうか',deText("de.p0.72278e30d2ba"),'seisaku hyouka'],['こくみんとうひょう',deText("de.p0.8cbf8a2a68a2"),'kokumin touhyou']
);
units.find(u=>u.id==='legal').items.push(
 ['ほうてい',deText("de.p0.dc37945fdc88"),'houtei'],['べんごし',deText("de.c9d62d28a9c0"),'bengoshi'],['けんさつかん',deText("de.4e9b24c0e1d2"),'kensatsukan'],['さいばんかん',deText("de.p0.625bb316417b"),'saibankan'],['ほうりつか',deText("de.p0.01dfbe24fdd1"),'houritsuka'],['こくせんべんご',deText("de.p0.ab66609ec30c"),'kokusen bengo'],['じゅんびしょめん',deText("de.p0.18accf54c61b"),'junbishomen'],['こうそ',deText("de.p0.0b0e026fe57d"),'kouso'],['さいこうさい',deText("de.p0.27626e619db1"),'saikousai'],['みんじ',deText("de.p0.7458c3320a68"),'minji'],['けいじ',deText("de.p0.f3c6dfcced79"),'keiji'],['そんがいばいしょう',deText("de.p0.a0e2ee74b7e8"),'songai baishou'],['わじ',deText("de.e8b2974ab312"),'waji'],['ちょうてい',deText("de.p0.f5c14b9e2e9a"),'choutei'],['こうしょう',deText("de.p0.6072bd2474df"),'koushou'],['りこんとどけ',deText("de.p0.5c3bf60ca27f"),'rikon todoke'],['こじんじょうほう',deText("de.p0.1162086e4b0a"),'kojin jouhou'],['ちょさくけん',deText("de.p0.adc1ec4fc9d6"),'chosakuken'],['しょうひしゃ',deText("de.p0.6c5891ea0e74"),'shouhisha'],['しょうひしゃほご',deText("de.p0.a19cec36d314"),'shouhisha hogo'],['けいやくしょ',deText("de.p0.b5762f8b7dd1"),'keiyakusho'],['やくそくごと',deText("de.p0.49e54973675e"),'yakusokugoto'],['しょるいそうけん',deText("de.cc3a01d3643d"),'shorui souken'],['ほうてきせきにん',deText("de.p0.a077f80088a7"),'houteki sekinin'],['むこう',deText("de.p0.2952ec3b1e24"),'mukou']
);
units.find(u=>u.id==='psychology').items.push(
 ['かんじょう',deText("de.p0.8c7310f38877"),'kanjou'],['きょうふ',deText("de.p0.33b289336c4f"),'kyoufu'],['あんしん',deText("de.p0.40dbc45b70ee"),'anshin'],['こうふん',deText("de.p0.7445d321d99d"),'koufun'],['よろこび',deText("de.p0.900acd939773"),'yorokobi'],['いかり',deText("de.0348d5cb9455"),'ikari'],['かなしみ',deText("de.p0.07bc6ad0e281"),'kanashimi'],['しっと',deText("de.p0.a941fbb08802"),'shitto'],['こうかい',deText("de.p0.e432c781dc6a"),'koukai'],['まんぞく',deText("de.p0.d6ebb3d94def"),'manzoku'],['ふまん',deText("de.p0.9849295eb3cc"),'fuman'],['じしん',deText("de.p0.a70dd95c8e75"),'jishin'],['じそんしん',deText("de.e6ccf5bd3b10"),'jisonshin'],['いしき',deText("de.p0.9608d63afbc8"),'ishiki'],['むいしき',deText("de.p0.dfa29c608d51"),'muishiki'],['しゅうせい',deText("de.p0.1a5a56120788"),'shuusei'],['しゅうかんか',deText("de.672799a6437a"),'shuukanka'],['せんにゅうかん',deText("de.p0.10ca785d7ebb"),'sennyuukan'],['おもいこみ',deText("de.p0.37e86cd9e9e4"),'omoikomi'],['きょうか',deText("de.c1365befaf0a"),'kyouka'],['がくしゅうこうか',deText("de.p0.e87fc7b64268"),'gakushuu kouka'],['じこりかい',deText("de.p0.97c132d3d761"),'jiko rikai'],['たいじんかんけい',deText("de.p0.77dc6e3792c2"),'taijin kankei'],['はったつ',deText("de.p0.cdd07d5a8966"),'hattatsu'],['せいしんてき',deText("de.p0.55dd824db38f"),'seishinteki']
);
units.find(u=>u.id==='plants').items.push(
 ['ねっこ',deText("de.p0.242045b1d300"),'nekko'],['しんめ',deText("de.p0.a371750b1376"),'shinme'],['めばえ',deText("de.p0.7c55f09f82ab"),'mebae'],['おしべ',deText("de.p0.2ff2c4884aa7"),'oshibe'],['めしべ',deText("de.987230f6f167"),'meshibe'],['かふん',deText("de.28476d3f88d6"),'kafun'],['じゅふん',deText("de.819f471203d7"),'jufun'],['おばな',deText("de.523f6e828c96"),'obana'],['ごま',deText("de.p0.9d1db3263631"),'goma'],['かだん',deText("de.p0.0f8671f12484"),'kadan'],['はちうえ',deText("de.p0.0cb69ae4c2bd"),'hachiue'],['うえきばち',deText("de.p0.9258698796b2"),'ueki bachi'],['えんげい',deText("de.p0.2bfb218432bb"),'engei'],['しょくぶつえん',deText("de.p0.1b3bd1eee46c"),'shokubutsuen'],['くさばな',deText("de.p0.fd18402a3a41"),'kusabana'],['まき',deText("de.p0.554aeba7f47c"),'maki'],['おちば',deText("de.p0.4b7d873250e9"),'ochiba'],['かれは',deText("de.8aa788db8f6a"),'kareha'],['しんりん',deText("de.p0.a18d7cd0458b"),'shinrin'],['じゅりん',deText("de.p0.dae3cddf82a4"),'jurin'],['こうようじゅ',deText("de.p0.c03927ba93c9"),'kouyouju'],['じょうりょくじゅ',deText("de.51c5389fa2d2"),'jouryokuju'],['しんようじゅ',deText("de.p0.c5e4460245e1"),'shin youju'],['かんようしょくぶつ',deText("de.p0.3707229b7201"),'kan you shokubutsu'],['かんそう',deText("de.p0.993838dacb90"),'kansou']
);
units.find(u=>u.id==='weather2').items.push(
 ['らいう',deText("de.p0.440b62c2664d"),'raiu'],['らいめい',deText("de.p0.d8461d87ae24"),'raimei'],['いなずま',deText("de.p0.8882e4bb2a3a"),'inazuma'],['かみなりぐも',deText("de.p0.19aecb0e8558"),'kaminari gumo'],['かみなり',deText("de.p0.0f3fe730e5bf"),'kaminari'],['つむじかぜ',deText("de.p0.2ca53505f05c"),'tsumujikaze'],['たつまき',deText("de.p0.bea627f8ee28"),'tatsumaki'],['りゅうひょう',deText("de.p0.d41e23b64d64"),'ryuuhyou'],['かいふう',deText("de.p0.4628e0d9ce61"),'kaifuu'],['りくふう',deText("de.p0.8ba5e99ac4fb"),'rikufuu'],['そよかぜ',deText("de.p0.39b8ca9f0e3d"),'soyokaze'],['むしあつさ',deText("de.bb131ba98b77"),'mushiatsusa'],['しゅうちゅうごうう',deText("de.p0.fcdbac16fd89"),'shuuchuu gouu'],['ゆうだち',deText("de.p0.2e872db4d1df"),'yuudachi'],['にわかあめ',deText("de.p0.13a4a028b13b"),'niwakaame'],['あられ',deText("de.p0.98992b2d7aa7"),'arare'],['つらら',deText("de.p0.49cba6ae3b72"),'tsurara'],['こおり',deText("de.p0.03d0d5c33a4c"),'koori'],['かんとう',deText("de.9e934efe62a7"),'kantou'],['ねっちゅうしょう',deText("de.p0.f456a68b47ec"),'necchuushou'],['かんそくき',deText("de.p0.328b84532418"),'kansokuki'],['こうずいけいほう',deText("de.p0.720d11dd4136"),'kouzui keihou'],['ぼうふうけいほう',deText("de.p0.e82c1f194826"),'boufuu keihou'],['てんこう',deText("de.p0.98e69f2f9283"),'tenkou'],['きしょうじょうほう',deText("de.p0.6e1dd5600007"),'kishou jouhou']
);
units.find(u=>u.id==='emergency').items.push(
 ['しょうぼうたい',deText("de.p0.309b5da98dc6"),'shouboutai'],['しょうぼうしゃ',deText("de.p0.f5d7afd1f694"),'shoubousha'],['きゅうきゅうしゃ',deText("de.p0.a14520c8eb39"),'kyuukyuusha'],['けいさつかん',deText("de.p0.5f7b49f5d6b7"),'keisatsukan'],['しょうぼうし',deText("de.p0.2b91baad9435"),'shouboushi'],['さいがいはけん',deText("de.p0.475cea215255"),'saigai haken'],['ひさいち',deText("de.p0.38229dbae0aa"),'hisaichi'],['ひなんじょうほう',deText("de.p0.a007efc11ad6"),'hinan jouhou'],['ひなんかんこく',deText("de.p0.5b0bec142215"),'hinan kankoku'],['ひなんしじ',deText("de.p0.c592565a0db6"),'hinan shiji'],['ひなんばしょ',deText("de.p0.c61bf3037dec"),'hinan basho'],['ひじょうしょく',deText("de.p0.08efe5f89c41"),'hijoushoku'],['ひじょうようひん',deText("de.p0.1b00325e94c8"),'hijouyouhin'],['ぼうさいぐっず',deText("de.p0.18eb13a1957f"),'bousai guzzu'],['きゅうじょぶくろ',deText("de.p0.46dfb37dcdc5"),'kyuujo bukuro'],['しょうかき',deText("de.f5fab3384a36"),'shoukaki'],['かさいほうちき',deText("de.p0.977920d20641"),'kasai houchiki'],['ひじょうでんげん',deText("de.p0.3ae7dadcfc80"),'hijou dengen'],['ていでん',deText("de.p0.25149a907ba0"),'teiden'],['だんすい',deText("de.p0.9c0d3d088128"),'dansui'],['がけくずれ',deText("de.p0.304c29c74254"),'gakekuzure'],['つなみ',deText("de.p0.dbbe6ca726ca"),'tsunami'],['よしん',deText("de.p0.0e1a5c7c8324"),'yoshin'],['かんし',deText("de.ef9af519c131"),'kanshi'],['きゅうめい',deText("de.p0.b8a0866597ca"),'kyuumei']
);
units.find(u=>u.id==='agriculture').items.push(
 ['こくもつ',deText("de.p0.66eba46516ac"),'kokumotsu'],['むぎ',deText("de.p0.6e39f029d6cb"),'mugi'],['そば',deText("de.p0.316bfcbcdb4b"),'soba'],['あわ',deText("de.p0.3b462252095a"),'awa'],['ひえ',deText("de.p0.16fdfc7287d6"),'hie'],['いも',deText("de.p0.ba194afd9526"),'imo'],['さつまいも',deText("de.d44b5b715c55"),'satsumaimo'],['じゃがいも',deText("de.p0.cb6e831e78e6"),'jagaimo'],['やまいも',deText("de.p0.0e3e5e7f62b8"),'yamaimo'],['まめ',deText("de.p0.9afde111aa97"),'mame'],['あずき',deText("de.p0.eb204173661b"),'azuki'],['えんどうまめ',deText("de.p0.1031d19b3f53"),'endoumame'],['ごま',deText("de.p0.9d1db3263631"),'goma'],['はくさい',deText("de.p0.e32b29b18847"),'hakusai'],['だいこん',deText("de.p0.2661b3b9ad73"),'daikon'],['にんじん',deText("de.p0.5c8b699d9802"),'ninjin'],['たまねぎ',deText("de.p0.906c13c82971"),'tamanegi'],['ねぎ',deText("de.p0.459162203d32"),'negi'],['きゅうり',deText("de.p0.922c1b1386cd"),'kyuuri'],['なす',deText("de.p0.67fbdff1fd74"),'nasu'],['かぼちゃ',deText("de.e1baa9fa6e90"),'kabocha'],['とまと',deText("de.p0.24d70dda917b"),'tomato'],['ぴーまん',deText("de.p0.8c83c240df9e"),'piiman'],['しいたけ',deText("de.p0.57c56900781a"),'shiitake'],['きのこ',deText("de.p0.292d8f47945f"),'kinoko']
);
units.find(u=>u.id==='business').items.push(
 ['かぶぬし',deText("de.6c980847ee2c"),'kabunushi'],['しほん',deText("de.p0.28d438eb8b34"),'shihon'],['しほんしゅぎ',deText("de.p0.f5dc60ffac8e"),'shihonshugi'],['しゃさい',deText("de.p0.2ad49cf2ea5e"),'shasai'],['じょうじょう',deText("de.57151847d157"),'joujou'],['はいとう',deText("de.p0.48cb26032ddf"),'haitou'],['しゅうえき',deText("de.b3579904de19"),'shuueki'],['しゅうえきせい',deText("de.4bd7ae8ce673"),'shuuekisei'],['そんえき',deText("de.d3cc67302ba3"),'son eki'],['そんえきけいさん',deText("de.b97c71c5c996"),'son eki keisan'],['しきん',deText("de.p0.714179570982"),'shikin'],['しきんちょうたつ',deText("de.p0.0a6528275351"),'shikin choutatsu'],['けいえいしゃ',deText("de.p0.cf21c44a85f5"),'keieisha'],['とりしまりやく',deText("de.p0.99c7b4fcdd3c"),'torishimariyaku'],['かぶぬしそうかい',deText("de.p0.9d99ec4f65fa"),'kabunushi soukai'],['けいえいほうしん',deText("de.p0.153ab3cbef0b"),'keiei houshin'],['ちゅうきけいかく',deText("de.p0.5fc9908ab58f"),'chuuki keikaku'],['しんきじぎょう',deText("de.a9b028dbb59b"),'shinki jigyou'],['じぎょうけいかく',deText("de.3a3bf1ed2a20"),'jigyou keikaku'],['きぎょうしゅうえきせい',deText("de.8ed53e09ca9c"),'kigyou shuuekisei'],['ざいむしょひょう',deText("de.p0.647960bf4a95"),'zaimu shohyou'],['こうこくひ',deText("de.p0.698c0c62fae5"),'koukokuhi'],['しょうひしゃにーず',deText("de.25548ea751a8"),'shouhisha niizu'],['あらりえき',deText("de.p0.685bb45b2b17"),'ararieki'],['けいぞく',deText("de.76b3cf47d0cf"),'keizoku']
);
units.find(u=>u.id==='architecture').items.push(
 ['へきめん',deText("de.79e9e2ed5b13"),'hekimen'],['ゆかめん',deText("de.d428de0b3e85"),'yukamen'],['てんじょう',deText("de.p0.f4d771bda7a0"),'tenjou'],['まどわく',deText("de.p0.66602cc689fe"),'madowaku'],['とびら',deText("de.5b0f392a1aa6"),'tobira'],['かべざい',deText("de.p0.a5d38024f0cb"),'kabezai'],['ゆかざい',deText("de.p0.40b03a0ececf"),'yukazai'],['だんねつ',deText("de.82c1813d70ff"),'dannetsu'],['ぼうおん',deText("de.4c2c3dd8cf1e"),'bouon'],['はいかん',deText("de.p0.a9f4c0e68ac3"),'haikan'],['でんせん',deText("de.p0.248e037d1d1f"),'densen'],['てっきん',deText("de.p0.541e7358031a"),'tekkin'],['てっこつ',deText("de.p0.fe01d94940f3"),'tekkotsu'],['もくぞう',deText("de.p0.cf239855ce66"),'mokuzou'],['てっきんこんくりーと',deText("de.p0.aa519c47188e"),'tekkin konkurito'],['こうぞうけいさん',deText("de.p0.bcca373126c4"),'kouzou keisan'],['せこう',deText("de.c290075ead67"),'sekou'],['せこうず',deText("de.33a2c2dc3b35"),'sekouzu'],['けんちくか',deText("de.p0.3c3eab47634a"),'kenchikuka'],['せっけいしゃ',deText("de.p0.356d9e51b203"),'sekkeisha'],['かんとく',deText("de.p0.9d963df1baac"),'kantoku'],['たてもの',deText("de.679152f3312c"),'tatemono'],['しゅうぜん',deText("de.p0.cb02f95a1e2c"),'shuuzen'],['かいしゅう',deText("de.p0.92fe05f7596e"),'kaishuu'],['たてかえ',deText("de.p0.44eb6f55a272"),'tatekae']
);
units.find(u=>u.id==='literature').items.push(
 ['びょうしゃほう',deText("de.ad2cab7ef1c7"),'byoushahou'],['ぶんたい',deText("de.p0.07b3dada328c"),'buntai'],['ひっしゃ',deText("de.p0.b226b9264a15"),'hissha'],['さっか',deText("de.i74.4c2ceacbf8aa"),'sakka'],['しゅっぱんぶつ',deText("de.p0.faf6865f4c42"),'shuppanbutsu'],['しんかん',deText("de.p0.9fef6288582e"),'shinkan'],['ふるほん',deText("de.p0.71ec765492c9"),'furuhon'],['ぶんこぼん',deText("de.p0.55e44df70873"),'bunkobon'],['しょせき',deText("de.p0.c25294bb3acd"),'shoseki'],['げんこう',deText("de.p0.0eaabedaaef5"),'genkou'],['こうせい',deText("de.p0.b4db678d9bef"),'kousei'],['こうせいしゃ',deText("de.p0.90dd0b61a708"),'kouseisha'],['さくしゃ',deText("de.p0.818cc9e8c5d3"),'sakusha'],['ほんやくしゃ',deText("de.1b2b8f92bf46"),'honyakusha'],['ほんやく',deText("de.1ea171a9036b"),'honyaku'],['かいせつ',deText("de.4b5f90c54c9f"),'kaisetsu'],['ちゅうしゃく',deText("de.p0.9e8a5bb95ec6"),'chuushaku'],['じょせつ',deText("de.p0.87c340d2b385"),'josetsu'],['しょうせつか',deText("de.p0.4b615cb643c9"),'shousetsuka'],['れんさい',deText("de.p0.507ff1019ee1"),'rensai'],['ぶんしょう',deText("de.bc06e7947da1"),'bunshou'],['せりふ',deText("de.p0.37d1a86524c5"),'serifu'],['じのぶん',deText("de.25f3182dc8aa"),'jinobun'],['よみごたえ',deText("de.p0.f3ccb0d1a937"),'yomigotae'],['どくしょかんそう',deText("de.p0.4251b29d2526"),'dokusho kansou']
);
units.find(u=>u.id==='logic').items.push(
 ['ろんてん',deText("de.p0.b816fc534106"),'ronten'],['ろんきょ',deText("de.42bb2c6239d4"),'ronkyo'],['しょうめい',deText("de.88443079eff2"),'shoumei'],['はんしょう',deText("de.p0.0a3c306978a2"),'hanshou'],['ろんぱ',deText("de.7a68c895999a"),'ronpa'],['ぎろん',deText("de.p0.c89c3477e17d"),'giron'],['ろんそう',deText("de.e2fb73a06fb0"),'ronsou'],['すうがくてきろんり',deText("de.p0.fdf15d29d478"),'suugakuteki ronri'],['きごうろんり',deText("de.p0.8b62c616f105"),'kigou ronri'],['ていり',deText("de.p0.43b553b7142f"),'teiri'],['こうり',deText("de.p0.0b64499e6896"),'kouri'],['こうてい',deText("de.p0.697ee698da97"),'koutei'],['ひてい',deText("de.p0.142047edf5b3"),'hitei'],['こうていぶん',deText("de.p0.23baf3fb2c71"),'kouteibun'],['じょうけん',deText("de.p0.87e6055cc1bc"),'jouken'],['ひつようじょうけん',deText("de.p0.ac2ff3807792"),'hitsuyou jouken'],['じゅうぶんじょうけん',deText("de.p0.219252414154"),'juubun jouken'],['ゆえん',deText("de.p0.bf9cb935dbe5"),'yuen'],['けつごう',deText("de.p0.f11667221ada"),'ketsugou'],['せんげん',deText("de.p0.7b862c572117"),'sengen'],['ぎゃく',deText("de.p0.3a85726f6165"),'gyaku'],['たいぐう',deText("de.p0.c58520c764ee"),'taiguu'],['ろんりしき',deText("de.p0.75a4e68cb943"),'ronrishiki'],['しんぴょうせい',deText("de.c4838c76e3fa"),'shinpyousei'],['せつめいりょく',deText("de.4c8f516f922f"),'setsumeiryoku']
);
units.find(u=>u.id==='media').items.push(
 ['しゅざい',deText("de.p0.142aa5ad8a33"),'shuzai'],['へんしゅうぶ',deText("de.p0.efc4b71c726e"),'henshuubu'],['へんしゅうちょう',deText("de.p0.e794c7941804"),'henshuuchou'],['とうこう',deText("de.p0.d00d1fbd8c05"),'toukou'],['きしゃ',deText("de.p0.e31576f7c9ad"),'kisha'],['きしゃかいけん',deText("de.p0.3963ab7c97b2"),'kisha kaiken'],['ほうどう',deText("de.p0.83809065a52a"),'houdou'],['ほうどうきかん',deText("de.p0.00b1f38ea2cf"),'houdou kikan'],['しゅざいきょひ',deText("de.p0.d66e9d1330fd"),'shuzai kyohi'],['とくしゅう',deText("de.p0.80b381080eff"),'tokushuu'],['れんさいきじ',deText("de.p0.74d86bba6fe9"),'rensai kiji'],['みだし',deText("de.891c251f43e9"),'midashi'],['しゃしんきしゃ',deText("de.p0.404adfe9690b"),'shashin kisha'],['どくしゃ',deText("de.p0.ff79ae5681ed"),'dokusha'],['ちょうしゅうしゃ',deText("de.afca569acbb6"),'choushuusha'],['しちょうしゃ',deText("de.p0.0359cda073e4"),'shichousha'],['こうこくぬし',deText("de.p0.0cc11c750a81"),'koukokunushi'],['ばんぐみひょう',deText("de.aaea5ebe94bf"),'bangumihyou'],['ほうそうきょく',deText("de.p0.497bed237ff2"),'housoukyoku'],['しゅうかんし',deText("de.p0.c5edc5e12617"),'shuukanshi'],['にっかんし',deText("de.p0.82ce446c66a7"),'nikkanshi'],['けいさい',deText("de.892a332b60bb"),'keisai'],['ていきこうどく',deText("de.p0.9642275175d3"),'teiki koudoku'],['はいしん',deText("de.p0.50521da54d44"),'haishin'],['しちょうりつ',deText("de.p0.32b46f57414c"),'shichouritsu']
);
units.find(u=>u.id==='communication2').items.push(
 ['いしそつう',deText("de.p0.6c3b788400d7"),'ishi sotsuu'],['いみあい',deText("de.p0.50dd8b0db424"),'imiai'],['ことばづかい',deText("de.p0.b7da022d4fdc"),'kotobazukai'],['いいまわし',deText("de.p0.952d03ca7435"),'iimawashi'],['たとえ',deText("de.p0.13bb162ae4da"),'tatoe'],['たとえはなし',deText("de.p0.874e5aecf3f9"),'tatoebanashi'],['ゆうどう',deText("de.918ab717b538"),'yuudou'],['かくにん',deText("de.43687727b7ed"),'kakunin'],['さいかくにん',deText("de.ecb3d2078786"),'saikakunin'],['おうとう',deText("de.p0.00daca04f9d3"),'outou'],['はつげん',deText("de.935ed37048f5"),'hatsugen'],['はつげんしゃ',deText("de.p0.5ff7177a6bac"),'hatsugensha'],['ちんもく',deText("de.p0.4ea04508075a"),'chinmoku'],['あいづち',deText("de.p0.eb33c4d3dc2c"),'aizuchi'],['はなしことば',deText("de.p0.3bbe7f773c46"),'hanashikotoba'],['かきことば',deText("de.p0.12910f358422"),'kakikotoba'],['けいご',deText("de.b21b99f7ce27"),'keigo'],['そんけいご',deText("de.p0.5a7dfa58f39c"),'sonkeigo'],['けんじょうご',deText("de.p0.ccf6a42ff246"),'kenjougo'],['ひょうじゅんご',deText("de.p0.71a15b835fd6"),'hyoujungo'],['ほうげん',deText("de.p0.215505580bad"),'hougen'],['つうやく',deText("de.p0.c27670a0d0ab"),'tsuuyaku'],['つうやくしゃ',deText("de.p0.522df4ec03de"),'tsuuyakusha'],['でんたつ',deText("de.5383eb894e67"),'dentatsu'],['ないようかくにん',deText("de.86516f80e79a"),'naiyou kakunin']
);
units.find(u=>u.id==='education3').items.push(
 ['こうとうきょういく',deText("de.p0.329dc94891af"),'koutou kyouiku'],['がくぶ',deText("de.bcde3ff19576"),'gakubu'],['がっか',deText("de.p0.16d164fadb65"),'gakka'],['こうざ',deText("de.p0.bcd5f2413a9b"),'kouza'],['せんこうかもく',deText("de.p0.4a70404bbba3"),'senkou kamoku'],['ひっしゅうかもく',deText("de.p0.027bedca2520"),'hisshuu kamoku'],['しゅうりょう',deText("de.p0.2a55ef9ef552"),'shuuryou'],['たんい',deText("de.p0.c5f257483d26"),'tani'],['しゅうしょく',deText("de.p0.f20deb7971f4"),'shuushoku'],['しゅうしょくかつどう',deText("de.p0.415d285e6baa"),'shuushoku katsudou'],['きょういん',deText("de.p0.dfddfc6d2154"),'kyouin'],['こうし',deText("de.p0.73a7ead3a79f"),'koushi'],['がくちょう',deText("de.p0.d62ab6bfcc6f"),'gakuchou'],['こうちょう',deText("de.p0.7c577597b224"),'kouchou'],['としょしつ',deText("de.p0.fbcb733d6774"),'toshoshitsu'],['きょうしつ',deText("de.p0.23d49b2ed661"),'kyoushitsu'],['こうない',deText("de.7133dfbb1b78"),'kounai'],['がくねん',deText("de.p0.013e590996b0"),'gakunen'],['しゅうがくりょこう',deText("de.p0.cebaaf812168"),'shuugaku ryokou'],['りゅうがく',deText("de.p0.ba423f4c20fc"),'ryuugaku'],['りゅうがくせい',deText("de.p0.ae2e21202430"),'ryuugakusei'],['きょういくかてい',deText("de.p0.a99669aad2fc"),'kyouiku katei'],['せいせきひょう',deText("de.p0.4d5ba9413e62"),'seisekihyou'],['ひょうかきじゅん',deText("de.p0.ba7f27f2b0fc"),'hyouka kijun'],['そつぎょうろんぶん',deText("de.p0.a9f666cc42f1"),'sotsugyou ronbun']
);
units.find(u=>u.id==='relationships3').items.push(
 ['おたがい',deText("de.p0.6cc8cf77c72d"),'otagai'],['しんみつ',deText("de.p0.39cfe5075112"),'shinmitsu'],['しんこう',deText("de.p0.1b3e2a0f0855"),'shinkou'],['そっけない',deText("de.d62b1626580b"),'sokkenai'],['したしい',deText("de.p0.53a036742d62"),'shitashii'],['うちとける',deText("de.0c7a3b8ae484"),'uchitokeru'],['なれなれしい',deText("de.p0.333de9e97f18"),'narenareshii'],['つきあい',deText("de.p0.fc78a0d2c3a4"),'tsukiai'],['こうりゅうかい',deText("de.p0.e2eb034773d2"),'kouryuukai'],['しんぜんかい',deText("de.p0.72d1ba5f13ca"),'shinzenkai'],['かんげいかい',deText("de.p0.b9b24c1945c2"),'kangeikai'],['そうべつかい',deText("de.p0.e84a6e2c8ef8"),'soubetsukai'],['なかだち',deText("de.p0.2cb754cddf91"),'nakadachi'],['しょうかいしゃ',deText("de.p0.6ccbb8dd7fba"),'shoukaisha'],['しんろう',deText("de.7e23d523921d"),'shinrou'],['しんぷ',deText("de.p0.4d9349baf594"),'shinpu'],['こんやく',deText("de.p0.488f067f6130"),'konyaku'],['こんやくしゃ',deText("de.p0.14a197ca22b3"),'konyakusha'],['どうきゅうせい',deText("de.2d2c125d7d80"),'doukyuusei'],['せんぱい',deText("de.fa63e8a04baf"),'senpai'],['こうはい',deText("de.34b4bef6c01b"),'kouhai'],['ゆうじんかんけい',deText("de.p0.ade0ebb5eb01"),'yuujin kankei'],['しんらいかんけい',deText("de.84dcf762e655"),'shinrai kankei'],['ふうふかんけい',deText("de.p0.879269264f8d"),'fuufu kankei'],['かぞくかんけい',deText("de.724a15c15d37"),'kazoku kankei']
);
units.find(u=>u.id==='jobs').items.push(
 ['かいごし',deText("de.p0.bf42ac29bdc5"),'kaigoshi'],['ほいくし',deText("de.p0.49c028fdbbad"),'hoikushi'],['きゅうしょくし',deText("de.818ec7b3ef1a"),'kyuushokushi'],['やくざいし',deText("de.p0.804c72545d76"),'yakuzaishi'],['りがくりょうほうし',deText("de.p0.feb7549b16de"),'rigaku ryouhoshi'],['ほうそうさっか',deText("de.p0.16566ef6fa95"),'housou sakka'],['せいゆう',deText("de.p0.5ac21f6c0ae8"),'seiyuu'],['しかいしゃ',deText("de.p0.725a0be5ebad"),'shikaisha'],['おんきょうか',deText("de.p0.423b015b62b9"),'onkyouka'],['しょうぼうだんいん',deText("de.0fb2e22d5f66"),'shouboudan in'],['きゅうじょたい',deText("de.p0.4717fe40bd55"),'kyuujo tai'],['けんきゅういん',deText("de.p0.7dd75f770f86"),'kenkyuuin'],['だいく',deText("de.p0.96add98e87ca"),'daiku'],['さかん',deText("de.p0.fcf4ceb0b0cf"),'sakan'],['でんきこう',deText("de.p0.6815a468a276"),'denkikou'],['すいどうこう',deText("de.e1c72c654ce4"),'suidoukou'],['びようし',deText("de.p0.023bc29a5369"),'biyoushi'],['りようし',deText("de.p0.7d5acaa9c82c"),'riyoushi'],['せいびし',deText("de.p0.a077db9db949"),'seibishi'],['うんそうぎょうしゃ',deText("de.p0.5c1d346d272e"),'unsougyousha'],['しいくいん',deText("de.p0.36b743644dd7"),'shiikuin'],['がいこうかん',deText("de.p0.a3b72ded240e"),'gaikoukan'],['しゅわつうやくしゃ',deText("de.122472ab144f"),'shuwa tsuuyakusha'],['ろうむたんとう',deText("de.p0.981866b037d0"),'roumu tantou'],['きゅうめいし',deText("de.fa3d5782f1ee"),'kyuumeishi']
);
units.find(u=>u.id==='home').items.push(
 ['おしいれ',deText("de.p0.448dc6f0cd60"),'oshiire'],['ふすま',deText("de.a8f0bb29989d"),'fusuma'],['しょうじ',deText("de.6e948ff42b5c"),'shouji'],['ろうか',deText("de.p0.792fffd1e5ec"),'rouka'],['かいだん',deText("de.p0.9847ba2b234c"),'kaidan'],['おしいれだな',deText("de.p0.36e6d444ab4b"),'oshiire dana'],['ほんだな',deText("de.3766bc217f1b"),'hondana'],['かべかけどけい',deText("de.p0.5699688f887e"),'kabekake dokei'],['でんしれんじ',deText("de.p0.587fd7f04f3a"),'denshi renji'],['でんきがま',deText("de.p0.c2cca01b9551"),'denki gama'],['せんめんだい',deText("de.p0.62bc93769107"),'senmendai'],['しゃわー',deText("de.p0.6cba2b3d7a26"),'shawaa'],['ゆぶね',deText("de.p0.a97babe140a1"),'yubune'],['せっけん',deText("de.p0.7bab0bdc4005"),'sekken'],['せんざい',deText("de.p0.ac6ae99ea436"),'senzai'],['ぞうきん',deText("de.p0.e3d6eeb95edb"),'zoukin'],['ちりとり',deText("de.p0.2f1a263b460a"),'chiritori'],['ほうき',deText("de.p0.c3ad0d2f4af5"),'houki'],['ものほし',deText("de.cb4898d810ea"),'monohoshi'],['かんそうき',deText("de.p0.ed0b146088f9"),'kansouki'],['しょっきだな',deText("de.p0.60e7bb1cd920"),'shokkidana'],['みずきり',deText("de.p0.6c93ec2a8e22"),'mizukiri'],['すいどう',deText("de.p0.97406bf88362"),'suidou'],['はいすいこう',deText("de.p0.cfda69c82e6b"),'haisuikou'],['かんきせん',deText("de.6b6608fe61af"),'kankisen']
);
units.find(u=>u.id==='transport').items.push(
 ['ふね',deText("de.p0.54563a918a53"),'fune'],['こうくうき',deText("de.p0.c1c0db553619"),'koukuuki'],['へりこぷたー',deText("de.p0.2f30a7337dd1"),'herikoputaa'],['ろせんばす',deText("de.p0.b6a325672bbe"),'rosenbasu'],['こうそくばす',deText("de.p0.64c609fc76c8"),'kousoku basu'],['とっきゅう',deText("de.p0.e89135cd1c55"),'tokkyuu'],['しんかんせん',deText("de.p0.04de35210259"),'shinkansen'],['ろめんでんしゃ',deText("de.aac3db17e211"),'romen densha'],['もーたーさいくる',deText("de.p0.6a164fb9e648"),'mootaa saikuru'],['でんどうじてんしゃ',deText("de.p0.06afb77c4aa6"),'dendou jitensha'],['じどうしゃどう',deText("de.p0.d2c9f448129b"),'jidoushadou'],['しゃせん',deText("de.p0.b74086b510de"),'shasen'],['ほこうしゃ',deText("de.404e5a532bc8"),'hokousha'],['じてんしゃどう',deText("de.p0.b475192bf04e"),'jitenshadou'],['ふみきり',deText("de.e6279264161f"),'fumikiri'],['てつどう',deText("de.p0.ffada4661cd5"),'tetsudou'],['うんこう',deText("de.p0.f1d3cfd49eda"),'unkou'],['うんきゅう',deText("de.p0.6f120ecb040e"),'unkyuu'],['じこくひょう',deText("de.p0.54e779a7e948"),'jikokuhyou'],['のりおくれる',deText("de.p0.213384a0086b"),'noriokureru'],['のりすごす',deText("de.p0.49944ddfa348"),'norisugosu'],['おいこす',deText("de.11ec7d86f02a"),'oikosu'],['ていしゃ',deText("de.p0.f44318ef17f7"),'teisha'],['しゅうてん',deText("de.p0.7076b6721284"),'shuuten'],['うんちん',deText("de.p0.d0268d775a2d"),'unchin']
);
units.find(u=>u.id==='animals2').items.push(
 ['かわせみ',deText("de.p0.5d7bbb60f9fb"),'kawasemi'],['すずめ',deText("de.p0.29d7775d70c7"),'suzume'],['つばめ',deText("de.p0.797bd89bd416"),'tsubame'],['からす',deText("de.f21c400f1558"),'karasu'],['きつつき',deText("de.p0.870482f5f644"),'kitsutsuki'],['みみずく',deText("de.p0.5368f78eb45d"),'mimizuku'],['かもめ',deText("de.3caca4f8f3a9"),'kamome'],['うみねこ',deText("de.435a79290aff"),'umineko'],['ぺりかん',deText("de.p0.ea92be8a1801"),'perikan'],['きじ',deText("de.p0.b3fb6090b6fa"),'kiji'],['うぐいす',deText("de.6b3c9dd80e0e"),'uguisu'],['めじろ',deText("de.p0.1418d46bf724"),'mejiro'],['つぐみ',deText("de.p0.b05885dd614a"),'tsugumi'],['いのしし',deText("de.p0.730ad41cb2f8"),'inoshishi'],['もぐら',deText("de.p0.99118587c703"),'mogura'],['はりねずみ',deText("de.p0.a776e90d89cb"),'harinezumi'],['こうもり',deText("de.p0.879bacc95397"),'koumori'],['かぴばら',deText("de.p0.0293ce77813c"),'kapibara'],['ももんが',deText("de.eab0217e9a4d"),'momonga'],['やまあらし',deText("de.p0.ba4398c2b499"),'yama arashi'],['あらいぐま',deText("de.6ffaf466c016"),'araiguma'],['かわうそ',deText("de.p0.8d82baf02272"),'kawauso'],['やぎ',deText("de.p0.4094375d3a26"),'yagi'],['ひつじ',deText("de.p0.728d34bb72dd"),'hitsuji'],['あひる',deText("de.p0.428dfe4b2c63"),'ahiru'],['くじゃく',deText("de.p0.70a8a64fe0a3"),'kujaku'],['だちょう',deText("de.f8719e62c3fd"),'dachou']
);
units.find(u=>u.id==='politics2').items.push(
 ['せいじしきん',deText("de.p0.2a389ebe8fef"),'seiji shikin'],['せいじしきんきせいほう',deText("de.6fc05cc8e024"),'seiji shikin kiseihou'],['こうしょくせんきょほう',deText("de.d7f69ae02cd1"),'koushoku senkyo hou'],['こっかいぎいん',deText("de.p0.4ffc2017106c"),'kokkai giin'],['ほうあん',deText("de.p0.27c0bb466071"),'houan'],['りっぽうかつどう',deText("de.401102d97606"),'rippou katsudou'],['せいさくていげん',deText("de.p0.13a39ee924ba"),'seisaku teigen'],['せいさくけってい',deText("de.p0.0995da99a40d"),'seisaku kettei'],['ぎょうせいしどう',deText("de.f3b2c43ea4fb"),'gyousei shidou'],['ぎょうせいしょぶん',deText("de.p0.34d2bed3b3db"),'gyousei shobun'],['ふふくもうしたて',deText("de.93f0f7df0fa8"),'fufuku moushitate'],['こうてききかん',deText("de.2fc017d4ca3a"),'kouteki kikan'],['どくりつぎょうせいほうじん',deText("de.89f382c1ca70"),'dokuritsu gyousei houjin'],['ちほうぶんけん',deText("de.p0.5b15a523a839"),'chihou bunken'],['じゅうみんとうひょう',deText("de.9c563ad93d88"),'juumin touhyou'],['せいさくひょうめい',deText("de.8c95c0cef5ba"),'seisaku hyoumei'],['こくさいきょうりょく',deText("de.p0.56b65d7df92e"),'kokusai kyouryoku'],['こくさいきかん',deText("de.p0.f9a3defd1d40"),'kokusai kikan'],['へいわいじ',deText("de.p0.00c791273190"),'heiwa iji'],['がいこうせいさく',deText("de.7f0f81a941f6"),'gaikou seisaku'],['なんみんしえん',deText("de.ce00b7c3a03c"),'nanmin shien'],['じんけんほご',deText("de.121c2227b2d4"),'jinken hogo'],['こうむいんせいど',deText("de.p0.3bc8d1325101"),'koumuin seido'],['せいじさんか',deText("de.p0.cb36d82905ab"),'seiji sanka'],['こうきょうせい',deText("de.faa74f69cec1"),'koukyousei']
);
units.find(u=>u.id==='legal').items.push(
 ['けんりぎむ',deText("de.07db2efce7cc"),'kenri gimu'],['けいやくこうしょう',deText("de.p0.b39de846e0d5"),'keiyaku koushou'],['けいやくてきせきにん',deText("de.p0.265efa85fa9e"),'keiyaku teki sekinin'],['そんがいがく',deText("de.b42d4bfa4d7b"),'songai gaku'],['かしつ',deText("de.83bb03893bd3"),'kashitsu'],['こい',deText("de.p0.c31c221281ea"),'koi'],['ちょさくぶつ',deText("de.a0ee6fbc3a70"),'chosakubutsu'],['ちょさくしゃ',deText("de.p0.acd7d29b7071"),'chosakusha'],['しょゆうけん',deText("de.p0.c36d4fa83ff7"),'shoyuuken'],['しようけん',deText("de.p0.0c2ce92782a2"),'shiyouken'],['ちてきざいさん',deText("de.p0.061c905551a1"),'chiteki zaisan'],['ひみつほじ',deText("de.p0.d9c1109d65f6"),'himitsu hoji'],['こじんじょうほうほご',deText("de.802a37f3bc5e"),'kojin jouhou hogo'],['ほうてきはんい',deText("de.p0.0719cb97b8c3"),'houteki hani'],['ゆうこうきげん',deText("de.ea79a352c79a"),'yuukou kigen'],['むこうか',deText("de.6611871483fa"),'mukouka'],['しっこう',deText("de.p0.3edc7b0f080b"),'shikkou'],['さしおさえ',deText("de.68a0ac305759"),'sashiosae'],['とうき',deText("de.p0.e4ad32032dd6"),'touki'],['こうしょうにん',deText("de.p0.9de5c742f187"),'koushounin'],['こうせいしょうしょ',deText("de.p0.783b403bae1b"),'kousei shousho'],['そしょうてつづき',deText("de.p0.c9f7d74ac377"),'soshou tetsuzuki'],['しょうこほぜん',deText("de.p0.b6b17e345bcb"),'shouko hozen'],['ちょうていあん',deText("de.p0.a9ff44545315"),'chouteian'],['さいばんひよう',deText("de.p0.12d4de0feb38"),'saiban hiyou']
);
units.find(u=>u.id==='business').items.push(
 ['けいえいせきにん',deText("de.p0.a4445b367ff4"),'keiei sekinin'],['きぎょうりんり',deText("de.p0.12d880cc651b"),'kigyou rinri'],['こーぽれーとがばなんす',deText("de.927990d01a7d"),'kooporeetogabanansu'],['じょうほうかいじ',deText("de.e7501279dd65"),'jouhou kaiji'],['かぶぬしりえき',deText("de.351149b3e20e"),'kabunushi rieki'],['しじょうかかく',deText("de.p0.306329cbfd39"),'shijou kakaku'],['かかくせってい',deText("de.p0.04b59ee3781d"),'kakaku settei'],['しょうひんかいはつ',deText("de.p0.77aa0949e10f"),'shouhin kaihatsu'],['しじょうしんにゅう',deText("de.p0.d15f8ac13c9a"),'shijou shinnyuu'],['きょうそうりょく',deText("de.c57285f115a7"),'kyousouryoku'],['うりあげだか',deText("de.p0.b9d7eb4cf4a5"),'uriagedaka'],['はんばいかつどう',deText("de.ddcfa3231941"),'hanbai katsudou'],['こくさいてんかい',deText("de.p0.004d66fa39ef"),'kokusai tenkai'],['ぎょうむていたい',deText("de.p0.6037a729e2a7"),'gyoumu teitai'],['きぎょうとうごう',deText("de.p0.ab688fb76c06"),'kigyou tougou'],['きぎょうばいしゅう',deText("de.37245a793302"),'kigyou baishuu'],['しんきじょうじょう',deText("de.e6d219c9ebee"),'shinki joujou'],['けいえいさいせい',deText("de.p0.ef6ddb7cbd08"),'keiei saisei'],['ぶんしゃか',deText("de.p0.71205c6900d8"),'bunshaka'],['かいしゃほう',deText("de.p0.67cd1f002ada"),'kaishahou'],['こくさいかいけい',deText("de.p0.9c8a175eb05a"),'kokusai kaikei'],['しんようりすく',deText("de.p0.7d3e789a5497"),'shinyou risuku'],['けいえいじょうほう',deText("de.p0.2d6a336d82eb"),'keiei jouhou'],['きょうきゅうもう',deText("de.p0.e1d618ef48ca"),'kyoukyuu mou'],['かちそうぞう',deText("de.400fb144a964"),'kachisouzou']
);
units.find(u=>u.id==='science2').items.push(
 ['ぶんけい',deText("de.p0.7f5a57bd69e4"),'bunkei'],['りけい',deText("de.p0.b13e81c58d29"),'rikei'],['かがくぎじゅつ',deText("de.bbd65795c743"),'kagaku gijutsu'],['せんたんぎじゅつ',deText("de.p0.2ee05f15db6e"),'sentan gijutsu'],['かがくてきこんきょ',deText("de.p0.8466dce1990e"),'kagakuteki konkyo'],['けんしょうほうほう',deText("de.4f925d5671f5"),'kenshou houhou'],['さいしゅうけっか',deText("de.p0.32aea2664ccc"),'saishuu kekka'],['とうけいてき',deText("de.p0.8a4fee9ee362"),'toukeiteki'],['とうけいしょり',deText("de.p0.7a40971601e0"),'toukei shori'],['かくりつぶんぷ',deText("de.p0.8fdb731dda71"),'kakuritsu bunpu'],['へんすう',deText("de.p0.19de69cb601f"),'hensuu'],['かんすう',deText("de.p0.21a33de3af45"),'kansuu'],['ちょくせん',deText("de.p0.e31033970d66"),'chokusen'],['きょくせん',deText("de.p0.f424fc67792d"),'kyokusen'],['ほうていしき',deText("de.p0.9f3092c9621b"),'houteishiki'],['びぶん',deText("de.p0.d023682078e2"),'bibun'],['せきぶん',deText("de.p0.92ca30500013"),'sekibun'],['でんじは',deText("de.p0.6dce93fd3c92"),'denjiha'],['こうし',deText("de.p0.2a83af1bf804"),'koushi'],['ぶっしつ',deText("de.p0.0dee6f0d4d80"),'busshitsu'],['しゅうごう',deText("de.p0.eeaaf2758ab7"),'shuugou'],['かんきょうへんすう',deText("de.p0.0754914d3f66"),'kankyou hensuu'],['てきおう',deText("de.p0.adc7ec25b050"),'tekiou'],['かんきょうおうとう',deText("de.p0.e1f3ec23b71f"),'kankyou outou'],['けんきゅうろんぶん',deText("de.p0.1e2c786bd416"),'kenkyuu ronbun']
);
units.push(
{id:'household4',icon:'🧺',title:deText("de.ab6e230a0213"),desc:deText("de.67fea1ecc275"),items:[
['ものほし',deText("de.cb4898d810ea"),'monohoshi'],['せんたくばさみ',deText("de.f5191d1e97d5"),'sentakubasami'],['ぞうきん',deText("de.p0.e1dcfb534483"),'zoukin'],['ほうき',deText("de.p0.c3ad0d2f4af5"),'houki'],['ちりとり',deText("de.p0.2f1a263b460a"),'chiritori'],['ごみぶくろ',deText("de.1e26bf1be14c"),'gomibukuro'],['ごみばこ',deText("de.e5f08dffb8a6"),'gomibako'],['せんざい',deText("de.p0.ac6ae99ea436"),'senzai'],['せんめんき',deText("de.e8a223d5c0ce"),'senmenki'],['かがみだい',deText("de.p0.4b7e4cb56bac"),'kagamidai'],['かべかけどけい',deText("de.p0.5699688f887e"),'kabekakedokei'],['でんきゅう',deText("de.0f2069432f7c"),'denkyuu'],['でんち',deText("de.p0.eb1df8432f35"),'denchi'],['のこぎり',deText("de.a905946ec3c5"),'nokogiri'],['かなづち',deText("de.p0.ab7b8ea47ead"),'kanazuchi'],['くぎぬき',deText("de.p0.f24de7715bea"),'kuginuki'],['ねじまわし',deText("de.p0.2eafd0b88d0e"),'nejimawashi'],['ものさし',deText("de.p0.b8a20136d65b"),'monosashi'],['はさみ',deText("de.p0.14cd975795fd"),'hasami'],['せっちゃくざい',deText("de.p0.e202c957eec9"),'setchakuzai'],['ぬいばり',deText("de.20ed1d3b7672"),'nuibari'],['いとまき',deText("de.p0.c2bfd569cac1"),'itomaki'],['ぬいめ',deText("de.p0.4f99530b26b0"),'nuime'],['あなあけき',deText("de.p0.c4aa49814b59"),'anaakeki'],['ひきだし',deText("de.p0.ad137e07f2c6"),'hikidashi']
]},
{id:'citylife4',icon:'🏙️',title:deText("de.i74.f3ca9b04a70c"),desc:deText("de.777ad8f89414"),items:[
['しやくしょ',deText("de.p0.71bb7c477dc5"),'shiyakusho'],['くやくしょ',deText("de.p0.6801b40a4696"),'kuyakusho'],['こうばん',deText("de.p0.d1822a59ea80"),'kouban'],['しょうぼうしょ',deText("de.p0.a9a0c72f44f9"),'shoubousho'],['ほけんじょ',deText("de.p0.035188f83080"),'hokenjo'],['くりにっく',deText("de.p0.2597f0337294"),'kurinikku'],['しんりょうじょ',deText("de.p0.877ef6d98c61"),'shinryoujo'],['やっきょく',deText("de.p0.ce7932c21c38"),'yakkyoku'],['ほいくえん',deText("de.f3bd910530d5"),'hoikuen'],['ようちえん',deText("de.p0.b4c860050a3c"),'youchien'],['じどうかん',deText("de.p0.44471e23dca6"),'jidoukan'],['こうみんかん',deText("de.8fd1bf818474"),'kouminkan'],['たいいくかん',deText("de.p0.b72fc2847f54"),'taiikukan'],['りくじょうきょうぎじょう',deText("de.p0.2690d321b58f"),'rikujou kyougijou'],['すいぞくかん',deText("de.p0.bc89ab2af8eb"),'suizokukan'],['どうぶつえん',deText("de.p0.4b63278d8ec8"),'doubutsuen'],['てんぼうだい',deText("de.p0.9aeb4a13a650"),'tenboudai'],['ちゅうしゃじょう',deText("de.p0.8e6df4afd8c2"),'chuushajou'],['じてんしゃおきば',deText("de.p0.655bbc2488ef"),'jitensha okiba'],['しんごうき',deText("de.p0.c683ca0bc83a"),'shingouki'],['おうだんほどう',deText("de.p0.c55f3da22eff"),'oudan hodou'],['ほどうきょう',deText("de.84be5ad7706b"),'hodoukyou'],['こうさてん',deText("de.p0.2d5c7049dd93"),'kousaten'],['まちかど',deText("de.5b3f1a9de6e3"),'machikado'],['しょうてんがい',deText("de.cbc14b421b07"),'shoutengai']
]},
{id:'dailyactions4',icon:'🧹',title:deText("de.i74.de905de54b3f"),desc:deText("de.d6e47411a897"),items:[
['かたづける',deText("de.3a87a0b0d571"),'katazukeru'],['しまう',deText("de.d8d0d2a4c830"),'shimau'],['とりだす',deText("de.p0.b76c670763b0"),'toridasu'],['もちあげる',deText("de.p0.62feaa946955"),'mochiageru'],['おろす',deText("de.p0.fac7e76a7174"),'orosu'],['おちる',deText("de.p0.2233542a8306"),'ochiru'],['ころぶ',deText("de.841b79e98de6"),'korobu'],['すべる',deText("de.p0.0d71730635c3"),'suberu'],['ぬれる',deText("de.p0.c930460d5203"),'nureru'],['かわかす',deText("de.p0.3548cebc974c"),'kawakasu'],['かわく',deText("de.p0.95ffc70f4fdd"),'kawaku'],['こぼす',deText("de.a75c3dba44f6"),'kobosu'],['こぼれる',deText("de.349d677710c7"),'koboreru'],['まぜる',deText("de.p0.e7abc23b01e7"),'mazeru'],['つつむ',deText("de.p0.97fbf28e1766"),'tsutsumu'],['むすぶ',deText("de.p0.b5e202a4ace1"),'musubu'],['ほどく',deText("de.22ffb51f54e2"),'hodoku'],['はずす',deText("de.af1769e731ad"),'hazusu'],['とりかえる',deText("de.p0.d72b0dcbd238"),'torikaeru'],['なおす',deText("de.p0.d1e463fbf498"),'naosu'],['こわれる',deText("de.p0.523b121862f9"),'kowareru'],['なおる',deText("de.p0.609a219a7c38"),'naoru'],['ひろう',deText("de.p0.e6dbf0fcf994"),'hirou'],['すてる',deText("de.p0.be6aa2b453bf"),'suteru'],['ならべる',deText("de.p0.9610a456e9db"),'naraberu']
]},
{id:'communitylife4',icon:'🤝',title:deText("de.936a41c6d8b9"),desc:deText("de.5b40cb998202"),items:[
['ちょうないかい',deText("de.p0.0bb56356d0bb"),'chounaikai'],['かいらんばん',deText("de.6d8fc01fccda"),'kairanban'],['ぼうさいくんれん',deText("de.7a456cc923ee"),'bousai kunren'],['ひなんばしょ',deText("de.p0.c61bf3037dec"),'hinan basho'],['ごみだし',deText("de.ece1daacb942"),'gomidashi'],['ぶんべつ',deText("de.2abdcb259f62"),'bunbetsu'],['しゅうしゅうび',deText("de.29f75d24296c"),'shuushuu bi'],['そうじとうばん',deText("de.p0.7b98089d01b9"),'souji touban'],['とうばん',deText("de.p0.e5206d34580e"),'touban'],['ちいきぎょうじ',deText("de.1d29c77fc1ed"),'chiiki gyouji'],['ぼんおどり',deText("de.p0.831c27e46f87"),'bon odori'],['うんどうかい',deText("de.p0.02ae3de8e7e8"),'undoukai'],['えんそく',deText("de.p0.b51136d0f8ce"),'ensoku'],['もちつき',deText("de.p0.9c38fecddb98"),'mochitsuki'],['しょくいく',deText("de.62de0e6ce0ac"),'shokuiku'],['こそだて',deText("de.p0.45fa8c86c0c8"),'kosodate'],['かいご',deText("de.p0.f8cd4a360d01"),'kaigo'],['みまもり',deText("de.158a32736313"),'mimamori'],['おくりむかえ',deText("de.0fc9d77b1ebd"),'okurimukae'],['おさがり',deText("de.p0.ab68e9be9b3d"),'osagari'],['おすそわけ',deText("de.p0.95d3a54e18a3"),'osusowake'],['おみやげもの',deText("de.p0.eb173e6fadca"),'omiyagemono'],['おれい',deText("de.p0.1941a69e7539"),'orei'],['おみまい',deText("de.p0.072a46432579"),'omimai'],['きんじょづきあい',deText("de.33528474435e"),'kinjozukiai']
]}
);
// Temporary fragment: one complete B1 package. Integrate before // Feste Wort-ID.
const vocabFinalB1Raw = deText("de.250f91dff4f3").trim();
const vocabFinalB1Candidates=vocabFinalB1Raw.split(/\r?\n/).map(x=>x.split('|')).filter(x=>x.length===2);
const vocabFinalSeen=new Set(units.flatMap(u=>u.items.map(x=>x[0]))),vocabFinalB1Items=[];
for(const x of vocabFinalB1Candidates)if(!vocabFinalSeen.has(x[0])){vocabFinalSeen.add(x[0]);vocabFinalB1Items.push(x);if(vocabFinalB1Items.length===354)break}
if(vocabFinalB1Items.length!==354)throw Error(deText("de.c1d2bbe9ec9c"));
const vocabKanaMap={あ:'a',い:'i',う:'u',え:'e',お:'o',か:'ka',き:'ki',く:'ku',け:'ke',こ:'ko',さ:'sa',し:'shi',す:'su',せ:'se',そ:'so',た:'ta',ち:'chi',つ:'tsu',て:'te',と:'to',な:'na',に:'ni',ぬ:'nu',ね:'ne',の:'no',は:'ha',ひ:'hi',ふ:'fu',へ:'he',ほ:'ho',ま:'ma',み:'mi',む:'mu',め:'me',も:'mo',や:'ya',ゆ:'yu',よ:'yo',ら:'ra',り:'ri',る:'ru',れ:'re',ろ:'ro',わ:'wa',を:'o',ん:'n',が:'ga',ぎ:'gi',ぐ:'gu',げ:'ge',ご:'go',ざ:'za',じ:'ji',ず:'zu',ぜ:'ze',ぞ:'zo',だ:'da',ぢ:'ji',づ:'zu',で:'de',ど:'do',ば:'ba',び:'bi',ぶ:'bu',べ:'be',ぼ:'bo',ぱ:'pa',ぴ:'pi',ぷ:'pu',ぺ:'pe',ぽ:'po',ぁ:'a',ぃ:'i',ぅ:'u',ぇ:'e',ぉ:'o'};
const vocabYoon={き:{ゃ:'kya',ゅ:'kyu',ょ:'kyo'},ぎ:{ゃ:'gya',ゅ:'gyu',ょ:'gyo'},し:{ゃ:'sha',ゅ:'shu',ょ:'sho'},じ:{ゃ:'ja',ゅ:'ju',ょ:'jo'},ち:{ゃ:'cha',ゅ:'chu',ょ:'cho'},に:{ゃ:'nya',ゅ:'nyu',ょ:'nyo'},ひ:{ゃ:'hya',ゅ:'hyu',ょ:'hyo'},び:{ゃ:'bya',ゅ:'byu',ょ:'byo'},ぴ:{ゃ:'pya',ゅ:'pyu',ょ:'pyo'},み:{ゃ:'mya',ゅ:'myu',ょ:'myo'},り:{ゃ:'rya',ゅ:'ryu',ょ:'ryo'}};
function vocabFinalRomaji(s){let out='';for(let i=0;i<s.length;i++){const c=s[i],n=s[i+1];if(c==='っ'){const next=(vocabKanaMap[n]||'').replace(/^(ch)/,'t$1');if(next)out+=next[0];continue}if(c==='て'&&n==='ぃ'){out+='ti';i++;continue}if(c==='ち'&&n==='ぇ'){out+='che';i++;continue}if(n==='ゃ'||n==='ゅ'||n==='ょ'){const pair=vocabYoon[c]?.[n];if(pair){out+=pair;i++;continue}}if(c==='ー'){const v=out.match(/[aeiou](?!.*[aeiou])/);if(v)out+=v[0];continue}out+=vocabKanaMap[c]??c}return out}
const vocabFinalTitles=[deText("de.e6e798ab89eb"),deText("de.0f76b3c01108"),deText("de.3b8078185606"),deText("de.f52986c55e85"),deText("de.72d6a438241c"),deText("de.519e456d56cc"),deText("de.f8eb9db493b5"),deText("de.e70f5e5d5f9c"),deText("de.cac77f6affed"),deText("de.5959cc4750d0"),deText("de.ab2cb49adc88"),deText("de.f48c4072ec32"),deText("de.eafa76fddb34"),deText("de.p0.7b3f59428ec7")];
for(let i=0;i<vocabFinalB1Items.length;i+=25){const n=i/25|0,part=vocabFinalB1Items.slice(i,i+25);units.push({id:'b1final'+String(n+1).padStart(2,'0'),icon:'📘',title:vocabFinalTitles[n]||deText("de.p0.b4f27148273b"),desc:deText("de.0230874424b0"),items:part.map(([jp,de])=>[jp,de,vocabFinalRomaji(jp)])})}
for(const u of units)for(const item of u.items)if(item[0]==='さいがいへのそなえ')item[2]='saigai e no sonae';
// Temporary B2 vocabulary fragment. Integrate before // Feste Wort-ID.
let vocabFinalB2Raw = deText("de.38bdeea528a0");
vocabFinalB2Raw += deText("de.93539e62cefe");
vocabFinalB2Raw += deText("de.927e5cb1d29c");
const vocabFinalB2Candidates=vocabFinalB2Raw.split(/\r?\n/).map(x=>x.split('|')).filter(x=>x.length===2);
const vocabFinalB2Seen=new Set(units.flatMap(u=>u.items.map(x=>x[0]))),vocabFinalB2Items=[];
for(const x of vocabFinalB2Candidates)if(!vocabFinalB2Seen.has(x[0])){vocabFinalB2Seen.add(x[0]);vocabFinalB2Items.push(x);if(vocabFinalB2Items.length===546)break}
if(vocabFinalB2Items.length!==546)throw Error(deText("de.4dd2337f6234"));
const vocabB2KanaMap={あ:'a',い:'i',う:'u',え:'e',お:'o',か:'ka',き:'ki',く:'ku',け:'ke',こ:'ko',さ:'sa',し:'shi',す:'su',せ:'se',そ:'so',た:'ta',ち:'chi',つ:'tsu',て:'te',と:'to',な:'na',に:'ni',ぬ:'nu',ね:'ne',の:'no',は:'ha',ひ:'hi',ふ:'fu',へ:'he',ほ:'ho',ま:'ma',み:'mi',む:'mu',め:'me',も:'mo',や:'ya',ゆ:'yu',よ:'yo',ら:'ra',り:'ri',る:'ru',れ:'re',ろ:'ro',わ:'wa',を:'o',ん:'n',が:'ga',ぎ:'gi',ぐ:'gu',げ:'ge',ご:'go',ざ:'za',じ:'ji',ず:'zu',ぜ:'ze',ぞ:'zo',だ:'da',ぢ:'ji',づ:'zu',で:'de',ど:'do',ば:'ba',び:'bi',ぶ:'bu',べ:'be',ぼ:'bo',ぱ:'pa',ぴ:'pi',ぷ:'pu',ぺ:'pe',ぽ:'po',ぁ:'a',ぃ:'i',ぅ:'u',ぇ:'e',ぉ:'o'};
const vocabB2Yoon={き:{ゃ:'kya',ゅ:'kyu',ょ:'kyo'},ぎ:{ゃ:'gya',ゅ:'gyu',ょ:'gyo'},し:{ゃ:'sha',ゅ:'shu',ょ:'sho'},じ:{ゃ:'ja',ゅ:'ju',ょ:'jo'},ち:{ゃ:'cha',ゅ:'chu',ょ:'cho'},に:{ゃ:'nya',ゅ:'nyu',ょ:'nyo'},ひ:{ゃ:'hya',ゅ:'hyu',ょ:'hyo'},び:{ゃ:'bya',ゅ:'byu',ょ:'byo'},ぴ:{ゃ:'pya',ゅ:'pyu',ょ:'pyo'},み:{ゃ:'mya',ゅ:'myu',ょ:'myo'},り:{ゃ:'rya',ゅ:'ryu',ょ:'ryo'}};
function vocabB2Romaji(s){let out='';for(let i=0;i<s.length;i++){const c=s[i],n=s[i+1];if(c==='っ'){const next=(vocabB2KanaMap[n]||'').replace(/^(ch)/,'t$1');if(next)out+=next[0];continue}if(c==='て'&&n==='ぃ'){out+='ti';i++;continue}if(c==='ち'&&n==='ぇ'){out+='che';i++;continue}if(n==='ゃ'||n==='ゅ'||n==='ょ'){const pair=vocabB2Yoon[c]?.[n];if(pair){out+=pair;i++;continue}}if(c==='ー'){const v=out.match(/[aeiou](?!.*[aeiou])/);if(v)out+=v[0];continue}out+=vocabB2KanaMap[c]??c}return out}
const vocabFinalB2Titles=[deText("de.72be15952737"),deText("de.p0.8dca74bee5f1"),deText("de.af1bb825a447"),deText("de.p0.255cc7a4a1fa"),deText("de.p0.8fb9bcfb1879"),deText("de.p0.5a16c54ea4d6"),deText("de.5018389e8812"),deText("de.p0.4e60d37ed48b"),deText("de.p0.f36eaff07172"),deText("de.p0.51344b63032c"),deText("de.p0.8a159a3d3eb6"),deText("de.p0.efb992c834c9"),deText("de.p0.5834d9fdba3e"),deText("de.a8bb1becbe90"),deText("de.p0.6ee3aeb23447"),deText("de.p0.3d9f5cb4ee69"),deText("de.p0.ee851fa2ee3e"),deText("de.p0.3cdbbf14e291"),deText("de.p0.0ca7d62f76a9"),deText("de.p0.979ab0842f06"),deText("de.p0.c83b0c4bd7a1"),deText("de.p0.f84df6846232")];
for(let i=0;i<vocabFinalB2Items.length;i+=25){const n=i/25|0,part=vocabFinalB2Items.slice(i,i+25);units.push({id:'b2final'+String(n+1).padStart(2,'0'),icon:'📗',title:vocabFinalB2Titles[n]||deText("de.p0.c8847ea1c636"),desc:deText("de.6f283a560edf"),items:part.map(([jp,de])=>[jp,de,vocabB2Romaji(jp)])})}
// Alltags-Ausgleichspaket: 27 hochfrequente Alltagsthemen (reines Kana)
const everydayPacks=[
 ['everyday_food','🍜',deText("de.p0.f2d577495292"),deText("de.937fe34ef972")],
 ['everyday_digital','📱',deText("de.p0.330315065fd2"),deText("de.1128e31a62fb")],
 ['everyday_smalltalk','💬',deText("de.4775a88a2309"),deText("de.d7e60957115d")],
 ['everyday_verbs','🏃',deText("de.p0.ab8179e15ffe"),deText("de.62a8b73a61b9")],
 ['everyday_health','🩺',deText("de.p0.87b01f40487a"),deText("de.bc1d63c3309c")],
 ['everyday_leisure','⚽',deText("de.p0.35d4e2ac7dc5"),deText("de.ad121cd32419")],
 ['everyday_home','🛒',deText("de.p0.e15bb9b05e10"),deText("de.5bb4c669846e")],
 ['everyday_travel','🚄',deText("de.p0.2689028d5908"),deText("de.51bf0396b66b")],
 ['everyday_anime','🎬',deText("de.p0.4047a42aa99c"),deText("de.6ab59e647990")],
 ['everyday_gaming','🎮',deText("de.p0.c623067a8692"),deText("de.23bd9a69be89")],
 ['everyday_friends','🤝',deText("de.76a7344e6ca0"),deText("de.4857726d5423")],
 ['everyday_weather','🌦️',deText("de.p0.30b9c19af2c2"),deText("de.bdd508deaaa6")],
 ['everyday_jp_culture','⛩️',deText("de.p0.a0836f5dc50c"),deText("de.b16965d9fe3e")],
 ['everyday_airport','✈️',deText("de.p0.2c8ef218fc43"),deText("de.d67ef3c38ee9")],
 ['everyday_cooking','🍳',deText("de.p0.830d34fbdc4d"),deText("de.e4e1d66259ac")],
 ['everyday_style','💈',deText("de.p0.8d7491da4126"),deText("de.38286a373b6b")],
 ['everyday_work_uni','💻',deText("de.p0.e83a4ada46fe"),deText("de.350cd89cb078")],
 ['everyday_connectors','🔗',deText("de.c4e9ae5c9afc"),deText("de.f6d2457332db")],
 ['everyday_adjectives','✨',deText("de.p0.2583c2a83263"),deText("de.f40eeb733aec")],
 ['everyday_time_freq','⏰',deText("de.81b0498edb95"),deText("de.e06200b08666")],
 ['everyday_city_help','🏙️',deText("de.3023bdf99763"),deText("de.5c7df74e2a43")],
 ['everyday_money_shop','💳',deText("de.p0.66472642c718"),deText("de.04f5706a07e3")],
 ['everyday_phrases','🗣️',deText("de.p0.a0e2f9a3ad9b"),deText("de.2f7b7c1de400")],
 ['everyday_family_pets','🏠',deText("de.p0.8f39e4c26fbf"),deText("de.296926a884ce")],
 ['everyday_body_routine','🪥',deText("de.a7a6dc6b0d98"),deText("de.adf3aca67de9")],
 ['everyday_music_media','🎧',deText("de.p0.5c8537f719ce"),deText("de.60c99fe9a0cd")],
 ['everyday_hobbies_diy','🎨',deText("de.p0.a5abeb7e2c81"),deText("de.d2441c9b9ce4")],
 ['everyday_pronouns','👆',deText("de.c48c296b92be"),deText("de.bb84da232e5a")],
 ['everyday_core_verbs','⚡',deText("de.p0.396eae32a12a"),deText("de.556afc325e82")],
 ['everyday_core_adj','✨',deText("de.p0.00962abdea4d"),deText("de.af332fad835a")],
 ['everyday_core_time','⏰',deText("de.deca233dd97c"),deText("de.c30cd0d43f2f")],
 ['everyday_core_conn','🔗',deText("de.p0.218f6b68bbc9"),deText("de.5b9ae10b59dd")],
 ['everyday_core_family_home','🏠',deText("de.p0.7536d0362c37"),deText("de.88b39f5b8e65")],
 ['everyday_core_nouns2','📌',deText("de.p0.ebfaa94c109c"),deText("de.b9fa699e24f4")],
 ['everyday_core_verbs2','⚡',deText("de.p0.ebdc1938d8a6"),deText("de.321ccac964b1")],
 ['everyday_core_places2','🏬',deText("de.ad8513227e9c"),deText("de.f1bd38b4d3cf")],
 ['everyday_core_adj2','✨',deText("de.c5e4ddd2be34"),deText("de.f805129ccc68")],
 ['everyday_core_home2','🛋️',deText("de.200a0557ee83"),deText("de.p0.b5100b359913")],
 ['everyday_core_cloth2','🧥',deText("de.p0.1ed0a9b01169"),deText("de.p0.bae8b790130a")],
 ['everyday_core_basics3','🌐',deText("de.p0.bcd689e3d64c"),deText("de.daf967ed7fce")],
 ['everyday_core_food3','🧃',deText("de.380071285c98"),deText("de.p0.1c2c6c1ffe97")],
 ['everyday_core_colors3','🎨',deText("de.ee4878ad861f"),deText("de.7200fff5c5c7")],
 ['everyday_core_soc4','🤝',deText("de.d7302be7fd0e"),deText("de.ea7348566a59")],
 ['everyday_core_sport4','🏀',deText("de.p0.d3e50773a7ba"),deText("de.p0.f7aff0d8fdec")],
 ['everyday_core_travel5','🚌',deText("de.p0.a1fbf2737a39"),deText("de.p0.cc029f168849")],
 ['everyday_core_char5','💭',deText("de.p0.e8f93ea5f9c6"),deText("de.289574ff083f")],
 ['everyday_core_kitchen5','🍳',deText("de.6c4f56a3ec57"),deText("de.4d07520907f2")],
 ['everyday_core_geo5','🏞️',deText("de.p0.eff371c1d427"),deText("de.0a97737a07ed")],
 ['everyday_core_off5','📎',deText("de.92dc494799f3"),deText("de.d7eac1cce1d3")],
 ['everyday_core_food6','🍣',deText("de.c7c7ad3d5b07"),deText("de.1deec0995839")],
 ['everyday_core_tech6','📺',deText("de.p0.d630b5829de5"),deText("de.p0.2bdfb0b5278c")],
 ['everyday_core_bag6','👜',deText("de.p0.bd425706cb0f"),deText("de.p0.1c23bf9b1aa2")]
];
for(const [id,icon,title,raw] of everydayPacks){
 const cleaned=raw.split(';').map(r=>{const p=r.split('|');p[0]=p[0].replace(/^[^→]+→/,'');return p});
 units.push({id,icon,title,desc:deText("de.i74.74e1268a812c"),items:cleaned});
}
// Thematisch doppelte Alltagspakete in Kern-Units zusammenführen & global deduplizieren (kein einziges eindeutiges Wort geht verloren).
const mergeTargets={
 everyday_weather:['nature',deText("de.p0.f1896cd13034")],
 everyday_verbs:['verbs2',deText("de.p0.ab8179e15ffe")],
 everyday_adjectives:['adverbs',deText("de.p0.1f83061aeb8c")],
 everyday_cooking:['kitchen2',deText("de.abc5ac5a2fc7")],
 everyday_home:['home',deText("de.p0.462e8f572e6d")],
 everyday_body_routine:['body',deText("de.a7a6dc6b0d98")],
 everyday_family_pets:['family2',deText("de.p0.8f39e4c26fbf")],
 everyday_friends:['relationships',deText("de.p0.97594a6399a0")],
 everyday_time_freq:['time2',deText("de.fc6a10858c39")],
 everyday_travel:['travel2',deText("de.p0.2689028d5908")],
 everyday_city_help:['citylife4',deText("de.3023bdf99763")],
 everyday_leisure:['hobbies',deText("de.p0.d97c2d143970")],
 everyday_hobbies_diy:['hobbies',deText("de.p0.d97c2d143970")],
 everyday_style:['clothing',deText("de.p0.1f42aa6b5afd")],
 everyday_health:['health2',deText("de.p0.9a7a6c980851")],
 everyday_digital:['media',deText("de.p0.460145491b2c")],
 everyday_music_media:['media',deText("de.p0.460145491b2c")],
 everyday_money_shop:['shopping',deText("de.p0.136f6dc83757")],
 everyday_work_uni:['office',deText("de.39be52d2e677")],
 everyday_core_verbs:['verbs2',deText("de.p0.ab8179e15ffe")],
 everyday_core_adj:['adverbs',deText("de.p0.1f83061aeb8c")],
 everyday_core_time:['time2',deText("de.fc6a10858c39")],
 everyday_core_conn:['everyday_connectors',deText("de.c4e9ae5c9afc")],
 everyday_core_family_home:['family2',deText("de.p0.8f39e4c26fbf")],
 everyday_core_nouns2:['words',deText("de.i74.5416eb6e19e8")],
 everyday_core_verbs2:['verbs2',deText("de.p0.ab8179e15ffe")],
 everyday_core_places2:['citylife4',deText("de.3023bdf99763")],
 everyday_core_adj2:['adverbs',deText("de.p0.1f83061aeb8c")],
 everyday_core_home2:['home',deText("de.p0.462e8f572e6d")],
 everyday_core_cloth2:['clothing',deText("de.p0.1f42aa6b5afd")],
 everyday_core_basics3:['words',deText("de.i74.5416eb6e19e8")],
 everyday_core_food3:['food',deText("de.i74.8189f98bce74")],
 everyday_core_colors3:['colors',deText("de.p0.662b2b21d5ea")],
 everyday_core_soc4:['relationships',deText("de.p0.97594a6399a0")],
 everyday_core_sport4:['hobbies',deText("de.p0.d97c2d143970")],
 everyday_core_travel5:['travel',deText("de.i74.b6cdae2e9274")],
 everyday_core_char5:['feelings',deText("de.ec2535585570")],
 everyday_core_kitchen5:['kitchen2',deText("de.abc5ac5a2fc7")],
 everyday_core_geo5:['nature',deText("de.p0.f1896cd13034")],
 everyday_core_off5:['office',deText("de.39be52d2e677")],
 everyday_core_food6:['food',deText("de.i74.8189f98bce74")],
 everyday_core_tech6:['media',deText("de.p0.460145491b2c")],
 everyday_core_bag6:['clothing',deText("de.p0.1f42aa6b5afd")]
};
for(const [srcId,[dstId,newTitle]] of Object.entries(mergeTargets)){
 const sIdx=units.findIndex(u=>u.id===srcId),dst=units.find(u=>u.id===dstId);
 if(sIdx>=0&&dst){dst.items.push(...units[sIdx].items);dst.title=newTitle;units.splice(sIdx,1)}
}
const sentencePacks=[
 ['sent_daily','🏡',deText("de.df3326a0e907"),deText("de.3295529b0e38"),[
  ['あさ しちじに おきます',deText("de.b19eac2ccab3"),'asa shichiji ni okimasu'],
  ['かおを あらって はを みがきます',deText("de.b7e50867486e"),'kao o aratte ha o migakimasu'],
  ['あさごはんは ぱんと たまごです',deText("de.033c666ed3ad"),'asagohan wa pan to tamago desu'],
  ['こーひーを いっぱい のみます',deText("de.15703179975a"),'koohii o ippai nomimasu'],
  ['しごとに いく まえに しゃわーを あびます',deText("de.afc3cf39aa34"),'shigoto ni iku mae ni shawaa o abimasu'],
  ['きょうは どんな ふくを きようかな',deText("de.860b5d37473d"),'kyou wa donna fuku o kiyou ka na'],
  ['かぎを わすれないように します',deText("de.de83569d4084"),'kagi o wasurenai you ni shimasu'],
  ['ただいま かえりました',deText("de.9ccce35eee0a"),'tadaima kaerimashita'],
  ['へやを すこし かたづけます',deText("de.a814b6f71149"),'heya o sukoshi katazukemasu'],
  ['せんたくきを まわして おきます',deText("de.eed964a0869a"),'sentakuki o mawashite okimasu'],
  ['ごみを だすのを わすれていました',deText("de.b21ee2005546"),'gomi o dasu no o wasurete imashita'],
  ['れいぞうこに ぎゅうにゅうが ありません',deText("de.9899bdf00298"),'reizouko ni gyuunyuu ga arimasen'],
  ['こんやは うちで りょうりします',deText("de.4fd4e7d362fe"),'konya wa uchi de ryouri shimasu'],
  ['ごぜんちゅうに かいものに いきます',deText("de.89c52643cf3c"),'gozenchuu ni kaimono ni ikimasu'],
  ['でんきを けして ねます',deText("de.19518b60629a"),'denki o keshite nemasu'],
  ['めざましを ろくじはんに せっとします',deText("de.5806b4c4dbe2"),'mezamashi o rokujihan ni setto shimasu'],
  ['まどを あけて くうきを いれかえます',deText("de.4832aa0c1719"),'mado o akete kuuki o irekaemasu'],
  ['おさらは あとで あらいます',deText("de.abb6dd8e94ae"),'osara wa ato de araimasu'],
  ['きょうは ゆっくり おふろに はいります',deText("de.7332a3959b7d"),'kyou wa yukkuri ofuro ni hairimasu'],
  ['ぱじゃまに きがえます',deText("de.869fd872d48e"),'pajama ni kigaemasu'],
  ['あしたの じゅんびを します',deText("de.ade752e23291"),'ashita no junbi o shimasu'],
  ['てれびを みながら ごはんを たべます',deText("de.f41294e24259"),'terebi o minagara gohan o tabemasu'],
  ['いぬと こうえんを さんぽします',deText("de.2d51b4f06e54"),'inu to kouen o sanpo shimasu'],
  ['ねむいので もう ねます',deText("de.76e6350990f6"),'nemui node mou nemasu'],
  ['さむいので えあこんを つけます',deText("de.d9641dff2654"),'samui node eakon o tsukemasu'],
  ['あつくて まどを あけました',deText("de.c6bee1f71897"),'atsukute mado o akemashita'],
  ['はなみずが でて こまっています',deText("de.d8d64bb8b76a"),'hanamizu ga dete komatte imasu'],
  ['しゅうまつに へやを そうじします',deText("de.ab5450a82cbd"),'shuumatsu ni heya o souji shimasu'],
  ['かみを かわかして から ねます',deText("de.57f449f90692"),'kami o kawakashite kara nemasu'],
  ['あしたも いい いちにちに なりますように',deText("de.1c00def33e03"),'ashita mo ii ichinichi ni narimasu you ni']
 ]],
 ['sent_out','🚶',deText("de.08ee2054e0b9"),deText("de.8a8080cabebe"),[
  ['えきの きたぐちで まちましょう',deText("de.p0.cd430e4a6bfa"),'eki no kitaguchi de machimashou'],
  ['つぎの ばすに のりたいです',deText("de.b60f1d59329b"),'tsugi no basu ni noritai desu'],
  ['かいさつを でたら みぎに あります',deText("de.e0ec6c0896d8"),'kaisatsu o detara migi ni arimasu'],
  ['きっぷを なくして しまいました',deText("de.36ea261a05d6"),'kippu o nakushite shimaimashita'],
  ['この せきは あいて いますか',deText("de.137ffd150181"),'kono seki wa aite imasu ka'],
  ['おしぼりを もう ひとつ ください',deText("de.833e750002d3"),'oshibori o mou hitotsu kudasai'],
  ['しゃしんを もう いちまい とって ください',deText("de.0dfbd83b890e"),'shashin o mou ichimai totte kudasai'],
  ['ちょっと といれに いって きます',deText("de.2b7f85ff3aeb"),'chotto toire ni itte kimasu'],
  ['おかいけい べつべつで おねがいします',deText("de.b1c35914d00a"),'okaikei betsubetsu de onegaishimasu'],
  ['ふくろは ひとつ だけ おねがいします',deText("de.a152b6336f15"),'fukuro wa hitotsu dake onegaishimasu'],
  ['きっぷを かうのに ならんで います',deText("de.005a86100214"),'kippu o kau no ni narande imasu'],
  ['おみやげを さがして います',deText("de.1f96863ab767"),'omiyage o sagashite imasu'],
  ['この みせは いつも にぎやかです',deText("de.77c1155e9b79"),'kono mise wa itsumo nigiyaka desu'],
  ['ちいさな あめが ふっています',deText("de.p0.5cdb75ca3273"),'chiisana ame ga futte imasu'],
  ['かさを かって おいて よかった',deText("de.183c27af4129"),'kasa o katte oite yokatta'],
  ['もうすぐ ごじに なりますよ',deText("de.7be986096267"),'mousugu goji ni narimasu yo'],
  ['ちょっと きゅうけい しませんか',deText("de.55522f585c6b"),'chotto kyuukei shimasen ka'],
  ['ここからの けしきが きれいですね',deText("de.ddb85bb67757"),'koko kara no keshiki ga kirei desu ne'],
  ['ちかくに やすい かふぇが ありますよ',deText("de.aca5f70a1279"),'chikaku ni yasui kafe ga arimasu yo'],
  ['いま むかって います',deText("de.040a78ff1e54"),'ima mukatte imasu'],
  ['ごふん くらい おくれそうです',deText("de.b0221e63d93c"),'gofun kurai okuresou desu'],
  ['おまたせ して ごめんなさい',deText("de.730b2f1d8cdf"),'omatase shite gomennasai'],
  ['しゅうでんに まにあいそうですか',deText("de.2733bd4bc9d1"),'shuuden ni maniaisou desu ka'],
  ['たくしーで かえった ほうが いいかも',deText("de.f20094fa4a2c"),'takushii de kaetta hou ga ii kamo'],
  ['でんしゃが とまって いる みたいです',deText("de.b6921df9be34"),'densha ga tomatte iru mitai desu'],
  ['こいんろっかーが いっぱい でした',deText("de.e61cf26a158f"),'koin rokkaa ga ippai deshita'],
  ['にもつが おもくて あるきにくいです',deText("de.e3efaa1d8f1b"),'nimotsu ga omokute arukinikui desu'],
  ['また この みせに きたいですね',deText("de.0de4960a199f"),'mata kono mise ni kitai desu ne'],
  ['きょうは さそって くれて ありがとう',deText("de.c204fd71b4a5"),'kyou wa sasotte kurete arigatou'],
  ['うちに ついたら れんらくしてね',deText("de.49a1eba01dde"),'uchi ni tsuitara renraku shite ne']
 ]],
 ['sent_opinions','💭',deText("de.5d2b36fb953a"),deText("de.3ec66f0b4ecd"),[
  ['わたしは こーひーより おちゃが すきです',deText("de.48487e586290"),'watashi wa koohii yori ocha ga suki desu'],
  ['それは とても いい アイデアですね',deText("de.bcf940330a97"),'sore wa totemo ii aidea desu ne'],
  ['ちょっと むずかしいと おもいます',deText("de.600362fa7821"),'chotto muzukashii to omoimasu'],
  ['きもちは よく わかります',deText("de.7b930480d43a"),'kimochi wa yoku wakarimasu'],
  ['きょうは なんだか つかれました',deText("de.a5c35c8adca2"),'kyou wa nandaka tsukaremashita'],
  ['ほんとうに うれしいです',deText("de.89acf7da84f7"),'hontou ni ureshii desu'],
  ['いっしょに いかれなくて ざんねんです',deText("de.b98d04c48b68"),'issho ni ikarenakute zannen desu'],
  ['あしたの テストが しんぱいです',deText("de.38ea4cbd1a3f"),'ashita no tesuto ga shinpai desu'],
  ['うまく いって ほっと しました',deText("de.2b8053f25e47"),'umaku itte hotto shimashita'],
  ['そんな ことは ないですよ',deText("de.dfd36fd6cf19"),'sonna koto wa nai desu yo'],
  ['じつは まだ きめて いません',deText("de.c8524046f838"),'jitsu wa mada kimete imasen'],
  ['もうすこし かんがえて みても いいですか',deText("de.0f36b43ea29b"),'mou sukoshi kangaete mitemo ii desu ka'],
  ['らいげつから おんらいんで ならいます',deText("de.bfb95664f3f4"),'raigetsu kara onrain de naraimasu'],
  ['にほんの はるに いって みたいです',deText("de.f0f9658a3f19"),'nihon no haru ni itte mitai desu'],
  ['むり しないで くださいね',deText("de.b57fb30abbd6"),'muri shinaide kudasai ne'],
  ['できる だけ はやく やって みます',deText("de.abed40aa4e50"),'dekiru dake hayaku yatte mimasu'],
  ['じかんが たつのが はやいですね',deText("de.4268c90c1154"),'jikan ga tatsu no ga hayai desu ne'],
  ['さいきん いそがしすぎて ひまが ありません',deText("de.21bca9763059"),'saikin isogashisugite hima ga arimasen'],
  ['もっと にほんごを はなす ように したいです',deText("de.c4b652500e82"),'motto nihongo o hanasu you ni shitai desu'],
  ['この うたを きくと げんきが でます',deText("de.cc6b8ad622b6"),'kono uta o kiku to genki ga demasu'],
  ['おなじ きもちで いられて よかったです',deText("de.91bbb6ef60c8"),'onaji kimochi de irarete yokatta desu'],
  ['はじめて なので すこし きんちょうします',deText("de.c4cd37692fcc"),'hajimete nanode sukoshi kinchou shimasu'],
  ['れんしゅう したら きっと できますよ',deText("de.d9fc428b6b89"),'renshuu shitara kitto dekimasu yo'],
  ['きょうの けっかは わりと よかったです',deText("de.ee73d558cd3b"),'kyou no kekka wa warito yokatta desu'],
  ['ちがう ほうほうも ためして みましょう',deText("de.1bee3a6ac34c"),'chigau houhou mo tameshite mimashou'],
  ['きぶんを かえるために さんぽします',deText("de.2e98cc876da1"),'kibun o kaeru tame ni sanpo shimasu'],
  ['わすれない うちに めもして おきます',deText("de.cacccf7e63ab"),'wasureru uchi ni memo shite okimasu'],
  ['どちらでも かまいませんよ',deText("de.bf64f2bf7ddb"),'dochira demo kamaimasen yo'],
  ['それは きっと たのしみに なりますね',deText("de.p0.72a6340ad005"),'sore wa kitto tanoshimi ni narimasu ne'],
  ['いろんな ことを けいけんしたいです',deText("de.661ad5518e82"),'ironna koto o keiken shitai desu']
 ]],
 ['sent_work','💼',deText("de.3e756e47f94b"),deText("de.0c59f8389199"),[
  ['きょうの かいぎは なんじに おわりますか',deText("de.1549fc42111a"),'kyou no kaigi wa nanji ni owarimasu ka'],
  ['しりょうは もう おくりましたか',deText("de.05d8afc27ddf"),'shiryou wa mou okurimashita ka'],
  ['すみません、もういちど かくにんしても いいですか',deText("de.ea76189ad3b0"),'sumimasen, mou ichido kakunin shitemo ii desu ka'],
  ['あしたの ごぜんちゅうに へんじを します',deText("de.2147db29226d"),'ashita no gozenchuu ni henji o shimasu'],
  ['よていが かわったら れんらくします',deText("de.98682407721b"),'yotei ga kawattara renraku shimasu'],
  ['すけじゅーるを ちょうせいできますか',deText("de.3ad1186fd5e7"),'sukejuuru o chousei dekimasu ka'],
  ['いま ちょっと てが はなせません',deText("de.fd108353180f"),'ima chotto te ga hanasemasen'],
  ['あとで でんわしなおします',deText("de.9d195afe5a67"),'atode denwa shinaoshimasu'],
  ['おてすうを おかけして すみません',deText("de.d7daa95553cf"),'otesuu o okakeshite sumimasen'],
  ['てつだって くれて たすかりました',deText("de.978ceecb3298"),'tetsudatte kurete tasukarimashita'],
  ['この ふぁいるが ひらけません',deText("de.dbd42a229925"),'kono fairu ga hirakemasen'],
  ['ねっとが つながらなく なりました',deText("de.87503d46b199"),'netto ga tsunagaranaku narimashita'],
  ['いちど さいきどう して みます',deText("de.cb5521b3054b"),'ichido saikidou shite mimasu'],
  ['がめんが きゅうに とまりました',deText("de.f2146f615726"),'gamen ga kyuu ni tomarimashita'],
  ['ばっくあっぷを とって おいて よかったです',deText("de.1324bc4a730c"),'bakkuappu o totte oite yokatta desu'],
  ['しめきりに まにあわない かも しれません',deText("de.13aff504acba"),'shimekiri ni maniawanai kamo shiremasen'],
  ['なにか もんだいが あったら いつでも いってください',deText("de.c2fd31c4a07d"),'nanika mondai ga attara itsudemo itte kudasai'],
  ['つぎの かいぎは らいしゅうの げつようびです',deText("de.dbe0db8b49bd"),'tsugi no kaigi wa raishuu no getsuyoubi desu'],
  ['おんらいんで さんか しても いいですか',deText("de.761e6f9370c3"),'onrain de sanka shitemo ii desu ka'],
  ['じゅんびが できたら おしえて ください',deText("de.0f7385bb4efd"),'junbi ga dekitara oshiete kudasai'],
  ['まず だいじな ところから やりましょう',deText("de.e002a122c393"),'mazu daiji na tokoro kara yarimashou'],
  ['まだ とちゅう なので すこし まって ください',deText("de.177b5e57c7cc"),'mada tochuu nanode sukoshi matte kudasai'],
  ['しごとが おわったら れんらくしますね',deText("de.11314b6879ce"),'shigoto ga owattara renraku shimasu ne'],
  ['きょうは りもーとで はたらきます',deText("de.cff440aa91d6"),'kyou wa rimooto de hatarakimasu'],
  ['こまかい ところは あとで きめましょう',deText("de.2f4b80fcde0e"),'komakai tokoro wa ato de kimemashou'],
  ['おくりなおして いただけますか',deText("de.ba0836ec0968"),'okurinaoshite itadakemasu ka'],
  ['りょうかいしました、ありがとう ございます',deText("de.p0.fb276e8af054"),'ryoukai shimashita, arigatou gozaimasu'],
  ['おつかれさまでした、きをつけて かえって ください',deText("de.302891f87506"),'otsukaresama deshita, ki o tsukete kaette kudasai'],
  ['あしたも よろしく おねがいします',deText("de.f8d195924822"),'ashita mo yoroshiku onegai shimasu'],
  ['しゅうまつは ゆっくり やすんで くださいね',deText("de.p0.a17f62fe98f4"),'shuumatsu wa yukkuri yasunde kudasai ne']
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
  const unit={id:'customWords',icon:'✍️',title:tr("ui.28e5e9ff7bb4"),desc:'',get items(){if(!items)items=customWords.map(w=>[w.jp,w.de,w.rom||'',w.id]);return items}};
  return{unit,index};
 }
 const p=k.indexOf(':'),unit=units.find(u=>u.id===k.slice(0,p));if(!unit)return null;const index=unit.items.findIndex(x=>x[0]===k.slice(p+1));return index<0?null:{unit,index}
}
function vocabOverride(key){return(state.vocabOverrides&&state.vocabOverrides[key])||null}
function hasVocabOverride(key){const o=vocabOverride(key);return!!(o&&(o.de||o.en||o.rom))}
function isEn(){return state.uiLang==='en'}
function fmtNum(n){const v=Number(n);return Number.isFinite(v)?v.toLocaleString(isEn()?'en-US':'de-DE'):String(n??'')}
function fmtDateDayMonth(day,month){return isEn()?`${month}/${day}`:`${day}.${month}.`}
function fmtQuote(s){return isEn()?`“${s}”`:`„${s}“`}
function localePair(de,en){return isEn()&&en!=null?en:de}
function EN(){return window.NIHONGO_EN||{}}
function syncStaticChromeLang(){
 const en=isEn();
 document.documentElement.lang=en?'en':'de';
 document.title=tr('shell.title');
 const nav=document.querySelector('nav.nav');
 if(nav)nav.setAttribute('aria-label',tr('shell.navLabel'));
 const skip=document.querySelector('.skip-link');if(skip)skip.textContent=tr('shell.skip');
 const sub=document.querySelector('header .sub');if(sub)sub.textContent=tr('shell.subtitle');
 const lt=$('#langToggle');if(lt){lt.textContent=en?'EN':'DE';lt.setAttribute('aria-label',tr('shell.language.aria'));lt.title=tr('shell.language.title')}
 const ot=$('#openTutorial');if(ot){ot.setAttribute('aria-label',tr('shell.tutorial.aria'));ot.title=tr('shell.tutorial.title')}
 const os=$('#openSearch');if(os){os.setAttribute('aria-label',tr('shell.search.aria'));os.title=tr('shell.search.title')}
 const th=$('#theme');if(th)th.setAttribute('aria-label',tr('shell.theme.aria'));
 const navKeys={home:'shell.nav.home',learn:'shell.nav.learn',practice:'shell.nav.practice',review:'shell.nav.review',more:'shell.nav.more'};
 const ico={home:'🏠',learn:'📚',practice:'🗣️',review:'🔁',more:'⚙️'};
 document.querySelectorAll('nav.nav button[data-tab]').forEach(b=>{const t=b.dataset.tab;b.innerHTML=`<span class="ni">${ico[t]||''}</span>${tr(navKeys[t])||t}`});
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
function listeningEn(t){const m=isEn()?window.NIHONGO_EN_LISTENING:window.NIHONGO_DE_LISTENING;if(m&&m[t[0]])return m[t[0]];return null}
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
function invalidateVocabCaches(){if(typeof _dictIdx!=='undefined')_dictIdx=null;if(typeof _parserIdx!=='undefined')_parserIdx=null;if(typeof _scbDict!=='undefined')_scbDict=null;if(typeof _ladWords!=='undefined')_ladWords=null;if(typeof _kanjiFamIdx!=='undefined')_kanjiFamIdx=null;if(typeof _vocabIdx!=='undefined')_vocabIdx=null}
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
 const origDisplay=isEn()?(enDefault||it[1]):it[1];
 wrap.innerHTML=`<div class="tut-card" style="max-width:440px"><div class="row" style="gap:8px;align-items:center"><span id="veTitle" class="pill" style="background:var(--accent-soft);color:var(--accent)">${tr("ui.4f4ba726877c")}</span><button id="veClose" type="button" class="btn secondary" style="min-height:44px;min-width:44px;padding:6px 11px" aria-label="${tr("ui.9738127012b7")}">✕</button></div><div class="feedback" style="margin:10px 0;text-align:center"><div lang="ja" style="font-size:26px;font-weight:800">${esc(it[0])}</div><small class="muted">${u.icon} ${esc(unitTitle(u))} · ${esc(levelWithJlpt(lvl))}</small><div class="muted" style="font-size:12px;margin-top:4px">${tr("ui.5f29e9757df3")} <b>${esc(origDisplay)}</b>${it[2]?` · ${esc(it[2])}`:''}</div></div><label style="display:block;margin:8px 0">${tr("ui.5b1be1d86b20")}<br><input id="veDe" type="text" value="${esc((ov&&ov.de)||it[1])}" maxlength="200" style="width:100%;box-sizing:border-box;margin-top:4px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface);color:inherit"></label><label style="display:block;margin:8px 0">${tr("ui.88eb76a92831")}<br><input id="veEn" type="text" value="${esc(wordMeaningEn(u,idx))}" maxlength="200" placeholder="${esc(enDefault||tr("ui.audit.vocab.englishPlaceholder"))}" style="width:100%;box-sizing:border-box;margin-top:4px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface);color:inherit"></label><label style="display:block;margin:8px 0">${tr("ui.audit.vocab.romajiOptional")}<br><input id="veRom" type="text" value="${esc(wordRomaji(u,idx))}" maxlength="120" style="width:100%;box-sizing:border-box;margin-top:4px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface);color:inherit"></label><div style="display:flex;flex-direction:column;gap:8px;margin-top:14px"><button id="veSave" type="button" class="btn wide">${tr("ui.a683d81eda6d")}</button>${ov?`<button id="veReset" type="button" class="btn danger wide">${tr("ui.d83d0f984d18")}</button>`:''}<button id="veCancel" type="button" class="btn secondary wide">${tr("ui.035b7526ccbf")}</button></div></div>`;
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
 const initialDe=(wrap.querySelector('#veDe')||{}).value;
 bindModalA11y(wrap,{initialFocus:'#veDe',onClose:close});
 setTimeout(()=>{const inp=wrap.querySelector('#veDe');if(wrap.isConnected&&inp&&document.activeElement===inp&&inp.value===initialDe){try{inp.select()}catch{}}},25);
}
let ovQuery='';
function renderOverrides(){
 const all=Object.entries(state.vocabOverrides||{}).map(([key,ov])=>{const p=findItem(key);if(!p||!ov||typeof ov!=='object')return null;return{key,ov,u:p.unit,i:p.index,it:p.unit.items[p.index],lvl:wordLevel(p.unit,p.index)}}).filter(Boolean);
 view.innerHTML=`${subBackBtn('more')}<section class="card hero"><span class="pill">${tr("ui.0a0181ccb315")}</span><h2 style="margin-top:10px">${tr("ui.81254b3e1314")}</h2><p class="muted">${tr("ui.4ba43698f1e4")}</p></section><section class="card"><div class="row" style="margin-bottom:8px"><b>${all.length} ${(all.length===1?tr("ui.overrides.count.one"):tr("ui.overrides.count.many"))}</b>${all.length?`<button id="ovResetAll" type="button" class="btn danger" style="min-height:44px;padding:6px 12px;font-size:13px">${tr("ui.9b31dd9b2e4a")}</button>`:''}</div>${all.length?`<input id="ovSearch" type="search" value="${esc(ovQuery)}" placeholder="${tr("ui.416727461ef8")}" aria-label="${tr("ui.a41ea22a89eb")}" style="width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid var(--border);border-radius:12px;background:var(--surface);color:inherit;margin:4px 0 10px">`:''}<div id="ovListResults"></div></section>`;
 const drawOv=()=>{
  const box=$('#ovListResults');if(!box)return;
  const q=ovQuery.trim().toLowerCase();
  const shown=all.filter(x=>!q||(x.it[0]+' '+x.it[1]+' '+(x.it[2]||'')+' '+(x.ov.de||'')+' '+(x.ov.en||'')+' '+(x.ov.rom||'')+' '+x.u.title).toLowerCase().includes(q));
  box.innerHTML=shown.length?shown.map((x,n)=>{const enDef=(window.NIHONGO_EN_VOCAB&&(window.NIHONGO_EN_VOCAB[x.key]||window.NIHONGO_EN_VOCAB[x.it[0]]))||'';const origDisp=isEn()?(enDef||x.it[1]):x.it[1];const primDisp=isEn()?(x.ov.en||enDef||x.ov.de||x.it[1]):(x.ov.de||x.it[1]);const secDisp=isEn()?(x.ov.de?`<br><small class="muted">DE: ${esc(x.ov.de)}</small>`:''):(x.ov.en?`<br><small class="muted">EN: ${esc(x.ov.en)}</small>`:'');return `<div class="feedback" style="margin:8px 0;padding:12px"><div class="row" style="gap:8px;align-items:flex-start"><div style="flex:1;min-width:140px"><b lang="ja" style="font-size:18px">${esc(x.it[0])}</b> <span class="pill" style="font-size:11px;padding:2px 7px">${esc(x.lvl)}</span><small class="muted" style="display:block;margin-top:2px">${x.u.icon} ${esc(unitTitle(x.u))}</small><div style="margin-top:6px;font-size:13px"><span class="muted">${tr("ui.5f29e9757df3")}</span> <s>${esc(origDisp)}</s>${x.ov.rom&&x.it[2]?` <small class="muted">(${esc(x.it[2])})</small>`:''}</div><div style="font-size:14px;margin-top:2px"><span class="muted">${tr("ui.8903267840ac")}</span> <b>${esc(primDisp)}</b>${secDisp}${x.ov.rom?`<br><small class="muted">Romaji: ${esc(x.ov.rom)}</small>`:''}</div></div><div style="display:flex;flex-direction:column;gap:6px;flex:0 0 auto"><button type="button" class="btn secondary" style="padding:6px 10px;min-height:44px;min-width:44px" data-ov-say="${n}" aria-label="${tr("ui.3f10085c5384")}">🔊</button><button type="button" class="btn secondary" style="padding:6px 10px;min-height:44px;min-width:44px" data-ov-edit="${n}" aria-label="${tr("ui.53f041e6245b")}">✏️</button><button type="button" class="btn danger" style="padding:6px 10px;min-height:44px;min-width:44px" data-ov-del="${n}" aria-label="${tr("ui.1a859a8bce01")}">🗑️</button></div></div></div>`}).join(''):all.length?`<p class="muted empty">${tr("ui.5727e7da421c")}</p>`:`<p class="muted empty">${tr("ui.13721b51f97c")}</p><button id="ovGoDict" type="button" class="btn secondary wide">${tr("ui.f310eb454efb")}</button>`;
  if(box.querySelector('#ovGoDict'))box.querySelector('#ovGoDict').onclick=()=>{tab='dict';render()};
  box.querySelectorAll('[data-ov-say]').forEach(b=>b.onclick=()=>speakJapanese(shown[Number(b.dataset.ovSay)].it[0]));
  box.querySelectorAll('[data-ov-edit]').forEach(b=>b.onclick=()=>openVocabEditModal(shown[Number(b.dataset.ovEdit)].key,()=>renderOverrides()));
  box.querySelectorAll('[data-ov-del]').forEach(b=>b.onclick=()=>{deleteVocabOverride(shown[Number(b.dataset.ovDel)].key);renderOverrides()});
 };
 drawOv();
 view.querySelectorAll('[data-hub-back]').forEach(b=>b.onclick=()=>{tab=b.dataset.hubBack;render()});
 if($('#ovSearch'))$('#ovSearch').oninput=e=>{ovQuery=e.target.value;drawOv()};
 if($('#ovResetAll'))$('#ovResetAll').onclick=async()=>{if(await openConfirmModal(tr("ui.2bc280a65bb0"),{danger:true})){state.vocabOverrides={};invalidateVocabCaches();save();renderOverrides()}};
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
function kanjiHelp(text,level=deText("de.6fe47403b272")){let l='';if(level===deText("de.2b5b9b1b49df")){const map={...B2_KANJI,'ひとの せいかく':'{人|ひと}の {性格|せいかく}'};for(const k of ['し','こめ','いも','まめ','むぎ','ぎゃく','こうり','こうせい','こうてい','たいしょう','でんき','ゆえん','こい','とうき','むこう','わじ','こうそ','けいじ','みんじ','そがい','かしつ','しっこう','きそ','ちか','こうじ','かいそう','せこう','せりふ'])delete map[k];const converted=text.replace(new RegExp(Object.keys(map).filter(Boolean).sort((a,b)=>b.length-a.length).join('|'),'g'),k=>map[k]);if(converted!==text)l=converted}else if(state.kanjiHelp){l=kanjiMap.get(text)||'';if(!l){if(!_b1KanjiRe){const ks=Object.keys(B1_KANJI).filter(k=>k.length>=3).sort((a,b)=>b.length-a.length);_b1KanjiRe=ks.length?new RegExp(ks.join('|'),'g'):null}if(_b1KanjiRe){const conv=text.replace(_b1KanjiRe,k=>B1_KANJI[k]);if(conv!==text)l=conv}}}return l?`<div class="feedback" lang="ja" style="font-size:19px;line-height:2.2"><small>${tr("ui.9c052fffd13d")}</small><br>${esc(l).replace(/\{([^|]+)\|([^}]+)\}/g,'<ruby>$1<rt>$2</rt></ruby>')}</div>`:''}
// Beispielsätze: Themen-ID, dann je Zeile Wort|Satz|Übersetzung.
const EXAMPLE_TEXT={words:deText("de.08df64bd5610"),
numbers:deText("de.78a7502d34a1"),
travel:deText("de.2a97ed6e1f23"),
food:deText("de.eb0fff30154e"),
daily:deText("de.6c8fea520b69"),
sentences:deText("de.cc3ea59e89db"),
grammar:deText("de.be8649cd77c2"),
colors:deText("de.9ed5a5629433"),
weekdays:deText("de.2bb955ae7dee"),
nature:deText("de.4a1c8400e23e"),
home:deText("de.81e6aa42fea5"),
body:deText("de.248e297d7192"),
feelings:deText("de.b94af9dfbce7"),
adverbs:deText("de.14f52f630ef3")};
const exampleMap=new Map(Object.entries(EXAMPLE_TEXT).flatMap(([id,t])=>t.split('\n').map(l=>{const [w,jp,de]=l.split('|');return [id+':'+w,[jp,de]]})));
function getExample(key){const x=exampleMap.get(key);if(!x)return null;const en=isEn()&&window.NIHONGO_EN_EXAMPLES&&window.NIHONGO_EN_EXAMPLES[key];return [x[0],en||x[1]]}
function exampleHtml(u,i){const x=getExample(itemId(u,i));return x?`<div class="feedback"><small>${tr("ui.54306967b860")}</small><br><b lang="ja">${esc(x[0])}</b><br><small>${esc(x[1])}</small></div>`:''}
const defaults={v:2,uiLang:'de',kanjiHelp:false,enabledLevels:{A1:true,A2:true,B1:true,B2:true},xp:0,done:{},miss:{},total:0,correct:0,streak:0,bestStreak:0,lastDay:'',romaji:true,dark:false,difficulty:'normal',speed:0.85,voiceURI:'',mode:'mixed',startDate:'',weeks:{},journal:{},lessonDone:{},readDone:{},reviewSchedule:{},examResults:{},examDetails:{},examWriting:{},dialogDone:{},listenDone:{},writingDone:{},journalMeta:{},dailyGoal:20,dailyLog:{},weekActivity:{},weekBonus:{},adaptiveDifficulty:true,recentResults:[],bookmarks:{},autoBackupOnLeave:false,lastBackupAt:'',lastAutoBackupDay:'',lastManualBackupAt:'',backupRemindDays:14,backupRemindSnoozeUntil:'',customWords:[],vocabOverrides:{},streakFreezes:0,streakFreezeEarnedWeek:'',streakWeekDays:[],imeEnabled:false,blitzBest:{},fontScale:1,highContrast:false,colorTheme:'sakura',appIcon:'default',appIconColor:'#f6bfca',seasonFx:'auto',rareSeasonDay:'',rareSeasonId:'',easterEggs:{},neonUnlocked:false,holidayAppliedDay:'',preHolidayTheme:'',randomThemeDay:'',randomThemeId:'',installDismissed:false,setupHintDismissed:false,tutorialSeen:false,soundFx:true,haptics:true,scenarioDone:{},dailyQuests:{},gamePool:'all',gameHighs:{shiritori:0,memory:0,fall:0,tf:0,match5:0,sakura:0,anagram:0,wordle:0,snake:0,scrabble:0,suchsel:0,wabe:0,conn:0,cross:0,sushi:0,bombe:0,audioMem:0,ladder:0},customDecks:[],confusions:{},studyPlans:{},signsDone:{},simDone:{},flickBest:0,vacationMode:false,vacationSince:'',catchupLimit:0,focusSessions:0,homeCompact:true,practiceFavs:[],practiceRecent:[],practiceCollapsed:{},moreCollapsed:{},learnCollapsed:{},gamesCollapsed:{}};let state=structuredClone(defaults);const ALL_LEVELS=['A1','A2','B1','B2'];function normLevelCode(lv){const s=String(lv||'').toUpperCase();if(s.startsWith('A1'))return'A1';if(s.startsWith('A2'))return'A2';if(s.startsWith('B1'))return'B1';if(s.startsWith('B2'))return'B2';return''}function enabledLevelsMap(){const raw=state&&state.enabledLevels&&typeof state.enabledLevels==='object'?state.enabledLevels:{};const m={A1:raw.A1!==false,A2:raw.A2!==false,B1:raw.B1!==false,B2:raw.B2!==false};if(!m.A1&&!m.A2&&!m.B1&&!m.B2)return{A1:true,A2:true,B1:true,B2:true};return m}function enabledLevelList(){const m=enabledLevelsMap();return ALL_LEVELS.filter(l=>m[l])}function isAllLevelsEnabled(){return enabledLevelList().length===4}function activeLevelsLabel(){return isAllLevelsEnabled()?'A1–B2':enabledLevelList().join(' · ')}function isLevelEnabled(lv){const c=normLevelCode(lv);return c?!!enabledLevelsMap()[c]:true}function enabledItemIndices(u){if(!u||!Array.isArray(u.items))return[];if(u.id==='hira'||u.id==='kata')return u.items.map((_,i)=>i);return u.items.map((_,i)=>i).filter(i=>isLevelEnabled(wordLevel(u,i)))}function isUnitEnabled(u){if(!u)return false;if(u.id==='hira'||u.id==='kata')return true;return enabledItemIndices(u).length>0}function enabledUnits(){return units.filter(isUnitEnabled)}const DB_NAME='nihongo_db',DB_STORE='kv',BACKUP_SNAP_KEY='nihongo_backup_latest';let _dbP=null,dirtySinceBackup=false,lastAutoBackupMs=0,storagePersisted='checking',deferredInstallPrompt=null,idbAvailable=true;// Niveaus sind eine eigene Einschätzung (keine offizielle Liste): Themen-Niveau plus Ausnahmen.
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
function kanjiWordHelp(u,i){let level=wordLevel(u,i);if(level==='B1'&&!state.kanjiHelp)return'';let map=level==='B1'?B1_KANJI:level==='B2'?B2_KANJI:null,text=map&&map[u.items[i][0]];if(level==='B2'&&u.items[i][0]==='せいかく'&&u.items[i][1]===deText("de.b22382c1a9e6"))text='{性格|せいかく}';if(level==='B1'&&u.id==='geography'&&u.items[i][0]==='じしん')text='{地震|じしん}';if(level==='B1'&&u.id==='health2'&&u.items[i][0]==='はれ')text='{腫|は}れ';return text?'<div class="reading" lang="ja">Kanji: '+esc(text).replace(/\{([^|]+)\|([^}]+)\}/g,'<ruby>$1<rt>$2</rt></ruby>')+'</div>':''}
let levelFilter='';
function levelChips(){return `<div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0">${['',...enabledLevelList()].map(l=>`<button class="btn ${l===levelFilter?'':'secondary'}" data-level="${l}" aria-pressed="${l===levelFilter}">${l?levelWithJlpt(l):tr("ui.fa5f75bab673")}</button>`).join('')}</div>`}
function levelIndices(u){return u.items.map((_,i)=>i).filter(i=>wordLevel(u,i)===levelFilter)}
function renderLevel(){if(levelFilter&&!isLevelEnabled(levelFilter)){levelFilter='';render();return}const list=units.filter(u=>u.id!=='hira'&&u.id!=='kata').map(u=>({u,ix:levelIndices(u)})).filter(x=>x.ix.length);const learned=x=>x.ix.filter(i=>(state.done[x.u.id]||[]).includes(x.u.items[i][0])).length;view.innerHTML=`<section class="card"><h2>${tr("ui.b90c8612a144")} ${levelWithJlpt(levelFilter)}</h2>${levelChips()}<p class="muted">${list.reduce((n,x)=>n+x.ix.length,0)} ${tr("ui.19bde7394ac6")}</p><div class="grid">${list.map(x=>`<button class="lesson" data-practice="${x.u.id}"><span>${x.u.icon}</span><b>${esc(unitTitle(x.u))}</b>${progress(learned(x),x.ix.length)}<small>${learned(x)}/${x.ix.length} ${tr("ui.fa364dd441ce")}</small></button>`).join('')}</div></section>`}
function practiceLevel(id){const u=units.find(x=>x.id===id),ix=levelIndices(u),open=ix.filter(i=>!(state.done[u.id]||[]).includes(u.items[i][0]));session={pairs:rand(open.length?open:ix).slice(0,10).map(index=>({unit:u,index})),pos:0,score:0,selected:null,review:true,mode:state.mode==='mixed'?'normal':state.mode};quiz()}
