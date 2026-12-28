const descent = [
  ['The Bronze Gate','TARTARUS','Briareus','A hundred hands, a single key.','Briareus has spent an age locking the gate at dusk. Tonight he asks you to look for the hinges. They are on your side. The sentence cut into the bronze names every child yet to be born.','Break the seal before the gate closes.','Antigone finds her name among the unborn.','antigone'],
  ['The Forgotten Sea','THE OUTER RIVER','Oceanus','The river remembers its first shore.','Oceanus lifts a drowned city into the light. Its people built a harbour together and left no room for a temple. Their last inscription records the price of bread on the morning Zeus sent the sea.','Hold the harbour against the tide.','The last boat carried seeds, not gold.','gaia'],
  ['The First Fire','THE CAUCASUS BELOW','Prometheus','Someone kept the first coal alive.','Prometheus cups a coal between his palms. He will burn the last map to Olympus before he lets another immortal carry it away. On the back a potter has drawn a kiln that anyone could build.','Save the map from the fire.','The potter taught the Titan how to keep a flame.','pandora'],
  ['The Weight of Heaven','WESTERN PILLARS','Atlas','The sky slips an inch.','Atlas asks for a moment to scratch his cheek. As he shifts his grip, a thousand roofs below rise to meet the vault. For centuries he has carried only the empty palace of the gods.','Withstand the falling palace.','The roofs are braced with timber from the drowned city.','atlas'],
  ['The Devouring Father','THE HALL OF HOURS','Cronus','A cradle rocks in an empty hall.','Cronus offers you the stone he swallowed in place of Zeus. His son has carved the same prophecy into it, then struck out the name of his successor. Under the cut you can still feel a plural ending.','Break the sickle and read the stone.','Rhea remembers the missing word. Mortals.','rhea'],
  ['The Last God','BENEATH THE THRONE','Zeus','Thunder travels down here last.','Zeus sits beside a lamp. Every evening he reads the names of those who will replace him. There are so many now that dawn comes before he finishes. He reaches for the bolt one last time.','Silence the thunder.','The last name on the list belongs to the hand holding the lamp.','hector'],
];
export const depths = descent.map(([title,place,name,subtitle,opening,objective,secret,portrait],i)=>({
  title,place,subtitle,opening,objective,secret,portrait,
  enemies:[
    {id:'abyss-'+i,name,hp:15+2*i,damage:[3,2,3,5,4,4][i],cell:2,range:[1,2,2,1,1,2][i],intent:'ADVANCE'},
    {id:['guard','decree','vow','labyrinth-sentinel','chorus','atropos'][i],name:['Key Bearer','Flood Tablet','Eternal Oath','Fallen Pillar','Swallowed Hours','Last Fate'][i],hp:8+i,damage:2+i%2,cell:4,range:1,intent:'ADVANCE'}
  ],
  choiceTitle:i===5?'Who keeps the last flame?':'Who inherits the power of '+name+'?',
  choices:i===5?[
    {kind:'rewrite',title:'Break the lamp',text:'Give every household a spark.'},
    {kind:'accept',title:'Keep the vigil',text:'Entrust the lamp to a mortal watch.'}
  ]:[
    {kind:'reckoning',title:'Inherit',text:'All attacks gain 1 damage. Future rulers gain 3 health.'},
    {kind:'mercy',title:'Release',text:'Free the captive. Gain 4 maximum Will and heal 4.'},
    {kind:'defiance',title:'Divest',text:'Lose 3 maximum Will. Your next recruit deals 4 extra damage.'}
  ]
}));
