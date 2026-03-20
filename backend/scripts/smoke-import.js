import("../src/app.js")
  .then(() => {
    console.log("Backend modules loaded successfully.");
  })
  .catch((error) => {
    console.error("Backend smoke import failed.");
    console.error(error);
    process.exit(1);
  });
