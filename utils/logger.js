const fs = require('fs');
const path = require('path');

// Create logs directory if it doesn't exist
const logsDir = path.join(__dirname, '../logs');
if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir, { recursive: true });
}

// Simple logging function
const logRequest = (req, res, next) => {
    const timestamp = new Date().toISOString();
    const method = req.method;
    const url = req.url;
    const ip = req.ip || req.connection.remoteAddress;
    const userAgent = req.get('User-Agent') || 'Unknown';
    
    const logEntry = `[${timestamp}] ${method} ${url} - IP: ${ip} - User-Agent: ${userAgent}\n`;
    
    // Write to log file
    const logFile = path.join(logsDir, 'app.log');
    fs.appendFileSync(logFile, logEntry);
    
    // Also log to console in development
    if (process.env.NODE_ENV !== 'production') {
        console.log(logEntry.trim());
    }
    
    next();
};

// Error logging function
const logError = (error, req = null) => {
    const timestamp = new Date().toISOString();
    const errorMessage = error.message || 'Unknown error';
    const stack = error.stack || '';
    
    let logEntry = `[${timestamp}] ERROR: ${errorMessage}\n`;
    if (req) {
        logEntry += `Request: ${req.method} ${req.url}\n`;
        logEntry += `IP: ${req.ip || req.connection.remoteAddress}\n`;
    }
    logEntry += `Stack: ${stack}\n\n`;
    
    // Write to error log file
    const errorLogFile = path.join(logsDir, 'error.log');
    fs.appendFileSync(errorLogFile, logEntry);
    
    // Also log to console in development
    if (process.env.NODE_ENV !== 'production') {
        console.error(logEntry.trim());
    }
};

module.exports = {
    logRequest,
    logError
};
