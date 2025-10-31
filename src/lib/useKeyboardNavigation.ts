import type { KeyEvent } from "@opentui/core";
import { useKeyboard } from "@opentui/react";
import { useState } from "react";
import { debug } from "./debug";

type KeyboardMode = "normal" | "insert";

export const useKeyboardNavigation = () => {
    const [mode, setMode] = useState<KeyboardMode>("normal");

    useKeyboard((key: KeyEvent) => {
        if (mode === "normal") {
            switch (key.name) {
                case "i":
                case "insert":
                    setMode("insert");
                    break;
            }
        } else if (mode === "insert") {
            switch (key.name) {
                case "escape":
                    setMode("normal");
                    break;
            }
        }
    });

    return { mode, setMode };
};
