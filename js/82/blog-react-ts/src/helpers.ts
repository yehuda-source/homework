export async function fetchJson<T>(url: string) {

	const response = await fetch(url);
	if (!response.ok) {
		throw new Error(`cannot get contents of url : ${url}`);
	}

	return (await response.json()) as T;

}
export const placeholderBaseUrl = "https://jsonplaceholder.typicode.com/";
