// To spørsmål per nivå, i stigende rekkefølge. Første alternativ er fasit før stokking.
const bank = {
'Jul i Norge': [
['Hva gjemmer mange i julegrøten?', 'En mandel', 'Et kirsebær', 'En hasselnøtt', 'En rosin'],
['Hva kalles dagen før julaften?', 'Lille julaften', 'Første juledag', 'Trettendedagen', 'Nyttårsaften'],
['Hvilken dato går barn i Norge vanligvis i luciatog?', '13. desember', '1. desember', '6. desember', '21. desember'],
['Hvor mange søndager er det i advent?', 'Fire', 'Tre', 'Fem', 'Seks'],
['Hvilken norsk by sender hvert år et juletre til Trafalgar Square i London?', 'Oslo', 'Bergen', 'Trondheim', 'Stavanger'],
['Hvilket dyr kommer tradisjonelt pinnekjøtt fra?', 'Sau', 'Gris', 'Rein', 'Storfe'],
['På hvilken dato faller trettende dag jul?', '6. januar', '5. januar', '7. januar', '13. januar'],
['Hva består et tradisjonelt norsk julenek av?', 'Kornaks', 'Grankvister', 'Einebær', 'Tørkede epler'],
['Hvilket år startet den årlige tradisjonen med norsk julegran på Trafalgar Square?', '1947', '1905', '1939', '1964'],
['Hvilken dato er tjuendedag jul, også kalt «tjuendedag Knut»?', '13. januar', '10. januar', '14. januar', '20. januar']
],
'Julefilmer': [
['Hva heter gutten som blir glemt hjemme i «Alene hjemme»?', 'Kevin', 'Harry', 'Charlie', 'Ben'],
['Hvor mange nøtter får Askepott i tittelen på den kjente julefilmen?', 'Tre', 'To', 'Fire', 'Sju'],
['Hvilken farge har Grinchen i filmen med Jim Carrey?', 'Grønn', 'Blå', 'Rød', 'Lilla'],
['Hvilket transportmiddel tar barna i «Polarekspressen»?', 'Tog', 'Fly', 'Båt', 'Luftballong'],
['Hvilken by flyr familien til i den første «Alene hjemme»-filmen?', 'Paris', 'Roma', 'Miami', 'London'],
['Hvor havner Kevin i «Alene hjemme 2»?', 'New York', 'Boston', 'Los Angeles', 'Chicago'],
['Hvem spiller Sonja i «Reisen til julestjernen» fra 1976?', 'Hanne Krogh', 'Wenche Myhre', 'Elisabeth Andreassen', 'Anita Skorgan'],
['Hva heter hovedpersonen som Will Ferrell spiller i julefilmen «Elf»?', 'Buddy', 'Billy', 'Bobby', 'Benny'],
['Hvilket år kom den tsjekkoslovakisk-østtyske filmen «Tre nøtter til Askepott»?', '1973', '1963', '1978', '1983'],
['Hvem skrev skuespillet som filmen «Reisen til julestjernen» bygger på?', 'Sverre Brandt', 'Thorbjørn Egner', 'Kjell Aukrust', 'Alf Prøysen']
],
'Julemusikk': [
['Hvilket dyr er Rudolf i den kjente julesangen om den røde nesen?', 'Et reinsdyr', 'En elg', 'En hest', 'En rev'],
['Hvilket instrument nevnes i tittelen «Jingle Bells»?', 'Bjeller', 'Trommer', 'Fløyter', 'Trompeter'],
['Hvem synger originalinnspillingen av «All I Want for Christmas Is You» fra 1994?', 'Mariah Carey', 'Adele', 'Britney Spears', 'Rihanna'],
['Hvilket språk er tittelen «Feliz Navidad» skrevet på?', 'Spansk', 'Fransk', 'Portugisisk', 'Italiensk'],
['Hvilken duo ga ut «Last Christmas» i 1984?', 'Wham!', 'Roxette', 'Pet Shop Boys', 'Eurythmics'],
['Hvem skrev teksten til «Musevisa»?', 'Alf Prøysen', 'Thorbjørn Egner', 'Knut Hamsun', 'Inger Hagerup'],
['Hvilket land ble «Stille Nacht», melodien til «Glade jul», først fremført i?', 'Østerrike', 'Tyskland', 'Sveits', 'Danmark'],
['Hvem synger duett med Shane MacGowan på The Pogues’ «Fairytale of New York» fra 1987?', 'Kirsty MacColl', 'Sinéad O’Connor', 'Kate Bush', 'Annie Lennox'],
['Hvem komponerte «Juleoratoriet» som ble fremført i Leipzig i 1734 og 1735?', 'Johann Sebastian Bach', 'Wolfgang Amadeus Mozart', 'Georg Friedrich Händel', 'Antonio Vivaldi'],
['Hvem skrev melodien til «Stille Nacht» i 1818?', 'Franz Xaver Gruber', 'Joseph Mohr', 'Franz Schubert', 'Ludwig van Beethoven']
],
'Jul i verden': [
['Hvilken årstid er det i Sydney i Australia på julaften?', 'Sommer', 'Vinter', 'Vår', 'Høst'],
['Hva kalles julenissen på amerikansk engelsk?', 'Santa Claus', 'Easter Bunny', 'Tooth Fairy', 'Jack Frost'],
['I hvilket land heter julen «Weihnachten» på landets hovedspråk?', 'Tyskland', 'Frankrike', 'Hellas', 'Italia'],
['Hvilken dato er «Christmas Day» i Storbritannia?', '25. desember', '23. desember', '24. desember', '26. desember'],
['I hvilket land ligger julenisselandsbyen i Rovaniemi?', 'Finland', 'Sverige', 'Canada', 'Island'],
['Hva heter 26. desember i Storbritannia?', 'Boxing Day', 'Pancake Day', 'Banking Day', 'Giving Day'],
['Hvor mange julesveiner har Island i dagens juletradisjon?', '13', '7', '12', '24'],
['Hvilket land kommer det tradisjonelle julebrødet panettone fra?', 'Italia', 'Portugal', 'Mexico', 'Belgia'],
['I hvilken finsk by leses den tradisjonelle erklæringen om julefred fra Brinkkalahuset?', 'Åbo (Turku)', 'Helsingfors', 'Rovaniemi', 'Tammerfors'],
['Hva heter den italienske skikkelsen som ifølge tradisjonen flyr på en kost og gir barn gaver natt til 6. januar?', 'La Befana', 'La Scala', 'La Dolce Vita', 'La Gioconda']
],
'Geografi': [
['Hva er hovedstaden i Sverige?', 'Stockholm', 'Göteborg', 'Malmö', 'Uppsala'],
['I hvilket land ligger Eiffeltårnet?', 'Frankrike', 'Tyskland', 'Belgia', 'Italia'],
['Hvilket hav ligger mellom Europa og Nord-Amerika?', 'Atlanterhavet', 'Stillehavet', 'Indiahavet', 'Sørishavet'],
['Hvilket land har et rødt lønneblad på flagget?', 'Canada', 'Japan', 'Danmark', 'Sveits'],
['Hva er hovedstaden i Australia?', 'Canberra', 'Sydney', 'Melbourne', 'Perth'],
['Hvilken elv renner gjennom London?', 'Themsen', 'Seinen', 'Rhinen', 'Donau'],
['Hvilket land ligger Machu Picchu i?', 'Peru', 'Chile', 'Brasil', 'Bolivia'],
['Hvilken norsk innsjø er størst i areal?', 'Mjøsa', 'Femunden', 'Tyrifjorden', 'Røssvatnet'],
['Hva heter hovedstaden på New Zealand?', 'Wellington', 'Auckland', 'Christchurch', 'Queenstown'],
['Hvilket av disse landene ligger på ekvator?', 'Uganda', 'Egypt', 'India', 'Thailand']
],
'Historie': [
['Hvilken dato feirer Norge grunnlovsdagen?', '17. mai', '8. mai', '7. juni', '1. mai'],
['Hvilket folk bygde pyramidene på Giza-platået?', 'Egypterne', 'Romerne', 'Vikingene', 'Mayaene'],
['I hvilket år fikk Norge Grunnloven på Eidsvoll?', '1814', '1800', '1905', '1945'],
['Hvem var det første mennesket som gikk på månen?', 'Neil Armstrong', 'Buzz Aldrin', 'Jurij Gagarin', 'John Glenn'],
['Hvilket år ble unionen mellom Norge og Sverige oppløst?', '1905', '1814', '1914', '1940'],
['Hva het skipet som sank på sin jomfrutur i april 1912 etter å ha truffet et isfjell?', 'Titanic', 'Fram', 'Vasa', 'Kon-Tiki'],
['Hvilket år falt Berlinmuren?', '1989', '1985', '1991', '1993'],
['Hvem ledet ekspedisjonen som først nådde Sørpolen i 1911?', 'Roald Amundsen', 'Fridtjof Nansen', 'Robert Scott', 'Ernest Shackleton'],
['Hvilken norsk konge falt i slaget på Stiklestad i 1030?', 'Olav den hellige', 'Harald Hardråde', 'Olav Tryggvason', 'Håkon den gode'],
['Hvilket år tapte Napoleon slaget ved Waterloo?', '1815', '1789', '1805', '1821']
],
'Natur': [
['Hva blir en sommerfugllarve til rett før den blir sommerfugl?', 'Puppe', 'Egg', 'Rumpetroll', 'Frø'],
['Hvilket av disse dyrene er et pattedyr?', 'Delfin', 'Torsk', 'Abbor', 'Gjedde'],
['Hva heter prosessen der planter bruker lys for å lage sukker fra vann og karbondioksid?', 'Fotosyntese', 'Fordamping', 'Gjæring', 'Bestøvning'],
['Hvor mange bein har en edderkopp normalt?', 'Åtte', 'Seks', 'Ti', 'Tolv'],
['Hvilket grunnstoff har kjemisk symbol O?', 'Oksygen', 'Osmium', 'Gull', 'Sølv'],
['Hvilket dyr er det største som lever på jorda i dag, målt i vekt?', 'Blåhval', 'Afrikansk savanneelefant', 'Hvalhai', 'Spekkhogger'],
['Hvilken gass utgjør størstedelen av jordas atmosfære?', 'Nitrogen', 'Oksygen', 'Karbondioksid', 'Hydrogen'],
['Hvilket av disse pattedyrene legger egg?', 'Nebbdyr', 'Koala', 'Flaggermus', 'Oter'],
['Hvilket grunnstoff har kjemisk symbol W?', 'Wolfram', 'Vanadium', 'Kvikksølv', 'Vismut'],
['Hvilken del av øret inneholder kroppens minste knokkel, stigbøylen?', 'Mellomøret', 'Det indre øret', 'Øregangen', 'Øremuslingen']
],
'Sport': [
['Hvor mange spillere stiller et fullt lag med på banen i VM i fotball for menn?', 'Elleve', 'Ti', 'Tolv', 'Ni'],
['Hvilken idrett bruker en puck?', 'Ishockey', 'Håndball', 'Tennis', 'Golf'],
['Hvor mange ringer har OL-symbolet?', 'Fem', 'Fire', 'Seks', 'Sju'],
['Hvilken idrett forbindes med den gule ledertrøya i Tour de France?', 'Sykling', 'Langrenn', 'Friidrett', 'Svømming'],
['Hvor lang er en maraton?', '42,195 km', '40 km', '41,195 km', '42,5 km'],
['Hvilken norsk by arrangerte vinter-OL i 1994?', 'Lillehammer', 'Oslo', 'Trondheim', 'Tromsø'],
['Hvor mange poeng gir et straffekast som går i kurven i basketball?', 'Ett', 'To', 'Tre', 'Fire'],
['Hvor langt er det fra standplass til blinkene i olympisk skiskyting?', '50 meter', '25 meter', '75 meter', '100 meter'],
['Hvor ble de første olympiske vinterlekene arrangert i 1924?', 'Chamonix', 'St. Moritz', 'Oslo', 'Innsbruck'],
['Hvilken løpsøvelse avslutter en olympisk tikamp for menn?', '1500 meter', '800 meter', '400 meter', '3000 meter']
],
'Verdensrommet': [
['Hvilken planet bor vi på?', 'Jorda', 'Mars', 'Venus', 'Jupiter'],
['Hva er sola?', 'En stjerne', 'En planet', 'En måne', 'En komet'],
['Hvilken planet kalles den røde planeten?', 'Mars', 'Saturn', 'Neptun', 'Merkur'],
['Hva heter galaksen vår?', 'Melkeveien', 'Andromedagalaksen', 'Karlsvogna', 'Orion'],
['Hvilken planet er størst i solsystemet?', 'Jupiter', 'Saturn', 'Uranus', 'Neptun'],
['Hvor mange planeter er det i solsystemet når vi ikke regner med dvergplaneter?', 'Åtte', 'Sju', 'Ni', 'Ti'],
['Omtrent hvor lang tid bruker lyset fra sola til jorda?', '8 minutter', '8 sekunder', '8 timer', '8 døgn'],
['Hvilken planet ligger nærmest sola?', 'Merkur', 'Venus', 'Mars', 'Jorda'],
['Hvilken planet går månen Titan i bane rundt?', 'Saturn', 'Jupiter', 'Neptun', 'Uranus'],
['Hva heter den største månen i solsystemet, målt i diameter?', 'Ganymedes', 'Titan', 'Europa', 'Triton']
],
'Mat og drikke': [
['Hvilken frukt er hovedingrediensen i guacamole?', 'Avokado', 'Pære', 'Mango', 'Banan'],
['Hvilken råvare blir til rosiner når den tørkes?', 'Druer', 'Plommer', 'Kirsebær', 'Blåbær'],
['Hva heter den varme krydderdrikken mange serverer med rosiner og mandler i julen?', 'Gløgg', 'Kakao', 'Kaffe', 'Solbærtoddy'],
['Hva er hovedingrediensen i pommes frites av tradisjonell type?', 'Poteter', 'Gulrøtter', 'Ris', 'Mais'],
['Hvilken belgfrukt brukes i tradisjonell hummus?', 'Kikerter', 'Grønne erter', 'Soyabønner', 'Røde linser'],
['Hvilket krydder gir tradisjonelle svenske lussekatter gulfarge?', 'Safran', 'Kardemomme', 'Ingefær', 'Muskat'],
['Hva lages marsipan tradisjonelt av i tillegg til sukker?', 'Mandler', 'Kokos', 'Peanøtter', 'Havre'],
['Hvilken italiensk ost er vanlig i tiramisu?', 'Mascarpone', 'Mozzarella', 'Parmesan', 'Gorgonzola'],
['Hvilken plantefamilie tilhører vaniljeplanten?', 'Orkidéfamilien', 'Rosefamilien', 'Gressfamilien', 'Erteblomstfamilien'],
['Hva brukes tradisjonelt i pesto alla genovese sammen med basilikum?', 'Pinjekjerner', 'Peanøtter', 'Cashewnøtter', 'Pistasjnøtter']
]};
const finals = [
['Litteratur','Hvem skrev «En julefortelling» om Ebenezer Scrooge?', 'Charles Dickens', 'Mark Twain', 'Oscar Wilde', 'Roald Dahl'],
['Juleballett','Hvem komponerte musikken til balletten «Nøtteknekkeren»?', 'Pjotr Tsjajkovskij', 'Edvard Grieg', 'Igor Stravinskij', 'Frédéric Chopin'],
['Juleevangeliet','I hvilken by ble Jesus født ifølge Lukasevangeliet?', 'Betlehem', 'Nasaret', 'Jerusalem', 'Jeriko'],
['Vinter','Hvor mange symmetriakser har en perfekt, regulær sekskant, slik man kan se i en stilisert snøkrystall?', 'Seks', 'Tre', 'Åtte', 'Tolv'],
['Tid','Hvilken ukedag er nyttårsaften dersom julaften er på en torsdag samme år?', 'Torsdag', 'Onsdag', 'Fredag', 'Lørdag'],
['Nordkalotten','Hvilket av disse landene krysses av den nordlige polarsirkelen?', 'Finland', 'Estland', 'Storbritannia', 'Latvia'],
['Julens planter','I hvilket av disse landene vokser julestjernen naturlig i det fri?', 'Mexico', 'Canada', 'Norge', 'Japan'],
['Vinteridrett','Hvilke to idretter inngår i nordisk kombinert?', 'Skihopping og langrenn', 'Skiskyting og langrenn', 'Skihopping og slalåm', 'Langrenn og skøyter']
];
