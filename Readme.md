📦 Node.js & Express – Demo Programs

This repo contains small introductory examples you can run to understand:
How to create servers using Node’s built-in http module.
How to simplify the same tasks using Express.

📁 Folder Structure
.
├─ script1.js        # Hello world server (Node http)
├─ script3.js        # Node server + external API fetch demo
├─ script4.js        # Node http with basic routing (home/about/contact)
├─ public/
│   └─ index1.html   # Quiz frontend (for Express demo)
├─ express_intro.js  # Express quiz app backend
└─ package.json

🚀 Setup

reffer setup.md


This installs express (and any other listed in package.json).

▶️ how to Run Each Program
1️⃣ Simple Hello World (script1.js)
Minimal server using Node’s http module.
in ur terminal enter:

node script1.js

then:
Visit: http://localhost:3000



2️⃣ Node HTTP with External API (script3.js)
Demonstrates making an outgoing HTTP request to another API (jsonplaceholder).
node script3.js

Visit:
http://localhost:5000
 → Welcome page

http://localhost:5000/api
 → Fetches external JSON

 



3️⃣ Node HTTP Routing (script4.js)

Manual routing with if/else:
node script4.js

structure of
Pages:

/ → Home

/about

/contact

anything else → 404




4️⃣ Express Quiz App (express_intro.js)
Backend + frontend in public/index1.html.
run below command in terminal:
node express_intro.js


Visit: http://localhost:3000

Try to answer the quiz – the backend validates via POST /check-answer.
🗒️ Notes: Node HTTP vs Express

Routing
With the built-in Node http module you check req.url and use manual if/else blocks to decide what to send back. Express gives you clean route definitions like app.get('/path', …) which are much easier to read and maintain.

Request Parsing
Raw Node requires you to manually gather request data and parse JSON or query strings. Express provides middlewares such as express.json() and express.urlencoded() so you can access req.body or req.query directly.

Static Files
In Node you typically use the fs module to read and serve static files yourself. Express simplifies this to a single line with app.use(express.static('public')).

Middleware
Node has no concept of middleware by default—you write everything yourself. Express is built around a powerful middleware system, letting you plug in logging, authentication, rate limiting, and more.

Learning Curve
Working directly with Node’s http is great for understanding how HTTP actually works. Express hides the boilerplate and lets you build features faster once you grasp the basics.

Ecosystem
Node alone gives you the standard library. Express comes with a huge ecosystem of plugins and third-party middleware to extend functionality quickly.



💡 Takeaway:

Start with raw Node to understand how HTTP actually works.
Move to Express to write less boilerplate and scale faster.