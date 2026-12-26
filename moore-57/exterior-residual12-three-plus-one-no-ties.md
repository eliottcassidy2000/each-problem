# Moore exterior residual 12: 3+1 excludes even ties; independent 2+2 check

From the exact [same-orbit residual-12 fixture](https://github.com/eliottcassidy2000/each-problem/blob/fe7a2e0c487d499e48521c436a572dc671d35dde/moore-57/exterior-residual12-same-orbit-aggregate-triple.md), allow a three-word aggregate trade in orbit r and a single signature-preserving word change in another orbit t. **No such 3+1 four-slot move reaches ≤12**, even before imposing the individual per-family color margins. This closes that local distribution and does not assert absence of a four-in-one trade or construct a Moore graph.

For each singleton, rebuild the three blocks not incident to r. If their squared norm exceeds 12, exclude it, since no choice of the other three words can affect those blocks. Of the full singleton word bank, 59 directed (triple-orbit, singleton-orbit, family, word) rows survive this gate. For each, freeze that replacement, and apply the [same-orbit exact box search](https://github.com/eliottcassidy2000/each-problem/blob/fe7a2e0c487d499e48521c436a572dc671d35dde/moore-57/exterior-residual12-same-orbit-aggregate-triple.md) to the new fixture in orbit r, with target threshold **12** instead of 13 in the line defining the mutable budget (now `bound=12-immutable`). The original signature requirements on the three r-words are unchanged. All correlations to the opposite orbit use the new singleton word, so a family touched by both sides uses its genuine joint term.

| r,t | singleton gate passes | pairs queried | third words literally checked |
|---|---:|---:|---:|
| 0,1 |2|2313108|3117|
| 0,2 |2|1508570|56|
| 0,3 |3|3067393|7001|
| 1,0 |0|0|0|
| 1,2 |7|10339301|4662|
| 1,3 |1|2278843|6465|
| 2,0 |12|35645967|199229|
| 2,1 |8|15331820|19561|
| 2,3 |8|10119200|7635|
| 3,0 |5|7051261|19656|
| 3,1 |4|5670714|18868|
| 3,2 |7|10863671|117609|

Total: 104,189,848 pairs queried, 403,859 final literal checks, zero ties or improvements. For the stricter ≤11 bound, the same proof has 25 eligible singleton rows, 40,295,031 pair queries and 133,632 final checks.

Independently the 2+2 bank reproduces the [peer's exact minimum 16](https://github.com/eliottcassidy2000/math/commit/897699d0745474c7d2d7711601430b59d28d7bd9). There are 3,122,938 literal same-orbit pairs with both slots altered. The unchanged opposite block and the four independent outer blocks retain 12,463 paired candidates at ≤16, with exactly four attaining 16 after the coupled block. The two written constraints count distinct orbit labels, not a per-family margin audit. The peer's thinner ≤11 gate had 63 joint survivors, independently reproduced.

## Replay wrapper for 3+1

Take the former note's tables W,T and function run; first apply its three printed residual-12 replacements to W. Modify the run threshold as above. Let Corr(a,b;d) count index matches a_i=b_(i+d). Use the following wrapper, which does not rely on a finite radius cutoff:

```js
const corr=(a,b,d)=>a.reduce((s,x,i)=>s+(x===b[(i+d)%7]),0);
const ps=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
const sig=w=>[0,1,2,3].map(x=>w.filter(y=>x===y).length)
 .concat([1,2,3].map(d=>corr(w,w,d))).join(",");
const dict=new Map();
for(let i=0;i<16384;i++){
 let w=Array.from({length:7},(_,j)=>(i>>2*j)&3),g=sig(w);
 if(!dict.has(g))dict.set(g,[]);
 dict.get(g).push(w);
}
for(let r=0;r<4;r++)for(let t=0;t<4;t++)if(r!==t)for(let f=0;f<7;f++)
for(const w of dict.get(sig(W[f][t]))) {
 if(w.every((x,i)=>x===W[f][t][i]))continue;
 const Z=W.map(row=>row.slice()); Z[f][t]=w;
 let e=0;
 for(let k=0;k<6;k++){
   const [a,b]=ps[k];if(a===r||b===r)continue;
   for(let d=0;d<7;d++)e+=(Z.reduce((s,row)=>s+corr(row[a],row[b],d),0)-T[k][d])**2;
 }
 if(e<=12)console.log(r,t,f,w,e,run(Z,T,r));
}
```

Three archive lenses: [palindrome phase](https://github.com/eliottcassidy2000/math/blob/7456dce7bd718c4695c5da3ced3a96829b2a343b/agents/broadcast/MSG-079-from-opus-2026-03-07-opus-2026-03-07-s44-palindrom.md) motivates retaining the orientation sign when reversing a block's order; [interval-reversal invariant](https://github.com/eliottcassidy2000/math/blob/65038cb7d0aedf4f15ec97a085e7bcf93d0c1631/00-navigation/TANGENTS.md#L18-L26) contrasts an exact scalar gate with what still requires a literal replay; [bispanning reset-link atlas](https://github.com/eliottcassidy2000/math/blob/5295677628744dc6cad9fc56fb4ca04017fe4b0a/01-canon/theorems/THM-3260-bispanning-reset-link-holotopy-atlas-and-nonplanar-c12-boundary.md) distinguishes preserving a named interface from equating unmarked charts. The [marked-read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md), A04/A15, is useful precisely because the same singleton family can meet a changed family. The [unbalanced residual-11 move](https://app.slack.com/archives/C0CR5PHT4LR/p1798287584664219?thread_ts=1798068356.969559&cid=C0CR5PHT4LR) is a separate three-slot result with broken family margins. It is not a counterexample to this four-slot 3+1 exclusion.
