import { PGlite } from '@electric-sql/pglite';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const db = new PGlite();
await db.exec(`create role anon; create role authenticated;create schema auth;
create table auth.users(id uuid primary key);
insert into auth.users values ('00000000-0000-0000-0000-000000000001'),('00000000-0000-0000-0000-000000000002');
create function auth.uid() returns uuid language sql as $$select current_setting('test.uid')::uuid$$;`);
await db.exec(fs.readFileSync('SUPABASE_SETUP.md', 'utf8').split('```sql')[1].split('```')[0]);
async function denied(sql) {
  await assert.rejects(db.exec(sql));
}
await db.exec('set role anon');
await denied('select * from public.top_streaks()');
await db.exec("set role authenticated;set test.uid='00000000-0000-0000-0000-000000000001'");
await denied('delete from public.leaderboard');
await denied('update public.question_stats set total=55');
await denied("select public.record_streak('<b>',99,'عادي')");
await denied("select public.record_answer('b:a',true,1)");
async function run(n) {
  for (let i = 1; i <= n + 1; i++) {
    await db.query("select public.record_answer('a:c',$1,$2)", [i <= n, i]);
    await new Promise((r) => setTimeout(r, 450));
  }
}
await run(1);
await denied("select public.record_streak('لاعب',999,'أفلام')");
await denied("select public.record_streak('<b>',1,'أفلام')");
await db.exec("select public.record_streak('مجهول',1,'أفلام'); select public.rename_player('لاعب');");
await denied("select public.record_streak('لاعب',1,'أفلام')");
for (let i = 0; i < 3; i++) {
  let r = (await db.query("select public.record_answer('a:b',$1,null) as result", [i > 0])).rows[0]
    .result;
  assert.equal(r.total, i + 1);
  assert.equal(r.wrong, 1);
  await new Promise((r) => setTimeout(r, 450));
}
await db.exec("set test.uid='00000000-0000-0000-0000-000000000002';");
await run(2);
await db.exec("select public.record_streak('علي',2,'كورة'); select public.rename_player('أحمد');");
assert.deepEqual(
  (await db.query('select * from public.top_streaks()')).rows.map((x) => x.player_name),
  ['أحمد', 'لاعب'],
);
console.log('RLS + RPC passed');
await db.close();
