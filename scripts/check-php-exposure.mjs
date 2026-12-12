import { execFileSync } from 'node:child_process';

function trackedPaths() {
  return execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' })
    .split('\0').filter(Boolean);
}

export function findPhpExposure(paths) {
  return paths.filter(path => {
    const name = path.split('/').pop().toLowerCase();
    return /\.phtml?$|\.phar$|\.php[34578]$/i.test(name) ||
      ['composer.json', 'composer.lock', '.user.ini', 'php.ini', 'php-fpm.conf'].includes(name);
  });
}

if (process.argv[1] && /check-php-exposure\.mjs$/.test(process.argv[1])) {
  try {
    const findings = findPhpExposure(trackedPaths());
    if (findings.length) {
      console.error('REVIEW REQUIRED: PHP source/configuration appeared in tracked repository files:');
      for (const finding of findings) console.error(' - ' + finding);
      process.exitCode = 1;
    } else {
      console.log('PASS: no tracked PHP source or common PHP runtime configuration files');
      console.log('Scope: repository file inventory only, not vulnerability scanning or host inspection.');
    }
  } catch (error) {
    console.error('FAIL: cannot inspect tracked repository files: ' + error.message);
    process.exitCode = 1;
  }
}
