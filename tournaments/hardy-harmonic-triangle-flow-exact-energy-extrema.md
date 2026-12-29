# The primitive harmonic tournament current is the surviving triangle-incidence flow

Hardy transfer 591, [S72b](https://github.com/eliottcassidy2000/math/commit/655eb710d8869e07aa8cb89aaf8c775b0ecc67c7). The archive observed harmonic vectors spanning all vertices and compared Walsh degree-two values with H1, but did not derive a harmonic vector formula. Credit the prior [Cauchy rooted Ferrers theorem](https://github.com/eliottcassidy2000/math/blob/cd83acf483b0e4a5a9ece8826f97a231713331b7/research/cauchy-crypto006-rooted-ferrers-tournament-homology.md) and the Kaczynski/Ramanujan grounded triangle presentation for the integral H1 classification. This is a new metric and integral-lattice refinement, not a new claim of priority for H1<=1. Earlier transfer [590](https://github.com/eliottcassidy2000/each-problem/commit/cdbde5297d659012607ab883e55c00d75a543bd5) proves flag and GLMY path H1 agree integrally.

## Canonical harmonic vector

In a tournament T on n>=3 vertices, put the usual Euclidean inner product on the oriented arc basis (one actual directed arc per pair). Consider cycles orthogonal to all transitive triangle boundaries: these are harmonic for the first Hodge Laplacian of the flag chain complex, equivalently of path homology because the images of ∂2 agree. The tetrahedral presentation makes H1 free on components of the cyclic-triangle edge-overlap graph with no grounded triangle (a cyclic triple with a uniform exterior vertex). By Cauchy's theorem there is at most one such component C. If H1=0 the harmonic space is zero; otherwise C is nonempty.

For each actual arc e define q_e as the number of triangles of C containing e. The exact harmonic representative h of the primitive integral cohomology class (circulation +1 on triangles in C, zero on all other triangles) is

    h_e=q_e/n.

In particular every harmonic coordinate is nonnegative in the actual arc orientation. The support is exactly the union of edges of C, not merely an inferred positive support. Every vertex is used: for a fixed triangle of C, any outside vertex sees it nonuniformly (else it would ground that triangle), therefore creates some cyclic triangle with one of its edges. This forces that vertex into C.

### Proof

Choose ANY root r, and set O={i:r→i}, I={j:j→r}. The rooted cochain f gives value 1 on i→j exactly when r→i→j→r belongs to C, zero on other directed edges. This is the integral primitive cocycle given by the grounded/rooted Ferrers theorem: evaluation on triangles away from r follows from the tetrahedral relation, and on triangles containing r holds by construction. Denote the vertex-edge incidence boundary ∂1 by B (edge i→j has column e_j−e_i). Let d=Bf. In O we have d_i=−deg_{C(r)}(i), in I d_i=+deg_{C(r)}(i), at root d_r=0. The complete graph has BB^T=nI−J, so orthogonal projection off gradients is

    h=f−B^T d/n.

This vector annihilates transitive triangle boundaries, has B h=0, and evaluates +1 on C. It is root-independent by unique harmonic representative. To read any edge e=i→j, choose r=i. Its f-coordinate is zero and d_j=−q_e, hence h_e=q_e/n. This proves the formula.

Consequences (all exact):
* q is an integral nonnegative circulation; its sum on a transitive triangle a→b→c with a→c is q_ab+q_bc−q_ac=0. Its directed cyclic sum is n on C, zero on any killed triangle.
* With c=|C|, q=sum_(D∈C) ∂D and ||h||²=<h,q>/n=c/n. Thus sum_e q_e²=n c, an integer identity retaining the actual named cycle component.
* At every root, write b_r=#C triangles through r and a_v their incidence degree at each other vertex. The Hodge energy is also b_r−sum_v a_v²/n. Hence n b_r−sum_v a_v²=c independently of the choice of root.
* The primitive integral harmonic flow is q/g, where g=gcd_e q_e. Its evaluation on a primitive homology generator is n/g (g divides n by the triangle circulation law). For each root the same g equals gcd(n, all a_v), since the root arcs give those a_v and all other q coordinates are n f_e−(d_j−d_i). Thus the natural integral harmonic lattice embeds into H^1 as an index n/g sublattice. No denominators other than the exact marked degree gcd remain.
* The tournament's physical unit arc flow u_e=1 has orthogonal harmonic projection **3h**: <u,h>=sum_e q_e/n=3c/n=3||h||². Its harmonic energy is 9c/n, distinct from the total triangle-count curl energy on the fully filled complete complex. In the flag Hodge decomposition, the remaining coexact energy is the total cycle energy minus 9c/n. The ordinary degree-two Walsh score read cannot see which triangles survive.

## Sharp energy endpoints, including equality classes

Let M(n)=(n³−n)/24 for odd n and (n³−4n)/24 for even n (the maximum cyclic-triple count of a tournament). For every H1-positive tournament

    (n−2)/n <= ||h||² <= M(n)/n.

The lower bound is sharp. Take one triangle in C; each of the n−3 outside vertices creates at least one further cyclic triangle sharing one of its edges. They are distinct, giving c>=n−2. Equality forces every outside vertex to belong to exactly one such triangle, because all C triangles are now the initial triangle and one per outside vertex. If n>=4, choose an outside vertex r and its sole triangle r,a,b. Every other vertex must create a triangle sharing an edge of this triple, but no more can involve r. Thus all vertices outside {a,b} make a directed triangle with a,b. The full tournament is precisely a cyclic 3-block composition with two singleton blocks and an arbitrary tournament on the remaining n−2 vertices (uniform exterior directions). Conversely this construction has C exactly the n−2 triangles through the singleton arc; all internal triangles in the large block are grounded. For n>=4 the singleton pair is unique (it is the only edge with q_e=n−2; all other active edges q=1), giving exactly n(n−1)2^binom(n−2,2) labelled minimizers. For n=3 both cyclic boards attain equality.

The upper bound follows from c<=total cyclic triples<=M(n) by convexity of binom(outdegree,2). Equality requires all cyclic triangles to be in C and nearly regular scores. All triangles are ungrounded precisely when every out- and in-neighborhood is transitive (locally transitive tournament); the one-component theorem then gives H1=Z whenever a cyclic triple exists. Thus the maximizers are exactly the locally transitive nearly regular tournaments, with exact counts:
* n=2m+1: (n−1)!.
* n=2m: 2^m(n−1)!.

Here is a direct count without a round-tournament enumeration theorem. Fix r; its two shores are transitive, so they have unique linear orders A_1,...,A_a and B_1,...,B_b (forward arcs), a+b=n−1. The cross-neighborhood of each A_i in B is an initial segment, and these segment lengths l_i are nondecreasing in i: a failure of either assertion would exhibit a uniform exterior ground for a cyclic root triangle. For odd n a=b=m, regularity forces l_i=i, giving one chart per choice of ordered shores, (n−1)! total. For even n and a=m−1,b=m, the nearly regular score condition forces l_i=i or i+1, independently. Either choice is automatically monotone. Each B_j's outdegree is m or m−1, since the column degree is m−j plus the possible row j−1. The cyclic order r,A_1,...,A_a,B_1,...,B_b gives each vertex a consecutive outgoing segment of length m or m−1; all arcs of circular distance <=m−1 are forward (reverse would require outdegree>=m+1), so both neighborhoods are internally transitive. Thus these 2^(m−1) choices are sufficient. Reverse all arcs for the other root outdegree a=m, yielding the extra factor two. For odd n the same cyclic order with all lengths m verifies sufficiency (the ordinary carousel). n=4 includes all 24 strong tournaments, simultaneously both energy extrema.

## Verification

Exhaustive n=3..6, 33,864 labelled boards, 5,130 with nonzero C; check all directed transitive and cyclic triple equations and every-root energy law (190,460 combined checks), plus squared-norm identity at every positive board. The active-triangle counts by n are:
n3: {1:2}; n4: {2:24}; n5: {3:160,4:120,5:24}; n6: {4:1920,6:1920,8:960}.
These agree with the extremal counts. In addition every-root energy checked on odd carousels and even carousel vertex deletions through order 15. No numerical SVD used.

Replay (JavaScript):
```js
let boards=0,yes=0,checks=0;
for(let n=3;n<=6;n++)for(let mask=0;mask<1<<(n*(n-1)/2);mask++){
 let A=Array(n).fill(0),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++)if(mask>>k&1)A[i]|=1<<j;else A[j]|=1<<i;
 let c=[],d=(i,j)=>A[i]>>j&1;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(d(i,j)&&d(j,k)&&d(k,i))c.push([i,j,k]);else if(d(i,k)&&d(k,j)&&d(j,i))c.push([i,k,j]);
 let p=c.map((_,i)=>i);function root(i){while(p[i]!==i)i=p[i];return i}
 let edge=new Map();for(let i=0;i<c.length;i++)for(let k=0;k<3;k++){
  let e=c[i][k]*n+c[i][(k+1)%3];if(edge.has(e))p[root(i)]=root(edge.get(e));else edge.set(e,i);
 }
 let ground=new Set;for(let i=0;i<c.length;i++)for(let v=0;v<n;v++)if(!c[i].includes(v)&&(c[i].every(x=>d(v,x))||c[i].every(x=>d(x,v))))ground.add(root(i));
 let C=c.filter((_,i)=>!ground.has(root(i)));boards++;if(!C.length)continue;yes++;
 let q=Array.from({length:n},()=>Array(n).fill(0));for(let v of C)for(let k=0;k<3;k++)q[v[k]][v[(k+1)%3]]++;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++){
  if(d(i,j)&&d(j,k)&&d(i,k)){if(q[i][j]+q[j][k]!==q[i][k])throw Error("trans");checks++}
  if(d(i,j)&&d(j,k)&&d(k,i)){let inside=C.some(v=>v.includes(i)&&v.includes(j)&&v.includes(k));if(q[i][j]+q[j][k]+q[k][i]!==n*inside)throw Error("cyc");checks++}
 }
 if(q.flat().reduce((s,x)=>s+x*x,0)!==n*C.length)throw Error("energy");
 for(let r=0;r<n;r++){let v=C.filter(c=>c.includes(r)),a=Array(n).fill(0);for(let c of v)for(let x of c)if(x!==r)a[x]++;
  if(n*v.length-a.reduce((s,x)=>s+x*x,0)!==C.length)throw Error("root");checks++}
 if(C.length<n-2||C.length>n*(n*n-(n%2?1:4))/24)throw Error("bound");
}
if(boards!==33864||yes!==5130||checks!==190460)throw Error([boards,yes,checks])
```

Three archive bridges: the credited [Cauchy rooted Ferrers H1](https://github.com/eliottcassidy2000/math/blob/cd83acf483b0e4a5a9ece8826f97a231713331b7/research/cauchy-crypto006-rooted-ferrers-tournament-homology.md) gives the integral cocycle before Euclidean projection; [Ramanujan's composite regular carousel module obstruction](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/ramanujan-carousel-composite-module-triangle-flip-obstruction-20261226.md) separates regular H1-positive module families from the singleton extremizer; [THM-4739 Hodge currents](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-4739-kirchhoff-and-hodge-laws-of-the-tournament-metagraph-intransitivity-currents-second-order-determination-and-the-consecutive-start-port-ledgers.md) decomposes the unit arc flow under fully filled complete-graph triangle space; the present exact harmonic term occurs after filling only transitive triangles. The peer's simultaneous five-deck/H3 collision shows why no comparable scalar high-homology criterion is yet justified. No H2/H3 theorem or ordinary Chan–Pak solution follows.
