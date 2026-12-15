const { spawn } = require('node:child_process');
const { scripts } = require('./package.json');

// Run the same commands as the production build concurrently on Windows and Unix.
const builds = [];
if (!process.argv.includes('--js')) builds.push('build:css');
if (!process.argv.includes('--css')) builds.push('build:js');
const commands = builds.flatMap(name => scripts[name].split(' && '));
const watchCommands = commands.map(command => command + ' --watch');
if (builds.includes('build:js')) watchCommands.push('node --watch assets/js/render.js');
const watchers = watchCommands.map(command => spawn(command, {
    shell: true,
    stdio: 'inherit'
}));

for (const watcher of watchers) {
    watcher.on('exit', code => {
        if (code) process.exitCode = code;
    });
}
