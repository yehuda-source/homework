import "./style.css";

const bloggersTable = document.querySelector("#bloggers");
const placeholderBaseUrl = "https://jsonplaceholder.typicode.com/";
const postsList = document.querySelector("#postsList");

const usersUrl = "users/";
async function fetchJson(url) {
	try {
		const response = await fetch(url);
		if (!response.ok) {
			throw new Error(`cannot get contents of url : ${url}`);
		}
		const object = response.json();
		return object;
	} catch (e) {
		console.log(`error ${e.message}`);
	}
}
async function fillUsers() {
	postsList.style.display = "none";
	postsList.replaceChildren();
	const users = await fetchJson(`${placeholderBaseUrl}${usersUrl}`);

	console.log(users);
	if (!users) {
		return;
	}
	users.forEach((user) => {
		const userTr = document.createElement("tr");
		userTr.addEventListener("click", (e) => {
			handleUserClick(e);
		});
		userTr.userId = user.id;
		console.log(userTr.userId);
		userTr.innerHTML = `<th>${user.name}</th>
    <th><h3>${user.company.name}</h3>
    <div>${user.company.catchPhrase}</div>
    <div>${user.company.bs}</div></th>
    <th>${user.website}</th>`;

		bloggersTable.appendChild(userTr);
	});
}
async function handleUserClick(e) {
	bloggersTable.style.display = "none";
	bloggersTable.replaceChildren(bloggersTable.firstElementChild);
	const clonedTr = e.currentTarget.cloneNode(true);
	postsList.appendChild(clonedTr);
	const userId = e.currentTarget.userId;
	console.log(userId);

	const posts = await fetchJson(`${placeholderBaseUrl}posts?userId=${userId}`);
	if (!posts || posts.length < 1) {
		const div = document.createElement("div");
		div.textContent = "this user has no posts yet";
		postsList.appendChild(div);
		postsList.style.display = "block";
		return;
	}
	posts.forEach((post) => {
		const li = document.createElement("li");
		li.innerHTML = `<h2>${post.title}</h2><p>${post.body}</p>`;
		li.id = `post${post.id}`;
		const button = document.createElement("button");
		button.textContent = "show comments";
		button.isCommentsShown = false;
		button.postId = post.id;
		button.type = button;
		button.className = "commentsToggler";
		button.addEventListener("click", (e) => {
			toggleCommentsDisplay(e);
		});
		li.appendChild(button);
		postsList.appendChild(li);
	});
	postsList.style.display = "block";
}
function toggleCommentsDisplay(e) {
	e.target.isCommentsShown = !e.target.isCommentsShown;
	if (e.target.isCommentsShown) {
		loadComments(e.target.postId);
		e.target.textContent = "hide comments";
	} else {
		hideComments(e.target.postId);
		e.target.textContent = "show comments";
	}
}
async function loadComments(id) {
	const comments = await fetchJson(
		`${placeholderBaseUrl}comments?postId=${id}`,
	);
	const post = document.querySelector(`#post${id}`);
	if (!comments || comments.length < 1) {
		const div = document.createElement("div");
		div.id = `comments${id}`;
		div.textContent = "there are no comments yet";
		post.appendChild(div);
		return;
	}

	const ul = document.createElement("ul");
	ul.id = `comments${id}`;
	comments.forEach((comment) => {
		const el = document.createElement("li");

		el.textContent = comment.body;
		ul.appendChild(el);
	});
	post.appendChild(ul);
}
function hideComments(id) {
	document.querySelector(`#comments${id}`).remove();
}
fillUsers();

//todo
//show user name in posts screen
