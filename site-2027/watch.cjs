const { spawn } = require('node:child_process');
const { scripts } = require('./package.json');

// Run the same commands as the production build concurrently on Windows and Unix.
const builds = process.argv.includes('--css') ? ['build:css'] : ['build:css', 'build:js'];
const commands = builds.flatMap(name => scripts[name].split(' && '));
const watchers = commands.map(command => spawn(command + ' --watch', {
    shell: true,
    stdio: 'inherit'
}));

for (const watcher of watchers) {
    watcher.on('exit', code => {
        if (code) process.exitCode = code;
    });
}
