import fs from 'fs';
import path from 'path';

const logsDir = path.join(process.cwd(), 'logs');

if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir);
}

const logFile = path.join(logsDir, 'app.log');

interface LogEntry {
  timestamp: string;
  level: string;
  message: string;
  data?: any;
}

const writeLog = (logEntry: LogEntry) => {
  const logString = JSON.stringify(logEntry) + '\n';
  fs.appendFileSync(logFile, logString);
  console.log(`[${logEntry.level}] ${logEntry.message}`, logEntry.data || '');
};

export const logger = {
  info: (message: string, data?: any) => {
    writeLog({ timestamp: new Date().toISOString(), level: 'INFO', message, data });
  },
  error: (message: string, data?: any) => {
    writeLog({ timestamp: new Date().toISOString(), level: 'ERROR', message, data });
  },
  warn: (message: string, data?: any) => {
    writeLog({ timestamp: new Date().toISOString(), level: 'WARN', message, data });
  },
  debug: (message: string, data?: any) => {
    writeLog({ timestamp: new Date().toISOString(), level: 'DEBUG', message, data });
  },
};