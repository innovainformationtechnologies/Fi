let config = await fetch("./static/config.json").then(response => response.json());
let getCSVContents, buildPage

if (config.debug) {
  await import("./scripts/util.js").then(module => {
    getCSVContents = module.getCSVContents;
    buildPage = module.buildPage
  });
} else {
  await import ("https://cdn.jsdelivr.net/gh/innovainformationtechnologies/sheetsite-util@main/util.js").then(module => {
    getCSVContents = module.getCSVContents;
    buildPage = module.buildPage
  });
  
}

await import("https://cdn.jsdelivr.net/npm/p5@1.9.0/lib/p5.min.js").then(module => {
  document.p5 = module.p5
})

let data = [];

console.log(getCSVContents)

await getCSVContents("./static/sheet.csv", config.remote_sheet_url).then(data => {
  console.log(data)
  buildPage(data);
});
