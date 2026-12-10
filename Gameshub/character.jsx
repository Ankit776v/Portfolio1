const characters = [
    {
        Title: "Claude Speed",
        Role: "Protagonist",
        SpoilerFree: "Claude Speed is the main protagonist of Grand Theft Auto 2. He is a criminal who navigates the criminal underworld of a futuristic city.",
        Detailedinfo: "Claude Speed is a fictional character and the silent protagonist of the 1999 video game Grand Theft Auto 2, developed by DMA Design (now Rockstar North). He is a criminal who navigates the criminal underworld of a futuristic city, completing missions for various gangs and organizations.",
        Game: "Grand Theft Auto 2",
    },
    {
        Title: "Claude",
        Role: "Protagonist",
        SpoilerFree: "Claude is the silent protagonist of Grand Theft Auto III. He is a criminal who seeks revenge against his former girlfriend and becomes involved in the criminal underworld of Liberty City.",
        Detailedinfo: "Claude is a fictional character and the silent protagonist of the 2001 video game Grand Theft Auto III, developed by DMA Design (now Rockstar North). He is a criminal who seeks revenge against his former girlfriend and becomes involved in the criminal underworld of Liberty City.",
        Game: "Grand Theft Auto III"
    },
    {
        Title: "Tommy Vercetti",
        Role: "Protagonist",
        SpoilerFree: "Tommy Vercetti is the main protagonist of Grand Theft Auto: Vice City. He is a former member of the Forelli crime family and is sent to Vice City to establish a criminal empire.",
        Detailedinfo: "Tommy Vercetti is a fictional character and the protagonist of the 2002 video game Grand Theft Auto: Vice City, developed by Rockstar North. He is voiced by Ray Liotta. Tommy is a former member of the Forelli crime family who is sent to Vice City to establish a criminal empire for the family. The game follows his rise to power in the criminal underworld of Vice City, a fictional city based on Miami in the 1980s.",
        Game: "Grand Theft Auto: Vice City"
    },
    {
        Title: "Ken Rosenberg",
        Role: "Supporting character",
        SpoilerFree: "Ken Rosenberg is a supporting character in Grand Theft Auto: Vice City. He is a lawyer who becomes involved in the criminal activities of Tommy Vercetti.",
        Detailedinfo: "Ken Rosenberg is a fictional character and a supporting character in the 2002 video game Grand Theft Auto: Vice City, developed by Rockstar North. He is voiced by William Fichtner. Ken is a lawyer who becomes involved in the criminal activities of Tommy Vercetti, the game's protagonist. He provides legal assistance and advice to Tommy throughout the game.",
        Game: "Grand Theft Auto: Vice City"
    },
    {
        Title: "Lance Vance",
        Role: "Supporting character",
        SpoilerFree: "Lance Vance is a supporting character in Grand Theft Auto: Vice City. He is a member of the Vance crime family and becomes involved in the criminal activities of Tommy Vercetti.",
        Detailedinfo: "Lance Vance is a fictional character and a supporting character in the 2002 video game Grand Theft Auto: Vice City, developed by Rockstar North. He is voiced by Philip Michael Thomas. Lance is a member of the Vance crime family and becomes involved in the criminal activities of Tommy Vercetti, the game's protagonist. He assists Tommy in various missions and plays a significant role in the game's storyline.",
        Game: "Grand Theft Auto: Vice City"
    },
    {
        Title: "Cornel Juan Garcia Cortez",
        Role: "Supporting character",
        SpoilerFree: "Cornel Juan Garcia Cortez is a supporting character in Grand Theft Auto: Vice City. He is a member of the Cortez crime family and becomes involved in the criminal activities of Tommy Vercetti.",
        Detailedinfo: "Cornel Juan Garcia Cortez is a fictional character and a supporting character in the 2002 video game Grand Theft Auto: Vice City, developed by Rockstar North. He is voiced by Luis Guzmán. Cornel is a member of the Cortez crime family and becomes involved in the criminal activities of Tommy Vercetti, the game's protagonist. He assists Tommy in various missions and plays a significant role in the game's storyline.",
        Game: "Grand Theft Auto: Vice City"
    },
    {
        Title: "Mercedes Cortez",
        Role: "Supporting character",
        SpoilerFree: "Mercedes Cortez is a supporting character in Grand Theft Auto: Vice City. She is the sister of Cornel Juan Garcia Cortez and becomes involved in the criminal activities of Tommy Vercetti.",
        Detailedinfo: "Mercedes Cortez is a fictional character and a supporting character in the 2002 video game Grand Theft Auto: Vice City, developed by Rockstar North. She is voiced by Eva Mendes. Mercedes is the sister of Cornel Juan Garcia Cortez and becomes involved in the criminal activities of Tommy Vercetti, the game's protagonist. She assists Tommy in various missions and plays a significant role in the game's storyline.",
        Game: "Grand Theft Auto: Vice City"
    },
    {
        Title: "Richardo Diaz",
        Role: "Supporting character",
        SpoilerFree: "Richardo Diaz is a supporting character in Grand Theft Auto: Vice City. He is a member of the Diaz crime family and becomes involved in the criminal activities of Tommy Vercetti.",
        Detailedinfo: "Richardo Diaz is a fictional character and a supporting character in the 2002 video game Grand Theft Auto: Vice City, developed by Rockstar North. He is voiced by Robert Loggia. Richardo is a member of the Diaz crime family and becomes involved in the criminal activities of Tommy Vercetti, the game's protagonist. He assists Tommy in various missions and plays a significant role in the game's storyline.",
        Game: "Grand Theft Auto: Vice City"
    },
    {
        Title: "Kent Paul",
        Role: "Supporting character",
        SpoilerFree: "Kent Paul is a supporting character in Grand Theft Auto: Vice City. He is a music producer and club owner who becomes involved in the criminal activities of Tommy Vercetti.",
        Detailedinfo: "Kent Paul is a fictional character and a supporting character in the 2002 video game Grand Theft Auto: Vice City, developed by Rockstar North. He is voiced by Danny Dyer. Kent is a music producer and club owner who becomes involved in the criminal activities of Tommy Vercetti, the game's protagonist. He assists Tommy in various missions and plays a significant role in the game's storyline.",
        Game: "Grand Theft Auto: Vice City"
    },
    {
        Title: "Sonny Forelli",
        Role: "Antagonist",
        SpoilerFree: "Sonny Forelli is the main antagonist of Grand Theft Auto: Vice City. He is a member of the Forelli crime family and becomes involved in the criminal activities of Tommy Vercetti.",
        Detailedinfo: "Sonny Forelli is a fictional character and the main antagonist of the 2002 video game Grand Theft Auto: Vice City, developed by Rockstar North. He is voiced by Tom Sizemore. Sonny is a member of the Forelli crime family and becomes involved in the criminal activities of Tommy Vercetti, the game's protagonist. He serves as a major obstacle for Tommy throughout the game and plays a significant role in the game's storyline.",
        Game: "Grand Theft Auto: Vice City"
    },
    {
        Title: "Avery Carrington",
        Role: "Supporting character",
        SpoilerFree: "Avery Carrington is a supporting character in Grand Theft Auto: Vice City. He is a wealthy businessman who becomes involved in the criminal activities of Tommy Vercetti.",
        Detailedinfo: "Avery Carrington is a fictional character and a supporting character in the 2002 video game Grand Theft Auto: Vice City, developed by Rockstar North. He is voiced by Burt Reynolds. Avery is a wealthy businessman who becomes involved in the criminal activities of Tommy Vercetti, the game's protagonist. He assists Tommy in various missions and plays a significant role in the game's storyline.",
        Game: "Grand Theft Auto: Vice City"
    },
    {
        Title: "Phil Cassidy",
        Role: "Supporting character",
        SpoilerFree: "Phil Cassidy is a supporting character in Grand Theft Auto: Vice City. He is a weapons dealer who becomes involved in the criminal activities of Tommy Vercetti.",
        Detailedinfo: "Phil Cassidy is a fictional character and a supporting character in the 2002 video game Grand Theft Auto: Vice City, developed by Rockstar North. He is voiced by Gary Busey. Phil is a weapons dealer who becomes involved in the criminal activities of Tommy Vercetti, the game's protagonist. He assists Tommy in various missions and plays a significant role in the game's storyline.",
        Game: "Grand Theft Auto: Vice City"
    },
    {
        Title: "Umberto Robina",
        Role: "Supporting character",
        SpoilerFree: "Umberto Robina is a supporting character in Grand Theft Auto: Vice City. He is a member of the Cuban gang and becomes involved in the criminal activities of Tommy Vercetti.",
        Detailedinfo: "Umberto Robina is a fictional character and a supporting character in the 2002 video game Grand Theft Auto: Vice City, developed by Rockstar North. He is voiced by Danny Trejo. Umberto is a member of the Cuban gang and becomes involved in the criminal activities of Tommy Vercetti, the game's protagonist. He assists Tommy in various missions and plays a significant role in the game's storyline.",
        Game: "Grand Theft Auto: Vice City"
    },
    {
        Title: "Auntie Poulet",
        Role: "Supporting character",
        SpoilerFree: "Auntie Poulet is a supporting character in Grand Theft Auto: Vice City. She is a voodoo priestess who becomes involved in the criminal activities of Tommy Vercetti.",
        Detailedinfo: "Auntie Poulet is a fictional character and a supporting character in the 2002 video game Grand Theft Auto: Vice City, developed by Rockstar North. She is voiced by CCH Pounder. Auntie Poulet is a voodoo priestess who becomes involved in the criminal activities of Tommy Vercetti, the game's protagonist. She assists Tommy in various missions and plays a significant role in the game's storyline.",
        Game: "Grand Theft Auto: Vice City"
    },
    {
        Title: "Mitch Baker",
        Role: "Supporting character",
        SpoilerFree: "Mitch Baker is a supporting character in Grand Theft Auto: Vice City. He is the leader of the biker gang The Lost and becomes involved in the criminal activities of Tommy Vercetti.",
        Detailedinfo: "Mitch Baker is a fictional character and a supporting character in the 2002 video game Grand Theft Auto: Vice City, developed by Rockstar North. He is voiced by James Woods. Mitch is the leader of the biker gang The Lost and becomes involved in the criminal activities of Tommy Vercetti, the game's protagonist. He assists Tommy in various missions and plays a significant role in the game's storyline.",
        Game: "Grand Theft Auto: Vice City"
    },
    {
        Title: "Candy Suxxx",
        Role: "Supporting character",
        SpoilerFree: "Candy Suxxx is a supporting character in Grand Theft Auto: Vice City. She is a pornographic actress who becomes involved in the criminal activities of Tommy Vercetti.",
        Detailedinfo: "Candy Suxxx is a fictional character and a supporting character in the 2002 video game Grand Theft Auto: Vice City, developed by Rockstar North. She is voiced by Juliette Lewis. Candy is a pornographic actress who becomes involved in the criminal activities of Tommy Vercetti, the game's protagonist. She assists Tommy in various missions and plays a significant role in the game's storyline.",
        Game: "Grand Theft Auto: Vice City"
    },
    {
        Title: "Steve Scott",
        Role: "Supporting character",
        SpoilerFree: "Steve Scott is a supporting character in Grand Theft Auto: Vice City. He is a news reporter who becomes involved in the criminal activities of Tommy Vercetti.",
        Detailedinfo: "Steve Scott is a fictional character and a supporting character in the 2002 video game Grand Theft Auto: Vice City, developed by Rockstar North. He is voiced by Ray Liotta. Steve is a news reporter who becomes involved in the criminal activities of Tommy Vercetti, the game's protagonist. He assists Tommy in various missions and plays a significant role in the game's storyline.",
        Game: "Grand Theft Auto: Vice City"
    },
    {
        Title: "Vic (Victor) Vance",
        Role: "Supporting character",
        SpoilerFree: "Vic Vance is a supporting character in Grand Theft Auto: Vice City. He is a soldier who becomes involved in the criminal underworld of Vice City.",
        Detailedinfo: "Vic Vance is a fictional character and a supporting character in the 2002 video game Grand Theft Auto: Vice City, developed by Rockstar North. He is voiced by Dorian Missick. Vic was involved in the drug deal for which Tommy Vercetti was sent to Vice City. Vic is also main protagnist of Grand Theft Auto: Vice City Stories. Vic dies in intro of Grand Theft Auto: Vice City during the deal. The Deal got ambushed by some masked mens. They killed Vic and take away Tommy's money and Vic's drugs.",
        Game: "Grand Theft Auto: Vice City",
    },
    {
        Title: "Earnest Kelly",
        Role: "Supporting character",
        SpoilerFree: "Earnest Kelly is a supporting character in Grand Theft Auto: Vice City. He is a corrupt police officer who becomes involved in the criminal activities of Tommy Vercetti.",
        Detailedinfo: "Earnest Kelly is a fictional character and a supporting character in the 2002 video game Grand Theft Auto: Vice City, developed by Rockstar North. He is voiced by Dennis Hopper. Earnest is a corrupt police officer who becomes involved in the criminal activities of Tommy Vercetti, the game's protagonist. He assists Tommy in various missions and plays a significant role in the game's storyline.",
        Game: "Grand Theft Auto: Vice City"
    },
    {
        Title: "CJ (Carl Johnson)",
        Aliases: ["Carl Johnson", "CJ"],
        Role: "Protagonist",
        SpoilerFree: "CJ is the main protagonist of Grand Theft Auto: San Andreas. He returns to Los Santos after the death of his mother and becomes involved in gang warfare and criminal activities.",
        Detailedinfo: "CJ (Carl Johnson) is the main protagonist of Grand Theft Auto: San Andreas. He is a young man who returns to Los Santos after the death of his mother and becomes involved in gang warfare and criminal activities.",
        Game: "Grand Theft Auto: San Andreas"
    },
    {
        Title: "Vic (Victor) Vance",
        Role: "Protagonist",
        SpoilerFree: "Vic Vance is the main protagonist of Grand Theft Auto: Vice City Stories. He is a soldier who becomes involved in the criminal underworld of Vice City.",
        Detailedinfo: "Vic Vance is a fictional character and the protagonist of the 2006 video game Grand Theft Auto: Vice City Stories, developed by Rockstar Leeds. He is voiced by Dorian Missick. Vic is a soldier who becomes involved in the criminal underworld of Vice City, a fictional city based on Miami in the 1980s.",
        Game: "Grand Theft Auto: Vice City Stories"
    },
    {
        Title: "Lance Vance",
        Role: "Supporting character",
        SpoilerFree: "Lance Vance is a supporting character in Grand Theft Auto: Vice City Stories. He is a member of the Vance crime family and becomes involved in the criminal activities of Vic Vance.",
        Detailedinfo: "Lance Vance is a fictional character and a supporting character in the 2006 video game Grand Theft Auto: Vice City Stories, developed by Rockstar Leeds. He is voiced by Philip Michael Thomas. Lance is a member of the Vance crime family and becomes involved in the criminal activities of Vic Vance, the game's protagonist. He assists Vic in various missions and plays a significant role in the game's storyline.",
        Game: "Grand Theft Auto: Vice City Stories"
    },
    {
        Title: "Toni Cipriani",
        Role: "Protagonist",
        SpoilerFree: "Toni Cipriani is the main protagonist of Grand Theft Auto: Liberty City Stories. He is a member of the Leone crime family and becomes involved in the criminal underworld of Liberty City.",
        Detailedinfo: "Toni Cipriani is a fictional character and the protagonist of the 2005 video game Grand Theft Auto: Liberty City Stories, developed by Rockstar Leeds. He is voiced by Michael Rapaport. Toni is a member of the Leone crime family and becomes involved in the criminal underworld of Liberty City, a fictional city based on New York City.",
        Game: "Grand Theft Auto: Liberty City Stories",
    },
    {
        Title: "Niko Bellic",
        Role: "Protagonist",
        SpoilerFree: "Niko Bellic is the main protagonist of Grand Theft Auto IV. He is an Eastern European immigrant who comes to Liberty City in search of the American Dream, but gets involved in the criminal underworld.",
        Detailedinfo: "Niko Bellic is a fictional character from the video game Grand Theft Auto IV. He is an Eastern European immigrant who comes to Liberty City in search of the American Dream, but gets involved in the criminal underworld.",
        Game: "Grand Theft Auto IV"
    },
    {
        Title: "Johnny Klebitz",
        Role: "Protagonist",
        SpoilerFree: "Johnny Klebitz is the main protagonist of Grand Theft Auto IV: The Lost and Damned. He is a member of the biker gang The Lost Motorcycle Club and becomes involved in a power struggle within the gang.",
        Detailedinfo: "Johnny Klebitz is a fictional character from the video game Grand Theft Auto IV: The Lost and Damned. He is a member of the biker gang The Lost Motorcycle Club and becomes involved in a power struggle within the gang.",
        Game: "Grand Theft Auto IV: The Lost and Damned"
    },
    { 
        Title: "Luis Fernando Lopez",
        Role: "Protagonist",
        SpoilerFree: "Luis Fernando Lopez is the main protagonist of Grand Theft Auto IV: The Ballad of Gay Tony. He is a former bodyguard and enforcer for the criminal underworld in Liberty City.",
        Detailedinfo: "Luis Fernando Lopez is a fictional character from the video game Grand Theft Auto IV: The Ballad of Gay Tony. He is a former bodyguard and enforcer for the criminal underworld in Liberty City.",
        Game: "Grand Theft Auto IV: The Ballad of Gay Tony"
    },
    {
        Title: "Franklin Clinton",
        Role: "Playable protagonist",
        SpoilerFree: "Franklin Clinton is one of the three main protagonists of Grand Theft Auto V. He is a young street hustler who becomes involved in the criminal world of Los Santos.",
        Detailedinfo: "Franklin Clinton is a fictional character from the video game Grand Theft Auto V. He is a young street hustler who becomes involved in the criminal world of Los Santos.",
        Game: "Grand Theft Auto V"
    },
    {
        Title: "Michael De Santa",
        Role: "Playable protagonist",
        SpoilerFree: "Michael De Santa is one of the three main protagonists of Grand Theft Auto V. He is a retired bank robber who is trying to live a normal life but gets pulled back into the criminal world.",
        Detailedinfo: "Michael De Santa is a fictional character from the video game Grand Theft Auto V. He is a retired bank robber who is trying to live a normal life but gets pulled back into the criminal world.",
        Game: "Grand Theft Auto V"
    },
    {
        Title: "Trevor Philips",
        Role: "Playable protagonist",
        SpoilerFree: "Trevor Philips is one of the three main protagonists of Grand Theft Auto V. He is a violent and unpredictable criminal who has a long history with Michael and Franklin.",
        Detailedinfo: "Trevor Philips is a fictional character from the video game Grand Theft Auto V. He is a violent and unpredictable criminal who has a long history with Michael and Franklin.",
        Game: "Grand Theft Auto V"
    }
];

module.exports = characters;
