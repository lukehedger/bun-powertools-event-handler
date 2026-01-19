import { Router } from "@aws-lambda-powertools/event-handler/http";
import type { APIGatewayProxyEvent, Context } from "aws-lambda";
import { PingService } from "./services/ping.ts";

const app = new Router();

app.post("/ping", PingService);

export const handler = async (
	event: APIGatewayProxyEvent,
	context: Context,
) => {
	return app.resolve(event, context);
};
