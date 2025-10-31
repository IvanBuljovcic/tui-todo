/**
 * Debug utility for logging to a file (since TUI takes over console)
 */
import { writeFileSync, appendFileSync, existsSync } from 'fs';
import { join } from 'path';

const DEBUG_FILE = join(process.cwd(), 'debug.log');

// Clear log file on startup
if (existsSync(DEBUG_FILE)) {
    writeFileSync(DEBUG_FILE, '');
}

export function debug(message: string, data?: any) {
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] ${message}${data ? '\n' + JSON.stringify(data, null, 2) : ''}\n`;

    // Write to file
    appendFileSync(DEBUG_FILE, logEntry);

    // Also write to stderr (won't interfere with TUI)
    console.error(`DEBUG: ${message}`, data || '');
}
