import { TextAttributes } from "@opentui/core";
import { render } from "@opentui/react";
import { useKeyboardNavigation } from "./lib/useKeyboardNavigation";

function App() {
    useKeyboardNavigation()
  
    return (
        <box alignItems="center" justifyContent="center" flexDirection="row" height="100%">
            <box border borderColor={"red"} borderStyle="single" flexGrow={1} height="100%">
              <text>To do</text>
            </box>
            <box border borderColor={"blue"} borderStyle="single" flexGrow={1} height="100%">
              <text>In progress</text>
            </box>
            <box border borderColor={"green"} borderStyle="single" flexGrow={1} height="100%">
              <text>Done</text>
            </box>
        </box>
    );
}

render(<App />);
