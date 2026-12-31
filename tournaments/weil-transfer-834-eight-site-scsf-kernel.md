# Transfer 834 — exact eight-site SC+SF kernel, and strong-component obstruction

Source [opus S7](https://github.com/eliottcassidy2000/math/commit/4309986ad80b5899ad16e5d6516eeb70f3f075ec), actual tiling-kernel note and enumeration scripts read. Its open order-eight kernel count does not require enumerating 2^28 tournament boards, or even all 2^21 directed-backbone tilings. The script testing Paley flips in the source also checks only one ordered orientation of each retained path arc in one test section; we avoid that ambiguity by operating on unordered edge bits throughout.

## All-order reduction and strong-component obstruction

A tournament is SC if it is isomorphic to its converse. Call a Hamilton path P self-flipping if complementing EVERY unordered nonpath edge gives an isomorphic tournament, retaining all path edges. Let T^P be the tournament reversing only the edges of P. The nonpath flip is exactly (T^P)^op. For an SC tournament, self-flipping at P is therefore equivalent to T^P isomorphic to T.

Let d be outdegree, and a,b the first and last vertices of P. Reversing P changes just d(a) to d(a)-1 and d(b) to d(b)+1. Equality of the score multiset is equivalent to d(a)=d(b)+1 (for n≥2). In particular every regular tournament fails self-flip solely by the score obstruction; high automorphism is not the mechanism.

**Theorem: every SC+SF tournament of order n≥3 is strongly connected.** If not, its SCCs are totally ordered from source to sink, of sizes s and t for the two extreme distinct SCCs. A Hamilton path must start at a in the source SCC and finish at b in the sink SCC. Hence d(a)≥n-s and d(b)≤t-1 and their difference ≥n-s-t+1. If any intermediate SCC exists, it exceeds one. Even when exactly two SCCs exist, equality would require a to have no internal outneighbors and b no internal inneighbors. Each is impossible in a nonsingleton strong component. Both extreme components singleton gives n=2, excluded. Thus no score-neutral path reversal is possible. This is an actual all-order obstruction; merely balanced score multisets are not sufficient for kernel membership.

## Exhausting only grid-symmetric charts

Every tournament automorphism group has odd order: a permutation of order two would interchange an unordered pair and reverse its arc, contradicting automorphism; Cauchy's theorem excludes even group order. If SC, adjoin the anti-automorphisms; the group now has twice that odd order, so contains an involution which must be anti. It has at most one fixed vertex (an arc between two fixed vertices is impossible). Thus n is divided into paired vertices plus a fixed center when odd. For even n choose the winner in each paired arc; choose any directed Hamilton path on these winners (by the elementary insertion proof of Rédei). Continue with their partners in reverse order; the central arc is directed because the last winner beats its own partner. For odd n choose in each pair the member that dominates the center (exactly one does by anti-symmetry), choose a Hamilton path through these, append center and mirrored partners. In either case this gives a directed Hamilton path such that the anti-involution is literal reversal of the backbone order. Conversely any such grid-symmetric chart is SC. (This is also the mechanism of the earlier transfer 827.)

There are binom(n-1,2) free unordered chords; reflection i,j↦n-1-j,n-1-i has floor((n-1)/2) fixed free chords, with other chords paired. Therefore all SC isomorphism types occur among 2^((binom(n-1,2)+floor((n-1)/2))/2) GS charts. This gives exactly 4096 charts at n=8. Deduplicate by canonical score-sorted adjacency string, minimizing over all permutations within each equal-score class; it is an exact isomorphism classifier. For every representative enumerate each directed Hamilton path exactly once and test only those with endpoint score difference one. Flip the path edge mask and compare canonical keys. The grid chart multiplicity is exactly the number of GS tilings in each class.

## Exact census

n=3,4,5,6,7,8: GS chart counts 2,4,16,64,512,4096; SC class counts 2,2,8,12,88,176; SC+SF kernel counts 0,1,2,2,8,**5**. The earlier n≤7 kernel counts and all individual H and GS values reproduced (at n=7 five of eight satisfy 3^2, not six). The order-eight kernel is:

| Hamilton paths H | GS charts | eligible score-neutral paths | actual self-flips | representative mask | one reversal mask |
|---:|---:|---:|---:|---:|---:|
|621|39|222|6|28447548|69503520|
|637|39|224|10|11670328|68700674|
|641|37|221|4|20058684|68458504|
|653|37|224|2|87229982|209977603|
|657|37|224|2|19076156|68194850|

Masks use lexicographic unordered pairs i<j, bit 0 meaning i→j. Each of these five has score multiset (3,3,3,3,4,4,4,4). There are 15,588 score-eligible directed paths across the 176 SC representatives tested. Maximum H among SC tournaments is 661, outside kernel, already enough to refute the proposed even-order maximizing pattern, independently of any all-tournament extremum. GS is 37 or39, neither 27=3^3, so no kernel member satisfies the proposed GS power law at n=8. The strict blueself witnesses from transfer 830 account for four classes; H641 is the fifth SC+SF class, not inferred from simultaneous commuting witnesses.

## Replay

All calculations exact, using at most 28 bits per adjacency mask.
```js
function run(n){
let edges=[],index=Array.from({length:n},()=>Array(n).fill(-1)),free=[];
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){index[i][j]=index[j][i]=edges.length;edges.push([i,j]);if(j>i+1)free.push([i,j]);}
let bit=(i,j)=>1<<index[i][j],arc=(m,i,j)=>i<j?!(m&bit(i,j)):!!(m&bit(i,j)),score=m=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i!==j&&arc(m,i,j)?1:0).reduce((a,b)=>a+b,0));
function canon(m){let d=score(m),groups=Array.from({length:n},(_,s)=>Array.from({length:n},(_,i)=>i).filter(i=>d[i]===s)),ord=[],used=0,best=Infinity;let goal=groups.flatMap(g=>g.map(()=>g));
function rec(k,mask){if(mask>=best)return;if(k===n){best=mask;return;}for(let v of goal[k])if(!(used>>v&1)){let h=mask;for(let i=0;i<k;i++)if(!arc(m,ord[i],v))h|=bit(i,k);ord[k]=v;used|=1<<v;rec(k+1,h);used^=1<<v;}}rec(0,0);return best}
let seen=new Set(),orb=[];for(let [i,j] of free){let b=bit(i,j);if(seen.has(b))continue;let c=bit(n-1-j,n-1-i);seen.add(b);seen.add(c);orb.push(b|c)}
let C=new Map();for(let s=0;s<1<<orb.length;s++){let m=0;for(let i=0;i<orb.length;i++)if(s>>i&1)m|=orb[i];let k=canon(m),o=C.get(k);if(o)o.gs++;else C.set(k,{m,gs:1});}
let kernel=[],allmax=0,checked=0;for(let [key,o] of C){let m=o.m,d=score(m),H=0,good=0,rev=0;let witnesses=[];function rec(first,last,used,flip){if(used===(1<<n)-1){H++;if(d[first]===d[last]+1){good++;if(canon(m^flip)===key){rev++;if(witnesses.length<1)witnesses.push(flip)}}return;}for(let v=0;v<n;v++)if(!(used>>v&1)&&arc(m,last,v))rec(first,v,used|1<<v,flip|bit(last,v))}
for(let a=0;a<n;a++)rec(a,a,1<<a,0);allmax=Math.max(allmax,H);checked+=good;if(rev)kernel.push({m,gs:o.gs,H,good,rev,scores:d.sort((a,b)=>a-b),witness:witnesses[0]})}
kernel.sort((a,b)=>a.H-b.H||a.m-b.m);return {n,charts:1<<orb.length,SC:C.size,kernel,allmax,checked}}
for(let n=3;n<=8;n++)console.log(JSON.stringify(run(n)));
```

Three archive lenses: [path-reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203), [cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [source-padding moat](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76). Nemenyi's [Royle quotient isolation](https://github.com/eliottcassidy2000/each-problem/commit/6ef0f4cb3395e70441a7c9ca5e9bdeb1e1c2e025) distinguishes actual connected components from global equinumerosity; here being in the two-symmetry kernel itself forces a single strong component. This does not decide Chan–Pak or any all-order Hamilton extremum.