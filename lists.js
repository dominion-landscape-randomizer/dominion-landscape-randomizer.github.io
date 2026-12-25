const cardType = Object.freeze({
    EVENT: String('Event'),
    LANDMARK: String('Landmark'),
    PROJECT: String('Project'),
    WAY: String('Way'),
    ALLY: String('Ally'),
    TRAIT: String('Trait'),
    PROPHECY: String('Prophecy')
})

class cardShapedThing{
    constructor(url, type){
          this.URL = url
          this.TYPE = type
    }
    getURL(){
          return this.URL
    }
    getType(){
          return this.TYPE
    }
}

const types = ['Event','Landmark','Project','Way','Trait']
const checks = ['victory_check', 'adventures_token_check', 'debt_check', 'coffer_check', 'exile_check', 'horse_check', 'liaison_check', 'loot_check','av_check','em_check','mg_check','pl_check','rs_check','re_check','ar_check','pr_check']
const counters = ['Total_count', 'Event_min', 'Event_max', 'Landmark_min', 'Landmark_max', 'Project_min', 'Project_max', 'Way_min', 'Way_max', 'Trait_min', 'Trait_max', 'Ally_min', 'Ally_max']

//Constant arrays containing objects of each card
//image URL from the DominionStrategyWiki

const waysDefault = [new cardShapedThing("wayofthebutterfly", cardType.WAY), new cardShapedThing("wayofthechameleon", cardType.WAY), new cardShapedThing("wayofthefrog", cardType.WAY), new cardShapedThing("wayofthegoat", cardType.WAY), new cardShapedThing("wayofthehorse", cardType.WAY), new cardShapedThing("wayofthemole", cardType.WAY), new cardShapedThing("wayofthemonkey", cardType.WAY), new cardShapedThing("wayofthemouse", cardType.WAY), new cardShapedThing("wayofthemule", cardType.WAY), new cardShapedThing("wayoftheotter", cardType.WAY), new cardShapedThing("wayoftheowl", cardType.WAY), new cardShapedThing("wayoftheox", cardType.WAY), new cardShapedThing("wayofthepig", cardType.WAY), new cardShapedThing("wayoftherat", cardType.WAY), new cardShapedThing("wayoftheseal", cardType.WAY), new cardShapedThing("wayofthesheep", cardType.WAY), new cardShapedThing("wayofthesquirrel", cardType.WAY), new cardShapedThing("wayoftheturtle", cardType.WAY)]
const waysExile = [new cardShapedThing("wayoftheworm", cardType.WAY), new cardShapedThing("wayofthecamel", cardType.WAY)]
const landmarksDefault = [new cardShapedThing("banditfort", cardType.LANDMARK), new cardShapedThing("fountain", cardType.LANDMARK), new cardShapedThing("keep", cardType.LANDMARK), new cardShapedThing("museum", cardType.LANDMARK), new cardShapedThing("obelisk", cardType.LANDMARK), new cardShapedThing("orchard", cardType.LANDMARK), new cardShapedThing("palace", cardType.LANDMARK), new cardShapedThing("tower", cardType.LANDMARK), new cardShapedThing("triumphalarch", cardType.LANDMARK), new cardShapedThing("wall", cardType.LANDMARK), new cardShapedThing("wolfden", cardType.LANDMARK)]
const landmarksVictory = [new cardShapedThing("aqueduct", cardType.LANDMARK), new cardShapedThing("arena", cardType.LANDMARK), new cardShapedThing("basilica", cardType.LANDMARK), new cardShapedThing("baths", cardType.LANDMARK), new cardShapedThing("battlefield", cardType.LANDMARK), new cardShapedThing("colonnade", cardType.LANDMARK), new cardShapedThing("defiledshrine", cardType.LANDMARK), new cardShapedThing("labyrinth", cardType.LANDMARK), new cardShapedThing("tomb", cardType.LANDMARK)]
const landmarksDebtVictory = [new cardShapedThing("mountainpass", cardType.LANDMARK)]
const traitsDefault = [new cardShapedThing("cheap", cardType.TRAIT), new cardShapedThing("fated", cardType.TRAIT), new cardShapedThing("fawning", cardType.TRAIT), new cardShapedThing("friendly", cardType.TRAIT), new cardShapedThing("hasty", cardType.TRAIT), new cardShapedThing("inherited", cardType.TRAIT), new cardShapedThing("inspiring", cardType.TRAIT), new cardShapedThing("nearby", cardType.TRAIT), new cardShapedThing("patient", cardType.TRAIT), new cardShapedThing("pious", cardType.TRAIT), new cardShapedThing("reckless", cardType.TRAIT), new cardShapedThing("rich", cardType.TRAIT), new cardShapedThing("shy", cardType.TRAIT), new cardShapedThing("tireless", cardType.TRAIT)]
const traitsLoot = [new cardShapedThing("cursed", cardType.TRAIT)]

const reProjectsDefault = [new cardShapedThing("barracks", cardType.PROJECT), new cardShapedThing("canal", cardType.PROJECT), new cardShapedThing("capitalism", cardType.PROJECT), new cardShapedThing("cathedral", cardType.PROJECT), new cardShapedThing("citadel", cardType.PROJECT), new cardShapedThing("citygate", cardType.PROJECT), new cardShapedThing("croprotation", cardType.PROJECT), new cardShapedThing("fair", cardType.PROJECT), new cardShapedThing("fleet", cardType.PROJECT), new cardShapedThing("innovation", cardType.PROJECT), new cardShapedThing("piazza", cardType.PROJECT), new cardShapedThing("roadnetwork", cardType.PROJECT), new cardShapedThing("sewers", cardType.PROJECT), new cardShapedThing("silos", cardType.PROJECT), new cardShapedThing("starchart", cardType.PROJECT)]
const projectsCoffers = [new cardShapedThing("academy", cardType.PROJECT), new cardShapedThing("exploration", cardType.PROJECT), new cardShapedThing("guildhall", cardType.PROJECT), new cardShapedThing("pageant", cardType.PROJECT), new cardShapedThing("sinisterplot", cardType.PROJECT)]
const arProjectsDefault = [new cardShapedThing("cairn", cardType.PROJECT), new cardShapedThing("expertise", cardType.PROJECT), new cardShapedThing("geology", cardType.PROJECT), new cardShapedThing("coinage", cardType.PROJECT), new cardShapedThing("quadrangle", cardType.PROJECT), new cardShapedThing("chemistry", cardType.PROJECT), new cardShapedThing("forestry", cardType.PROJECT), new cardShapedThing("storage", cardType.PROJECT), new cardShapedThing("lecture hall", cardType.PROJECT), new cardShapedThing("banking", cardType.PROJECT)  ]
const projectsCart = [new cardShapedThing("transportation", cardType.PROJECT),]


const avEventsDefault = [new cardShapedThing("alms", cardType.EVENT), new cardShapedThing("bonfire", cardType.EVENT), new cardShapedThing("expedition", cardType.EVENT), new cardShapedThing("mission", cardType.EVENT), new cardShapedThing("quest", cardType.EVENT), new cardShapedThing("save", cardType.EVENT), new cardShapedThing("scoutingparty", cardType.EVENT), new cardShapedThing("trade", cardType.EVENT), new cardShapedThing("travellingfair", cardType.EVENT)]
const emEventsDefault = [new cardShapedThing("advance", cardType.EVENT), new cardShapedThing("banquet", cardType.EVENT), new cardShapedThing("delve", cardType.EVENT), new cardShapedThing("windfall", cardType.EVENT)]
const mgEventsDefault = [new cardShapedThing("alliance", cardType.EVENT), new cardShapedThing("commerce", cardType.EVENT), new cardShapedThing("delay", cardType.EVENT), new cardShapedThing("desperation", cardType.EVENT), new cardShapedThing("enhance", cardType.EVENT), new cardShapedThing("gamble", cardType.EVENT), new cardShapedThing("march", cardType.EVENT), new cardShapedThing("populate", cardType.EVENT), new cardShapedThing("pursue", cardType.EVENT), new cardShapedThing("reap", cardType.EVENT), new cardShapedThing("seizetheday", cardType.EVENT), new cardShapedThing("toil", cardType.EVENT)]
const plEventsDefault = [new cardShapedThing("avoid", cardType.EVENT), new cardShapedThing("bury", cardType.EVENT), new cardShapedThing("deliver", cardType.EVENT), new cardShapedThing("journey", cardType.EVENT), new cardShapedThing("launch", cardType.EVENT), new cardShapedThing("maelstrom", cardType.EVENT), new cardShapedThing("mirror", cardType.EVENT), new cardShapedThing("prepare", cardType.EVENT), new cardShapedThing("rush", cardType.EVENT), new cardShapedThing("scrounge", cardType.EVENT)]
const rsEventsDefault = [new cardShapedThing("amass", cardType.EVENT), new cardShapedThing("kintsugi", cardType.EVENT), new cardShapedThing("practice", cardType.EVENT), new cardShapedThing("gather", cardType.EVENT), new cardShapedThing("asceticism", cardType.EVENT), new cardShapedThing("foresight", cardType.EVENT), new cardShapedThing("seatrade", cardType.EVENT), new cardShapedThing("receivetribute", cardType.EVENT)]
const promoEvents = [new cardShapedThing("summon", cardType.EVENT)]
const eventsAdventures = [new cardShapedThing("ball", cardType.EVENT), new cardShapedThing("borrow", cardType.EVENT), new cardShapedThing("ferry", cardType.EVENT), new cardShapedThing("inheritance", cardType.EVENT), new cardShapedThing("lostarts", cardType.EVENT), new cardShapedThing("pathfinding", cardType.EVENT), new cardShapedThing("pilgrimage", cardType.EVENT), new cardShapedThing("plan", cardType.EVENT), new cardShapedThing("raid", cardType.EVENT), new cardShapedThing("seaway", cardType.EVENT), new cardShapedThing("training", cardType.EVENT)]
const eventsDebtVictory = [new cardShapedThing("triumph", cardType.EVENT), new cardShapedThing("wedding", cardType.EVENT)]
const emEventsDebt = [new cardShapedThing("annex", cardType.EVENT), new cardShapedThing("donate", cardType.EVENT), new cardShapedThing("tax", cardType.EVENT)]
const eventsVictory = [new cardShapedThing("conquest", cardType.EVENT), new cardShapedThing("dominate", cardType.EVENT), new cardShapedThing("ritual", cardType.EVENT), new cardShapedThing("salttheearth", cardType.EVENT)]
const eventsExile = [new cardShapedThing("banish", cardType.EVENT), new cardShapedThing("enclave", cardType.EVENT), new cardShapedThing("invest", cardType.EVENT), new cardShapedThing("transport", cardType.EVENT)]
const eventsHorses = [new cardShapedThing("bargain", cardType.EVENT), new cardShapedThing("demand", cardType.EVENT), new cardShapedThing("ride", cardType.EVENT), new cardShapedThing("stampede", cardType.EVENT)]
const eventsLoot = [new cardShapedThing("foray", cardType.EVENT), new cardShapedThing("invasion", cardType.EVENT), new cardShapedThing("looting", cardType.EVENT), new cardShapedThing("peril", cardType.EVENT), new cardShapedThing("prosper", cardType.EVENT)]
const rsEventsDebt = [new cardShapedThing("continue", cardType.EVENT), new cardShapedThing("credit", cardType.EVENT)]

const allyDefault = ["architectsguild","bandofnomads","cavedwellers","city-state","coastalhaven","craftersguild","desertguides","familyofinventors","fellowshipofscribes","forestdwellers","gangofpickpockets","islandfolk","leagueofbankers","markettowns","mountainfolk","orderofastrologers","orderofmasons","peacefulcult","plateaushepherds","trapperslodge","woodworkersguild"]
const allyLiaison = ["circleofwitches","leagueofshopkeepers"]
const prophecyDefault = ["approachingarmy","bidingtime","bureaucracy","divinewind","enlightenment","flourishingtrade","goodharvest","greatleader","growth","kindemperor","panic","progress","rapidexpansion","sickness"]
const prophecyDebt = ["harshwinter"]
    

const expansions = ['base','intrigue','seaside','alchemy','prosperity','cornucopia','hinterlands','dark_ages','guilds','adventures','empires','nocturne','renaissance','menagerie','allies','plunder','rising_sun','arcana','promo']

//$5 non-duration action cards for Riverboat
const Base_5 = ["bandit","councilroom","festival","laboratory","library","market","mine","sentry","witch"]
const Intrigue_5 = ["courtier","minion","patrol","replace","torturer","tradingpost","upgrade"]
const Intrigue1E_5 = ["saboteur","tribute"]
const Seaside_5 = ["bazaar","treasury"]
const Seaside1E_5 = ["explorer","ghostship"]
const Alchemy_5 = ["apprentice"]
const Prosperity_5 = ["charlatan","city","magnate","mint","rabble","vault"]
const Prosperity1E_5 = ["countinghouse","mountebank"]
const Cornucopia1E_5 = ["harvest"]
const Cornucopia_5 = ["huntingparty","carnival","ferryman","joust","jester"]
const Hinterlands_5 = ["berserker","cartographer","haggler","highway","inn","margrave","souk","stables","wheelwright","witchshut"]
const Hinterlands1E_5 = ["embassy","mandarin"]
const DarkAges_5 = ["bandofmisfits","banditcamp","catacombs","count","graverobber","junkdealer","mystic","rebuild","rogue","knights","cultist"]
const Knights_5 = ["dameanna","damejosephine","damemolly","damenatalie","damesylvia","sirbailey","sirdestry","sirmichael","sirvander"]
const GuildsCoffers_5 = ["baker","butcher","merchantguild","footpad"]
const Guilds_5 = ["journeyman","soothsayer"]
const Adventures_5 = ["artificer","lostcity","royalcarriage","storyteller","winemerchant"]
const AdventuresTokens_5 = ["giant"]
const Empires_5 = ["bustlingvillage","crown","forum","emporium","legionary","wildhunt"]
const EmpiresVP_5 = ["groundskeeper"]
const Nocturne_5 = ["cursedvillage","pooka","sacredgrove","tormentor","tragichero","werewolf"]
const Renaissance_5 = ["oldwitch","scholar","seer","treasurer"]
const RenaissanceCoffers_5 = ["recruiter","sculptor","swashbuckler","villain"]
const Menagerie_5 = ["huntinglodge","falconer","kiln"]
const MenagerieExile_5 = ["coven","displace","sanctuary"]
const MenagerieHorse_5 = ["livery","paddock"]
const Allies_5 = ["barbarian","capitalcity","galleria","hunter","modify","skirmisher","specialist","swap","sorceress","elder","sorcerer","hillfort"]
const AlliesLiaison_5 = ["emissary","guildmaster"]
const Plunder_5 = ["firstmate","miningroad","pilgrim","trickster","wealthyvillage"]
const RisingSunDebt_5 = ["goldmine","imperialenvoy","litter"]
const RisingSunOmen_5 = ["kitsune","teahouse"]
const RisingSun_5 = ["ricebroker","ronin","tanuki"]
const Promo_5 = ["avanto","governor"]

//$2 and $3 non-duration action cards (for Way of the Mouse)
const Base_Mouse = ["cellar","chapel","moat","harbinger","merchant","vassal","village","workshop"]
const Base1E_Mouse = ["chancellor","woodcutter"]
const Intrigue_Mouse = ["courtyard","lurker","pawn","masquerade","shantytown","steward","swindler","wishingwell"]
const Intrigue1E_Mouse = ["secretchamber","greathall"]
const Seaside1E_Mouse = ["embargo","pearldiver","ambassador"]
const Seaside_Mouse = ["nativevillage","lookout","seachart","smugglers","warehouse"]
const Alchemy_Mouse = ["herbalist"]
const Prosperity1E_Mouse = ["traderoute"]
const Prosperity_Mouse = ["watchtower"]
const Cornucopia_Mouse = ["hamlet","menagerie","shop"]
const Cornucopia1E_Mouse = ["fortuneteller"]
const Hinterlands_Mouse = ["crossroads","develop","guarddog","oasis","scheme"]
const Hinterlands1E_Mouse = ["duchess","oracle"]
const DarkAges_Mouse = ["beggar","squire","vagrant","forager","hermit","marketsquare","sage","storeroom","urchin"]
const GuildsCoffers_Mouse = ["candlestickmaker"]
const Guilds_Mouse = ["stonemason","farrier","infirmary"]
const Guilds1E_Mouse = ["doctor"]
const Adventures_Mouse = ["page","peasant","ratcatcher","raze","guide","soldier","treasurehunter"]
const Empires_Mouse = ["encampment","patrician","settlers","catapult","gladiator"]
const EmpiresVP_Mouse = ["chariotrace","farmersmarket"]
const Nocturne_Mouse = ["druid","faithfulhound","pixie","tracker","fool","leprechaun","imp","zombieapprentice","zombiemason","zombiespy"]
const Renaissance_Mouse = ["borderguard","experiment","improve"]
const RenaissanceCoffers_Mouse = ["lackeys","actingtroupe"]
const Menagerie_Mouse = ["blackcat","horse","goatherd","sheepdog","snowyvillage"]
const MenagerieHorse_Mouse = ["sleigh","scrap"]
const MenagerieExile_Mouse = ["cameltrain"]
const AlliesLiaison_Mouse = ["sycophant","underling","student"]
const Allies_Mouse = ["merchantcamp","sentinel","towncrier","herbgatherer","oldmap","blacksmith","tent","battleplan"]
const Plunder_Mouse = ["shaman"]
const RisingSun_Mouse = ["fishmonger","snakewitch"]
const RisingSunDebt_Mouse = ["craftsman","rootcellar"]
const Promo_Mouse = ["blackmarket"]

//Attack cards (for Approaching Army)
const Base_Attack = ["bureaucrat","militia","bandit","witch"]
const Base1E_Attack = ["spy","thief"]
const Intrigue_Attack = ["swindler","minion","replace","torturer"]
const Intrigue1E_Attack = ["saboteur"]
const Seaside1E_Attack = ["ambassador","pirateship","seahag","ghostship"]
const Seaside_Attack = ["blockade","cutpurse","corsair","seawitch"]
const Alchemy_Attack = ["scryingpool","familiar"]
const Prosperity_Attack = ["clerk","charlatan","rabble"]
const Prosperity1E_Attack = ["mountebank","goons"]
const Cornucopia1E_Attack = ["fortuneteller"]
const Cornucopia_Attack = ["youngwitch","jester"]
const Hinterlands1E_Attack = ["oracle","noblebrigand"]
const Hinterlands_Attack = ["berserker","cauldron","margrave","witchshut"]
const DarkAges_Attack = ["urchin","pillage","rogue","knights","marauder","cultist"]
const Guilds1E_Attack = ["taxman"]
const Guilds_Attack = ["soothsayer","footpad"]
const Adventures_Attack = ["hauntedwoods","swamphag","bridgetroll","giant","relic"]
const Empires_Attack = ["catapultrocks","enchantress","legionary"]
const Nocturne_Attack = ["skulk","idol","tormentor","vampire","werewolf","raider"]
const Renaissance_Attack = ["oldwitch","villain"]
const Menagerie_Attack = ["blackcat","cardinal","coven","gatekeeper"]
const Allies_Attack = ["barbarian","highwayman","skirmisher"]
const Plunder_Attack = ["siren","cutthroat","frigate","trickster"]
const RisingSun_Attack = ["snakewitch","ninja","samurai"]
const RisingSunOmen_Attack = ["kitsune"]

//$2 and $3 Kingdom Piles (For YW)
const Base_Bane = ["merchant","harbinger","vassal","moat","village","cellar","workshop","chapel"]
const Base1E_Bane = ["chancellor","woodcutter"]
const Intrigue_Bane = ["lurker","shantytown","courtyard","masquerade","steward","swindler","wishingwell","pawn"]
const Intrigue1E_Bane = ["greathall","secretchamber"]
const Seaside_Bane = ["astrolabe","seachart","monkey","haven","fishingvillage","lighthouse","lookout","nativevillage","smugglers","warehouse"]
const Seaside1E_Bane = ["ambassador","embargo","pearldiver"]
const Alchemy_Bane = ["herbalist"]
const Prosperity_Bane = ["anvil","watchtower"]
const Prosperity1E_Bane = ["loan","traderoute"]
const Cornucopia1E_Bane = ["fortuneteller"]
const Cornucopia_Bane = ["shop","hamlet","menagerie"]
const Hinterlands_Bane = ["guarddog","scheme","oasis","develop","crossroads","tunnel","foolsgold"]
const Hinterlands1E_Bane = ["duchess","oracle"]
const DarkAges_Bane = ["storeroom","squire","sage","marketsquare","hermit","forager","beggar","urchin","vagrant"]
const Guilds_Bane = ["farrier","infirmary","candlestickmaker","stonemason"]
const Guilds1E_Bane = ["doctor","masterpiece"]
const Adventures_Bane = ["amulet","guide","page","peasant","raze","ratcatcher","gear","dungeon","caravanguard","coinoftherealm"]
const Empires_Bane = ["castles","encampmentplunder","gladiatorfortune","patricianemporium","farmersmarket","settlersbustlingvillage","chariotrace","catapultrocks","enchantress"]
const Nocturne_Bane = ["ghosttown","changeling","druid","faithfulhound","guardian","leprechaun","nightwatchman","monastery","tracker","secretcave","pixie","fool"]
const Renaissance_Bane = ["ducat","cargoship","lackeys","experiment","actingtroupe","improve","borderguard"]
const Menagerie_Bane = ["stockpile","supplies","goatherd","sheepdog","cameltrain","snowyvillage","scrap","sleigh","blackcat"]
const Allies_Bane = ["underling","townsfolk","sycophant","sentinel","bauble","importer","merchantcamp","wizards","forts","odysseys","clashes","augurs"]
const Plunder_Bane = ["jewelledegg","cage","secludedshrine","grotto","search","shaman","taskmaster","siren","stowaway"]
const RisingSun_Bane = ["rootcellar","snakewitch","riverboat","fishmonger","craftsman","aristocrat"]
const Promo_Bane = ["blackmarket","church"]

//$3 and $4 piles (for Ferryman)
const Base_Ferryman = ["poacher","harbinger","merchant","vassal","smithy","workshop","village","throneroom","remodel","bureaucrat","gardens","militia","moneylender"]
const Base1E_Ferryman = ["feast","spy","chancellor","woodcutter","thief"]
const Intrigue_Ferryman = ["secretpassage","diplomat","mill","shantytown","baron","bridge","conspirator","ironworks","masquerade","miningvillage","wishingwell","swindler","steward"]
const Intrigue1E_Ferryman = ["scout","greathall","coppersmith"]
const Seaside_Ferryman = ["monkey","tidepools","seachart","sailor","blockade","astrolabe","warehouse","caravan","cutpurse","fishingvillage","island","lookout","salvager","smugglers","treasuremap"]
const Seaside1E_Ferryman = ["ambassador","navigator","pirateship","seahag"]
const Prosperity_Ferryman = ["investment","clerk","anvil","tiara","quarry","monument","bishop","watchtower","workersvillage"]
const Prosperity1E_Ferryman = ["loan","talisman","traderoute"]
const Cornucopia1E_Ferryman = ["tournament","farmingvillage","horsetraders","fortuneteller"]
const Cornucopia_Ferryman = ["shop","farmhands","youngwitch","remake","menagerie"]
const Hinterlands_Ferryman = ["trail","guarddog","nomads","weaver","jackofalltrades","develop","trader","tunnel","scheme","spicemerchant","oasis"]
const Hinterlands1E_Ferryman = ["noblebrigand","silkroad","oracle","nomadcamp"]
const DarkAges_Ferryman = ["marketsquare","marauder","ironmonger","hermit","fortress","forager","feodum","deathcart","armory","procession","rats","sage","scavenger","storeroom","urchin","wanderingminstrel"]
const Guilds_Ferryman = ["infirmary","plaza","herald","advisor"]
const Guilds1E_Ferryman = ["masterpiece","doctor","taxman"]
const Adventures_Ferryman = ["amulet","port","caravanguard","dungeon","magpie","messenger","guide","gear","duplicate","transmogrify","ranger","miser"]
const Empires_Ferryman = ["chariotrace","sacrifice","castles","villa","catapultrocks","enchantress","gladiatorfortune","farmersmarket","temple"]
const Nocturne_Ferryman = ["bard","shepherd","secretcave","fool","cemetery","blessedvillage","conclave","devilsworkshop","exorcist","ghosttown","leprechaun","necromancer","nightwatchman","skulk","changeling"]
const Renaissance_Ferryman = ["improve","research","patron","mountainvillage","inventor","hideout","flagbearer","cargoship","actingtroupe","priest","silkmerchant","experiment"]
const Menagerie_Ferryman = ["cameltrain","cardinal","goatherd","groom","hostelry","scrap","snowyvillage","stockpile","sheepdog","cavalry","bountyhunter","villagegreen"]
const Allies_Ferryman = ["underling","town","sentinel","royalgalley","merchantcamp","innkeeper","importer","courier","forts","clashes","wizards","odysseys","augurs","broker","carpenter"]
const Plunder_Ferryman = ["gondola","rope","landingparty","mapmaker","cabinboy","crucible","flagship","fortunehunter","maroon","secludedshrine","siren","stowaway","swampshacks","taskmaster","tools","abundance","harborvillage"]
const RisingSun_Ferryman = ["rusticvillage","alley","aristocrat","change","craftsman","ninja","poet","rivershrine","riverboat","rootcellar"]
const Promo_Ferryman = ["church","blackmarket","walledvillage","envoy","saunaavanto","dismantle"]
