export const PingService = async ({
	req,
}: {
	req: Request;
}): Promise<Response> => {
	console.log(await req.json());

	return new Response("Hello from Ping Service!", {
		headers: {
			"Content-Type": "text/plain",
		},
		status: 200,
	});
};
