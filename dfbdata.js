const L = s => s.split(",").map(x => x.trim());
const DEFAULT_LISTS = [
{title: "Celebrities", force: "Morgan Freeman", items: L(`Tom Hanks, Beyoncé, Leonardo DiCaprio, Oprah Winfrey, Dwayne Johnson, Taylor Swift, Brad Pitt, Rihanna, Will Smith, Jennifer Aniston,
Keanu Reeves, Lady Gaga, Denzel Washington, Adele, Ryan Reynolds, Serena Williams, Robert Downey Jr., Emma Watson, LeBron James, Meryl Streep,
Samuel L. Jackson, Ariana Grande, Johnny Depp, Zendaya, Harrison Ford, Shakira, Jim Carrey, Scarlett Johansson, Elton John, Sandra Bullock,
Morgan Freeman, Billie Eilish, Tom Cruise, Margot Robbie, David Beckham, Julia Roberts, Snoop Dogg, Natalie Portman, Chris Hemsworth, Ellen DeGeneres,
Michael Jordan, Angelina Jolie, Bruno Mars, Jennifer Lopez, Matt Damon, Cate Blanchett, Ed Sheeran, Viola Davis, George Clooney, Selena Gomez,
Kevin Hart, Anne Hathaway, Drake, Reese Witherspoon, Tiger Woods, Jackie Chan, Dolly Parton, Hugh Jackman, Kim Kardashian, Paul McCartney,
Emma Stone, Eddie Murphy, Gordon Ramsay, Nicole Kidman, Justin Bieber, Charlize Theron, Daniel Craig, Katy Perry, Roger Federer, Jamie Foxx,
Halle Berry, Harry Styles, Al Pacino, Simone Biles, Adam Sandler, Penélope Cruz, Jay-Z, Cameron Diaz, Ben Affleck, Lionel Messi,
Christian Bale, Alicia Keys, Steve Carell, Gal Gadot, Arnold Schwarzenegger, Lupita Nyong'o, Robert De Niro, Miley Cyrus, Idris Elba, Salma Hayek,
Ryan Gosling, Usain Bolt, Mariah Carey, Chris Evans, Jennifer Lawrence, Stephen Curry, Jack Black, Kate Winslet, Pharrell Williams, Timothée Chalamet`)},
{title: "Movies to Watch", force: "The Prestige", items: L(`Titanic, Jaws, Inception, The Godfather, Toy Story, Gladiator, Rocky, Forrest Gump, The Matrix, Jurassic Park,
Casablanca, Back to the Future, The Lion King, Pulp Fiction, Frozen, Goodfellas, Finding Nemo, Alien, Grease, The Dark Knight,
Psycho, Shrek, Avatar, Ghostbusters, Fight Club, Up, The Shining, Home Alone, Braveheart, Mean Girls,
Die Hard, La La Land, Interstellar, Elf, The Sixth Sense, E.T., Parasite, Top Gun, Amélie, Ratatouille,
Scarface, Black Panther, The Notebook, Se7en, Moana, Dirty Dancing, The Prestige, Coco, Star Wars, Vertigo,
Whiplash, Gravity, The Goonies, Aladdin, Memento, Clueless, Skyfall, Monsters Inc., Heat, Oppenheimer,
The Terminator, Barbie, Jumanji, Get Out, Pretty Woman, Cast Away, Mulan, Dune, Saving Private Ryan, The Truman Show,
Rain Man, Ocean's Eleven, Wall-E, The Departed, Superbad, King Kong, Knives Out, Beetlejuice, Chicago, The Big Lebowski,
Mary Poppins, The Hangover, Zodiac, Groundhog Day, Blade Runner, Juno, The Wizard of Oz, Creed, Bambi, The Social Network,
Taxi Driver, Mamma Mia!, Predator, Spirited Away, Moneyball, Gone Girl, Apollo 13, School of Rock, Iron Man, Her`)},
{title: "Places to Visit", force: "Kyoto", items: L(`Paris, Tokyo, New York, Rome, Sydney, Barcelona, Cairo, London, Rio de Janeiro, Bangkok,
Istanbul, Amsterdam, Cape Town, Dubai, Venice, San Francisco, Prague, Marrakech, Singapore, Athens,
Vancouver, Lisbon, Seoul, Havana, Vienna, Mumbai, Reykjavik, Florence, Hong Kong, Buenos Aires,
Edinburgh, Bali, Berlin, Cusco, Dublin, Hanoi, New Orleans, Stockholm, Petra, Budapest,
Honolulu, Madrid, Nairobi, Copenhagen, Mexico City, Santorini, Auckland, Krakow, Taipei, Seville,
Las Vegas, Oslo, Jaipur, Montreal, Zurich, Cartagena, Kyoto, Brussels, Chicago, Dubrovnik,
Kathmandu, Munich, Lima, Helsinki, Miami, Porto, Melbourne, Siem Reap, Quebec City, Salzburg,
Beijing, Nice, Santiago, Tbilisi, Boston, Valencia, Zanzibar, Glasgow, Osaka, Milan,
Seattle, Tallinn, Jerusalem, Queenstown, Naples, Bogotá, Shanghai, Bruges, Austin, Accra,
Perth, Geneva, Manila, Nashville, Split, Phuket, Banff, Toronto, Casablanca, Ljubljana`)}
];
const DEFAULT_DECOYS = `# Notes
Wifi password | Network: Maple5G / Ask Dan for the guest one
Things to fix | Kitchen tap / Squeaky door / Bathroom light
Birthday ideas | Mom: gardening gloves / Jess: concert tickets
Parking spot | Level 3, row F
Packing list | Charger / Toothbrush / Jacket / Headphones
Questions for landlord | Is the deposit back in 30 days? / Who handles the boiler?
Car stuff | Oil change due in March / Tire pressure 35
Dinner Friday | 7:30, table for four
Random | Look up that song from the cafe
# Personal
Goals | Read more / Sleep earlier / Call home on Sundays
Gift list | Scarf / Board game / Candle
Apartment measurements | Window 48 x 60 / Sofa wall 92 in
Letter draft | Hi, it has been way too long since we caught up
Haircut | Ask for the same as last time, shorter on the sides
Weekend | Laundry / Farmers market / Movie with Sam
Memories | That day at the lake, everyone soaked
To sell | Old desk / Bike rack / Monitor
Journal | Quiet day. Long walk after lunch.
# Work
Meeting notes | Move deadline to the 18th / Send summary
To do this week | Expenses / Reply to Karen / Book room
Presentation outline | Intro / Problem / What we tried / Next steps
Feedback | Clearer opening / Fewer slides
Call with Mark | Wants an update by Thursday
Project names | Keep it short / Ask the team
Travel expenses | Taxi 24 / Lunch 16.50
Interview questions | What are you proud of? / What would you change?
Onboarding | Laptop / Badge / Calendar invites
# Recipes
Banana bread | 3 bananas / 2 cups flour / 1 cup sugar / 350 for 1 hour
Chili | Beans / Tomatoes / Cumin / Simmer for two hours
Pancakes | 1.5 cups flour / 1 egg / 1.25 cups milk
Grandma's soup | Carrots / Celery / Noodles / Lots of dill
Salad dressing | Olive oil / Lemon / Mustard / Honey
Guacamole | 3 avocados / Lime / Onion / Salt
Pizza dough | Flour / Yeast / Warm water / Rest overnight
Stir fry sauce | Soy / Garlic / Ginger / Cornstarch
Cookies | Brown the butter first / Chill the dough
# Travel
Flight info | Leaves at 9:40 / Get there by 8
Hotel | Late check in is fine / Breakfast until 10
Road trip playlist | Ask everyone for five songs
Places to eat | Ramen near the station / Taco truck
Camping | Tent / Lantern / Bug spray / Matches
Useful phrases | Thank you / How much is this? / Where is the station?
Day trips | Old town / Waterfall hike / Boat tour
Souvenirs | Magnet for Dad / Tea for Amy
Before we leave | Trash / Windows / Water the plants
# Fitness
Leg day | Squats 3 x 8 / Lunges 3 x 10 / Calf raises
Upper body | Push ups / Rows / Shoulder press
Running | Easy 3 miles Tuesday / Long run Sunday
Stretches | Hips / Hamstrings / Shoulders
Gym bag | Towel / Water / Lock
Race day | Start 8:00 / Pick up bib Saturday
Climbing | Try the blue route again
Yoga class | Wednesdays at 6
Swim | 20 laps / Rest / 10 laps
# Shopping
Groceries | Eggs / Milk / Spinach / Rice / Coffee
Hardware store | Screws / Wood filler / Sandpaper
Clothes | White shirts / Socks / Belt
Pharmacy | Toothpaste / Sunscreen
Party supplies | Cups / Ice / Balloons
New phone case | Something that fits in a pocket
Plants | Basil / Pothos / Bigger pot
Furniture | Bookshelf / Bedside lamp
Costco | Paper towels / Frozen berries
# Books
Reading list | Dune / Sapiens / The Hobbit
Book club | Finish chapter 12 by Monday
Library | Due back on the 22nd
Quotes I like | Look for the page numbers
Recommended by Anna | Two mysteries and a biography
Podcast list | History one / Science one
Articles | The one about octopuses
Audiobooks | For the drive up north
Lent out | Atlas to Chris / Cookbook to Maya
# Ideas
App idea | Something that remembers where I parked
Story | Opens in an empty airport
Photo project | Same street, every month
Room colors | Sage / Off white / Navy
Gift wrapping | Use old maps
Dream | A house with too many stairs
Business names | Ask around first
Song titles | Paper Boats / Late Train
Garden | Raised bed along the fence
`;
