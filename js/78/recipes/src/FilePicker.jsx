import { useRef, useState } from "react";

export default function FilePicker() {
	const inputRef = useRef(null);
	const [selectedFile, setSelectedFile] = useState(null);

	const handleFileChange = (e) => {
		const file = e.target.files?.[0];
		if (file) {
			setSelectedFile(file);
		}
	};

	return (
		<div>
			<input
				name="image"
				ref={inputRef}
				type="file"
				accept="image/*" // Restrict file types
				onChange={handleFileChange}
				style={{ display: "none" }}
			/>

			<button type="button" onClick={() => inputRef.current?.click()}>
				Choose Image
			</button>

			{selectedFile && <p>Selected: {selectedFile.name}</p>}
		</div>
	);
}
