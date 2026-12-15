// CampusBuzz sample data for Week 2. Plain JavaScript: two global variables.
var POSTS = [
 {
  "_id": "p01",
  "title": "Git in 10 minutes: the six commands I use daily",
  "slug": "git-in-10-minutes-the-six-commands-i-use-daily",
  "category": "TECH",
  "tags": [
   "git",
   "beginners"
  ],
  "authorId": "u1",
  "body": "Every semester someone in my lab loses a week of work because a laptop crashed or a file was overwritten. Git fixes that. You do not need fifty commands. I use six, every single day.\n\ngit clone copies a project from GitHub to your laptop. You run it once per project.\n\ngit pull brings in your teammates' latest changes. Run it before you start working, every time, even if you think nothing has changed.\n\ngit status tells you what you have changed since your last commit. When you feel lost, run git status. It is the most calming command in the world.\n\ngit add . puts all your changes into the next snapshot. The dot means everything in this folder.\n\ngit commit -m \"message\" saves that snapshot with a short note. Write messages your future self will understand, like \"Week 3: posts load with fetch\", not \"final final 2\".\n\ngit push sends your commits to GitHub so the team can see them.\n\nThat is the whole loop: pull, change, status, add, commit, push. If a push is rejected, it usually means a teammate pushed first. Pull, check that the app still runs, and push again.\n\nStart using this loop today, even for small assignments, and Git will feel normal within a week.",
  "words": 212,
  "readingTime": 2,
  "excerpt": "Every semester someone in my lab loses a week of work because a laptop crashed or a file was overwritten. Git fixes that. You do…",
  "status": "PUBLISHED",
  "createdAt": "2026-11-12T10:00:00Z",
  "publishedAt": "2026-11-12T18:00:00Z",
  "reviewNote": null
 },
 {
  "_id": "p02",
  "title": "What I learnt at my first hackathon",
  "slug": "what-i-learnt-at-my-first-hackathon",
  "category": "TECH",
  "tags": [
   "hackathon",
   "beginners"
  ],
  "authorId": "u4",
  "body": "I signed up for my first hackathon because my roommate needed a fourth member. I knew some HTML, a little JavaScript, and nothing about how to build something in twenty-four hours. Here is what I learnt.\n\nFirst, the idea matters less than you think. Our team spent the first two hours arguing about the perfect idea. The winning team picked a simple problem in fifteen minutes: students missing the college bus. They built a page that showed the next bus time. That was it, and it worked.\n\nSecond, divide the work early. We had four people editing the same file and kept overwriting each other. By midnight we had one person on the pages, one on the server, one on the data and one on the slides. Things moved much faster after that.\n\nThird, a working demo beats a beautiful plan. At 6 a.m. half our features were broken. We removed them and polished the three that worked. The judges only see what runs on the screen.\n\nFourth, sleep is not optional. I skipped it and made more mistakes between 3 a.m. and 5 a.m. than in the whole day before. A two-hour nap would have saved us.\n\nFinally, talk to the mentors. They walked around all night waiting for questions, and most teams were too shy to ask. One mentor fixed our database connection in four minutes after we had struggled for an hour.\n\nWe did not win anything. But I came back knowing how to split a project, how to cut features calmly, and how much I can build in one day. If you are unsure whether you are ready for a hackathon, you are. Go anyway.",
  "words": 279,
  "readingTime": 2,
  "excerpt": "I signed up for my first hackathon because my roommate needed a fourth member. I knew some HTML, a little JavaScript, and nothing about how…",
  "status": "PUBLISHED",
  "createdAt": "2026-11-15T10:00:00Z",
  "publishedAt": "2026-11-15T18:00:00Z",
  "reviewNote": null
 },
 {
  "_id": "p03",
  "title": "Setting up VS Code for web development",
  "slug": "setting-up-vs-code-for-web-development",
  "category": "TECH",
  "tags": [
   "vs-code",
   "beginners"
  ],
  "authorId": "u3",
  "body": "A good editor makes web development feel easier on day one. Here is the setup I recommend to every junior who asks.\n\nInstall VS Code from its official website and open it once so it creates its settings.\n\nNext, add four extensions. Live Server opens your HTML page in the browser and refreshes it every time you save. Prettier formats your code neatly so you never argue about spaces again. ESLint points out common JavaScript mistakes as you type. And an icon theme makes your folders easier to scan.\n\nThen change two settings. Turn on Format On Save, so Prettier tidies your file every time you press save. And set Auto Save to \"after delay\" if you often forget to save before refreshing.\n\nLearn three shortcuts. Ctrl + P opens any file by name. Ctrl + Shift + P opens the command palette, where you can search for any action. Ctrl + ` opens the terminal inside the editor, so you can run git and npm without switching windows.\n\nFinally, open your project folder, not single files. VS Code then understands your whole project, and the search box finds anything in seconds.\n\nThat is all you need for the first semester. Add more extensions only when you feel a real need for them.",
  "words": 213,
  "readingTime": 2,
  "excerpt": "A good editor makes web development feel easier on day one. Here is the setup I recommend to every junior who asks. Install VS Code…",
  "status": "PUBLISHED",
  "createdAt": "2026-11-20T10:00:00Z",
  "publishedAt": "2026-11-20T18:00:00Z",
  "reviewNote": null
 },
 {
  "_id": "p04",
  "title": "Why every student should learn the terminal",
  "slug": "why-every-student-should-learn-the-terminal",
  "category": "TECH",
  "tags": [
   "terminal",
   "beginners"
  ],
  "authorId": "u2",
  "body": "The first time a senior asked me to \"just run it in the terminal\", I panicked. A black window with a blinking cursor felt like something from a hacker movie. It is much simpler than that.\n\nThe terminal is a way to talk to your computer by typing instead of clicking. Typing is faster once you know a few words, and many developer tools only work this way. Git, npm and Node.js all live in the terminal.\n\nStart with four commands. pwd shows which folder you are in. ls lists the files there (dir on Windows). cd moves into a folder, and cd .. moves back out. mkdir creates a new folder.\n\nTwo habits help a lot. Press the Tab key to complete long folder names automatically. Press the up arrow to bring back the command you just typed.\n\nYou do not need to learn everything at once. Use the terminal for one small task every day, and in two weeks it will feel like a normal part of your work.",
  "words": 171,
  "readingTime": 1,
  "excerpt": "The first time a senior asked me to \"just run it in the terminal\", I panicked. A black window with a blinking cursor felt like…",
  "status": "PUBLISHED",
  "createdAt": "2026-11-26T10:00:00Z",
  "publishedAt": "2026-11-26T18:00:00Z",
  "reviewNote": null
 },
 {
  "_id": "p05",
  "title": "My first React app: three mistakes I made",
  "slug": "my-first-react-app-three-mistakes-i-made",
  "category": "TECH",
  "tags": [
   "react",
   "mistakes"
  ],
  "authorId": "u1",
  "body": "I built my first React app last month: a simple to-do list for my hostel room. It worked in the end, but I made three mistakes that cost me hours. If you are starting React this semester, you can skip them.\n\nMistake one: changing state directly. I had a list of tasks in state, and to add a task I wrote tasks.push(newTask). Nothing appeared on the screen.  The problem is that React only redraws a component when you give it a new value through the setter function. Pushing into the old list changes it quietly, and React never finds out. The fix was one line: setTasks([...tasks, newTask]). The spread creates a new list with the old tasks and the new one, and React redraws it.\n\nMistake two: forgetting the key. When I showed my tasks with map, the console filled with yellow warnings about a missing key. I ignored them all. Then I added a delete button, and deleting one task sometimes removed a different one from the screen. React uses the key to know which item is which. Giving each task a unique id and writing key={task.id} fixed both the warning and the wrong deletions.\n\nMistake three: fetching data in a loop. I loaded my tasks from a file inside the component body, without useEffect. Every time the data arrived, the state changed, the component ran again, and it fetched again. My browser's network tab showed hundreds of requests in a few seconds and my laptop fan got very loud. Moving the fetch into useEffect with an empty list of dependencies made it run only once, when the component first appears on the screen.\n\nWhat I learnt overall is to read the console. Every one of these mistakes showed a warning or a pattern in the developer tools long before I understood it. The messages look scary at first, but they usually tell you exactly what is wrong. Next month I want to connect the app to a small Express server, so that the tasks stay saved even after I close the browser and come back the next day.",
  "words": 350,
  "readingTime": 2,
  "excerpt": "I built my first React app last month: a simple to-do list for my hostel room. It worked in the end, but I made three…",
  "status": "DRAFT",
  "createdAt": "2026-12-03T10:00:00Z",
  "publishedAt": null,
  "reviewNote": "Add one example of an error message and how you fixed it, then submit again."
 },
 {
  "_id": "p06",
  "title": "Free cloud credits for students, explained",
  "slug": "free-cloud-credits-for-students-explained",
  "category": "TECH",
  "tags": [
   "cloud",
   "free"
  ],
  "authorId": "u3",
  "body": "Many cloud companies give students free credits or free plans to learn on. You do not need a credit card or any money to put a small project online.\n\nThere are three kinds of free offers. Some give a free plan forever, with small limits, which is perfect for college projects. Some give credits that expire after a few months. And some ask for a student email address to unlock a learning pack.\n\nBefore you sign up, read what happens when the free period ends. A good free plan simply stops or sleeps. A risky one starts charging your card. If a sign-up form asks for card details, stop and ask your faculty first.\n\nFor our capstone, free plans are enough. A small app with a few hundred users is far below every limit.",
  "words": 134,
  "readingTime": 1,
  "excerpt": "Many cloud companies give students free credits or free plans to learn on. You do not need a credit card or any money to put…",
  "status": "PUBLISHED",
  "createdAt": "2026-12-02T10:00:00Z",
  "publishedAt": "2026-12-02T18:00:00Z",
  "reviewNote": null
 },
 {
  "_id": "p07",
  "title": "Photography Club: autumn photo walk",
  "slug": "photography-club-autumn-photo-walk",
  "category": "CLUBS",
  "tags": [
   "photography",
   "events"
  ],
  "authorId": "u3",
  "body": "Twenty-two members of the Photography Club walked around the campus last Sunday at 6 a.m. to catch the autumn light.\n\nWe started at the main gate, where the trees have turned a deep orange, and ended at the lake behind Block D just as the sun came up. Along the way we practised three things: framing a photo with something in the foreground, shooting into the light without losing the face, and waiting for one person to walk into an empty scene.\n\nMost members used phones, and that was the point. Good photos come from seeing, not from expensive cameras.\n\nThe best twelve photos will be printed and displayed outside the library next week. Our next walk is in January, at night, around the hostels. Everyone is welcome, and no experience is needed.",
  "words": 133,
  "readingTime": 1,
  "excerpt": "Twenty-two members of the Photography Club walked around the campus last Sunday at 6 a.m. to catch the autumn light. We started at the main…",
  "status": "PUBLISHED",
  "createdAt": "2026-11-10T10:00:00Z",
  "publishedAt": "2026-11-10T18:00:00Z",
  "reviewNote": null
 },
 {
  "_id": "p08",
  "title": "Hackathon winners: meet Team NullPointer",
  "slug": "hackathon-winners-meet-team-nullpointer",
  "category": "CLUBS",
  "tags": [
   "hackathon",
   "winners"
  ],
  "authorId": "u4",
  "body": "Team NullPointer won first place at this year's inter-college hackathon, competing against forty teams from across the city.\n\nThe four second-year students built BusBuddy, a web app that shows when the next college bus will reach each stop. Drivers press a single button on their phones at every stop, and the app works out the expected time for the stops ahead.\n\n\"We wanted something every student would use the next morning,\" said team lead Karthik. \"Everyone has missed a bus and waited thirty minutes in the sun.\"\n\nThe team built the front end in React, the server in Express and stored stop times in MongoDB, the same stack many of us are learning in the Web Application Development course this semester.\n\nThe judges praised how simple the app was to use and how the team cut features to finish on time. \"At 4 a.m. we deleted the map,\" said Sneha, who designed the screens. \"It looked nice but kept breaking. Removing it was our best decision.\"\n\nTheir advice to first-time participants: choose a problem you have faced yourself, keep the first version small, and practise the demo twice before the judges arrive.\n\nThe college transport office has asked the team to run a trial of BusBuddy on two routes next month. If it goes well, it could be available to all students by the next semester.\n\nThe team will demonstrate the app at the next Coding Club meeting, and anyone interested in hackathons is invited to come and ask questions.",
  "words": 250,
  "readingTime": 2,
  "excerpt": "Team NullPointer won first place at this year's inter-college hackathon, competing against forty teams from across the city. The four second-year students built BusBuddy, a…",
  "status": "PUBLISHED",
  "createdAt": "2026-11-18T10:00:00Z",
  "publishedAt": "2026-11-18T18:00:00Z",
  "reviewNote": null
 },
 {
  "_id": "p09",
  "title": "Music Club open mic: the full line-up",
  "slug": "music-club-open-mic-the-full-line-up",
  "category": "CLUBS",
  "tags": [
   "music",
   "events"
  ],
  "authorId": "u4",
  "body": "The Music Club's open mic night is this Friday at 7 p.m. in the open-air theatre, and the line-up is finally ready.\n\nFourteen acts will perform this year: six solo singers, three bands, two guitar instrumentals, a beatboxer, a flute player and a poetry duo. Each act gets eight minutes on stage, including setup.\n\nThe sound check starts at 5 p.m. Performers should arrive by then and bring their own instruments, though the club will provide two microphones, a keyboard and a drum kit.\n\nEntry is free for everyone. Bring a friend, bring a blanket, and stay till the end for the surprise faculty performance.",
  "words": 105,
  "readingTime": 1,
  "excerpt": "The Music Club's open mic night is this Friday at 7 p.m. in the open-air theatre, and the line-up is finally ready. Fourteen acts will…",
  "status": "PUBLISHED",
  "createdAt": "2026-11-24T10:00:00Z",
  "publishedAt": "2026-11-24T18:00:00Z",
  "reviewNote": null
 },
 {
  "_id": "p10",
  "title": "Code Sprint 2026: a 24-hour hackathon this Saturday",
  "slug": "code-sprint-2026-a-24-hour-hackathon-this-saturday",
  "category": "CLUBS",
  "tags": [
   "hackathon",
   "coding-club",
   "events"
  ],
  "authorId": "u1",
  "body": "The Coding Club is hosting Code Sprint 2026, a 24-hour hackathon, starting this Saturday at 10 a.m. in the Seminar Hall, Block C. If you have ever wanted to build something real in a single day, this is your chance.\n\nWhat is a hackathon? It is a friendly event where small teams build an app or a tool around a theme, from scratch, in a fixed time. At the end, every team shows what it built in a short demo, and a panel of judges picks the winners. You do not need to be an expert. You need curiosity, a laptop and the willingness to learn quickly.\n\nThis year's theme is \"Fix something on campus\". Think about the small problems you face every day: long canteen queues, lost ID cards, confusing timetables, or notices that nobody sees in time. Pick one and build a simple solution for it. The best ideas are usually the ones that annoy you most.\n\nTeams can have two to four members. You can register as a team or alone. If you come alone, we will help you find teammates during the first hour, so nobody is left out. First-year and second-year students are especially welcome, and about half of last year's participants were attending their first hackathon.\n\nHere is the plan for the day. Doors open at 9:30 a.m. for registration and breakfast. The theme talk starts at 10 a.m., and coding begins at 10:30 a.m. Mentors from the final year and from our alumni will walk around all day and all night to help with bugs and ideas. Lunch, dinner, midnight snacks and breakfast on Sunday are all provided free of cost. Demos start at 10 a.m. on Sunday, and prizes are announced by noon.\n\nWhat should you bring? Your laptop and charger, your college ID card, a water bottle, and anything that helps you stay comfortable through the night, like a jacket or a small pillow. Please do not bring code that you wrote before the event. Everything must be built during the 24 hours, and the judges will check your Git history.\n\nThere are prizes for the top three teams, a special prize for the best first-year team, and certificates for everyone who presents a demo.\n\nNot sure what to build? On Friday at 5 p.m., the club will run a one-hour warm-up session in the same hall. We will share ten problem ideas, show a sample project from last year, and answer every question about teams, rules and judging.\n\nRegistration closes on Thursday at 6 p.m. Seats are limited to 30 teams. Sign up at the Coding Club desk outside the library, or message any club member. See you on Saturday!",
  "words": 450,
  "readingTime": 3,
  "excerpt": "The Coding Club is hosting Code Sprint 2026, a 24-hour hackathon, starting this Saturday at 10 a.m. in the Seminar Hall, Block C. If you…",
  "status": "IN_REVIEW",
  "createdAt": "2026-12-08T10:00:00Z",
  "publishedAt": null,
  "reviewNote": null
 },
 {
  "_id": "p11",
  "title": "Robotics Club builds a line-following robot",
  "slug": "robotics-club-builds-a-line-following-robot",
  "category": "CLUBS",
  "tags": [
   "robotics",
   "projects"
  ],
  "authorId": "u2",
  "body": "The Robotics Club has finished its first project of the year: a small robot that follows a black line on the floor, all by itself.\n\nEight members built it over six weekends. The robot uses two infrared sensors underneath to see the line, a small microcontroller as its brain, and two motors to steer. When the left sensor sees black, the robot turns left; when the right sensor sees black, it turns right. That simple rule is enough to follow a winding path.\n\n\"The hardest part was the speed,\" said club secretary Ananya. \"Too fast and it missed the turns. Too slow and it got stuck on the corners.\" The team tested more than thirty speed settings before it worked smoothly on the test track.\n\nThe club spent less than three thousand rupees in total, mostly on the sensors and motors. Every member wrote part of the code, which is now on the club's GitHub page for anyone to read.\n\nNext, the club wants to add a distance sensor so the robot can stop before it hits something. The robot will be on display at the open day next month, and new members are always welcome to join the club on Saturday afternoons in the electronics lab.",
  "words": 207,
  "readingTime": 2,
  "excerpt": "The Robotics Club has finished its first project of the year: a small robot that follows a black line on the floor, all by itself.…",
  "status": "PUBLISHED",
  "createdAt": "2026-12-01T10:00:00Z",
  "publishedAt": "2026-12-01T18:00:00Z",
  "reviewNote": null
 },
 {
  "_id": "p12",
  "title": "Drama Club auditions: what to prepare",
  "slug": "drama-club-auditions-what-to-prepare",
  "category": "CLUBS",
  "tags": [
   "drama",
   "auditions"
  ],
  "authorId": "u4",
  "body": "The Drama Club is holding auditions for its annual play on 15 January in the auditorium, from 2 p.m. to 6 p.m.\n\nYou do not need any acting experience. We are looking for actors, but also for people who want to help with lights, sound, costumes and the stage set.\n\nIf you want to act, prepare a short piece of about one minute. It can be a scene from a film, a poem, or something you wrote yourself. Speak clearly and do not worry about being perfect. We care more about confidence and effort than about talent.\n\nRehearsals will be held twice a week in the evenings, starting in February.",
  "words": 110,
  "readingTime": 1,
  "excerpt": "The Drama Club is holding auditions for its annual play on 15 January in the auditorium, from 2 p.m. to 6 p.m. You do not…",
  "status": "DRAFT",
  "createdAt": "2026-12-06T10:00:00Z",
  "publishedAt": null,
  "reviewNote": null
 },
 {
  "_id": "p13",
  "title": "Cracking the aptitude round: a 4-week plan",
  "slug": "cracking-the-aptitude-round-a-4-week-plan",
  "category": "PLACEMENTS",
  "tags": [
   "aptitude",
   "placements"
  ],
  "authorId": "u1",
  "body": "The aptitude round is the first filter in most campus placements, and many good students fail it simply because they did not practise. The good news: four focused weeks are enough to make a real difference. Here is the plan that worked for me and for six friends last year.\n\nWeek 1: Numbers. Spend this week on percentages, ratios, profit and loss, and averages. These topics appear in almost every test. Do twenty questions a day, and for every question you get wrong, write down why. Was it a calculation slip, or did you not understand the idea?\n\nWeek 2: Time and work. Cover time and work, time and distance, pipes and cisterns, and simple and compound interest. These look different but use the same few ideas. Practise drawing a quick table for each question. It slows you down at first and then makes you much faster.\n\nWeek 3: Reasoning. Move on to number series, blood relations, seating arrangements, and coding and decoding. Seating puzzles scare most students, but they become easy once you always draw a diagram first.\n\nWeek 4: Speed. Now take one full timed test every day. Most aptitude tests give you about one minute per question, so speed matters as much as accuracy. Learn to skip a question after a minute and come back to it at the end.\n\nTwo habits make this plan work. First, practise at the same time every day, even if only for forty-five minutes. Second, keep a mistakes notebook and read it every Sunday. Most people repeat the same five kinds of mistakes, and the notebook shows you which ones are yours.\n\nStart four weeks before your first placement test, not four days before. Good luck!",
  "words": 285,
  "readingTime": 2,
  "excerpt": "The aptitude round is the first filter in most campus placements, and many good students fail it simply because they did not practise. The good…",
  "status": "PUBLISHED",
  "createdAt": "2026-11-11T10:00:00Z",
  "publishedAt": "2026-11-11T18:00:00Z",
  "reviewNote": null
 },
 {
  "_id": "p14",
  "title": "Resume tips from our seniors",
  "slug": "resume-tips-from-our-seniors",
  "category": "PLACEMENTS",
  "tags": [
   "resume",
   "placements"
  ],
  "authorId": "u2",
  "body": "We asked five final-year students who got placed this year for their best resume advice. Here is what they agreed on.\n\nKeep it to one page. Recruiters spend less than a minute on each resume in the first round. A single, clear page shows you can choose what matters.\n\nPut projects first. For freshers, projects say more than anything else. For each project, write one line about what it does, one line about the technology you used, and one line about your own part. \"Built the login system with JWT\" is much stronger than \"worked on a web app\".\n\nShow proof. Add a link to your GitHub profile and, if possible, a live link to a project. A recruiter who can click and see your app remembers you.\n\nUse simple formatting. One font, clear headings, no photos, no colourful tables. Many companies use software to read resumes, and fancy layouts often confuse it.\n\nCheck every word. Spelling mistakes suggest carelessness. Ask a friend to read it aloud to you; you will hear mistakes you cannot see.\n\nBe honest. Only list skills you can explain in an interview. If you write \"MongoDB\", expect a question about it.\n\nFinally, keep updating it. Every time you finish a project or a course, add it the same week, while you still remember the details. Your resume should grow with you, not be written in a panic the night before a placement drive.",
  "words": 238,
  "readingTime": 2,
  "excerpt": "We asked five final-year students who got placed this year for their best resume advice. Here is what they agreed on. Keep it to one…",
  "status": "PUBLISHED",
  "createdAt": "2026-11-16T10:00:00Z",
  "publishedAt": "2026-11-16T18:00:00Z",
  "reviewNote": null
 },
 {
  "_id": "p15",
  "title": "How a hackathon project got me an internship",
  "slug": "how-a-hackathon-project-got-me-an-internship",
  "category": "PLACEMENTS",
  "tags": [
   "hackathon",
   "internship",
   "projects"
  ],
  "authorId": "u2",
  "body": "Last year at a college hackathon, my team built a small web app that helps students find a free seat in the library during exams. We did not win. Six months later, that same project got me my first internship.\n\nHere is what happened. After the hackathon, I kept working on the app on weekends. I cleaned up the code, added a simple login, wrote a clear README with screenshots, and put the app online using free hosting. Then I added the GitHub link and the live link to the top of my resume.\n\nAt my internship interview, the interviewer opened the live link while we were talking. She tried booking a seat, then asked me how the app knew which seats were free. I explained the database and the API in simple words, and then she asked what I would change if a thousand students used it at once. I did not know the perfect answer, but I could explain where the app would slow down and what I would try first.\n\nAt the end she told me that most candidates only describe their projects, but I had shown mine working and explained my own decisions. That made the difference.\n\nMy advice: treat your hackathon project as the beginning, not the end. Finish it, put it online, and write a README that a stranger can follow. Be ready to explain every part you built yourself, because that is exactly what interviewers want to hear about.\n\nOne small, finished project that works is worth more than five half-built ideas. And you probably already have one waiting on your laptop.",
  "words": 269,
  "readingTime": 2,
  "excerpt": "Last year at a college hackathon, my team built a small web app that helps students find a free seat in the library during exams.…",
  "status": "PUBLISHED",
  "createdAt": "2026-11-22T10:00:00Z",
  "publishedAt": "2026-11-22T18:00:00Z",
  "reviewNote": null
 },
 {
  "_id": "p16",
  "title": "Group discussions: do’s and don’ts",
  "slug": "group-discussions-dos-and-donts",
  "category": "PLACEMENTS",
  "tags": [
   "group-discussion",
   "placements"
  ],
  "authorId": "u3",
  "body": "Group discussions are part of many placement processes, and they make a lot of students nervous. Here are the simple rules our seniors shared with us.\n\nDo listen first. Spend the first minute understanding the topic and what others are saying. A thoughtful second speaker often makes a better impression than a rushed first one.\n\nDo bring one clear point with an example. \"Online classes save travel time; in my hostel, students from far towns saved two days every month\" is much stronger than a general opinion.\n\nDo include quiet members. Saying \"I would like to hear what Priyanka thinks\" shows leadership without shouting.\n\nDon't interrupt or argue loudly. Disagree politely: \"I see your point, but here is another way to look at it.\"\n\nDon't repeat what others have already said in different words. Add something new or stay quiet for a moment.\n\nDon't worry about perfect English. Clear, simple sentences are always better than difficult words you are unsure of.\n\nFinally, practise with friends. Five practice discussions will make you far more comfortable than reading tips.",
  "words": 177,
  "readingTime": 1,
  "excerpt": "Group discussions are part of many placement processes, and they make a lot of students nervous. Here are the simple rules our seniors shared with…",
  "status": "PUBLISHED",
  "createdAt": "2026-11-28T10:00:00Z",
  "publishedAt": "2026-11-28T18:00:00Z",
  "reviewNote": null
 },
 {
  "_id": "p17",
  "title": "Mock interview day: what to expect",
  "slug": "mock-interview-day-what-to-expect",
  "category": "PLACEMENTS",
  "tags": [
   "interviews",
   "placements"
  ],
  "authorId": "u2",
  "body": "The Placement Cell is holding a Mock Interview Day for all third-year students, and second-year students can register for the afternoon session.\n\nEach student will have a fifteen-minute interview with an alumnus who now works in industry, followed by five minutes of honest feedback. The interviews cover a short introduction, questions about one of your projects, and two simple technical questions.\n\nWhat should you bring? A printed copy of your resume, a notebook, and your college ID card. Dress as you would for a real interview. It helps you feel the pressure, which is the whole point of practising.\n\nWhat should you prepare? Be ready to talk about your favourite project for two minutes: what it does, what you built yourself, and one problem you solved along the way. Interviewers care much more about how you think than about how many technologies you list.\n\nAfter your interview, write down the feedback straight away, while you still remember it. Many students find that the same two or three suggestions come up again and again.\n\nSlots are limited to sixty students. Register with your class representative this week. If you miss a slot, the Placement Cell will hold a second round next month.",
  "words": 201,
  "readingTime": 2,
  "excerpt": "The Placement Cell is holding a Mock Interview Day for all third-year students, and second-year students can register for the afternoon session. Each student will…",
  "status": "IN_REVIEW",
  "createdAt": "2026-12-07T10:00:00Z",
  "publishedAt": null,
  "reviewNote": null
 },
 {
  "_id": "p18",
  "title": "Internship stipends: questions to ask",
  "slug": "internship-stipends-questions-to-ask",
  "category": "PLACEMENTS",
  "tags": [
   "internship",
   "stipend"
  ],
  "authorId": "u4",
  "body": "Getting your first internship offer is exciting, but it is worth asking a few questions before you accept.\n\nAsk how much the stipend is and when it is paid. Some companies pay monthly; others pay at the end. Both are fine, but you should know which.\n\nAsk whether the internship is remote, in the office, or mixed. If it is in another city, ask whether they help with accommodation or travel.\n\nAsk what you will actually work on. \"You will join the web team and fix bugs in our app\" tells you much more than \"you will learn many technologies\".\n\nFinally, ask for the offer in writing, with the dates, the stipend and the work described clearly. A genuine company will never ask you to pay money to join an internship.",
  "words": 131,
  "readingTime": 1,
  "excerpt": "Getting your first internship offer is exciting, but it is worth asking a few questions before you accept. Ask how much the stipend is and…",
  "status": "PUBLISHED",
  "createdAt": "2026-12-04T10:00:00Z",
  "publishedAt": "2026-12-04T18:00:00Z",
  "reviewNote": null
 },
 {
  "_id": "p19",
  "title": "Library now open till midnight during exams",
  "slug": "library-now-open-till-midnight-during-exams",
  "category": "CAMPUS",
  "tags": [
   "library",
   "exams"
  ],
  "authorId": "u1",
  "body": "Good news for everyone preparing for exams: the central library will stay open until midnight from 2 December until the last exam.\n\nThe reading hall on the first floor will stay open, with all lights and charging points working. The book counter will still close at 8 p.m., so borrow any books you need before then.\n\nPlease carry your college ID card after 8 p.m., as the security desk will check it at the entrance. Keep the hall quiet, and take your belongings with you when you leave. The water coolers on the ground floor will be refilled at 9 p.m. every night.",
  "words": 103,
  "readingTime": 1,
  "excerpt": "Good news for everyone preparing for exams: the central library will stay open until midnight from 2 December until the last exam. The reading hall…",
  "status": "PUBLISHED",
  "createdAt": "2026-11-13T10:00:00Z",
  "publishedAt": "2026-11-13T18:00:00Z",
  "reviewNote": null
 },
 {
  "_id": "p20",
  "title": "The best chai spots on campus, ranked",
  "slug": "the-best-chai-spots-on-campus-ranked",
  "category": "CAMPUS",
  "tags": [
   "food",
   "fun"
  ],
  "authorId": "u3",
  "body": "After two weeks of serious research and far too much tea, here is our completely unofficial ranking of the chai spots on campus.\n\nFirst place goes to the small stall near Block A. The chai is strong, the ginger is fresh, and the uncle remembers your order by the third visit. It is busy at 4 p.m., so go a little earlier.\n\nSecond place: the hostel canteen. It is not the strongest chai, but it is open till 11 p.m., and that matters during exam week.\n\nThird place: the main canteen. The chai is fine, but the queue is long at lunchtime. Go between classes instead.\n\nHonourable mention: the library vending machine, purely for being there at 11 p.m. when nothing else is.\n\nDisagree with our list? Leave a comment and defend your favourite. We will do a winter edition in January.",
  "words": 142,
  "readingTime": 1,
  "excerpt": "After two weeks of serious research and far too much tea, here is our completely unofficial ranking of the chai spots on campus. First place…",
  "status": "PUBLISHED",
  "createdAt": "2026-11-19T10:00:00Z",
  "publishedAt": "2026-11-19T18:00:00Z",
  "reviewNote": null
 },
 {
  "_id": "p21",
  "title": "Hostel Day 2026: photos and highlights",
  "slug": "hostel-day-2026-photos-and-highlights",
  "category": "CAMPUS",
  "tags": [
   "hostel",
   "events"
  ],
  "authorId": "u3",
  "body": "Hostel Day 2026 was a huge success, with more than five hundred students joining the celebrations on Saturday evening.\n\nThe day started with a cricket match between the boys' and girls' hostels, which the girls' hostel won by twelve runs. In the evening, every wing decorated its corridor around a theme. The winning wing turned its corridor into an old railway station, complete with a ticket counter and a hand-painted timetable.\n\nDinner was a special menu chosen by student vote, and the night ended with music and dancing in the courtyard until 10 p.m.\n\nPhotos from the day are being collected by the Photography Club and will be shared with all hostel residents next week.",
  "words": 115,
  "readingTime": 1,
  "excerpt": "Hostel Day 2026 was a huge success, with more than five hundred students joining the celebrations on Saturday evening. The day started with a cricket…",
  "status": "PUBLISHED",
  "createdAt": "2026-11-25T10:00:00Z",
  "publishedAt": "2026-11-25T18:00:00Z",
  "reviewNote": null
 },
 {
  "_id": "p22",
  "title": "New cycle stand near Block C",
  "slug": "new-cycle-stand-near-block-c",
  "category": "CAMPUS",
  "tags": [
   "cycles",
   "notices"
  ],
  "authorId": "u4",
  "body": "A new cycle stand with space for forty cycles has been built next to Block C, near the main canteen.\n\nUntil now, students parked their cycles along the walls, and many were knocked over or blocked the path. The new stand has a roof, so your cycle stays dry in the rain, and each slot has a ring where you can lock your cycle.\n\nThe stand was built after many students asked for it in last year's campus survey.\n\nPlease use the new stand from Monday. Cycles left along the walls after Monday may be moved to the old shed behind the workshop.",
  "words": 103,
  "readingTime": 1,
  "excerpt": "A new cycle stand with space for forty cycles has been built next to Block C, near the main canteen. Until now, students parked their…",
  "status": "PUBLISHED",
  "createdAt": "2026-12-05T10:00:00Z",
  "publishedAt": "2026-12-05T18:00:00Z",
  "reviewNote": null
 },
 {
  "_id": "p23",
  "title": "Lost and found: how the new desk works",
  "slug": "lost-and-found-how-the-new-desk-works",
  "category": "CAMPUS",
  "tags": [
   "notices",
   "lost-and-found"
  ],
  "authorId": "u3",
  "body": "Lost your ID card, water bottle or calculator? There is now a single place to look for it.\n\nThe new Lost and Found desk is at the security office near the main gate, and it is open every day from 9 a.m. to 6 p.m. Anything found on campus will be kept there for thirty days.\n\nIf you find something, hand it to any security guard or bring it to the desk. They will write down where and when it was found.\n\nIf you lose something, visit the desk with your college ID. Describe the item, and if it is there, you can collect it after signing the register.\n\nItems not collected after thirty days will be donated, except ID cards and documents, which will be returned to the college office.",
  "words": 131,
  "readingTime": 1,
  "excerpt": "Lost your ID card, water bottle or calculator? There is now a single place to look for it. The new Lost and Found desk is…",
  "status": "IN_REVIEW",
  "createdAt": "2026-12-08T10:00:00Z",
  "publishedAt": null,
  "reviewNote": null
 },
 {
  "_id": "p24",
  "title": "Cleaner canteen: a student survey",
  "slug": "cleaner-canteen-a-student-survey",
  "category": "CAMPUS",
  "tags": [
   "canteen",
   "survey"
  ],
  "authorId": "u2",
  "body": "We asked one hundred and fifty students what they think about the main canteen. Most said the food is good, but the tables are often dirty at lunchtime and the dustbins overflow by 2 p.m.\n\nI still need to add the full results, the three suggestions we will give the canteen committee, and a few quotes from students. To be continued.",
  "words": 61,
  "readingTime": 1,
  "excerpt": "We asked one hundred and fifty students what they think about the main canteen. Most said the food is good, but the tables are often…",
  "status": "DRAFT",
  "createdAt": "2026-12-09T10:00:00Z",
  "publishedAt": null,
  "reviewNote": null
 }
];

var USERS = [
 {
  "_id": "u1",
  "name": "Rahul Varma",
  "email": "rahul@campusbuzz.test",
  "role": "WRITER",
  "about": "Coding Club"
 },
 {
  "_id": "u2",
  "name": "Ananya Rao",
  "email": "ananya@campusbuzz.test",
  "role": "WRITER",
  "about": "Placement Cell volunteer"
 },
 {
  "_id": "u3",
  "name": "Farhan Ali",
  "email": "farhan@campusbuzz.test",
  "role": "WRITER",
  "about": "Photography Club"
 },
 {
  "_id": "u4",
  "name": "Divya Menon",
  "email": "divya@campusbuzz.test",
  "role": "WRITER",
  "about": "Music Club"
 },
 {
  "_id": "u5",
  "name": "Buzz Editor",
  "email": "editor@campusbuzz.test",
  "role": "EDITOR",
  "about": "Student editor"
 }
];
