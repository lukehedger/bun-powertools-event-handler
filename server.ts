import { PingService } from "./services/ping.ts";

const server = Bun.serve({
	routes: {
		"/ping": (req) => PingService({ req }),
	},
});

console.log(`Server running at ${server.url}`);
