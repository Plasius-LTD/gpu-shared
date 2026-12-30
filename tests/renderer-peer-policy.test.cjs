'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const pkg = require('../package.json');
const lock = require('../package-lock.json');

test('renderer peer admits the qualified 0.2 and 0.3 families without requiring either', () => {
  const renderer = '@plasius/gpu-renderer';
  assert.equal(pkg.peerDependencies[renderer], '^0.2.69 || ^0.3.0');
  assert.equal(pkg.peerDependenciesMeta[renderer].optional, true);
  assert.equal(lock.packages[''].peerDependencies[renderer], pkg.peerDependencies[renderer]);
  assert.deepEqual(lock.packages[''].peerDependenciesMeta[renderer], pkg.peerDependenciesMeta[renderer]);
  // Keep the established published development fixture until 0.3 is released.
  assert.equal(pkg.devDependencies[renderer], '0.2.69');
  assert.equal(lock.packages[''].devDependencies[renderer], pkg.devDependencies[renderer]);
});
