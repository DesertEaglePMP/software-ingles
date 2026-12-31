const m=(q,o,e,x)=>({t:'mc',q,o,e,x});
const g=(q,a,e)=>({t:'gap',q,a,e});
const s=(q,a,e,x)=>({t:'sel',q,a,e,x}); // pick from the group's shared options
export default {
id:'ielts-1',name:'IELTS Academic, forma 1',
listening:[
{title:'Part 1. A phone call to a sports centre',lines:[
['W',"Good morning, Riverside Sports Centre. How can I help?"],
['M',"Hi. I'd like to join the centre, and I'm interested in swimming lessons too."],
['W',"Of course. Let me take some details. Can I have your surname?"],
['M',"It's Hartley. That's H, A, R, T, L, E, Y."],
['W',"Thank you. And your first name?"],
['M',"Daniel."],
['W',"And what's your address, Daniel?"],
['M',"Fifteen Mill Road. Oh, sorry, that's my old address. It's fifty Station Road."],
['W',"Fifty Station Road. Lovely. And a phone number?"],
['M',"Yes, it's oh seven seven double four, nine one six, three two eight."],
['W',"Now, there are three kinds of membership: gold, silver, and off-peak. Gold gives you everything at any time."],
['M',"I'm a student, so I'm free during the day. Off-peak would probably suit me best."],
['W',"Good choice. That's twenty-four pounds a month. It was twenty-two last year, but it went up in January."],
['M',"That's fine. When could I start?"],
['W',"Any time from the first of the month. So, the first of October?"],
['M',"Actually, I'm away that week. Could we say the ninth of October?"],
['W',"Ninth of October. No problem. And the swimming lessons, have you had any before?"],
['M',"A few, as a child, but I'd call myself a beginner."],
['W',"Then you want the Tuesday class. It's at quarter past four, in the small pool."],
['M',"Great. Do I need to bring anything special?"],
['W',"Just a towel, and you must wear a cap in the pool. We sell those at reception. Oh, and for your membership card we'll need a photograph."],
['M',"I'll bring one. And is there anywhere to leave my bike?"],
['W',"Yes, there's a rack behind the building, next to the garden. Can I just ask how you heard about us?"],
['M',"My neighbour told me. She comes to the yoga classes."]],
groups:[{instr:'Questions 1 to 10. Complete the form. Write ONE WORD AND/OR A NUMBER for each answer.',qs:[
g('Surname: ___','Hartley',"H, A, R, T, L, E, Y"),
g('Address: ___ Station Road','50|fifty',"It's fifty Station Road"),
g('Phone: 07744 ___ 328','916',"nine one six"),
g('Membership type: ___','off-peak|off peak|offpeak',"Off-peak would probably suit me best"),
g('Monthly cost: £ ___','24|twenty-four|twenty four',"That's twenty-four pounds a month"),
g('Start date: ___ October','9|9th|ninth',"the ninth of October"),
g('Swimming level: ___','beginner',"I'd call myself a beginner"),
g('Day of class: ___','Tuesday',"you want the Tuesday class"),
g('Must wear a ___ in the pool','cap',"you must wear a cap in the pool"),
g('Needed for the card: a ___','photograph|photo',"we'll need a photograph")]}]},
{title:'Part 2. A talk for volunteers at a nature reserve',lines:[
['W',"Welcome, everyone, and thank you for volunteering at Marsh End Nature Reserve. I'm Helen, the volunteer coordinator. Let me tell you a little about the place before we walk round."],
['W',"People often assume the reserve was always wild. In fact, until nineteen seventy-one this was a gravel pit. When the company finished digging, the holes filled with water, birds arrived, and local residents persuaded the council to buy the land."],
['W',"Today we get around forty thousand visitors a year. Many come for the birds, naturally, but our survey last spring gave us a surprise: the main reason people gave was simply to have a quiet walk. So keeping the paths in good condition matters more than anything."],
['W',"As volunteers, you'll normally work one morning a week. We used to ask for a full day, but too many people dropped out. You can choose your morning, but please keep to it, as we plan teams in advance."],
['W',"You don't need experience, and we provide tools and gloves. What we do ask is that you buy your own boots, with strong soles, because the ground is wet all year. We'll pay your bus fare if you keep the ticket."],
['W',"Finally, safety. The one rule we never bend is this: don't go near the water alone. If you see a visitor in difficulty, don't go in yourself. Call the warden."],
['W',"Now, look at the list of areas, and I'll explain what is happening in each this season. The North Lake is where the rare birds nest, so from March to July it's closed to the public, and even volunteers need permission."],
['W',"The Old Orchard has about sixty apple trees. We'll be picking the fruit there in September, and we need as many hands as possible."],
['W',"Then there's the Reed Bed. The wooden walkway there is nearly thirty years old, and some boards are unsafe, so a team will be repairing it this month."],
['W',"At the Meadow, we count butterflies every Friday. It's part of a national survey, and it's perfect if you like quiet, careful work."],
['W',"And lastly the Woodland Hut. That's where we welcome school groups. If you enjoy working with children, please speak to me afterwards."]],
groups:[{instr:'Questions 11 to 15. Choose the correct answer.',qs:[
m('Before it became a nature reserve, the site was used for',['digging gravel','growing food','building boats'],'this was a gravel pit'),
m('According to the survey, most visitors come in order to',['walk in a peaceful place','watch birds','take photographs'],'the main reason people gave was simply to have a quiet walk'),
m('Volunteers are asked to work',['one morning a week','one full day a week','whenever they are free'],'one morning a week'),
m('What must volunteers pay for themselves?',['footwear','gloves','bus travel'],'you buy your own boots'),
m('What is the most important safety rule?',['Never approach the water alone','Always wear a jacket','Report all visitors to the warden'],"don't go near the water alone")]},
{instr:'Questions 16 to 20. What is happening in each area this season? Choose the correct activity, A to G.',opts:['fruit collection','insect survey','path or walkway repair','educational visits','restricted access','tree planting','boat trips'],qs:[
s('North Lake',4,"it's closed to the public"),
s('Old Orchard',0,"We'll be picking the fruit there in September"),
s('Reed Bed',2,'a team will be repairing it this month'),
s('Meadow',1,'we count butterflies every Friday'),
s('Woodland Hut',3,"That's where we welcome school groups")]}]},
{title:'Part 3. Two students and a tutor discuss a project',lines:[
['M',"Come in, both of you. So, Priya and Josh, how is the project on food waste going?"],
['W',"Quite well, Dr Moss. We've finished the interviews in the student residences."],
['M2',"Although we only got eighteen people, not the thirty we'd planned."],
['M',"Eighteen is workable. What went wrong?"],
['M2',"We thought students would be too busy, but that wasn't it. The problem was that we put the posters up during the holidays, so hardly anyone saw them."],
['M',"A lesson for next time. And what surprised you in the answers?"],
['W',"I expected people to say they throw food away because it goes bad. But most said they simply cook too much. They don't know how to judge quantities for one person."],
['M2',"What struck me was how guilty they felt about it. Nearly everyone apologised!"],
['M',"Interesting. But be careful there, Josh. When people feel guilty, they may tell you less than the truth. How could you check?"],
['W',"We thought about asking them to photograph their bins for a week."],
['M',"I like that. A food diary would be the usual method, but people forget to fill it in. Photographs take two seconds."],
['M2',"Right. We'll do that with a smaller group."],
['M',"Now, your report. I've read the draft. The introduction is fine, and your description of the method is very clear. My concern is the literature review. You summarise ten studies one after another, but you never say how they relate to each other."],
['W',"So we should group them by theme?"],
['M',"Exactly. Now let's divide up the remaining work. Who is good with figures?"],
['M2',"Priya is, but I'd like to try the statistics myself. I need the practice."],
['W',"Fine with me. Then I'll rewrite the literature review, since I chose most of the articles."],
['M',"Good. And the photographs? Someone has to explain the task to the participants."],
['W',"We'd better do that together, so that everyone hears the same instructions."],
['M2',"Agreed. And I'll design the slides for the presentation. Priya did them last time."],
['M',"And the reference list? It's full of small errors at the moment."],
['W',"I'll correct it while I'm working on the articles."],
['M',"Excellent. Send me the new version by the twentieth."]],
groups:[{instr:'Questions 21 to 25. Choose the correct answer.',qs:[
m('Why did the students interview fewer people than planned?',['They advertised at the wrong time','Students were too busy','The posters were unclear'],'we put the posters up during the holidays'),
m('What did Priya find surprising?',['People prepare more food than they need','People throw away food that has gone bad','People cook only for one person'],'most said they simply cook too much'),
m('Why does Dr Moss tell Josh to be careful?',['Guilt may make answers unreliable','He apologised too often','The group is too small'],'When people feel guilty, they may tell you less than the truth'),
m('Why does the tutor prefer photographs to a food diary?',['They are quicker for participants','They are cheaper','They are more attractive in a report'],'Photographs take two seconds'),
m('What is the weakness of the literature review?',['The studies are not connected','It contains too few studies','The method is not described'],'you never say how they relate to each other')]},
{instr:'Questions 26 to 30. Who will do each task?',opts:['Priya','Josh','both students'],qs:[
s('analyse the statistics',1,"I'd like to try the statistics myself"),
s('rewrite the literature review',0,"I'll rewrite the literature review"),
s('explain the photograph task',2,"We'd better do that together"),
s('prepare the slides',1,"I'll design the slides for the presentation"),
s('correct the reference list',0,"I'll correct it while I'm working on the articles")]}]},
{title:'Part 4. A lecture on the history of concrete',lines:[
['M',"Good afternoon. Today we continue our series on building materials with one that is so common we barely notice it: concrete."],
['M',"Concrete is essentially a mixture of sand, stones, water, and a binder that makes everything stick together. In modern concrete the binder is cement. But the idea is ancient. The Romans used it on an enormous scale, and their binder was made from lime mixed with volcanic ash. The most famous example is the Pantheon in Rome, whose dome is still the largest in the world made of concrete without any steel inside."],
['M',"How did they make a dome that wide without it collapsing? Partly through its shape, but also by changing the recipe as they went up. At the base they used heavy stones, while near the top they mixed in pumice, a volcanic rock so light that it floats."],
['M',"Roman harbours are even more interesting. Modern concrete is usually damaged by sea water. Some Roman concrete, however, seems to have become stronger over time, because sea water reacted with the ash and formed new crystals that filled small cracks."],
['M',"After the fall of the Roman Empire, large-scale use of the technique declined in Europe for many centuries. The modern story begins in eighteen twenty-four, when Joseph Aspdin, a bricklayer from Leeds, patented what he called Portland cement. He chose the name because the finished product looked like Portland stone, a fashionable building stone at the time."],
['M',"There was still a problem. Concrete is very strong when it is compressed, but weak when it is stretched. The answer, developed in the second half of the nineteenth century, was to place steel bars inside. One of the pioneers was a French gardener, Joseph Monier, who wanted stronger pots for his plants. The combination works because the two materials expand at almost the same rate when the temperature changes."],
['M',"Finally, let's consider the environment. Cement production is responsible for something like seven or eight per cent of the carbon dioxide that humans emit. Some of this comes from burning fuel, but more than half is released by the limestone itself when it is heated. So even a factory run entirely on clean energy would still pollute."],
['M',"Researchers are testing several solutions. One is to replace part of the cement with waste from other industries, such as ash from power stations. Another is simply to make buildings last longer. Next week, we'll look at timber, which some architects see as a serious alternative."]],
groups:[{instr:'Questions 31 to 40. Complete the notes. Write ONE WORD ONLY for each answer.',qs:[
g('Roman concrete: binder made of lime and volcanic ___','ash',"lime mixed with volcanic ash"),
g('The Pantheon has the largest concrete dome without ___','steel',"made of concrete without any steel inside"),
g('Near the top of the dome, builders used a light rock called ___','pumice',"near the top they mixed in pumice"),
g('In harbours, sea water helped to form new ___ that filled cracks','crystals',"formed new crystals that filled small cracks"),
g('1824: Aspdin, who worked as a ___, patented Portland cement','bricklayer',"Joseph Aspdin, a bricklayer from Leeds"),
g('The cement was named after a type of ___','stone',"the finished product looked like Portland stone"),
g('Concrete is weak when it is ___','stretched',"weak when it is stretched"),
g('Monier wanted to make stronger ___','pots',"who wanted stronger pots for his plants"),
g('More than half of the carbon dioxide comes from heated ___','limestone',"released by the limestone itself when it is heated"),
g('Next lecture: ___ as an alternative material','timber',"we'll look at timber")]}]}],
reading:[
{title:'Knots that counted',text:`When Spanish soldiers entered the Inca Empire in the 1530s, they found a state of perhaps ten million people that ran on careful administration but had, as far as they could see, no writing. Roads crossed deserts and mountains, storehouses were full, and officials knew how many workers each village owed. The information was held in bundles of coloured cord known as quipus, or khipus, from the Quechua word for knot.

A typical quipu consists of a thick main cord from which thinner cords hang, sometimes only a few, sometimes more than a thousand. Most surviving examples are made of cotton, though some contain the hair of llamas or alpacas. Further cords may be tied to the hanging ones, like branches on a tree. Along them are knots, and it is the knots that first gave scholars a way in. In the early twentieth century the American historian Leland Locke showed that many quipus record numbers in a decimal system. The position of a knot on the cord indicates units, tens, hundreds and so on, and an empty space in a position stands for zero. On some quipus, a cord at the top carries the sum of the cords below it, a feature which allowed Locke to check his interpretation.

The people who made and read these objects were called quipucamayocs, or keepers of the knots. They were trained specialists, and Spanish writers reported that they could account for everything from births and deaths to the contents of a storehouse. A chain of runners carried quipus along the road system, so that figures gathered in distant provinces could reach the capital, Cusco. The Spanish at first accepted quipu records as evidence in court. Later attitudes hardened, and in 1583 a church council in Lima ordered the destruction of quipus that were associated with the old religion. Many were lost, although the use of simpler cords for counting animals continued among Andean herders into modern times.

About a thousand quipus survive in museums and private collections, and roughly two thirds of them appear to follow the numerical system that Locke described. The remainder do not, and it is these that provoke the most argument. Several Spanish chroniclers insisted that quipus also recorded histories, laws and songs. If they were right, then cords could hold something closer to language. Some researchers believe that the non-numerical examples served as memory aids, meaningful only to the person who had made them. Others suspect a system of signs that any trained reader could understand.

New evidence has kept the second possibility alive. In 2017 the anthropologist Sabine Hyland published a study of two quipus kept in the Andean village of San Juan de Collata, where local people described them as letters about a rebellion in the eighteenth century. The cords contain fourteen colours and are made from the fibres of several animals, and Hyland counted ninety-five different combinations of colour, fibre and direction of twist. That figure falls within the range of signs found in writing systems that represent syllables. She has proposed that the endings of the two objects may spell the names of family groups. However, the Collata cords were made long after the Spanish arrival, so it is possible that they were influenced by the alphabet, and they cannot prove what Inca quipus contained.

Computers are now part of the search. A database begun at Harvard University in the early 2000s by Gary Urton and Carrie Brezine recorded the features of hundreds of quipus, allowing researchers to look for repeated patterns. In one case, a set of six quipus from the Santa Valley was compared with a Spanish census of the same region. The number of cords matched the number of taxpayers, and a student, Manny Medrano, noticed that the way the cords were attached seemed to correspond to the social group of each man. It was a small step, but an important one, because it suggested that features other than knots carried meaning.

What scholars still lack is the equivalent of the Rosetta Stone: a quipu whose exact content is also preserved in a written translation. Until one is found, the cords remain a reminder that a complex society may organise itself without marks on a page, and that the absence of familiar writing is not the absence of records.`,
groups:[{instr:'Questions 1 to 7. Do the statements agree with the information in the passage?',opts:['TRUE','FALSE','NOT GIVEN'],fixed:1,qs:[
s('Every quipu has more than a thousand hanging cords.',1,'sometimes only a few, sometimes more than a thousand','El texto dice que varía: contradicción.'),
s('Locke was able to test his theory using totals recorded on some quipus.',0,'a feature which allowed Locke to check his interpretation','El cordón superior con la suma le permitió comprobar.'),
s('Quipucamayocs were paid more than other officials.',2,'They were trained specialists','Se habla de su formación, no de su salario.'),
s('Spanish courts never accepted information from quipus.',1,'The Spanish at first accepted quipu records as evidence in court','Contradice: al principio sí se aceptaron.'),
s('Some herders in the Andes went on using cords to count animals.',0,'the use of simpler cords for counting animals continued among Andean herders','Coincide.'),
s('The two Collata quipus were made before the Spanish arrived.',1,'the Collata cords were made long after the Spanish arrival','Contradice.'),
s('Hyland plans to study quipus from other villages.',2,'Hyland counted ninety-five different combinations','No se mencionan planes futuros.')]},
{instr:'Questions 8 to 13. Complete the sentences. Write ONE WORD ONLY from the passage for each answer.',qs:[
g('Most quipus that survive are made of ___.','cotton','Most surviving examples are made of cotton'),
g('A gap in a position on the cord represents ___.','zero','an empty space in a position stands for zero'),
g('Quipus were transported to Cusco by ___.','runners','A chain of runners carried quipus'),
g('The people of Collata said their quipus were ___ about a rebellion.','letters','described them as letters about a rebellion'),
g('Quipus from the Santa Valley were compared with a Spanish ___.','census','compared with a Spanish census'),
g('Researchers have not found a quipu with a written ___.','translation','also preserved in a written translation')]}]},
{title:'Trees in the city',text:`A. On a summer afternoon, a street lined with mature trees can feel like a different climate from the bare road around the corner. The difference is real. Trees cool cities in two ways: their leaves block sunlight before it can heat asphalt and brick, and they release water vapour, a process that uses up heat in much the same way as sweat cools the skin. Studies in many cities have found that shaded surfaces can be more than ten degrees cooler than surfaces exposed to the sun, although the effect on air temperature is considerably smaller.

B. For most of history, few people planted trees in towns for such reasons. The great avenues of the seventeenth and eighteenth centuries were designed for display, giving the wealthy a place to walk and be seen. When London and Paris added thousands of trees in the nineteenth century, planners spoke of beauty and fresh air, the latter because disease was widely believed to spread through bad smells. The theory was wrong, but the trees were welcome all the same.

C. Modern planners prefer numbers. Computer models now estimate what a tree is worth by adding up the energy it saves, the rainwater it catches and the pollution it removes. Such figures are useful in arguments with finance departments, which can easily see what a tree costs but not what it returns. Yet critics point out that a price can mislead. A model may treat two trees as equal when one shades a school playground and the other a car park, and some benefits, such as the pleasure of hearing birds, are left out altogether.

D. Nor are the benefits shared equally. In a large number of cities, wealthier districts have noticeably more tree cover than poorer ones. In the United States, researchers have linked the pattern to housing policies of the 1930s, when certain neighbourhoods, often home to black families, were marked as risky for lending. Decades later, those same areas tend to have fewer trees and higher summer temperatures. The people least able to pay for air conditioning are therefore often those with the least natural shade.

E. The obvious response is to plant more, and politicians love to announce targets of a million trees. Planting, however, is the easy part. A young street tree lives in a small box of poor, compacted soil, surrounded by salt, dogs and careless drivers. Without regular watering in the first few years, many die before they are large enough to give any shade. Since a big tree provides far more benefit than a small one, a city that loses old trees while planting new ones may be going backwards even as its totals rise.

F. Choosing the right species matters too. In the twentieth century, many North American streets were planted almost entirely with elms, which formed magnificent green tunnels. Then Dutch elm disease arrived, carried by beetles, and whole avenues were lost within a few years. The lesson was forgotten surprisingly quickly: in many places the elms were replaced by ash trees, which are now being killed by another insect, the emerald ash borer. Specialists today recommend mixing species, so that no single pest can empty a street, and selecting trees that will suit the climate expected in fifty years rather than the present one.

G. Some cities have begun to treat trees as they treat pipes and roads: as infrastructure that needs a budget for care, and not only for installation. Melbourne, in Australia, gave its trees individual identification numbers and email addresses so that residents could report problems. People did so, but they also wrote thousands of messages of affection to the trees themselves. The episode suggests that the strongest argument for the urban forest may not be found in a spreadsheet. Citizens who feel attached to a tree are more likely to water it, defend it and vote for its protection.`,
groups:[{instr:'Questions 14 to 20. Choose the correct heading for each paragraph, A to G.',opts:['The danger of relying on one kind of tree','How trees lower temperatures','Putting a value on trees and its limits','Unequal access to shade','Why survival matters more than planting','Early motives for planting in cities','Caring for trees, and caring about them','The cost of removing old trees','Trees that cause health problems'],qs:[
s('Paragraph A',1,'Trees cool cities in two ways'),
s('Paragraph B',5,'were designed for display'),
s('Paragraph C',2,'critics point out that a price can mislead'),
s('Paragraph D',3,'Nor are the benefits shared equally'),
s('Paragraph E',4,'Planting, however, is the easy part'),
s('Paragraph F',0,'so that no single pest can empty a street'),
s('Paragraph G',6,'Citizens who feel attached to a tree are more likely to water it')]},
{instr:'Questions 21 to 26. Complete the summary. Write ONE WORD ONLY from the passage for each answer.',qs:[
g('Trees cool the city because they give shade and release water ___.','vapour|vapor','they release water vapour'),
g('In the nineteenth century, people thought that illness was spread by bad ___.','smells','spread through bad smells'),
g('Models leave out some benefits, for example the pleasure of listening to ___.','birds','the pleasure of hearing birds'),
g('In their first years, street trees need regular ___.','watering','Without regular watering in the first few years'),
g('Elm disease was spread by ___.','beetles','carried by beetles'),
g('In Melbourne, residents could contact trees by ___.','email','individual identification numbers and email addresses')]}]},
{title:'Does the satnav make us lost?',text:`In 2005, British newspapers began to collect stories about drivers who had followed their satellite navigation systems into rivers, up staircases and along railway lines. The stories were funny, and they carried a moral that readers seemed to enjoy: the more a machine thinks for us, the less we think for ourselves. Since then the devices have moved from the dashboard to the pocket, and the worry has grown more serious. Are we losing an ability that our ancestors depended on for survival?

There is some science behind the anxiety. In a famous series of studies, Eleanor Maguire and her colleagues at University College London examined the brains of the city's taxi drivers, who must memorise some 25,000 streets to earn a licence. The rear part of the hippocampus, a structure that is important for memory and navigation, was larger in the drivers than in other people, and the difference was greater in those who had been driving longest. A later study followed trainees over several years and found that growth occurred only in those who qualified. Practice, it seemed, had shaped the brain, rather than people with unusual brains choosing the profession.

If practice builds the ability, does its absence reduce it? Here the evidence is less secure than headlines suggest. In laboratory experiments, people guided by turn-by-turn instructions usually remember a route less well than those who used a map or simply explored. That is hardly surprising, since they were never asked to pay attention to it. A stronger claim is that regular use causes lasting decline. One study which tested a small number of drivers on two occasions, three years apart, reported that those who had relied more heavily on satellite navigation showed a steeper fall in spatial memory. The result is interesting, but with a sample of thirteen people it should be treated as a reason for further research and not as a verdict.

It is also worth asking what exactly is supposed to be in decline. Navigation is not one skill but several. We may follow a sequence of landmarks, turning left at the church and right at the bakery, or we may hold in mind something like a map, from which new routes and short cuts can be worked out. The first strategy is efficient on familiar journeys; the second is flexible when a road is closed. Turn-by-turn guidance replaces both. But a phone that shows a map with north at the top, and leaves the choice of route to us, may actually support the second. To speak of the effect of technology in general is therefore a mistake. Much depends on design, and on how we choose to use it.

History offers some perspective. Plato reported the complaint that writing would weaken memory, and in a narrow sense it did: few people today can recite epic poems of many thousands of lines. Yet nobody seriously proposes that we give up books. We accepted the loss of one ability because the gain in others was so great. It is possible that navigation will go the same way, and that finding one's way without help will become a pleasant hobby, like baking bread or sailing.

I doubt, however, that the comparison is quite fair. Writing freed the mind to do something more demanding with what had been recorded. It is not clear that the driver who obeys a voice does anything more demanding with the attention that is saved. What disappears may be less a skill than a relationship. People who find their own way notice where they are: the slope of the land, the smell of a factory, the café that would be worth a return visit. Those who are led tend to arrive with only a vague idea of the places in between. Researchers who interviewed Inuit hunters in the Canadian Arctic heard a similar concern from elders, who welcomed satellite receivers for safety but feared that younger hunters would no longer learn to read the wind and snow, and would be helpless when a battery froze.

None of this is an argument for throwing the phone into the river after the car. For a visitor with an urgent appointment, or a person whose illness makes any journey frightening, the technology is a gift. A sensible rule might be borrowed from physical exercise. We do not refuse to take the lift because climbing stairs is healthy, but we know what will happen if we never climb them. Now and then, on a day when it does not matter if we are late, it is worth switching off the voice and getting a little lost. The map in our heads, after all, is drawn only by use.`,
groups:[{instr:'Questions 27 to 31. Choose the correct answer.',qs:[
m('What does the writer say about the newspaper stories of 2005?',['They supported a message that readers liked','They were mostly invented','They led to changes in the law','They discouraged people from buying the devices'],'they carried a moral that readers seemed to enjoy'),
m('The later study of trainee taxi drivers was important because it suggested that',['training changes the brain','people with large brains become drivers','most trainees fail','taxi drivers have better general memory'],'Practice, it seemed, had shaped the brain'),
m('What is the writer\'s opinion of the three-year study?',['It is too small to be conclusive','It proves that navigation systems are harmful','It was badly reported by scientists','It should not have been published'],'it should be treated as a reason for further research and not as a verdict'),
m('In the fourth paragraph, the writer\'s main point is that',['different designs may have different effects','maps are always better than landmarks','landmarks are useful when roads are closed','technology has no effect on navigation'],'Much depends on design, and on how we choose to use it'),
m('Why does the writer mention Plato?',['To show that worries about losing abilities are not new','To prove that memory has improved','To recommend learning poems','To criticise the use of books'],'Plato reported the complaint that writing would weaken memory')]},
{instr:"Questions 32 to 36. Do the statements agree with the writer's views?",opts:['YES','NO','NOT GIVEN'],fixed:1,qs:[
s('It is predictable that people remember less of a route when they follow spoken instructions.',0,'That is hardly surprising, since they were never asked to pay attention to it'),
s('Writing and satellite navigation have had the same kind of effect on the mind.',1,'I doubt, however, that the comparison is quite fair'),
s('Phone companies should be obliged to show maps with north at the top.',2,'a phone that shows a map with north at the top','No opina sobre obligaciones legales.'),
s('People who find their own way are more aware of their surroundings.',0,'People who find their own way notice where they are'),
s('Everyone should stop using navigation devices.',1,'None of this is an argument for throwing the phone into the river')]},
{instr:'Questions 37 to 40. Complete each sentence with the correct ending, A to F.',opts:['is efficient on journeys that people know well.','makes it possible to work out new routes.','is valuable for people who find travel frightening.','may leave young hunters unable to manage without equipment.','is healthier than physical exercise.','has been shown to cause illness.'],qs:[
s('Following a series of landmarks',0,'The first strategy is efficient on familiar journeys'),
s('Having a kind of map in the mind',1,'from which new routes and short cuts can be worked out'),
s('Depending on satellite receivers in the Arctic',3,'would be helpless when a battery froze'),
s('Navigation technology',2,'a person whose illness makes any journey frightening, the technology is a gift')]}]}],
writing:{
 task1:{min:20,words:150,prompt:'The chart below shows the percentage of journeys to work made by four types of transport in one city in 1990, 2005 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',note:'Datos ficticios creados para practicar.',
  chart:{unit:'% of journeys',years:['1990','2005','2020'],series:[['Car',[42,55,38]],['Bus',[34,22,18]],['Train',[14,15,24]],['Bicycle',[10,8,20]]]}},
 task2:{min:40,words:250,prompt:'In many countries, people are moving from rural areas to large cities. Some believe this brings more benefits than problems, while others think the opposite. Discuss both views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience.'}},
speaking:{
 p1:['Let\'s talk about where you live. What do you like most about your neighbourhood?','Do you usually cook at home or eat out? Why?','How did you learn to use computers?','What kind of weather do you prefer, and why?'],
 p2:{card:'Describe a skill that you would like to learn.',points:['what the skill is','why you want to learn it','how you would learn it','and explain how difficult you think it would be']},
 p3:['Which skills do you think are most important for young people today?','Why do some adults find it hard to learn new things?','Should schools teach practical skills, such as cooking or repairing things? Why?','How might technology change the way people learn in the future?']}
};
