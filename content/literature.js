/* LITERATURE TRACK. Same format as aerospace.js. serif:true sets card text in a book face. */
(function(){
GS.track({id:'lit',name:'Books & Ideas',serif:true,blurb:'Short guides to books worth knowing, and a handful of thinking tools that pay rent in any field.',units:[
{name:'Three books to start',lessons:[
 {id:'frankenstein',title:'Frankenstein',level:1,cards:[
  {h:'Written on a dare',t:'Mary Shelley began *Frankenstein* at 18, during the cold, sunless summer of 1816 on Lake Geneva. Lord Byron had challenged the house party to write ghost stories. Hers was published in 1818.'},
  {h:'Frankenstein is the maker',t:'Victor Frankenstein is a student who assembles a living being and flees in horror the night it opens its eyes. The creature never gets a name.'},
  {h:'Who is the monster?',t:'The creature teaches itself to speak and read by watching a family in secret. It turns to violence only after every person it meets, including its maker, drives it away.'},
  {h:'The Modern Prometheus',t:'That is the subtitle. Prometheus stole fire from the gods for humanity and was punished for it. Shelley asks what a creator owes to the thing created.'},
  {h:'Why engineers still cite it',t:'It is the first great story about responsibility for what you build. Victor’s failure is not the making. It is walking away.'}
 ],qs:[
  {type:'mcq',q:'In the novel, “Frankenstein” is the name of…',opts:['the creature','the creator','the castle','the narrator’s ship'],a:1,why:'Victor Frankenstein builds the creature, which is never named.'},
  {type:'mcq',q:'The book’s subtitle is…',opts:['The Modern Prometheus','A Gothic Tale','The Last Man','Paradise Lost'],a:0,why:'Prometheus took fire for humankind and paid for it. Victor takes the secret of life.'},
  {type:'mcq',q:'What turns the creature violent?',opts:['It is built from a criminal’s brain','Repeated rejection by everyone it meets','A lightning strike','Victor orders it to kill'],a:1,why:'The criminal-brain idea comes from the 1931 film. In the book the creature is gentle until it is abandoned and attacked.'}
 ]},
 {id:'mobydick',title:'Moby-Dick',level:1,cards:[
  {h:'“Call me Ishmael.”',t:'One of the most famous opening lines in English. The narrator, a restless schoolteacher, signs onto the whaling ship *Pequod* out of Nantucket.'},
  {h:'Ahab',t:'Captain Ahab lost a leg to a white sperm whale. He bends the whole voyage, a commercial venture with a crew to pay, toward personal revenge.'},
  {h:'Half of it is not plot',t:'Herman Melville stops the story for whole chapters on rope, blubber, whale anatomy and the color white. The book is a novel and also an encyclopedia of an industry.'},
  {h:'The ending',t:'The whale rams and sinks the ship. Only Ishmael survives, floating on a coffin that had been built for his friend Queequeg.'},
  {h:'It flopped',t:'Published in 1851, it sold poorly, and Melville died in 1891 nearly forgotten. Its reputation was rebuilt in the 1920s. The plot draws on the real whaleship *Essex*, sunk by a sperm whale in 1820.'}
 ],qs:[
  {type:'mcq',q:'Ahab’s ship is the…',opts:['Essex','Pequod','Rachel','Nautilus'],a:1,why:'The *Essex* was the real ship that inspired the story. The *Rachel* is the ship that rescues Ishmael.'},
  {type:'mcq',q:'Who survives the final encounter?',opts:['Ahab','Queequeg','Ishmael','Nobody'],a:2,why:'Ishmael alone, kept afloat by Queequeg’s coffin.'},
  {type:'mcq',q:'When it was first published, the novel was…',opts:['an immediate bestseller','banned','a commercial failure','published anonymously'],a:2,why:'It took about seventy years to be recognized as a masterpiece.'}
 ]},
 {id:'odyssey',title:'The Odyssey',level:2,cards:[
  {h:'Twenty years away',t:'Odysseus spends ten years fighting at Troy and ten more trying to get home to Ithaca. Homer’s poem, composed around the 8th century BC, covers the second ten.'},
  {h:'It starts in the middle',t:'For the first four books the hero is absent and we follow his son, Telemachus. Opening mid-story, *in medias res*, became a standard move in storytelling.'},
  {h:'His weapon is his mind',t:'The wooden horse at Troy was his idea. He escapes the Cyclops by giving his name as “Nobody,” so that the giant’s cries for help make no sense.'},
  {h:'Penelope',t:'At home, his wife holds off more than a hundred suitors for years. She promises to choose once she finishes weaving a burial shroud, and unpicks it every night.'},
  {h:'Words it left behind',t:'*Odyssey* now means any long journey. *Mentor* was the old friend whose form the goddess Athena took to guide Telemachus.'}
 ],qs:[
  {type:'mcq',q:'The word “mentor” comes from…',opts:['a Greek word for teacher','a character whose form Athena borrows','the Cyclops’s name','Odysseus’s ship'],a:1,why:'Athena appears as Mentor, a family friend, to advise Telemachus.'},
  {type:'mcq',q:'How does Penelope stall the suitors?',opts:['She hides in the mountains','She weaves by day and unpicks by night','She poisons them','She sets them riddles'],a:1,why:'The shroud is never finished because she undoes each day’s work.'},
  {type:'mcq',q:'What name does Odysseus give the Cyclops?',opts:['Achilles','Mentor','Nobody','Ithacus'],a:2,why:'When the blinded Cyclops shouts that “Nobody” is hurting him, the other giants go back to sleep.'}
 ]}
]}
]});
})();
