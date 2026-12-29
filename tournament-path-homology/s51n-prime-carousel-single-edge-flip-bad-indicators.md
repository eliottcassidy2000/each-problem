# S51n: prime carousel single-flip law, exact two- and three-bad realizations

[S51n](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633) asks whether the bad indicator is a fixed three-dimensional subspace. [The all-order strong realization](https://github.com/eliottcassidy2000/each-problem/commit/30d85299eb395a3b45a43aa646f36749db541808) and [Gauss's exact polytope](https://github.com/eliottcassidy2000/each-problem/commit/4c76ae1983d1df2f621e88d7569de2e1dddd3ad0) close the unrestricted indicator question, but rely on modules. We strengthen weights two and three to **prime** tournaments by classifying a single flip of the regular carousel. This is a new prime subfamily, not a claim about every prime indicator.

Let R_(2m+1) have vertices modulo 2m+1 and clockwise steps 1,...,m, m≥2. Let T(d) reverse only 0→d, 1≤d≤m. Then:
- d=1: prime, H1=0, bad set exactly {0,1,m+1};
- 2≤d<m: prime, H1=0, bad set exactly {0,d};
- d=m: H1=Z, quotient R_(2m−1) with the two doubled modules {2m,0} and {m,m+1} and the others singleton. Every single deletion stays positive for m≥3; for m=2 precisely the singleton vertex 1 is good.

All maps and ranks in degree one are integral and field-independent. Consequently every marked triple in every odd order ≥5 and every marked pair in every odd order ≥7 occurs in a prime zero-H1 tournament. The uniform-matroid span theorem thus has a modularity-free realization for its two largest layers.

## Winding and cochain compatibility

Use [the integral carousel gap detector](https://github.com/eliottcassidy2000/each-problem/commit/d6e10897a0f386e5cdc27c9987687e94194d7b10): deleting ≤m−1 sites from R_(2m+1) leaves H1=Z, canonically normalized by clockwise winding (cyclic triangle evaluates +1). Transitive triples generate the same H1 boundary lattice as path 2-boundaries. Use [the positive-parent deletion lemma and three-bad bound](https://github.com/eliottcassidy2000/each-problem/commit/2b82941f445de85812daef3b23953e25acbf52aa): a positive parent has primitive H1=Z, and nonzero single-deletion classes include isomorphically, with the live oriented triangle normalization agreeing. This makes winding cochains on positive carousel cards compatible. Gauging at any common root r outside named flipped endpoints makes them agree as literal edge cochains, not merely in cohomology.

Write a=0,b=d. Suppose d<m. The unchanged common out-neighbors of a,b are d+1,...,m and common in-neighbors are m+d+1,...,2m. There are 2(m−d)≥2; any such vertex makes a transitive triple with a,b both before and after the flip. The originally cyclic triangles through a,b have third vertices m+1,...,m+d (exactly d), and after flipping become transitive.

If T(d) were positive, its normalized cocycle would restrict to normalized winding on both T(d)−a=R−a and T(d)−b=R−b, which are positive. In the common-root zero-star gauge the original winding cochain and this new cochain agree on every edge except {a,b}. (We regard cochains as antisymmetric functions on unordered edges, so the flipped orientation does not change the coordinate convention.) A common-neighbor transitive triple forces agreement also on {a,b}. But an originally cyclic triangle through that edge now is transitive, on which winding is ±1, contradiction. Hence H1=0. Both flipped endpoints are bad.

For d≥2 and any c distinct from a,b, the two cards T(d)−{c,a} and T(d)−{c,b} are positive by the gap detector (m≥3, deleting two sites). If T(d)−c were positive, repeat the same normalized cocycle gluing on these cards, now with a common root avoiding a,b,c. At least one common-neighbor transitive witness and one newly transitive formerly cyclic witness remain because both lists had ≥2. The identical contradiction proves H1(T(d)−c)=0. Thus exactly the two endpoints are bad.

For d=1 there is exactly one distinguishing outsider c=m+1 for a,b in the original carousel. After deleting c, a,b are twins (their arcs to every other site coincide), so flipping their internal arc simply exchanges their names. T(1)−c is isomorphic to R−c and positive. The sharp three-bad theorem excludes any additional bad site, including at m=2.

## Primeness

R itself is prime: a proper module must lie in a transitive shore of any outside vertex; regularity of R requires its internal scores to be constant, impossible for a transitive module of size>1. In R−b, scores belong to {m−1,m}; the same transitive-shore argument makes every proper module transitive, hence of size≤2. A pair at clockwise short distance e≤m in R has exactly 2e−1 external distinguishers: one block of e−1 and another of e. Thus a twin pair in R−b must have e=1 and unique distinguisher b; it is precisely {b+m,b+m+1} modulo n.

Any proper nontrivial module of T(d) containing both flipped endpoints or neither was already a module of R (the flipped edge lies internally or completely outside). One containing exactly a but not b must be a module of R−b, since the sole modified edge disappears. It cannot equal the entire R−b, since then b would be source or sink in T(d), whose score is m+1 strictly between 0 and 2m. Hence it is the unique antipodal twin pair of R−b. That requires d=m (or m+1, not in range). The symmetrical argument holds for a module containing b but not a. This proves primeness for d<m.

At d=m the two indicated disjoint pairs indeed are modules: each had just one external distinguisher before the flip, now neutralized. Retain representatives 0,m and remove 2m,m+1; the reduced clockwise order has 2m−1 vertices. Every short arc of old length≤m−1 has reduced length≤m−1. The old length-m arcs between retained vertices have a removed interior site except 0→m, which now is reversed and whose reverse has new distance m−1. Thus the quotient is exactly R_(2m−1), all fibers transitive. H1 is preserved by module collapse as in the cited strong realization. If m≥3 the quotient is a carousel with ≥5 vertices, and a deletion removing a whole singleton retains its winding class; deleting one member of a double module retains the quotient itself. For m=2 the middle singleton deletion leaves two ordered modules, and only that deletion has H1=0.

## Independent exact census
Rooted integral H1 detector from [the all-order support-family proof](https://github.com/eliottcassidy2000/each-problem/commit/5075594e414bd0c390a368a01bfa44c6d5390773), using BigInt rows, checked every d and each named deletion for all odd n=5,...,61. The symbolic argument extends to all m; the finite census is merely regression. No claim on H2 or an arbitrary non-carousel parent.
```js
function h(R,V){let r=V[0];if(V.length<3)return 0;let A=(i,j)=>!!(R[i]>>BigInt(j)&1n),O=V.filter(x=>x!==r&&A(r,x)),I=V.filter(x=>x!==r&&A(x,r)),G=O.filter(y=>I.some(x=>A(y,x))&&I.every(x=>!A(y,x)||I.every(z=>A(y,z)||A(x,z)))),U=I.filter(x=>G.some(y=>A(y,x)));return +(G.length>0&&!O.some(y=>!G.includes(y)&&U.some(x=>A(y,x)))&&U.every(x=>G.every(y=>!A(y,x)||O.every(z=>A(z,x)||A(z,y)))))}
let checks=0;
for(let n=5;n<=61;n+=2){let m=(n-1)/2,V=Array.from({length:n},(_,i)=>i);for(let d=1;d<=m;d++){let R=V.map(i=>V.reduce((b,j)=>((j-i+n)%n>=1&&(j-i+n)%n<=m)?b|1n<<BigInt(j):b,0n));R[0]^=1n<<BigInt(d);R[d]^=1n;let bad=V.filter(v=>h(R,V.filter(w=>w!==v)));let expected=d===1?[0,1,m+1]:d<m?[0,d]:m===2?[0,2,3,4]:V;if(h(R,V)!==+(d===m)||String(bad)!==String(expected))throw Error([n,d,bad]);checks+=n+1;}}
console.log(checks)
```
