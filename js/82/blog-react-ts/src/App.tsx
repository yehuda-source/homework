import "./App.css";
import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
//import { object } from "zod";
import BlogTable from "./BlogTable.tsx";
import { fetchJson, placeholderBaseUrl } from "./helpers.ts";
import type { user } from "./types.ts";
import UserPosts from "./UserPosts.tsx";
import Nav from "./Nav.tsx";

const usersUrl = "users/";

function App() {
	const [users, setUsers] = useState<user[]>([]);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		(async () => {
			try {
				const result: user[] = await fetchJson<user[]>(
					`${placeholderBaseUrl}${usersUrl}`,
				);

				console.log(result);

				if (!result) {
					return;
				}
				setUsers(result);
				setError(null);
			} catch (e) {
				setError(e instanceof Error ? e.message : "something went wrong");
			}
		})();
	}, []);

	return (
		<BrowserRouter>
			<Routes>
				<Route element={<Nav/>}>
				<Route 
					path="/"
					element={
						error ? <p role="alert">{error}</p> : <BlogTable users={users} />
					}
				></Route>
				<Route
					path="/users/:username"
					element={<UserPosts users={users} />}
				></Route>
				</Route>
			</Routes>
		</BrowserRouter>
	);
}

export default App;
