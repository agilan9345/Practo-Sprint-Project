import { Before, After, setDefaultTimeout } from "@cucumber/cucumber";
import fs from "fs";
import path from "path";

setDefaultTimeout(60 * 1000);

Before(async function () {
  await this.init();
});

After(async function (scenario) {
  if (scenario.result?.status === "FAILED") {
    const screenshotPath = path.join(
      "reports",
      "screenshots",
      `${scenario.pickle.name.replace(/[^a-zA-Z0-9]/g, "_")}.png`
    );

    const image = await this.page.screenshot({ path: screenshotPath });

    // ✅ Attach screenshot to cucumber report
    await this.attach(image, "image/png");
  }

  await this.cleanUp();
});
