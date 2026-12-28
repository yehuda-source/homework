import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { fetchJson, placeholderBaseUrl } from "./helpers.ts";
import Post from "./Post.tsx";
import type { post, user } from "./types.ts";

interface userProps {
	users: user[];
}
export default function UserPosts({ users }: userProps) {
	const { username } = useParams();
	const user = users.find((user) => user.username === username);
	const [posts, setPosts] = useState<post[]>([]);
	const [error, setError] = useState<null | string>(null);

	useEffect(() => {
		(async () => {
			if (!user) {
				setPosts([]);
				return null;
			}
			try {
				const data = await fetchJson<post[]>(
					`${placeholderBaseUrl}posts?userId=${user.id}`,
				);
				setPosts(data);
			} catch (e) {
				setError(e instanceof Error ? e.message : "something went wrong");
			}
		})();
	}, [user]);
	if (!user) {
		return(
            <div>cannoot find user: {username}</div>
        )
	}
	return (
		<>
			<div id="userInfo">
				<div>{user.name}</div>
				<section>
					<h3>{user.company?.name}</h3>
					<div>{user.company?.catchPhrase}</div>
					<div>{user.company?.bs}</div>
				</section>
				<a href={`https://${user.website}`}>{user.website}</a>
			</div>

			{error ? <div>cannot get the posts of {username}: {error}</div> :<ol>
				{posts.map((post) => (
					<li key={post.id}>
						<Post post={post} />
					</li>
				))}
			</ol>}
		</>
	);
}
