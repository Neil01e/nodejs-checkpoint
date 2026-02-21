const fs = require("fs");

fs.writeFile("welcome.txt", "Welcome !", (err) => {
  if (err) throw err;

  console.log("welcome.txt has been created");

  fs.writeFile("hello.txt", "Well, Hello!", (err) => {
    if (err) throw err;

    fs.readFile("hello.txt", "utf8", (err, data) => {
      if (err) throw err;
      console.log("Content of hello.txt:", data);
    });
  });
});
