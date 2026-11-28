// @ts-check
import { appRoot } from "@prisma/composer";
import webService from "./service.mts";

export default appRoot("magical-mauve-badger", ({ provision }) => {
  provision(webService);
});
