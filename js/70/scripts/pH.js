const partPicker = document.querySelector("#partPicker");
const playground = document.querySelector("#area");
const saveButton = document.querySelector("#saveButton");
const savedNameInput = document.querySelector('#savedNameInput');
const form = document.querySelector('#saveForm');
const select = document.querySelector('#saveLoader')
const sidebarScale = 0.5;
let mouseStartX = 0;
let imageStartX = 0;
let mouseStartY = 0;
let imageStartY = 0;

let nextId = 1;
let nextZIndex = 1;
let savedPics = [];
const currentParts = [];
const mustaches = {
	parent: "mustaches",
	images: [
		"moustache",
		"curly",
		"moustache (1)",
		"moustache (2)",
		"moustache (3)",
		"walrus",
		"handlebar",
		"chevron",
		"pencil",
	],
};
const bodies = {
	parent: "bodies",
	images: [
		"body",
		"body2",
		"body (1)",
		"body (2)",
		"lumpy_red",
		"russet",
		"round_gold",
		"sweet_potato",
		"pear_yukon",
		"tall_purple",
	],
};
const hats = {
	parent: "hats",
	images: [
		"hat",
		"hat (1)",
		"hat (2)",
		"hat (3)",
		"crown",
		"ball_cap",
		"cowboy",
		"bowler",
		"beanie",
		"party_cone",
		"top_hat",
	],
};
const arms = {
	parent: "arms",
	images: [
		"right-arm",
		"right-arm (1)",
		"right-arm (2)",
		"right-arm (3)",
		"left-arm",
		"left-arm (1)",
		"left-arm (2)",
		"left-arm (3)",
		"waving-left",
		"waving-right",
		"flexing-left",
		"flexing-right",
		"hanging-left",
		"hanging-right",
		"thumbs_up-left",
		"thumbs_up-right",
		"pointing-left",
		"pointing-right",
	],
};
const shoes = {
	parent: "shoes",
	images: [
		"shoes",
		"shoes (1)",
		"shoes (2)",
		"shoes (3)",
		"clown",
		"bunny_slippers",
		"sneakers",
		"boots",
		"dress_shoes",
	],
};
const ears = {
	parent: "ears",
	images: [
		"ears",
		"ears (1)",
		"ears (2)",
		"ears (3)",
		"floppy",
		"pink_round",
		"elf",
		"monkey",
		"tiny",
	],
};
const eyes = {
	parent: "eyes",
	images: [
		"eyes",
		"eyes (1)",
		"eyes (2)",
		"eyes (3)",
		"lashes",
		"googly",
		"angry",
		"sleepy",
		"wink",
		"big_cartoon",
	],
};
const glasses = {
	parent: "glasses",
	images: [
		"glasses",
		"glasses (1)",
		"glasses (2)",
		"glasses (3)",
		"party_stars",
		"hearts",
		"round_wire",
		"sunglasses",
		"monocle",
		"thick_square",
	],
};
const noses = {
	parent: "noses",
	images: [
		"nose",
		"nose (1)",
		"nose (2)",
		"nose (3)",
		"big_bulb",
		"lumpy_orange",
		"red_ball",
		"pig_snout",
		"pointy",
		"button",
	],
};
const mouths = {
	parent: "mouths",
	images: [
		"mouth2",
		"mouth (1)",
		"mouth (2)",
		"toothy_grin",
		"red_lips",
		"tongue_out",
		"buck_teeth",
		"surprised_o",
		"frown",
	],
};
const parts = [
	mustaches,
	bodies,
	hats,
	arms,
	shoes,
	ears,
	eyes,
	glasses,
	noses,
	mouths,
];
// (function loadImages() {
// 	parts.forEach(part =>{
// 		part.images.forEach(i =>{
// 			i.image =
// 		})
// 	})
// })();
function fillPartPicker() {
	parts.forEach((part) => {
		const section = document.createElement("section");
		section.classList.add("partCategory");
		const h2 = document.createElement("h2");
		h2.textContent = `${part.parent}`;
		section.appendChild(h2);
		//addedHtml += `<section class = 'partCategory'><h2>${part.parent}</h2>`;
		part.images.forEach(async (i) => {
			const image = new Image();
			image.draggable = false;
			image.src = `./images/${part.parent}/${i}.png`;
			//image.isBody = part.parent === 'body' ? true : false;
			image.dataset.part = part.parent;
			await image.decode();
			image.style.width = image.naturalWidth * sidebarScale + "px";
			image.style.height = image.naturalHeight * sidebarScale + "px";
			image.addEventListener("pointerdown", (e) => {
				dupeImg(e);
			});

			section.appendChild(image);
			//addedHtml += `<div><img src = './images/${part.parent}/${i}.png' ></img></div>`;
		});
		partPicker.appendChild(section);
		//addedHtml += "</section>";
	});

	//partPicker.innerHTML = addedHtml;
}

function dupeImg(e) {
	e.preventDefault();
	//add rightclick should remove
	const image = e.target;
	console.log(currentParts);
	if (
		image.dataset.part === "bodies" &&
		currentParts.find((p) => p.dataset.part === "bodies")
	) {
		return;
	}

	const rect = image.getBoundingClientRect();
	const areaRect = playground.getBoundingClientRect();
	const clonedImage = image.cloneNode(true);
	clonedImage.style.width = image.naturalWidth + "px";
	clonedImage.style.height = image.naturalHeight + "px";
	clonedImage.style.position = "absolute";
	clonedImage.style.touchAction = "none";

	clonedImage.style.top =
		rect.top - areaRect.top - (image.naturalHeight - rect.height) / 2 + "px";

	clonedImage.style.left =
		rect.left - areaRect.left - (image.naturalWidth - rect.width) / 2 + "px";

	currentParts.push(clonedImage);
	console.log(currentParts);
	clonedImage.addEventListener("pointerdown", (e) => {
		startDragging(e, clonedImage);
	});
	startDragging(e, clonedImage);
}
function startDragging(e, element) {
	e.preventDefault();
	if (!(element.dataset.part === "bodies")) {
		element.style.zIndex = nextZIndex++;
	}
	imageStartX = parseFloat(element.style.left);
	imageStartY = parseFloat(element.style.top);
	mouseStartX = e.clientX;
	mouseStartY = e.clientY;
	playground.appendChild(element);
	element.setPointerCapture(e.pointerId);
	element.addEventListener("pointermove", moveImg);
	element.addEventListener("pointerup", handleMouseUp);
}
function moveImg(e) {
	e.target.style.left = `${imageStartX + (e.clientX - mouseStartX)}px`;
	e.target.style.top = `${imageStartY + (e.clientY - mouseStartY)}px`;
}
function handleMouseUp(e) {
	e.target.removeEventListener("pointermove", moveImg);
	e.target.removeEventListener("pointerup", handleMouseUp);
	e.target.releasePointerCapture(e.pointerId);
	if (
		e.target.getBoundingClientRect().left <
		partPicker.getBoundingClientRect().right
	) {
		playground.removeChild(e.target);
		currentParts.splice(currentParts.indexOf(e.target), 1);
	}
}
form.addEventListener("submit", (e) => {
	e.preventDefault();
	console.log(currentParts);
	const pic = {
		images: currentParts.map((i) => {
			return {
				
				src: i.getAttribute('src'),
				part: i.dataset.part,
				style: { top: i.style.top, left: i.style.left, zIndex: i.style.zIndex },
			};
		}), name: savedNameInput.value, id: nextId++
	};
	savedPics.push(pic)
	console.log(savedPics);
	localStorage.setItem("savedPics", JSON.stringify(savedPics));
	console.log(JSON.parse(localStorage.getItem("savedPics")));
	addOption(pic);
	select.value = pic.id;
	savedNameInput.value = ''
});

function fillSelect(){
	savedPics = JSON.parse(localStorage.getItem('savedPics'));
	if(!savedPics){
		savedPics = [];
		return
	}
	savedPics.forEach(addOption);
	nextId = Math.max(0, ...savedPics.map((p)=> p.id )) + 1;
		
	
}
function loadPic(id) {
	const pic = savedPics.find((p) => p.id === Number(id));
	if (!pic) return;

	// clear what's on the playground now
	currentParts.forEach((p) => p.remove());
	currentParts.length = 0;

	pic.images.forEach((saved) => {
		const img = new Image();
		img.draggable = false;
		img.src = saved.src;
		img.dataset.part = saved.part;
		Object.assign(img.style, saved.style, {
			position: "absolute",
			touchAction: "none",
		});
		img.onload = () => {
			img.style.width = img.naturalWidth + "px";
			img.style.height = img.naturalHeight + "px";
		};
		img.addEventListener("pointerdown", (e) => startDragging(e, img));
		playground.appendChild(img);
		currentParts.push(img);
	});

	// new drags should land on top of everything loaded
	nextZIndex = Math.max(0, ...pic.images.map((i) => Number(i.style.zIndex) || 0)) + 1;
}

select.addEventListener("change", () => loadPic(select.value));
function addOption(pic) {
	const option = document.createElement('option');
	option.value = pic.id;
	option.textContent = pic.name;
	select.appendChild(option);
}
fillSelect()
fillPartPicker();

