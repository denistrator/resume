'use strict';

const fs = require('node:fs');

module.exports = function readComponentData(filePath) {
    const source = fs.readFileSync(filePath, 'utf8');
    return new Function(`${source}; return data;`)();
};
