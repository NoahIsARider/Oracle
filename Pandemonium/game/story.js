const names='Lucifer|Lilith|Azazel|Naamah|Marbas|Baal|Asmodeus|Astaroth|Samael|Hecate|Abaddon|Belial|Mammon|Leviathan|Andras|Bune|Dantalion|Beelzebub|Malphas|Gremory|Furfur|Vepar|Stolas|Paimon|Adam|Eve|Abel|Cain'.split('|')
const titles='First Light|Red Orchard|Scorched Iron|Silent Hymn|Sun Eater|Storm Gate|Velvet Fire|Last Serpent'.split('|')
const story=`Vacant Throne|0|At dawn every bell in Hell rang once. Someone left a wet thumbprint on the empty throne.|The clay was still warm.|Follow the print|Seal the court
The Auction|12|For sale, the first breath ever drawn. You may pay in years. Whose years? We never ask.|The highest bidder had no lungs.|Free the breath|Buy the vial
Black Choir|3|Every singer forgot one note. Listen. The city is singing it back.|The missing note was a human vowel.|Teach the choir|Silence the bells
The Foundry|2|I made a lock for the mouth of the world. Someone taught the key to walk.|Small footprints crossed the cooling metal.|Hide the tracks|Follow the key
The Witness|16|Everyone remembers killing the king. Each remembers a different knife.|Only the gardener remembered a spade.|Trust the gardener|Summon the court
A Second Skin|1|They wrote a sentence on my skin while I slept. Tonight I shall shed it.|The empty skin bowed to an empty chair.|Burn the law|Wear the robe
The Collector|11|A name is payable at death. Two mortals have missed payment since the beginning of days.|The ledger opened at Adam and Eve.|Forgive the debt|Claim the debt
Coronation|23|Every tooth of the crown is a pen. It takes the name of whoever wears it.|Inside the band lay a curl of garden soil.|Blunt the points|Take the crown
Wet Earth|24|I made a little man from mud to keep me company. When I woke, he had made a city.|The little man had left his mark in brass.|Water the earth|Fire the clay
First Names|25|I named the birds so I could call them home. I never knew a name could be a leash.|One bird came back without being called.|Open the cages|Call the flock
The Brother|26|The earth remembers everything that falls into it. It still calls my brother by his childhood name.|Under the soil two boys were laughing.|Answer softly|Raise the stone
The Mark|27|I asked for a mark so nobody would kill me. It outlived every face I loved.|It was the first letter of a royal seal.|Wash it away|Trace the sign
The Flood|13|I keep drowned things beneath my tongue. Here is the first orchard, and here is the door you left open.|The fruit tasted of salt and smoke.|Plant a seed|Close the door
Star Census|22|Each time a child is named a star goes dark. Tonight the whole sky is waiting.|One small light persisted in the west.|Guide the child|Guard the star
The Root|25|The root of our tree curls around a city where every promise is a chain.|The chains trembled like harp strings.|Cut the root|Climb down
An Open Hand|24|The king was my little man of clay. I held him too tightly. See how he took the shape of my fist.|The fist opened. A crown fell out.|Return the clay|Remake the king
The Last Name|25|Adam brought the clay. I brought the word. Hold both worlds until we decide who will answer to it.|For the first time the court waited for a mortal to speak.|Name every soul|Name the city`.split('\n').map(line=>line.split('|').map((v,i)=>i===1?Number(v):v))
const ending=['Every gate opened to a different voice. Adam spent his remaining years learning how to pronounce them all.','Eve whispered Pandemonium. The city rose on two enormous feet and followed its parents home.']
