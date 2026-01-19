import path from "node:path";
import { type App, Stack, type StackProps } from "aws-cdk-lib";
import { LambdaRestApi } from "aws-cdk-lib/aws-apigateway";
import { Architecture, Runtime } from "aws-cdk-lib/aws-lambda";
import { NodejsFunction, OutputFormat } from "aws-cdk-lib/aws-lambda-nodejs";

export const BunEventHandler = class extends Stack {
	constructor(scope: App, id: string, props?: StackProps) {
		super(scope, id, props);

		new LambdaRestApi(this, "BunEventHandlerApi", {
			handler: new NodejsFunction(this, "BunEventHandlerFn", {
				architecture: Architecture.ARM_64,
				bundling: {
					format: OutputFormat.ESM,
					minify: true,
					sourceMap: true,
				},
				entry: path.join(__dirname, "../api.ts"),
				functionName: "bun-event-handler",
				handler: "index.handler",
				runtime: Runtime.NODEJS_24_X,
			}),
			restApiName: "bun-event-handler",
		});
	}
};
