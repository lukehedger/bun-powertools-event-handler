import { App } from "aws-cdk-lib";
import { BunEventHandler } from "./stack";

new BunEventHandler(new App(), "BunEventHandler");
