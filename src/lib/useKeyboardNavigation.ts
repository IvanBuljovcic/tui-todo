import type { KeyEvent } from "@opentui/core";
import { useKeyboard } from "@opentui/react";
import { useState } from "react"

type KeyboardMode = 'normal' | 'insert';

export const useKeyboardNavigation = () => {
    const [mode, setMode] = useState<KeyboardMode>('normal');

    useKeyboard((key: KeyEvent) => {
        if (mode === 'normal') {
            switch(key.name) {
                case 'i':
                    setMode('insert');
                    break;
            }
        }
        // if (key === 'insert') {
        //     setMode('insert')
        // }
    })
    console.log('Hello')
}