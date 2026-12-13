/* Mission 04 content. Correct answer indexes are zero-based. */
window.TIME_TRAVELLER_CONTENT = {
 characters:[
  {name:'Emma',city:'London',colour:'coral',intro:"Hello! I'm Emma.",structure:'I have lived',place:' in London',duration:'for five years',end:'I love exploring historic places.'},
  {name:'Arda',city:'Ankara',colour:'mint',intro:"Hi! I'm Arda.",structure:'I have played',place:' football',duration:'for three years',end:'I love international sports events.'},
  {name:'Sophie',city:'Paris',colour:'yellow',intro:"Hi! I'm Sophie.",structure:'I have collected',place:' photographs of famous landmarks',duration:'for two years',end:''}
 ],
 detective:[
  {q:'Did Emma start living in London in the past?',options:['Yes','No'],answer:0,explain:'Yes. Emma started living in London five years ago.'},
  {q:'Does Emma still live in London?',options:['Yes','No'],answer:0,explain:'Yes. She started in the past and still lives there now.'},
  {q:'Which word comes before the main verb in all three examples?',options:['Has','Have','Was'],answer:1,explain:'Each example uses have before the main verb.'},
  {q:'Which word introduces the length of time?',options:['For','At','On'],answer:0,explain:'For tells us how long.'}
 ],
 verbs:[['Live','Lived','Lived'],['Play','Played','Played'],['Visit','Visited','Visited'],['Support','Supported','Supported'],['Collect','Collected','Collected'],['Be','Was or Were','Been'],['Know','Knew','Known'],['Have','Had','Had']],
 sentences:['Arda has played football for three years.','Emma has lived in London for five years.','They have supported this team for ten years.','Sophie has collected photographs for two years.','We have known each other for six years.'],
 quiz:[
  {q:'Emma ___ lived in London for five years.',options:['have','has','is'],answer:1,explain:'Use has with she or Emma.'},
  {q:'They have ___ this team for ten years.',options:['support','supporting','supported'],answer:2,explain:'Use the past participle after have.'},
  {q:'We have lived here ___ two years.',options:['for','at','on'],answer:0,explain:'For introduces a duration.'},
  {q:'I ___ known my friend for six years.',options:['has','have','am'],answer:1,explain:'Use have with I.'},
  {q:"He hasn't ___ football for two months.",options:['play','played','playing'],answer:1,explain:"Use V3 after hasn't. He stopped playing two months ago and has not played since."},
  {q:'Which sentence is correct?',options:['She have lived here for two years.','She has live here for two years.','She has lived here for two years.'],answer:2,explain:'Use has + V3 + for + duration.'}
 ],
 checks:['I used have or has correctly.','I used the third form of the verb.','I used for with a duration.','My sentences describe activities or situations that continue now.']
};
