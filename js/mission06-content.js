/* Mission 06 content: edit dialogue, pronunciation examples, quiz and simulator here. */
window.SPEAKING_CONTENT={
 dialogue:[
  {speaker:'Emma',text:"You've lived in Ankara for five years, haven't you?"},
  {speaker:'Arda',text:"Yes, I have. It's a wonderful city!"},
  {speaker:'Emma',text:"Your team has played football together for three years, hasn't it?"},
  {speaker:'Arda',text:'Yes, it has. We love football!'},
  {speaker:'Emma',text:"You haven't visited London, have you?"},
  {speaker:'Arda',text:"No, I haven't. But I'd love to take in the sights of London!"},
  {speaker:'Emma',text:"Great! Let's plan a trip one day."}
 ],
 discovery:[{q:'What comes after a positive sentence?',options:['A positive tag','A negative tag'],answer:1,explain:'A positive statement usually has a negative tag.'},{q:'What comes after a negative sentence?',options:['A positive tag','A negative tag'],answer:0,explain:'A negative statement usually has a positive tag.'},{q:'Why does Emma use question tags?',options:['To confirm information','To give instructions'],answer:0,explain:'Emma uses the tags to check or confirm information.'}],
 quiz:[{q:'You have lived in Paris for two years, ___?',options:['have you',"haven't you","hasn't you"],answer:1,explain:"You have is positive, so use haven't you."},{q:'She has visited the palace, ___?',options:["hasn't she","haven't she",'has she'],answer:0,explain:"Use hasn't she after she has."},{q:"They haven't played football for a month, ___?",options:["haven't they",'has they','have they'],answer:2,explain:"They haven't is negative, so use have they."},{q:'He has supported this team for years, ___?',options:['has he',"hasn't he","haven't he"],answer:1,explain:"Use hasn't he after he has."},{q:'We have known each other for three years, ___?',options:["haven't we",'have we',"hasn't we"],answer:0,explain:"Use haven't we after we have."},{q:"Emma hasn't visited Ankara, ___?",options:["hasn't she",'have she','has she'],answer:2,explain:"Emma is she. After hasn't, use has she."}],
 sounds:[
  {group:'L',words:[{word:'locally',mark:'l',example:'We play locally.'},{word:'light',mark:'l',example:'The bag is light.'},{word:'likely',mark:'l',example:'Rain is likely today.'}]},
  {group:'M',words:[{word:'medal',mark:'m',example:'She won a medal.'},{word:'movement',mark:'m',example:'Watch the movement.'},{word:'monument',mark:'m',example:'We visited the monument.'}]},
  {group:'N',words:[{word:'runner',mark:'nn',example:'The runner is fast.'},{word:'national',mark:'n',example:'It is a national event.'},{word:'ancient',mark:'n',example:'It is an ancient place.'}]},
  {group:'NG',words:[{word:'running',mark:'ng',example:'Running is fun.'},{word:'exciting',mark:'ng',example:'It is an exciting match.'},{word:'moving',mark:'ng',example:'The ball is moving.'}]},
  {group:'O',words:[{word:'coast',mark:'o',example:'We walked along the coast.'},{word:'locally',mark:'o',example:'We play locally.'},{word:'score',mark:'o',example:'What is the score?'}]},
  {group:'P',words:[{word:'palace',mark:'p',example:'The palace is historic.'},{word:'pack',mark:'p',example:'Pack your bag.'},{word:'support',mark:'pp',example:'We support our team.'}]}
 ],
 conversations:[
  {prompt:"You've lived in Ankara for five years, haven't you?",options:['Yes, I have.','Yes, I am.','Yes, I do.'],answer:0,explain:'Use have in the short answer to match have in the question.'},
  {prompt:"You haven't visited Paris, have you?",options:["No, I don't.","No, I haven't.","No, I wasn't."],answer:1,explain:"Use haven't in the short answer to match the question."},
  {prompt:"Your brother has played football for three years, hasn't he?",options:['Yes, he does.','Yes, he have.','Yes, he has.'],answer:2,explain:'Use he has to match your brother has.'},
  {prompt:"Your friends have supported this team for years, haven't they?",options:['Yes, they have.','Yes, they has.','Yes, they are.'],answer:0,explain:'Use they have to match your friends have.'}
 ],
 checks:['I used at least two question tags.','I used travel or sports vocabulary.','I practised my dialogue aloud.','I reflected on my pronunciation.']
};
