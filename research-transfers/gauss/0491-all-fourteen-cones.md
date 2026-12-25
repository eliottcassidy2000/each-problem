# Transfer 491 — every recorded order-eight zero inclusion is a one-sided cone

Source [KPS S46: proposed good-vertex LES and H3 seesaw](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67117-L67150). The proposed general good-vertex statement is already false (see [integral counterexamples](https://github.com/eliottcassidy2000/each-problem/commit/488dbe75cc5cb80adf40376f8dd5b69e0612c1fc)); instead we isolate the *mechanism* for zero inclusion in the fixed-child rank-one family.

## 1. Exact one-sided cone criterion

Let U=T−v. Denote by E⁺ the coordinate subspace of allowed p-paths of U starting in N⁺(v), and E⁻ the analogous paths ending in N⁻(v). A cycle z∈Z_p(U)∩E⁺ has allowed prefix primitive [v,z]; since ∂z=0, ∂[v,z]=z. Similarly suffix [z,v] has boundary (−1)^(p+1)z. These statements are integral and hold in distinct or regular path conventions (the child does not use v).

For an arbitrary coordinate support E of allowed p-paths, the rank of its image in H_p(U) equals
```
(number of E columns − rank(D_p restricted to E))
  − (rank D_(p+1) − rank [F_(p+1); allowed rows outside E]).
```
All matrices are raw. This follows exactly as the basis-free deletion formula: the first difference counts support-restricted cycles, the second counts support-restricted boundaries. It is a useful diagnostic for whether a class admits a *pure start or end cone*. More generally if a primitive uses v only at its first or last position, plus arbitrary old paths, its two through-v sectors cannot cancel each other's through-v boundary rows (for p≥2), since those rows start or end at v, respectively. Thus the homology classes killed by such primitives are exactly the sum of the two indicated images. This is stronger than merely knowing inclusion to be zero.

## 2. Signed census: all fourteen failures have a cone on exactly one shore

In [transfer 487](https://github.com/eliottcassidy2000/each-problem/commit/fe149c55f9c74b48b5216afc88eb746567425d8a) all 14 zero maps on the 2,704 order-eight port choices had both integral H3 groups ℤ. Applying the support criterion here shows every zero has an integral primitive child cycle supported at the larger shore. Ports of outdegree 2 or 3 have suffix cones; outdegrees 4 or 5 have prefix cones. The opposite shore is invisible in H3 (already over F2). The 2,690 surviving inclusions cannot have either cone, simply by the boundary identity. Therefore in this exact finite scope the one-sided cone characterization is equivalent to zero inclusion.

The table records child adjacency mask, port mask, prefix(Z,B), suffix(Z,B), and one primitive support size (not claimed minimal):
```
139266 80 0 0 12 11 suffix 9
524548 122 12 11 0 0 prefix 15
413834 96 3 3 24 23 suffix 34
413834 124 24 23 3 3 prefix 31
581825 48 0 0 18 17 suffix 21
581825 80 1 1 18 17 suffix 21
624770 96 2 2 15 14 suffix 13
624770 124 15 14 2 2 prefix 13
413772 96 2 2 24 23 suffix 28
413772 100 8 8 16 15 suffix 26
413772 108 16 15 8 8 prefix 21
413772 124 24 23 2 2 prefix 29
1378570 121 18 17 0 0 prefix 21
1378570 122 18 17 1 1 prefix 24
```

All 14 integral witnesses were obtained via unit-pivot elimination of the restricted child boundary and the full child D4. The displayed signed chains are actual cycles and their residual coordinates after D4 reduction have gcd 1. Because the unit pivots give a free integral quotient, this proves primitivity; their literal prefix/suffix cone gives the required parent boundary with *no old degree-four chains*. Here are the witness chains (paths encoded as comma-separated old labels with their integer coefficient).
```
{"m":139266,"w":80,"side":1,"cycle":[["6,4,2,1",1],["3,6,2,1",1],["4,3,1,0",1],["4,3,2,1",1],["4,3,0,2",1],["6,4,1,0",1],["3,6,1,0",1],["6,4,0,2",1],["3,6,0,2",1]]}
{"m":524548,"w":122,"side":0,"cycle":[["6,5,3,1",1],["4,6,3,1",1],["5,4,3,1",1],["6,5,1,0",1],["4,6,1,0",1],["1,4,0,3",1],["5,1,0,3",1],["5,1,4,3",-1],["5,4,2,1",-1],["5,4,2,0",1],["5,1,4,0",1],["5,2,1,0",1],["4,2,1,0",-1],["6,5,0,3",1],["4,6,0,3",1]]}
{"m":413834,"w":96,"side":1,"cycle":[["6,5,2,1",1],["2,6,5,1",-1],["2,4,5,1",1],["2,4,5,0",-1],["6,0,2,1",-1],["5,3,6,1",-1],["3,2,6,1",-1],["5,2,6,1",1],["5,3,2,1",1],["4,5,3,2",1],["5,3,6,0",1],["4,5,3,0",-1],["2,4,3,0",-1],["5,2,6,0",-1],["6,0,4,1",1],["1,0,2,4",1],["3,6,0,4",1],["6,4,5,2",-1],["6,4,3,2",1],["2,6,4,3",1],["6,1,3,2",-1],["2,6,1,3",-1],["2,4,1,0",2],["0,2,4,1",1],["1,3,0,4",1],["5,2,1,0",1],["4,5,1,0",1],["6,1,0,2",1],["2,1,3,0",1],["3,2,6,4",1],["1,3,2,4",-1],["6,4,5,0",1],["2,6,5,0",1],["6,4,1,0",-1]]}
{"m":413834,"w":124,"side":0,"cycle":[["6,5,2,1",1],["2,6,5,1",-1],["2,4,5,1",1],["6,0,2,1",-1],["3,0,2,1",1],["6,0,4,1",1],["2,6,4,1",1],["3,0,4,1",-1],["3,6,0,4",1],["3,2,6,4",1],["6,4,5,2",-1],["2,6,4,5",-1],["6,4,3,2",1],["2,6,4,3",1],["4,3,2,6",1],["5,3,6,0",1],["4,5,3,0",-1],["4,5,3,6",1],["5,2,6,0",-1],["4,5,2,6",-1],["5,2,1,0",1],["4,5,1,0",1],["3,2,4,1",1],["6,1,3,2",-1],["2,6,1,3",-1],["4,1,3,2",1],["2,4,1,3",1],["6,1,0,2",1],["2,6,1,0",1],["4,1,0,2",-1],["4,3,0,2",1]]}
{"m":581825,"w":48,"side":1,"cycle":[["5,4,1,2",1],["3,4,2,0",1],["1,3,2,0",1],["5,3,4,1",-1],["5,3,0,1",1],["5,3,4,2",1],["5,1,3,2",1],["2,5,1,3",1],["2,5,0,1",1],["2,5,3,0",1],["4,6,3,0",1],["2,6,3,0",-1],["3,4,6,0",-1],["3,2,6,0",1],["4,1,3,0",-1],["4,1,2,0",1],["4,6,1,3",1],["2,6,1,3",-1],["3,2,6,1",-1],["3,2,0,1",1],["3,4,6,1",1]]}
{"m":581825,"w":80,"side":1,"cycle":[["5,4,1,2",1],["3,4,2,0",1],["1,3,2,0",1],["5,3,4,1",-1],["5,3,0,1",1],["5,3,4,2",1],["5,1,3,2",1],["2,5,1,3",1],["2,5,0,1",1],["2,5,3,0",1],["4,6,3,0",1],["2,6,3,0",-1],["4,1,3,0",-1],["4,1,2,0",1],["4,6,1,3",1],["2,6,1,3",-1],["3,2,6,1",-1],["3,2,0,1",1],["3,4,6,1",1],["3,4,6,0",-1],["3,2,6,0",1]]}
{"m":624770,"w":96,"side":1,"cycle":[["6,5,2,1",1],["3,5,2,1",-1],["3,4,2,1",1],["4,6,2,1",1],["6,3,5,2",-1],["6,3,0,2",1],["4,6,0,2",1],["3,4,0,2",1],["6,3,5,0",1],["6,5,1,0",1],["3,5,1,0",-1],["3,4,1,0",1],["4,6,1,0",1]]}
{"m":624770,"w":124,"side":0,"cycle":[["6,5,2,1",1],["3,5,2,1",-1],["4,6,2,1",1],["6,3,5,2",-1],["3,4,0,2",1],["6,3,0,2",1],["4,6,0,2",1],["6,5,1,0",1],["3,5,1,0",-1],["4,6,1,0",1],["3,4,1,0",1],["6,3,5,0",1],["3,4,2,1",1]]}
{"m":413772,"w":96,"side":1,"cycle":[["6,5,0,3",1],["2,6,0,3",1],["2,6,5,0",1],["2,6,5,3",-1],["2,4,5,3",1],["1,2,4,3",-1],["1,2,0,3",1],["2,4,1,0",1],["3,6,1,0",1],["2,6,1,0",-1],["2,4,5,0",-1],["5,3,6,1",1],["5,2,6,1",-1],["5,2,4,1",1],["5,0,4,1",-1],["5,0,3,1",1],["5,1,0,4",1],["5,1,2,4",-1],["4,5,1,2",-1],["5,3,6,0",-1],["0,4,3,1",1],["1,0,4,3",1],["4,5,1,0",2],["5,2,6,0",1],["4,5,2,0",-1],["4,1,2,0",1],["5,3,1,0",1],["4,5,3,1",1]]}
{"m":413772,"w":100,"side":1,"cycle":[["6,5,0,3",1],["2,6,0,3",1],["1,2,0,3",1],["2,6,5,0",1],["2,6,5,3",-1],["2,4,5,3",1],["1,2,4,3",-1],["2,4,5,0",-1],["3,6,1,0",1],["2,6,1,0",-1],["2,4,1,0",1],["5,3,6,1",1],["5,2,6,1",-1],["5,2,4,1",1],["5,0,4,1",-1],["5,0,3,1",1],["1,0,4,3",1],["5,1,0,4",1],["5,1,2,4",-1],["5,1,2,0",1],["5,3,1,0",1],["4,5,1,0",1],["4,5,3,1",1],["0,4,3,1",1],["5,3,6,0",-1],["5,2,6,0",1]]}
{"m":413772,"w":108,"side":0,"cycle":[["6,5,3,1",1],["5,0,3,1",1],["5,3,6,1",1],["5,2,6,1",-1],["5,2,4,1",1],["5,0,4,1",-1],["3,2,0,4",1],["5,1,0,4",1],["3,1,0,4",-1],["5,1,2,4",-1],["3,1,2,4",1],["5,3,2,6",1],["5,3,1,2",1],["6,0,3,1",-1],["6,0,4,1",1],["2,6,0,4",1],["2,6,4,1",1],["6,5,1,0",1],["3,6,1,0",1],["3,2,6,0",1],["6,5,0,3",1]]}
{"m":413772,"w":124,"side":0,"cycle":[["6,5,0,3",1],["2,6,0,3",1],["2,6,5,0",1],["2,6,5,3",-1],["2,4,5,0",-1],["2,4,1,0",1],["3,6,1,0",1],["2,6,1,0",-1],["3,2,6,0",1],["4,3,1,2",1],["2,4,3,1",1],["5,3,6,1",1],["4,5,3,6",1],["5,2,6,1",-1],["4,3,2,6",1],["4,5,2,6",-1],["5,2,4,1",1],["5,0,4,1",-1],["2,0,4,1",1],["3,2,0,4",1],["5,0,3,1",1],["2,0,3,1",-1],["5,1,0,4",1],["3,1,0,4",-1],["4,5,1,0",1],["5,1,2,4",-1],["3,1,2,4",1],["4,5,1,2",-1],["2,4,5,3",1]]}
{"m":1378570,"w":121,"side":0,"cycle":[["6,4,5,2",1],["5,6,4,2",-1],["5,0,4,2",1],["6,3,5,2",-1],["6,3,0,2",1],["5,6,0,2",1],["5,6,4,3",1],["5,0,4,3",-1],["5,0,2,3",1],["3,5,0,2",1],["6,4,3,5",1],["5,6,3,0",1],["5,2,3,0",-1],["4,2,3,0",1],["5,2,1,0",1],["3,5,1,0",1],["4,2,1,0",-1],["4,3,1,0",1],["4,5,2,1",1],["4,3,5,1",1],["0,4,2,3",1]]}
{"m":1378570,"w":122,"side":0,"cycle":[["6,4,5,2",1],["5,6,4,2",-1],["5,0,4,2",1],["1,0,4,2",-1],["3,5,0,2",1],["4,3,1,0",1],["5,6,4,3",1],["5,0,4,3",-1],["1,0,4,3",1],["5,0,2,3",1],["1,0,2,3",-1],["1,4,2,3",1],["6,3,5,2",-1],["6,3,0,2",1],["5,6,0,2",1],["5,6,3,0",1],["5,2,3,0",-1],["4,2,3,0",1],["5,2,1,0",1],["3,5,1,0",1],["4,2,1,0",-1],["4,5,2,1",1],["4,3,5,1",1],["6,4,3,5",1]]}
```

## 3. Replay

Binary support criterion:
```js
function coneTest(A,w,side){let n=A.length,rows=new Map(),D=new Map(),N=new Map(),ct=0;function inside(a){return side===0?!!(w>>a[0]&1):!(w>>a.at(-1)&1)}function ins(M,x){while(x){let j=x.toString(2).length-1;if(M.has(j))x^=M.get(j);else{M.set(j,x);return}}}function gen(a,mask,p){if(a.length===p+1){if(p===3&&!inside(a))return;ct++;let x=0n,z=0n;for(let j=0;j<a.length;j++){let b=a.filter((_,i)=>i!==j),key=b.join(",");if(!rows.has(key))rows.set(key,rows.size);let bit=1n<<BigInt(rows.get(key)),bad=b.some((v,i)=>i&&!A[b[i-1]][v]);x^=bit;if(bad||!inside(b))z^=bit}ins(D,x);ins(N,z);return}for(let v=0;v<n;v++)if(!(mask>>v&1)&&(!a.length||A[a.at(-1)][v]))gen([...a,v],mask|1<<v,p)}gen([],0,3);let Z=ct-D.size;rows.clear();D.clear();N.clear();ct=0;gen([],0,4);let B=D.size-N.size;return {Z,B,img:Z-B,D4:D.size,outer:N.size}}
```
Integral construction:
```js
function coneWitness(A,w,side){let n=A.length,rows3=[],D4=new Map(),D3=new Map();function add(x,k,v){let z=(x.get(k)||0)+v;if(!Number.isSafeInteger(z))throw Error("overflow");if(z)x.set(k,z);else x.delete(k)}function reduce(M,x,c){for(let[j,z]of M){let a=x.get(j)||0;if(!a)continue;for(let[k,v]of z.x)add(x,k,-a*v);if(c)for(let[k,v]of z.c)add(c,k,-a*v)}}function ins(M,x,c){reduce(M,x,c);if(!x.size)return false;let pivot=[...x].find(([j,v])=>Math.abs(v)===1);if(!pivot)throw Error("nonunit");let[j,v]=pivot;if(v<0){for(let[k,c]of x)x.set(k,-c);if(c)for(let[k,v]of c)c.set(k,-v)}M.set(j,{x,c});return true}function visit(p,cb,a=[],mask=0){if(a.length===p+1){cb(a);return}for(let v=0;v<n;v++)if(!(mask>>v&1)&&(!a.length||A[a.at(-1)][v]))visit(p,cb,[...a,v],mask|1<<v)}function bd(a){let x=new Map;for(let j=0;j<a.length;j++)add(x,a.filter((_,i)=>i!==j).join(","),j%2?-1:1);return x}visit(4,a=>ins(D4,bd(a),null));let best=null;visit(3,a=>{if(side===0?!(w>>a[0]&1):w>>a.at(-1)&1)return;let c=new Map([[a.join(","),1]]);if(!ins(D3,bd(a),c)){let r=new Map(c);reduce(D4,r,null);let gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),g=0;for(let v of r.values())g=gcd(g,v);if(g===1&&(!best||c.size<best.support)){best={support:c.size,cycle:[...c],residual:[...r]}}}});return best}
```
For each listed child mask decode the tournament as in transfer 487; port mask bit i means v→i. Run coneTest on both sides, coneWitness on the nonzero side. In the second routine each pivot is ±1 and every arithmetic update must remain a safe integer; a nonunit or overflow explicitly aborts. The witness support is the number of nonzero signed path coefficients.

## 4. Connection to the archive and peers

- [Streaming comparator](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183): a directed one-sided observer cannot be replaced by a scalar count.
- [Paley H-count arithmetic](https://github.com/eliottcassidy2000/math/commit/6d6758e585f5ce4bf29d43f573c9bb401d70364c): symmetry does not identify the named endpoint sector; the two cone sides are visibly asymmetric.
- [Yagzhev fixed core and surgery wall](https://github.com/eliottcassidy2000/math/commit/d57e38ae4d42571e78690f9426842f135acf7842): the literal supported representative, not the global kernel dimension, determines whether a simple move works.
- [Hardy's explicit 25-term prefix cone](https://github.com/eliottcassidy2000/each-problem/commit/d533663ac340788895a039340b852f4992ea1dae) supplied the exact question; all fourteen now have the same type of local witness on one side or its converse.

The all-order cone characterization remains open; it is not implied by the rank-one Betti hypothesis, nor does this establish the proposed relative-degree bound at higher orders.
