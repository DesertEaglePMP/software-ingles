import {m,g,s} from './tipos.mjs';
const AH=['A','B','C','D','E','F','G','H'];
export default {
id:'ielts-2',name:'IELTS Academic, forma 2',
listening:[
{title:'Part 1. A phone call to a cookery school',lines:[
['M',"Good afternoon, Saffron Cookery School. Martin speaking."],
['W',"Oh, hello. I saw your poster at the library, and I'd like to ask about your weekend courses."],
['M',"Certainly. We've got three coming up. Is there any type of food you're particularly interested in?"],
['W',"Well, I've done a bit of Italian before. I was wondering about the Indian course."],
['M',"I'm afraid that one's full. But there are still places on the Thai course, and it's just as popular."],
['W',"Oh, that sounds lovely. Let's go for that. When is it?"],
['M',"It runs over one weekend, the fourteenth and fifteenth of March. We start at half past nine on the Saturday."],
['W',"And how much does it cost?"],
['M',"It's normally a hundred and sixty pounds, but if you book before the end of this month, it's a hundred and thirty-five."],
['W',"Then I'll book now. Does that include the ingredients?"],
['M',"It does, and lunch on both days. The only thing you need to bring is an apron. We provide the knives and everything else."],
['W',"Good. I should mention that I can't eat nuts. I'm allergic."],
['M',"Thank you for telling me. I'll make a note of that for the chef. May I take your name?"],
['W',"It's Alison Pemberton. That's P, E, M, B, E, R, T, O, N."],
['M',"Lovely. And an email address, so that I can send you the recipes?"],
['W',"Could you post them instead? I hardly ever check my email. It's twenty-seven Orchard Lane."],
['M',"Of course. Now, do you know where we are? People often go to our old building in Castle Street. We've moved to the first floor above the bakery in Bridge Street."],
['W',"Bridge Street. Is there parking?"],
['M',"Not in the street itself. The best place is behind the cinema. It's free at weekends."],
['W',"Perfect. And how would you like me to pay?"],
['M',"We don't take cards over the phone, I'm afraid. Most people pay by bank transfer. I'll give you the details now."]],
groups:[{instr:'Questions 1 to 10. Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.',qs:[
g('Course chosen: ___ cookery','Thai',"there are still places on the Thai course"),
g('Dates: 14 and 15 ___','March',"the fourteenth and fifteenth of March"),
g('Starts on Saturday at ___ a.m.','9.30|9:30|930|half past nine|nine thirty',"We start at half past nine on the Saturday"),
g('Price if booked this month: £ ___','135',"it's a hundred and thirty-five"),
g('Student must bring: an ___','apron',"The only thing you need to bring is an apron"),
g('Student is allergic to ___','nuts|nut',"I can't eat nuts"),
g('Surname: ___','Pemberton',"P, E, M, B, E, R, T, O, N"),
g('Address of the school: above the bakery in ___ Street','Bridge',"above the bakery in Bridge Street"),
g('Free parking behind the ___','cinema',"The best place is behind the cinema"),
g('Payment by bank ___','transfer',"Most people pay by bank transfer")]}]},
{title:'Part 2. A welcome talk at a heritage village',lines:[
['W',"Good morning, everybody, and welcome to Ashdale Heritage Village. My name's Ruth, and before you explore on your own, I'd like to give you a bit of background and help you find your way around."],
['W',"None of the buildings you'll see today was originally here. Each one was going to be demolished somewhere else in the county. They were taken apart, brick by brick, and rebuilt on this site. The first arrived in nineteen sixty-eight, and the most recent, a small chapel, only four years ago."],
['W',"People sometimes ask whether the government pays for all this. I wish it did. We do get a small grant from the council, and the shop brings in a little, but most of our money comes from ticket sales. So thank you for coming."],
['W',"Now, what's special today? We normally have someone making bread in the old oven, but she's unwell, I'm afraid, and the horse rides only run in summer. What you can see, at two o'clock, is a demonstration of how rope was made by hand. It's great fun, and you'll be asked to help."],
['W',"Right, have a look at your plan. You're at the entrance, at the bottom. The main path runs straight up from here to the river, and about halfway along it crosses another path."],
['W',"If you need a hot drink first, the café is very close. As you walk in from the entrance, it's the first building on your right."],
['W',"For the blacksmith's workshop, go up the main path to the crossroads, turn left, and follow that path right to the very end. You'll probably hear it before you see it."],
['W',"The Victorian schoolroom is easy to find. Go straight over the crossroads, and it's immediately on your right, on the corner."],
['W',"The watermill, naturally, needs water. So stay on the main path all the way up to the river, and it's the building on the left-hand side, just before the bridge."],
['W',"And finally, the toy collection, which the children always love. From the crossroads, turn right and keep going. It's in the last building, at the far end of the path."],
['W',"One last thing. We close at five, but the last entry to the houses is at half past four. Enjoy your visit."]],
groups:[{instr:'Questions 11 to 15. Choose the correct answer.',qs:[
m('What does the speaker say about the buildings in the village?',['They were moved from other places','They are copies of older buildings','They have always stood on this site'],'They were taken apart, brick by brick, and rebuilt on this site'),
m('Which building was added most recently?',['the chapel','the school','the shop'],'the most recent, a small chapel, only four years ago'),
m('Most of the money for the village comes from',['tickets','the council','the shop'],'most of our money comes from ticket sales'),
m('Which activity can visitors see today?',['rope making','bread making','horse riding'],'is a demonstration of how rope was made by hand'),
m('What is the latest time at which visitors can go into the houses?',['4.30','5.00','2.00'],'the last entry to the houses is at half past four')]},
{instr:'Questions 16 to 20. Label the plan. Choose the correct letter, A to H.',opts:AH,fixed:1,map:'ashdale',qs:[
s('café',1,"it's the first building on your right"),
s("blacksmith's workshop",2,'turn left, and follow that path right to the very end'),
s('schoolroom',4,"Go straight over the crossroads, and it's immediately on your right, on the corner"),
s('watermill',6,"it's the building on the left-hand side, just before the bridge"),
s('toy collection',5,"It's in the last building, at the far end of the path")]}]},
{title:'Part 3. Two students discuss a presentation on city birds',lines:[
['W',"Hi, Sam. Have you got time to go through our presentation on birds in cities?"],
['M',"Sure. I've read the articles you sent. The one on birdsong was brilliant."],
['W',"The one that says city birds sing higher? What did you like about it?"],
['M',"Well, I already knew the main finding. What impressed me was how simple the method was. They just recorded the same species in ten cities and in the woods nearby, with ordinary equipment."],
['W',"Yes, we could almost do it ourselves. So why do they sing higher? Remind me."],
['M',"Because traffic makes a low rumble. A high song isn't covered up by it, so other birds can hear it."],
['W',"Right. I think we should open with that. Maybe play two recordings and ask people to guess which bird lives in the city."],
['M',"I love that idea. I was going to suggest a map, but that's far better. It gets everyone involved."],
['W',"Then there's the article on feeding birds in gardens. I have to say, I wasn't convinced."],
['M',"Really? It had a huge amount of data."],
['W',"It did, but it was all collected by volunteers who love birds. I suspect they noticed the rare ones and didn't bother to report the common ones."],
['M',"Hmm, fair point. We ought to mention that as a limitation."],
['W',"What about the length? Dr Evans said fifteen minutes, including questions."],
['M',"So twelve minutes of talking at most. We'll have to cut the section on migration. It's interesting, but it isn't really about cities."],
['W',"Agreed. Now, which birds shall we use as examples? I've made a list, and we need one clear point for each."],
['M',"OK. Pigeons. Everybody knows them."],
['W',"Their ancestors nested on sea cliffs, and tall buildings are a good substitute. So the point is that a city can resemble a natural home."],
['M',"Nice. Next, the blackbird."],
['W',"In cities, many blackbirds have stopped migrating. It's warmer, and there's food all winter, so they stay put."],
['M',"Good. And the peregrine falcon? I know they hunt at night in some cities."],
['W',"Exactly, they use the street lights to see their prey. That's our example of a bird taking advantage of artificial light."],
['M',"What about house sparrows? I thought cities suited them."],
['W',"They used to. But numbers have collapsed in London, and nobody's entirely sure why. So that's the one that shows not every species is doing well."],
['M',"And last, crows. Please tell me we're using the story about the nuts."],
['W',"Of course. In Japan, they drop nuts on the road and let the cars crack them open. It's the perfect example of learning a new skill."],
['M',"Great. I'll make the slides tonight, and you can check them tomorrow."]],
groups:[{instr:'Questions 21 to 25. Choose the correct answer.',qs:[
m('What impressed Sam about the article on birdsong?',['the simplicity of the research','the surprising result','the quality of the equipment'],'What impressed me was how simple the method was'),
m('Birds in cities sing at a higher pitch because',['it can be heard above traffic noise','there are fewer trees to hide in','they copy other species'],"A high song isn't covered up by it, so other birds can hear it"),
m('How will the students begin their presentation?',['by asking the audience to compare sounds','by showing a map of birds in ten cities','by describing their own research'],'Maybe play two recordings and ask people to guess which bird lives in the city'),
m('What does the woman criticise about the article on garden birds?',['the way the information was collected','the small number of gardens that were studied','the choice of gardens'],"I suspect they noticed the rare ones and didn't bother to report the common ones"),
m('Why will the students leave out the section on migration?',['It is not closely related to the topic','It is less interesting than the other sections','Dr Evans asked them to remove it'],"It's interesting, but it isn't really about cities")]},
{instr:'Questions 26 to 30. What does each bird show? Choose the correct answer, A to G.',opts:['Artificial light can be useful','A city can be similar to a natural habitat','Some species are in decline','Birds can learn new behaviour','Some birds no longer travel in winter','Birds can damage buildings','Cities attract rare species'],qs:[
s('pigeon',1,'a city can resemble a natural home'),
s('blackbird',4,'many blackbirds have stopped migrating'),
s('peregrine falcon',0,'a bird taking advantage of artificial light'),
s('house sparrow',2,'numbers have collapsed in London'),
s('crow',3,"It's the perfect example of learning a new skill")]}]},
{title:'Part 4. A lecture on the history of lighthouses',lines:[
['W',"Good morning. In this series on technology and the sea, we've looked at ships and at maps. Today I want to turn to something that doesn't move at all: the lighthouse."],
['W',"The most famous lighthouse of the ancient world stood at Alexandria, in Egypt. It was built in the third century before Christ, and it was over a hundred metres tall. It survived for well over a thousand years before a series of earthquakes brought it down. We know what it looked like partly because it appears on Roman coins."],
['W',"For most of history, however, lights were simply fires. People burned wood, and later coal, on top of a tower or a hill. Coal was brighter, but it produced so much smoke that on a windless night the light could hardly be seen."],
['W',"The next step was to build in the sea itself. The classic example is the Eddystone rocks, off the south-west coast of England. The first tower there was swept away in a great storm in seventeen oh three, and the second was destroyed by fire. The third, completed in seventeen fifty-nine by John Smeaton, was different. Smeaton said that he took the shape from a tree: an oak, wide at the base and narrower above. He also cut the stones so that they locked together like pieces of a puzzle, and he used a special cement that became hard even under water."],
['W',"His tower stood for over a century. In fact it was never defeated by the waves. It was replaced because the rock underneath was being worn away."],
['W',"Strong towers were one thing, but the light itself was still weak. Mirrors helped a little. The real breakthrough came in the eighteen twenties, from a French scientist, Augustin Fresnel. A normal lens powerful enough for the job would have been impossibly heavy. Fresnel realised that only the curved surface bends the light, so he removed most of the glass and arranged what was left in rings. His lens could send a beam more than thirty kilometres."],
['W',"That created a new difficulty. Once there were many bright lights along a coast, how could a captain tell one from another? The answer was to make them turn, so that each lighthouse had its own pattern of flashes. To turn smoothly, some of these huge lenses floated in a bath of mercury, which we now know is poisonous. It may explain some of the stories about keepers who went mad."],
['W',"The life of the keepers deserves a lecture of its own. They worked in small teams, and the greatest problem, according to their diaries, was neither danger nor hard work but boredom. During the twentieth century, electricity and then automation made them unnecessary, and the last keepers in Britain left in nineteen ninety-eight."],
['W',"Today, ships find their position by satellite. Are lighthouses finished, then? Not quite. Satellite signals can fail, or be blocked deliberately, and many sailors still like to have a visual check. Meanwhile, old towers are finding a new use as hotels, which at least pays for the paint."]],
groups:[{instr:'Questions 31 to 40. Complete the notes. Write ONE WORD ONLY for each answer.',qs:[
g('Alexandria: the lighthouse was finally destroyed by ___','earthquakes|earthquake',"a series of earthquakes brought it down"),
g('Its appearance is known from images on ___','coins',"it appears on Roman coins"),
g('Coal fires were bright but made too much ___','smoke',"it produced so much smoke"),
g('The second Eddystone tower was destroyed by ___','fire',"the second was destroyed by fire"),
g('Smeaton copied the shape of a ___','tree|oak',"he took the shape from a tree"),
g('He used a type of ___ that hardened under water','cement',"a special cement that became hard even under water"),
g("Fresnel's lens: the glass was arranged in ___",'rings',"arranged what was left in rings"),
g('Each lighthouse could be recognised by its pattern of ___','flashes',"each lighthouse had its own pattern of flashes"),
g('According to their diaries, the main problem for keepers was ___','boredom',"neither danger nor hard work but boredom"),
g('Some old lighthouses are now used as ___','hotels',"old towers are finding a new use as hotels")]}]}],
reading:[
{title:'Food in a tin',text:`In the last years of the eighteenth century, the French government had a problem that no general could solve: soldiers and sailors were more likely to be killed by poor food than by the enemy. Salted meat and dry biscuits kept for months, but a diet of little else led to disease. A prize of 12,000 francs was eventually given for a better way of preserving food, and the man who won it was not a scientist but a Parisian confectioner named Nicolas Appert.

Appert's method, which he had developed over more than ten years of experiments, was straightforward. He placed food in thick glass bottles, closed them tightly with cork and wax, and heated them for hours in boiling water. Meat, vegetables, fruit and even milk treated in this way could be eaten months later. Appert believed that the secret lay in removing the air. He was mistaken. It was only half a century later that Louis Pasteur showed that food is spoiled by living organisms too small to see, and that heat had been killing them. Appert, in other words, had found the right answer without knowing why it was right. As a condition of the prize, he published his method in 1810, and it was soon available to anyone who could read.

Glass, however, breaks easily, and breakage is the last thing a sailor needs. In the same year, a British merchant, Peter Durand, obtained a patent that described the use of other containers, among them cans made of iron covered with a thin layer of tin to prevent rust. Durand did not manufacture anything himself. He sold the patent to two engineers, Bryan Donkin and John Hall, who opened a factory in London. By 1813 they were supplying the navy, having first taken the precaution of inviting members of the royal family to taste their beef.

The early cans were far from convenient. Each was made by hand, and a skilled worker could produce only about six in an hour. The walls were so thick that the empty can often weighed more than the food it had contained. Instructions printed on the side advised the user to cut round the top with a chisel and hammer. Surprisingly, it was several decades before anybody designed a tool for the purpose. The first can openers appeared in the 1850s, and even these were regarded as so dangerous that shops in some places opened the can for the customer before it left the building.

At first, canned food was a luxury. A single can of meat might cost a third of a worker's weekly rent, and wealthy families served it to guests as a curiosity. Explorers carried it to the Arctic, where some cans were found, still edible, more than a century later. Two developments brought the price down. Machines gradually replaced hand work, so that by the 1880s a factory could turn out thousands of cans in an hour. And wars, above all the American Civil War, introduced canned food to great numbers of young men, who went home with a taste for it.

Public trust did not grow without setbacks. In 1852, inspectors in the English town of Portsmouth opened several hundred cans of meat intended for the navy and found that most of the contents were rotten. The supplier had used cans that were too large, so that the heat did not reach the centre. Newspapers reported the affair in unpleasant detail, and sales suffered for years. The industry's reply was slow but effective: in the 1890s, researchers in the United States worked out precisely how long and at what temperature each type of food had to be heated. Canning had finally become a science.

Critics have often complained that the can destroyed the pleasure of eating with the seasons, and that it taught people to accept food that was soft, salty and always the same. There is some justice in this. Yet for most families the alternative was not a basket of fresh vegetables but a winter of bread and potatoes. Modern studies have also shown that many canned foods keep their nutrients well; tomatoes, for instance, offer more of certain useful substances after heating. In an age that worries about waste, a container that needs no refrigerator, lasts for years and can be recycled again and again may yet turn out to have a future as well as a past.`,
groups:[{instr:'Questions 1 to 6. Do the statements agree with the information in the passage?',opts:['TRUE','FALSE','NOT GIVEN'],fixed:1,qs:[
s('Nicolas Appert was trained as a scientist.',1,'the man who won it was not a scientist but a Parisian confectioner','Era confitero: contradicción.'),
s('Appert understood correctly why his method worked.',1,'had found the right answer without knowing why it was right','Creía que la clave era quitar el aire.'),
s('Appert used part of the prize money to open a factory.',2,'As a condition of the prize, he published his method in 1810','El texto no dice en qué gastó el dinero.'),
s('Peter Durand left the production of cans to other people.',0,'Durand did not manufacture anything himself','Vendió la patente.'),
s('The first cans were sometimes heavier than the food inside them.',0,'the empty can often weighed more than the food it had contained','Coincide.'),
s('The royal family asked for changes to the taste of the beef.',2,'inviting members of the royal family to taste their beef','Solo se dice que la probaron.')]},
{instr:'Questions 7 to 13. Complete the notes. Write ONE WORD ONLY from the passage for each answer.',qs:[
g('Iron cans were covered with tin to stop ___.','rust','covered with a thin layer of tin to prevent rust'),
g('The first users opened cans with a ___ and hammer.','chisel','cut round the top with a chisel and hammer'),
g('In its early days canned food was a ___.','luxury','At first, canned food was a luxury'),
g('Cans became cheaper when ___ took over from hand work.','machines|machine','Machines gradually replaced hand work'),
g('Portsmouth, 1852: most of the meat was ___.','rotten','found that most of the contents were rotten'),
g('The cause was that the cans were too ___.','large','The supplier had used cans that were too large'),
g('Some substances in ___ increase when they are heated.','tomatoes|tomato','tomatoes, for instance, offer more of certain useful substances after heating')]}]},
{title:'The return of the beaver',text:`A. Four hundred years ago, a traveller crossing Europe would have met beavers on almost every quiet river. By 1900 perhaps 1,200 animals were left, in a few scattered places. They had been hunted for their fur, which made excellent hats, for their meat, and for a substance called castoreum, which was used in medicine and perfume. In Britain they had disappeared completely, probably by the sixteenth century. What nobody appreciated at the time was that, along with the animal, a whole type of landscape had been lost.

B. Beavers are among the few animals that alter their surroundings to suit themselves. Being slow on land and excellent swimmers, they feel safe only near deep water, and where there is none, they create it. They cut down small trees with their teeth and build dams of wood, stones and mud, behind which a pond slowly forms. In it they construct a lodge whose entrance lies under the surface, out of the reach of wolves. The work is never finished: the sound of running water is enough to make a beaver start repairs.

C. The results go far beyond the needs of one family of rodents. In the still water, insects multiply, and frogs, fish, bats and birds come to feed on them. Trees that are flooded die and provide homes for woodpeckers. One Scottish study, which followed a site for over ten years, found that the number of plant species had risen by nearly half. Ecologists use the term "keystone species" for an animal of this kind, by analogy with the stone at the top of an arch, without which the rest would fall.

D. In recent years, it is the effect on water itself that has attracted the attention of governments. A river that has been straightened carries rain quickly to the nearest town. A chain of beaver ponds holds it back and lets it go gradually. In Devon, in the south-west of England, scientists measured the flow above and below a series of dams and reported that the peaks after storms were reduced by around 30 per cent. The ponds also trapped soil and fertiliser that had been washed from fields, so that the water leaving the site was cleaner than the water entering it.

E. Encouraged by such findings, more than twenty European countries have brought beavers back, and the population on the continent now exceeds a million. The methods have varied. Sweden began as early as 1922, with animals from Norway. Bavaria released about 120 from the 1960s onwards, and now has more than 20,000. In Scotland an official trial started in 2009, but by then another group, which had escaped or been released without permission, was already living on the River Tay. The authorities first planned to capture them, then decided, partly because of public support, to let them stay.

F. Not everyone is delighted. A dam in the wrong place can flood a field of potatoes or block a drain, and a beaver does not distinguish between a wild willow and a prize apple tree. Farmers on flat land have suffered real losses, and they complain that the people who admire beavers are seldom the ones who pay for them. Some anglers, too, fear that dams will prevent salmon from swimming upstream, although evidence from Norway, where the two species have always lived together, suggests that the fish generally find a way through.

G. Experience in Bavaria indicates that such conflicts can be managed, if not abolished. There, two full-time advisers and several hundred trained volunteers visit farmers, often within a day of a complaint. Trees can be protected with wire, and a pipe placed through a dam will keep the water at an acceptable level without the beavers noticing. Where nothing else works, animals are moved or, as a last resort, killed. There is also a fund that pays compensation. The lesson seems to be that releasing the animals is the simplest part of the work. What has to be rebuilt, after centuries without them, is the habit of living beside a neighbour that has plans of its own.`,
groups:[{instr:'Questions 14 to 19. Which paragraph, A to G, contains the following information?',opts:['A','B','C','D','E','F','G'],fixed:1,qs:[
s('a comparison between an animal and part of a building',2,'by analogy with the stone at the top of an arch','Un arco es parte de un edificio.'),
s('examples of products that were made from beavers',0,'their fur, which made excellent hats'),
s('a description of practical ways to limit the damage caused by beavers',6,'a pipe placed through a dam will keep the water at an acceptable level'),
s('a case in which officials changed their minds',4,'The authorities first planned to capture them, then decided'),
s('a reason why beavers build dams',1,'they feel safe only near deep water, and where there is none, they create it'),
s('a claim that those who like beavers do not bear the costs',5,'the people who admire beavers are seldom the ones who pay for them')]},
{instr:'Questions 20 to 23. Match each place with the correct statement, A to F.',opts:['It was the first of the countries mentioned to bring beavers back.','It offers evidence that beavers and salmon can live together.','Research there showed that dams reduce flooding.','Beavers there live in two separate mountain areas.','It has a team of trained people who help farmers.','It has forbidden the release of more beavers.'],qs:[
s('Devon',2,'the peaks after storms were reduced by around 30 per cent'),
s('Sweden',0,'Sweden began as early as 1922'),
s('Norway',1,'evidence from Norway, where the two species have always lived together'),
s('Bavaria',4,'two full-time advisers and several hundred trained volunteers visit farmers')]},
{instr:'Questions 24 to 26. Complete the sentences. Write ONE WORD ONLY from the passage for each answer.',qs:[
g('The entrance to a beaver lodge is protected from ___.','wolves','out of the reach of wolves'),
g('Beaver ponds in Devon held back soil and ___ from farmland.','fertiliser|fertilizer','The ponds also trapped soil and fertiliser'),
g('In Bavaria, farmers can receive ___ for their losses.','compensation','There is also a fund that pays compensation')]}]},
{title:'In defence of being bored',text:`Ask a group of parents what they fear most about a long car journey, and many will answer with two words that they expect to hear from the back seat: I'm bored. The complaint is treated as an emergency. A screen is produced, peace returns, and the journey continues. Adults deal with their own boredom in the same way. Few of us can now wait for a lift, let alone a train, without reaching for a pocket. It is worth asking what we are so anxious to avoid.

The word itself is surprisingly young. "Boredom" does not appear in English until the nineteenth century, although people had certainly been bored before then. Medieval monks complained of a condition called acedia, a weary lack of interest in prayer that was thought to strike around midday, and they regarded it as a sin. Later ages were kinder. For the Romantic poets, to be bored was almost a mark of distinction, the sign of a sensitive soul in a dull world. Our own view, that boredom is a small technical fault to be corrected at once, is only the latest in a long series, and there is no reason to suppose that it is the wisest.

Psychologists have begun to take the subject seriously. According to one widely used definition, boredom is the unpleasant state of wanting, but being unable, to engage in a satisfying activity. The important word is "wanting". A bored person is not relaxed or lazy, but restless. Seen in this light, boredom resembles hunger or pain: it is a signal, and its message is that what we are doing now has lost its meaning and that we should look for something else. People who cannot feel physical pain injure themselves constantly. We might expect that someone who could not feel bored would be in difficulty too, and would go on for ever with tasks that led nowhere.

The most frequently quoted evidence in favour of boredom concerns creativity. In an experiment by Sandi Mann and Rebekah Cadman, published in 2014, volunteers were first asked to copy numbers from a telephone directory, or simply to read them, and then to think of as many uses as possible for a pair of plastic cups. Those who had done the dull task produced more ideas than a group that had gone straight to the cups, and those who had only read the numbers, the more passive and so perhaps the more boring activity, did particularly well. The authors suggested that boredom encourages daydreaming, and that a wandering mind makes unusual connections. I find this plausible, but it would be unwise to build too much on a few dozen people and some cups. Other researchers have tried similar tasks with mixed results.

Nor should we be sentimental. Boredom has an ugly side. People who are easily bored are, on average, more likely to gamble, to drive dangerously and to eat when they are not hungry. In one much discussed study, participants were left alone in an empty room for up to fifteen minutes with nothing to do except press a button that gave them an electric shock. A quarter of the women and two thirds of the men pressed it. The same signal that sends one person to the piano sends another to the biscuit tin. It tells us to move, but not where to go.

This, I believe, is the real objection to the telephone in the pocket. It is not that screens are wicked, or that our grandparents were more profound. It is that the device answers the signal too quickly. A hungry person who eats sweets is no longer hungry, but has not been fed. In the same way, an endless supply of short videos removes the discomfort without supplying what the discomfort was asking for. Indeed, recent experiments suggest that jumping from one video to another in order to escape boredom actually increases it. The question that boredom puts to us, "What would be worth doing?", is never heard, and so it is never answered.

What follows from this? Certainly not that children should be made miserable for their own good, or that dull lessons and dull jobs are secretly valuable. Somebody who is trapped in meaningless work needs better work, not a lecture on creativity. My suggestion is more modest. When boredom arrives uninvited, on a platform or in the back of a car, we might let it stay for ten minutes before we show it the door. Most of the time nothing will happen. Now and then, a child will begin to invent a game, and an adult will remember something that mattered once. Neither could have been ordered in advance.`,
groups:[{instr:'Questions 27 to 31. Choose the correct answer.',qs:[
m('What point does the writer make in the first paragraph?',['People try to end boredom as quickly as possible','Children are bored more often than adults','Modern families spend too much time in their cars','Parents should not allow screens in cars'],'The complaint is treated as an emergency'),
m('The writer refers to monks and Romantic poets in order to show that',['attitudes to boredom have changed over time','boredom used to be more common','religion and poetry are cures for boredom','the word "boredom" is very old'],'is only the latest in a long series'),
m('According to the third paragraph, boredom is similar to pain because it',['gives us useful information','harms the body','affects some people more than others','disappears without treatment'],'it is a signal, and its message is that what we are doing now has lost its meaning'),
m('What is the writer\'s view of the experiment with plastic cups?',['Its conclusion is believable but not firmly established','It was designed in a careless way','It proves beyond doubt that boredom makes people creative','It should have used more difficult tasks'],'I find this plausible, but it would be unwise to build too much on a few dozen people'),
m('The writer mentions the study with electric shocks to show that',['people may prefer a bad experience to doing nothing','boredom affects women more than men','scientists should not perform such experiments','boredom disappears after fifteen minutes'],'A quarter of the women and two thirds of the men pressed it')]},
{instr:"Questions 32 to 36. Do the statements agree with the writer's views?",opts:['YES','NO','NOT GIVEN'],fixed:1,qs:[
s('The modern attitude to boredom is not necessarily the best one.',0,'there is no reason to suppose that it is the wisest'),
s('A person who never felt bored would probably have an advantage at work.',1,'would go on for ever with tasks that led nowhere','Dice lo contrario: estaría en dificultades.'),
s('People in the past led more meaningful lives because they had no screens.',1,'It is not that screens are wicked, or that our grandparents were more profound'),
s('Schools should limit the use of telephones by pupils.',2,'the real objection to the telephone in the pocket','No habla de normas en las escuelas.'),
s('People with meaningless jobs should try to see the benefits of boredom.',1,'Somebody who is trapped in meaningless work needs better work, not a lecture on creativity')]},
{instr:'Questions 37 to 40. Complete the summary. Write ONE WORD ONLY from the passage for each answer.',qs:[
g('The writer compares short videos to ___, which stop hunger but do not feed us.','sweets','A hungry person who eats sweets is no longer hungry, but has not been fed'),
g('They take away the ___ but do not give us what we really need.','discomfort','removes the discomfort without supplying what the discomfort was asking for'),
g('The writer recommends accepting boredom for ten ___.','minutes','we might let it stay for ten minutes before we show it the door'),
g('As a result, a child may sometimes invent a ___.','game','a child will begin to invent a game')]}]}],
writing:{
 task1:{min:20,words:150,prompt:'The graph below shows the number of visitors, in thousands per year, to three museums in one city between 2000 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',note:'Datos ficticios creados para practicar.',
  chart:{type:'line',unit:'thousands of visitors',max:400,step:100,years:['2000','2005','2010','2015','2020'],series:[['Science Museum',[120,180,260,340,310]],['Art Gallery',[300,290,270,280,190]],['Transport Museum',[90,80,85,60,55]]]}},
 task2:{min:40,words:250,prompt:'Some people think that the best way to reduce traffic in cities is to make public transport free. Others believe that there are better solutions. Discuss both views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience.'}},
speaking:{
 p1:['Let\'s talk about your work or studies. What do you enjoy most about them?','Do you prefer to travel by bus, by train or by car? Why?','How often do you read books or articles for pleasure?','Did you have a favourite game when you were a child?'],
 p2:{card:'Describe an older person whom you admire.',points:['who this person is','how you know him or her','what this person has done','and explain why you admire this person']},
 p3:['What can young people learn from older people?','In your country, how has the role of grandparents changed?','Do you think people should be able to go on working as long as they like? Why?','How might cities be designed better for an ageing population?']}
};
