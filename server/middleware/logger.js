// F3 · Review · Week 5 · logger
// Prints one line for every request:   10:15:21  PUT /api/posts/p10/status  user=u5
// Switch it on FIRST in server.js.
// Tip: req.user is set later (by demoAuth), so print the line when the reply finishes:
//      res.on("finish", () => { ... });

function logger(req, res, next) {
  // TODO: time  -> new Date().toLocaleTimeString("en-GB")
  // TODO: user  -> req.user ? req.user._id : "-"
  // TODO: console.log(time + "  " + req.method + " " + req.originalUrl + "  user=" + user);
  next();
}

module.exports = logger;
