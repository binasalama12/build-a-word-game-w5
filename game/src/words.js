// Wordkiln — the kiln's own word store: common English words I curated for
// this entry, split by length. A forged step only counts when the result is
// in this store, so every puzzle pair is BFS-checked against these lists.
const FOUR = `
able acid aged also area army atom aunt auto away axis
baby back bake bald ball band bank bare bark barn base bath bead beak beam
bean bear beat beef been beer bell belt bend bent best beta bike bill bird
bite blew blog blow blue boat body boil bold bolt bomb bond bone book boot
bore born boss both bowl bulk bull burn bush busy
cafe cage cake calm came camp cane cape card care carp cart case cash cast
cave cell cent chap char chat chef chew chin chip chop city clad clam clan
clap clay club clue coal coat code coil coin cold colt comb come cone cook
cool cope copy cord core corn cost cozy crab crew crib crop crow cube cuff
cult curb cure curl cute
dale dame damp dare dark darn dart dash data date dawn days dead deal dean
dear debt deck deed deem deep deer dent desk dial dice died diet digs dime
dine ding dirt dish disk dive dock does doll dome done doom door dose dots
dove down drag draw drew drip drop drum dual duck duct dude duel dull dust
duty
each earn ears ease east easy eats echo edge edit else emit ends epic even
ever evil exam exit eyes
face fact fade fail fair fall fame fans fare farm fast fate fear feat feed
feel feet fell felt fern file fill film find fine fire firm fish fist fits
five flag flat flaw fled flee flew flex flip flow foam foil fold folk fond
food fool foot ford fork form fort foul four free frog from fuel full fund
funk fury fuse fuss
gain gala game gap gasp gate gave gaze gear gems gift girl give glad glam
glass glow glue goal goat goes gold golf gone good gore grab gram gray grid
grip grit grow grub gulf gulp gums guns gust guys gyms
hail hair half hall halo halt hand hang hard harm harp hash hats have hawk
haze head heal heap hear heat heel held hell helm help herb herd here hero
hide high hike hill hint hips hire hiss hits hive hold hole holy home hone
hood hook hope horn hose host hour howl huge hull hunt hurt hush huts hymn
iced icon idea idle idly inch into iron isle item
jade jail jazz jeans jerk jest jets join joke jolt jump june junk jury just
keen keep kept kick kids kill kind king kiss kite knee knew knit knot know
lace lack lady laid lake lamb lamp land lane laps lard lark lash last late
lava lawn laws lazy lead leaf leak lean leap left lend lens lent less liar
lick life lift like limb lime line link lion lips list live load loaf loan
lock loft logs lone long look loom loop loot lord lore lose loss lost lots
loud love luck lull lump lung lure lush lust lute
made maid mail main make male mall malt mane many maps mare mark mars mash
mask mass mast mate math mats maze meal mean meat meet melt memo mend menu
meow mere mesh mess mice mild mile milk mill mind mine mint mist mite mitt
moan moat mock mode mold mole monk mood moon moor mope more moss most moth
move much mule muse mush must mute myth
nail name nape naps navy near neat neck need news next nice nick nine node
none noon norm nose note noun
oaks oars oath obey odds offs ogre oils oily okay olden omen omit once ones
only onto open oral orbs orca oven over owed owes owls owns
pace pack pact page paid pail pain pair pale palm pane pang pans pant paper
pare park part pass past path pats pave peak pear peas peck peel peer pegs
pelt pens pest pets pick pile pill pine ping pink pins pint pipe plan plat
play plea plod plot plow ploy plug plum plus poem poet poke pole poll pond
pone pool poor pope pore pork port pose post pots pour pout pray prey prop
prow puck puff pull pulp pump puns punt pure purr push puts putt
quad quid quit quiz
race rack rage raid rail rain rake ramp rams rang rank rant rape rare rash
rasp rate rats rave rays read real ream reap rear reed reef reel refs rein
rent rest ribs rice rich ride rigs rims rind ring riot ripe rise risk road
roam roar robe rock rode role roll roof rook room root rope rose ross rosy
rots rout rows rubs rude rugs ruin rule rump runs runt rush rust ruth ruts
sack safe saga sage said sail sake sale salt same sand sane sang sank sari
sash save sawn says scan scar seal seam seat sect seed seek seem seen seep
seer self sell send sent sets sewn shad sham shed shin ship shoe shop shot
show shut sick side sigh sign silk sill silo sing sink sins sire site sits
size skew skid skin skip slab slam slap sled slid slim slip slot slow slug
slum smug snap snip snow snug soak soap soar sock soda sofa soft soil sold
sole some song sons soon soot sore sort soul soup sour sown space span spar
spat spec sped spin spot spry spun spur stab stag star stay stem step stew
stir stop stow stub stud stun such suck suds suit sulk sums sung sunk sure
surf swab swam swap sway swim swum
tabs tack tact tags tail take tale talk tall tame tank tape taps tare tarn
task taxi team tear teas tech teem teen tell temp tend tent term test text
than that thaw them then they thin this thud thus tick tide tidy tied tier
ties tile till tilt time tine ting tint tiny tire toad toed toes toil told
toll tomb tome tone tong took tool toot tops tore torn tort toss tots tour
town toys tram trap tray tree trek trim trio trip trod trot true tsar tubs
tuck tuft tugs tule tuna tune turf turn tusk tutu twin twig twos tyre
ugly unit unto upon urge used user uses
vain vale vamp vans vary vase vast veal veil vein vend vent verb very vest
veto vial vibe vice view vile vine visa void volt vote vows
wade wage wail wait wake walk wall wand want ward ware warm warn warp wars
wary wash wasp wave wavy waxy ways weak wear webs weds weed week weep weld
well went were west wets what when whim whin whip whit whoa whom wide wife
wild wile will wilt wily wind wine wing wink wins wipe wire wiry wise wish
wisp with wits woke wolf womb women wood wool word wore work worm worn wrap
wren writ
yard yarn yawn year yell yelp yoga yoke yolk yore york you your yowl yuck
zeal zero zest zinc zone zoom
`;
const FIVE_A = `
about above abuse actor acute admit adopt adore adorn adult advance advice
advise affair afraid after again agent agree ahead alarm album alert alike
alive alley allow alloy alone aloud alpha also alter amber amend amount amuse
angel angle angry ankle apart apple apply apron arch area arena argue arise
armor army around arrange arrest arrive arrow aside asleep aspect asset atlas
atom attach attack attend audio audit author auto autumn avail avert avoid
awake award aware awful axis
bacon badge bagel baker balance ballad ballet bamboo banana bandit banjo bank
banner barber bargain barley barn barrel base basic basil basin basis basket
batch bath bathe battle bayou beach beacon beam bean bear beard beast beat
beauty beaver become bedbug beef beer beetle before began begin behalf behave
behind being belief bell belong below belt bench bend benefit berry beside
bestow betel better beyond bible bicker bicycle bidder bigger billet billion
binary bind bird birth bishop bit bite bitter black blade blame blank blast
blaze bleach bleak bleed bleep blend bless blind blink bliss block blood
bloom blot blow blunder blush board boast boat body boil bold bolt bomb bond
bone bonus book boost boot border boring borrow boss bother bottle bottom
bounce bound bowl brain brake branch brand brave bread break breast breath
breeze bribe brick bride brief bright bring brisk broad broke brood brook
broom brother brow brownie brown brush bubble bucket buddy budget buffet
build bulb bulk bullet bunch bundle burden burger burn burst bury bush
business butter button buyer buzzard
cabin cable cactus cadet cage cake calcium call calm camel camera camp canal
cancel candid candle cane cannon canoe canvas canyon capable capital captain
carat carbon card care career careful carpet carry cart carve case cash
casket castle casual cat catch cattle cause cease cedar ceiling cell cent
center cereal certain chain chair chalk chance change chant chaos chapter
charge charm chart chase chat cheap check cheek cheer chess chest chew chick
chief child chill chime chimney chip choice choir choke choose chop chord
chorus chosen chunk church churn cider cinema circle circus citizen city
civil claim clamp clan clap clarify clash class claw clay clean clear clerk
clever click client cliff climb clinic clock clone close cloth cloud club
clue cluster clutch coach coal coast coat cobra cocoa code coffee coil coin
cold collar collect color column comb combat combine comedy comfort comic
command comment common compact company compare compass compel compete compile
complete compose compound compute concept concern concert concord condemn
conduct confide confirm conflict congress connect consent consist constant
consult contact contain content contest context control convene convert cook
cool cope copy coral cord core cork corn corner correct cost cotton couch
cough could count county couple course court cousin cover coward crack craft
cramp crane crash crate crave crawl crayon crazy cream create credit creek
creep crew crib crime crisp critic crop cross crowd crown crude cruel cruise
crumb crush crust cry crystal cube cuckoo cuisine cult culture cup curb cure
curious curl current curtain curve cushion custom cute cycle
`;
const FIVE_B = `
daily dairy daisy damage dance danger dare dark darn dart dash data date
daughter dawn daze dead deal dealer dear death debate debris debut decade
decay decide deck declare decline decorate decrease decree dedicate deed deem
deep deer default defeat defect defend define degree delay delight deliver
demand dense dent deny depart depend deposit depth deputy derive descend
describe desert design desire desk despite detail detect develop device devil
devote diagram dial diamond diary dice diet differ digest digit dilemma
dime dinner direct dirt dirty disable discard discover discuss disease dish
dismiss display distance ditch dive diverse divide dizzy dock doctor dodge
does dog doll dolphin domain donate door dose dot double doubt dough dove
down dozen draft dragon drain drama drastic draw dread dream dress drift
drill drink drive drop drown drudge drug drum dry duck duct dude duel dull
duly dump dune dunk dusk dust duty dwarf dwell dwindle dye dynamic dynasty
eager eagle ear early earn earth ease east easy eat ebon echo eclipse
economy edge edit educate eel eerie effect effort egg either elbow elder
elect elegant element elephant elevate eleven eligible elite else email embark
ember emblem emerge emit emotion empire employ empty enable enact end endless
enemy energy engage engine english enhance enjoy enlarge enough enrich enroll
ensure enter entire entry envy epic equal equip error erupt escape essay
estate esteem ethic ethnic evade even event every evidence evil evoke evolve
exact exam example exceed excel except excess excite excuse exercise exhaust
exhibit exile exist exit expand expect expense expert expire explain explode
export expose express extend extra eye
fable fabric face fact factor fade fail faint fair faith fall false fame
family famous fancy far farm fashion fast fate father fault favor fear
feast feather feature federal fee feed feel fellow fence fern ferry fetch
fever few fiber fiction field fierce fifth fight figure file fill film
filter final finance find fine finger finish fire firm first fiscal fish
fit fitness five fix flag flame flank flare flash flat flavor flaw flee
flesh flex flick flight fling flip float flock flood floor flop flour flow
flu fluent fluff fluid flush flutter fly foam focus fog foil fold folk
follow fond food fool foot forbid force forest forget fork form formal former
forth fortune forum forward fossil foster foul found fountain fox fraction
fragile frame frank fraud freak free freeze frequent fresh friction friend
frill fringe frog front frost froth frown frozen fruit fry fuel full fun
fund fungal fungus funnel funny fur furnace fury fuse fusion fuss future
gadget gain gala galaxy gallery game gap garage garden garlic garment garnet
gas gasp gate gather gauge gaze gear gem gender gene general genius genre
gentle genuine gesture get ghost giant gift giggle gild ginger girdle girl
give glad glance glare glass glaze gleam glean glide glimpse globe gloom
glory glove glow glue glutton goal goat goblet god gold golden golf good
goose gorge gossip govern gown grab grace grade grain grand grant grape
graph grasp grass grave gravy gray graze great greed green greet grid grief
grill grim grin grind grip grit groan groom gross ground group grove grow
grudge grunt guard guess guest guide guild guilt guitar gulf gull gulp gum
gun guru gust gut gutter guy gym habit hail hair half hall halo halt hammer
hamper hand handle hang happen happy harbor hard hardly harm harness harsh
harvest haste hat hatch hate haul haven havoc hawk hazard haze head heal
health heap hear heart heat heave heaven heavy heck hedge heed heel height
held hell hello helmet help hemp hen herald herb herd here hero herring
hesitate hey hidden hide high highway hill hint hip hire history hit hive
hoard hobby hockey hold hole holiday hollow holy home honest honey hood
hook hope horizon horn horror horse hose host hotel hour house hover howl
hub huge hull human humble humor hump hunch hunger hunt hurdle hurry hurt
husband hush hut hybrid hymn ice icon idea ideal identify idle idol ignore
ill image imitate immense immune impact impart import impose impress improve
impulse inch include income indeed index indoor infant infect infer inflate
inform ingest initial injure ink inland inlet inner input insect inside
insight insist inspect inspire install instant instead insult intact intake
intend intense intent internal into invent invest invite involve iron island
isolate issue item itself ivory jacket jade jagged jail jam jar jazz jeans
jelly jerk jest jet jewel job join joint joke jolt journal journey joy judge
juice jump june jungle junior junk just keen keep kennel kept kernel kettle
key kick kid kidney kill kiln kind king kiss kit kite kitten knee kneel
knife knock knot know known koala label labor lack ladder lady lagoon laid
lake lamb lame lamp lance land landscape lane language lap lapse large lark
laser lash last late laugh lava lavish law lawn lawsuit layer lazy lead
leader leaf league leak lean leap learn lease leash least leather leave
lecture ledge leech leek leer left leg legal legend legion leisure lemon
lend length lens lent leopard less lesson let level lever lexicon liability
liar liberal liberty library license lick lid life lift light like limb
limit limp line linen liner linger link lion lip liquid list listen litany
liter little live lively liver living lizard load loaf loan lobby lobster
local locate lock lodge loft logic lonely long look loom loop loose loot
lord lose loss lot loud lounge love lower loyal lucid luck luggage lumber
lump lunar lunch lunge lung lure lurk lush lust lute luxury lyric
`;
const FIVE_C = `
machine magic magnet maid mail main major make male mall mammal manage mane
mango manner manor many map maple marble march margin marine mark market
marriage married marry marsh marshal mask mass master match mate material
math matrix matter mature maximum may mayor maze meal mean measure meat
mechanic medal media medical medium meet melon melt member memory menace
mend mental mention mentor menu merchant mere merge merit merry mesh mess
metal meter method metro mew micro middle might mild mile milk mill mimic
mind mine minor mint minus minute miracle mirror mirth miser miss mist
mistake mix moan moat mob mobile mock model modern modest modify module
moist molar mold mole moment money monitor monk monkey monster month mood
moon moose mop moral more morning mosquito moss most moth mother motion
motor mount mourn mouse mouth move movie mow much mud muffin mug mulberry
mule multiple multiply mumble munch mural murder murmur muscle museum mush
music musk must mute mutual myself mystery myth nail naked name nap narrow
nasty nation native nature navy near neat neck need needle negative neglect
neighbor neither nerve nest net neutral never new news next nice niche
nick nickname niece night nine noble nobody nod noise none noodle noon norm
north nose notable note nothing notice notion novel now nuclear nude number
nurse nut oak oasis oath obesity object oblige observe obtain obvious occasion
occupy occur ocean october odd offer office often oil old olive olympic omit
once one onion only onset open opera opinion oppose optic option orange orbit
orchard order organ origin orphan other otter ought ounce our outcome outer
outfit outline output outside oval oven over owe owl own owner oxide oxygen
oyster pace pack pact pad paddle page paid pail pain paint pair palace pale
palm panda panel panic pant paper parade parcel pardon parent park parking
parrot part party pass pasta paste patch path patio patrol patron pattern
pause pave payment pea peace peach peak peanut pear pearl peasant peck pedal
peek peel peer pen pencil pendant penguin peninsula penny people pepper
perfect perform perfume perhaps period permit person pest pet petal phase
phone photo phrase physical piano pick picnic picture pie piece pier pig
pigeon pile pilgrim pill pilot pin pink pioneer pipe pirate pit pitch pity
pivot pizza place plain plan plane planet plant plaster plastic plate play
player plaza plea plead pleasant please plenty plot plow ploy plug plum
plunge plural plus pocket poem poet point poise poke polar pole police
policy polish polite poll pond ponder pool poor pop popular pore port portion
pose position positive possess post pot potato potential pound pour powder
power praise pray preach precious predict prefer prepare present press
pressure pretend pretty prevent price pride priest primary prime prince print
prior prison private prize problem proceed process produce profit program
project promise prompt prone proof proper prose prosper protect proud prove
provide prune public pudding puff pull pulp pulse pump punch pupil purchase
pure purple purpose purse pursue push put puzzle pyramid quack quail quake
quality quantity quarrel quarter queen query quest question quick quiet quilt
quit quite quota quote rabbit race rack radar radio rag rage raid rail rain
raise rally ramp ranch random range rank rant rapid rare rash rasp rate
rather ratio raven raw ray reach react read ready real realm reap rear
reason rebel recall receive recent recess recipe recite reckon record recover
recycle reduce reed reef reel refer refine reflect reform refuge refuse
regain regard regime region regret regular rehearse reign rein relate relax
release relief religion rely remain remark remedy remember remind remit remote
remove render renew rent repair repeat repel report repose represent request
require rescue research resemble reserve reside resist resolve resort resource
respect respond rest result resume retain retire return reunion reveal
revenue reverse review revise revive revoke reward rhubarb rhyme rhythm rib
ribbon rice rich ride ridge rifle right rigid rigor rim rind ring rinse
riot ripe rise risk ritual rival river road roam roar roast robe robin
robust rock rocket rod role roll roman roof rook room root rope rose rosy
rot rotate rough round route rove row royal rub rude rug rule rumble rumor
run rung rural rush rust rustic ruth rye
`;
const FIVE_D = `
sack sacred sad saddle safe saga sage said sail sake salad sale salt salute
same sample sanction sand sap sash satin sauce save savor saw say scale
scan scar scare scatter scene scent scheme school science scoop scope score
scorn scout scrap scratch scream screen screw script scrub sculpt sea seal
search season seat second secret section sector secure see seed seek seem
seep segment seize select self sell seminar send senior sense sentence
separate sequel series serve session set settle seven several severe sew
sex shack shade shadow shaft shake shallow shame shampoo shape share shark
sharp shave shawl shear shed sheep sheet shelf shell shelter shield shift
shin shine ship shiver shock shoe shoot shop shore short shot should shout
show shower shred shrewd shriek shrill shrimp shrine shrink shroud shrub
shrug shuffle shut shy sick side sigh sight sign signal silence silk silly
silver similar simple sin since sing single sink sip sir sister site six
size skate sketch skew ski skid skill skim skin skip skirl skirt skull sky
slab slack slam slant slap slash slate slave slay sled sleep sleek sleeve
slice slick slide slight slim sling slip slit slogan slope slot slow slug
slumber slump slung slur slush sly small smart smash smear smell smelt smile
smirk smoke smooth snack snail snake snap snare snarl sneak sneer sneeze
snide sniff snip snipe snoop snore snorkel snort snout snow snub snug soak
soap soar sober social sock soda sofa soft soggy soil solar sold sole solid
solo solve some son song soon soot soothe sore sorrow sort soul sound soup
sour source south sow space spade spain spam span spare spark sparrow sparse
spasm spat spawn speak spear special species speck speed spell spend sphere
spice spicy spider spiel spill spin spine spiral spirit spit spite splash
splendid split spoil spoke sponsor spoon sport spot spouse spout sprain
sprang sprawl spray spread sprig spring sprint sprout spruce spry spud spun
spur spy squad squall square squash squat squeak squeal squeeze squid stab
stable stack stadium staff stage stain stair stake stale stalk stall stamp
stand star stare stark start state station statue stay steady steak steal
steam steel steep steer stem step stern stew stick stiff still sting stink
stir stitch stock stolid stomach stone stool stoop stop store storm story
stove straight strain strand strap straw stray streak stream street stress
stretch stride strike string strip strive stroke stroll strong structure
struggle stub student studio study stuff stumble stump stun stunt sturdy
style suave subject submit subtle suburb succeed such sudden sue suffer
sugar suggest suit suitor sulk sulfur sum summary summer sun sunder sung
sunk sunny sunset super supper supply support suppose supreme sure surf
surge surplus survey survive suspect sustain swab swagger swain swale swallow
swam swamp swan swap swarm sway swear sweat sweep sweet swell swept swift
swig swim swing swipe swirl switch swivel swollen swoop sword swore sworn
swum symbol symptom system table tablet tack tackle tactic tag tail taint
take tale talent talk tall tame tameable tan tang tango tank tap tape tar
target tarn tarnish taro tart task taste tat tattoo taunt tavern tax tea
teach team tear tease technical teddy teem teenage teeter teeth tell temper
temple tempo tempt ten tenant tend tense tension tent term terrible terror
test text thank thaw theater theft theme theory therapy there thermal these
thick thief thigh thin thing think third thirst thorn thorough those though
thought thousand thread threat three thresh threw thrift thrill thrive throat
throne throng through throw thrust thumb thump thunder thus thwart tick
ticket tide tidy tie tier tiger tight tile till tilt timber time timid tin
tinge tingly tingles tint tiny tip tire tired tissue title toast tobacco
today toddler toe toffee together toil token told toll tomato tomb tone
tong tongue tonic tool tooth top topic topple torch tore torn torrent tort
toss total touch tough tour tow towel tower town toxic toy trace track
trade trail train trait tramp trance transfer trap trash travel tray tread
treasure treat tree tremble trench trend trial tribe trick tried tries
trifle trigger trim trip trite trivial trolley troop trophy trot trouble
trout troy truce truck true truly trump trunk trust truth try tsar tub
tube tuck tuft tug tuilet tulip tumble tuna tune tunic tunnel turban turf
turk turkey turn turtle tutor twain tweak tweed tweet twice twig twin twine
twinkle twirl twist two type typical
`;

// Bridge words added while BFS-checking the journey pairs (least/leash/leach
// link COAST to BEACH; brawn links TRAIL to CROWN; trial/frail enrich TRAIL).
const EXTRA = `least leash leach brawn trial frail grail rouse guise track trait glade`;

const ALL_TOKENS = (FOUR + ' ' + FIVE_A + FIVE_B + FIVE_C + FIVE_D + ' ' + EXTRA)
  .trim().split(/\s+/).filter((w) => /^[a-z]+$/.test(w));
export const WORDS4 = [...new Set(ALL_TOKENS.filter((w) => w.length === 4))].sort();
export const WORDS5 = [...new Set(ALL_TOKENS.filter((w) => w.length === 5))].sort();
export const WORD_SET = new Set([...WORDS4, ...WORDS5]);
export const WORDS_BY_LENGTH = new Map([[4, WORDS4], [5, WORDS5]]);

export function isWord(word) {
  return WORD_SET.has(word.toLowerCase());
}
