const yargs = require('yargs');
const {hideBin} = require('yargs/helpers');

const {initRepo} = require('./controllers/init.js');
const {addRepo} = require('./controllers/add.js');
const {pullRepo} = require('./controllers/pull.js');
const {pushRepo} = require('./controllers/push.js');
const {commitRepo} = require('./controllers/commit.js');
const {revertRepo} = require('./controllers/revert.js');

yargs(hideBin(process.argv))
  .command('init', "initialise a new repo", {}, initRepo)
  .command('add <file>', 'add a file to repository', (yargs) => {
    yargs.positional("file", {
      describe: "file to add to staging area",
      type: "string",
    });
  }, addRepo)
  .command('commit <message>', 'commmit the staged file', (yargs) => {
    yargs.positional("message", {
      describe: "commit message",
      type: "string",
    });
  }, commitRepo)
  .command('push', 'push commit to S3', {}, pushRepo)
  .command('pull', 'pull commit from S3', {}, pushRepo)
  .command('revert <commitID>', 'revert to specific commit', (yargs) => {
    yargs.positional("commitID", {
      describe: "commit ID to revert to",
      type: "string",
    });
  },revertRepo)
  .demandCommand(1, 'you need atleast 1 command')
  .help()
  .argv;
