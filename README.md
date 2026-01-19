# bun-powertools-event-handler

Demo showing how to use a monolithic Lambda function to proxy HTTP requests in local and remove environments:

- [Bun server](https://bun.com/docs/runtime/http/server) is used to serve the API locally with fast hot-reloading
- [Powertools for AWS Lambda (TypeScript) Event Handler](https://docs.aws.amazon.com/powertools/typescript/latest/features/event-handler/http/) is used to proxy API Gateway requests with a single Lambda function

As [Bun](https://bun.com/docs/runtime/networking/fetch) and [Powertools](https://docs.aws.amazon.com/powertools/typescript/latest/features/event-handler/http/#route-events) support the [WHATWG Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API), you can handle HTTP requests in exactly the same way in both execution environments, using the standard [Request](https://developer.mozilla.org/en-US/docs/Web/API/Request) and [Response](https://developer.mozilla.org/en-US/docs/Web/API/Response) types.

This means zero code changes are required to the Lambda function source code to support both local and remote execution:

```ts
export const PingService = async ({ req }: { req: Request; }): Promise<Response> => {
	console.log(await req.json());

	return new Response("Hello from Ping Service!", {
		headers: {
			"Content-Type": "text/plain",
		},
		status: 200,
	});
};
````

## Prerequisites

- [Install Bun](https://bun.sh/)

## Develop

To start a local Bun server, run `bun server.ts`

Or, to enable hot reloading run `bun --hot server.ts`

### Test

To test the API locally, run `curl localhost:3000/ping --json '{"test": true}'`

## Deploy

Run `bunx cdk deploy` to deploy the CDK stack to your AWS account.

### Watch mode

To enable hot reloading for the deployed API, run `bunx cdk watch --hotswap`

This will also print live logs from the API to stdout.

NOTE: You can view live logs from the API (without running CDK watch mode) by running `aws logs tail /aws/lambda/bun-event-handler --follow`

### Test

To test the deployed API, run `curl <API_GATEWAY_URL>/ping --json '{"test": true}'`
