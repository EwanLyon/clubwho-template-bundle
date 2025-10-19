import { createRoot } from "react-dom/client";

function ExampleGraphic() {
	return <div>Example Graphic</div>;
}

createRoot(document.getElementById("root")!).render(<ExampleGraphic />);
