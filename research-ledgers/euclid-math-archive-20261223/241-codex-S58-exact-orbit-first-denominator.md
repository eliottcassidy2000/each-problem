# Pass 241 — July 17 Codex S58: first-denominator distribution on the translated obstruction orbit

Pinned source: 7aa86d85a019c1b5744e217af7c38e608234b470, `04-computation/lean/TournamentH7/TournamentH7/LRCQ25Obstruction.lean`. Archived row A=(43,55,61,70,73,79,83,99,103,104,109,113,156), L=26771144400. Every A+kL is primitive, covering, and has no inclusive-band denominator through 25. The source verifies q=27 on k=0 only.

**Exact extension.** The minimum reduced rational denominator witnessing LRC(14) on the full k≥0 orbit is one of 27,29,31,32. Its distribution over each period 2697=3·29·31 is respectively 1798,527,204,168 cases; the sharp minimum-denominator upper envelope is 32, first attained at k=44. In particular density 56/899 of this archive family witnesses an obstruction through 31 (not zero-free through 31, and not a counterexample to LRC).

Proof: q=26,28,30 divide L and have no reduced witness on the base. For q=27, k modulo 3 gives live p sets {2,8,19,25}, {1,11,16,26}, empty. At q=29, no live p precisely for k mod29 in B29={7,9,10,12,13,15,16,20,21,22,24,25}. At q=31, likewise B31={1,2,3,6,8,9,11,13,16,21,22,25,26,28}. For q=32 the period is 2: even k admits {1,13,19,31}, odd k {15,17}. All statements checked by exhaustive residue/primitive multiplier enumeration below. The least-denominator computation may omit nonprimitive p since the same rational point then has a smaller denominator. CRT gives exactly the four counts 2·29·31, 17·31,12·17,12·14 with the second through fourth conditioned on k≡2 mod3. (Counts 1798,527,204,168.) The first positive k satisfying all three blockers is 44, directly verified by enumeration from 0. All earlier orbit properties are retained by the source's congruence and Bezout proofs.

```js
const A=[43,55,61,70,73,79,83,99,103,104,109,113,156],L=26771144400;
const g=(a,b)=>b?g(b,a%b):a;
let checks=0;
function live(q,k){
 let r=A.map(a=>(a+(L%q)*k)%q), ps=[];
 for(let p=1;p<q;p++)if(g(p,q)===1){
  checks++;
  if(r.every(a=>{let h=a*p%q; return 14*h>=q&&14*h<=13*q}))ps.push(p)
 }return ps;
}
let bank={};for(let q=2;q<=32;q++){
 bank[q]=Array.from({length:q/g(q,L)},(_,k)=>live(q,k));
 if([26,28,30].includes(q)||q<=25)if(bank[q].some(x=>x.length))throw Error(q);
}
let counts={},first32;
for(let k=0;k<2697;k++){
 let q=[27,29,31,32].find(q=>bank[q][k%bank[q].length].length);
 if(!q)throw Error(k);
 counts[q]=(counts[q]||0)+1;if(q===32&&first32===undefined)first32=k;
}
console.log(checks,counts,first32); // 2059 {27:1798,29:527,31:204,32:168} 44
```

The separate 32-multiplier identity has period 2, while first-denominator distribution has period 2697: the least denominator does not preserve the particular realizing multiplier. This is a literal CRT phase register, complementary to the common-selector CRT mixture from b4682515d195b4ebb65c0fb5eb159ce0c40126d3. No uniform denominator bound, no general strict loneliness, no new Lean compilation claimed.
