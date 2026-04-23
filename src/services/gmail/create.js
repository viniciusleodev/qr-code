import chalk from "chalk";
import handle from "./handle.js";

async function createGmail() {
  console.log(chalk.green("gmail"));

  const gmail = await handle();

  console.log(gmail);
}

export default createGmail;