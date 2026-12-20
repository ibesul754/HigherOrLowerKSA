const assert = require('node:assert/strict');
const fs = require('node:fs');
const { execFileSync } = require('node:child_process');
const css = require('css-tree');
const { HtmlValidate } = require('html-validate');
const read = (file) => fs.readFileSync(file, 'utf8');
function asset(path) {
  assert(path && !/^(?:[\\/]|[a-z]+:)|\.\./i.test(path), path);
  assert(fs.statSync(path).isFile(), path);
}
async function audit() {
  const html = read('index.html');
  const validator = new HtmlValidate({
    rules: {
      'close-order': 'error',
      'close-attr': 'error',
      'no-dup-attr': 'error',
      'no-dup-id': 'error',
      'element-permitted-content': 'error',
      'void-content': 'error',
    },
  });
  const report = await validator.validateString(html);
  assert(report.valid, JSON.stringify(report.results.flatMap((r) => r.messages)));
  for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) asset(match[1]);
  const ast = css.parse(read('style.css'), {
    onParseError(error) {
      throw error;
    },
  });
  css.walk(ast, (node) => {
    if (node.type === 'Url') asset(node.value);
  });
  const manifest = JSON.parse(read('manifest.json'));
  manifest.icons.forEach((icon) => asset(icon.src));
  assert.equal(manifest.start_url, './');
  assert.equal(manifest.scope, './');
  for (const file of ['game.js', 'config.js', 'ranking.js', 'service-worker.js', 'audit.cjs'])
    execFileSync(process.execPath, ['--check', file]);
  const data = JSON.parse(read('data.json'));
  const groups = new Map(),
    ids = new Set(),
    pairs = new Set(),
    totals = {};
  for (const row of data) {
    for (const key of [
      'id',
      'title',
      'category',
      'metricGroup',
      'displayUnit',
      'note',
      'subtitle',
      'source',
    ]) {
      assert(typeof row[key] === 'string' && row[key].trim(), row.id + ' ' + key);
    }
    assert(Number.isFinite(row.value) && !ids.has(row.id), row.id);
    ids.add(row.id);
    if (row.image) {
      asset(row.image);
      assert(['photo', 'logo'].includes(row.imageType));
    }
    if (!groups.has(row.metricGroup)) groups.set(row.metricGroup, []);
    const group = groups.get(row.metricGroup);
    const total = (totals[row.category] ??= { items: 0, metricGroups: 0, pairs: 0 });
    total.items++;
    if (!group.length) total.metricGroups++;
    assert(/^[A-Za-z0-9_-]{1,80}$/.test(row.id), row.id);
    for (const peer of group) {
      assert.equal(peer.category, row.category);
      assert.equal(peer.asOf, row.asOf);
      assert.equal(peer.displayUnit, row.displayUnit);
      const pair = JSON.stringify([peer.title.trim(), row.title.trim()].sort());
      assert.notEqual(row.title.trim(), peer.title.trim());
      const key = row.metricGroup + pair;
      assert(!pairs.has(key), key);
      pairs.add(key);
      total.pairs++;
    }
    group.push(row);
  }
  for (const [key, group] of groups) assert(group.length >= 8, key);
  const context = {
    self: { registration: { scope: 'https://example.org/game/' }, addEventListener() {} },
  };
  const shell = require('node:vm').runInNewContext(read('service-worker.js') + '\nshell', context);
  for (const path of shell) if (path !== './') asset(path);
  for (const [key, total] of Object.entries(totals)) assert(total.items >= 45, key);
  assert(Object.keys(totals).length >= 12);
  assert(read('service-worker.js').includes("CACHE_NAME = prefix + 'v2.5'"));
  for (const path of ['config.js', 'ranking.js', 'game.js', 'data.json']) assert(shell.includes(path));
  console.table(totals);
  console.log(data.length, 'items', groups.size, 'groups', pairs.size, 'questions');
}
audit().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
