const path = require('node:path');

const LOCAL_TAXIR_PACKAGES = new Set([
  '@taxir/core',
  '@taxir/calc',
  '@taxir/lint',
  '@taxir/pdf',
  '@taxir/fixtures',
]);

module.exports = {
  hooks: {
    readPackage(pkg) {
      if (process.env.TAXIR_LOCAL !== '1') {
        return pkg;
      }

      const taxirRoot = path.resolve(__dirname, '../taxir/packages');
      for (const field of ['dependencies', 'devDependencies', 'peerDependencies']) {
        const deps = pkg[field];
        if (!deps) continue;
        for (const name of Object.keys(deps)) {
          if (LOCAL_TAXIR_PACKAGES.has(name)) {
            const shortName = name.split('/')[1];
            deps[name] = `link:${path.join(taxirRoot, shortName)}`;
          }
        }
      }

      return pkg;
    },
  },
};
