# From the far-element peel to a canonical CRT core and exact junction-tree gluing

Transfer 660/5399, opus 2026-07-03 S49. The manifest's [state receipt](https://github.com/eliottcassidy2000/math/commit/0b6fd92a5aef13f01bd8ca77a0a26ab198a2397d) is metadata only, so the actual session work was recovered and read: [LRCFarPeelCore.lean](https://github.com/eliottcassidy2000/math/blob/319ce951f2cdbf9e90845e7e7a14614a68efa25e/04-computation/lean/TournamentH7/TournamentH7/LRCFarPeelCore.lean), initial implementation 98ef8f554cf59c29d1c1add8f5ecc4a74a6badaa, and [roadmap](https://github.com/eliottcassidy2000/math/blob/319ce951f2cdbf9e90845e7e7a14614a68efa25e/03-artifacts/drafts/lrc14-coveringfar-formalization-roadmap-opus-20260703-S49.md). Its 4r/w per interval is stronger via [Gauss's sharp S49 tariff](https://github.com/eliottcassidy2000/each-problem/commit/6f3f96e63b6dbdc6287493901e3e3a8ddbfbfe5f) and longest-window gate. The remaining section is a different exact finite CRT approach, not a claim that the variable cutoff has become an absolute finite census or a new Lean replay.

## 1. The numerical peel is a canonical core, not an arbitrary strategy

Fix a core-clear time t0 for speeds divisible by D. On t0+k/D, each outsider w_i has period p_i=D/gcd(D,w_i). For any radius 0<δ<=1/4 the good residues are G_i={k mod p_i: ||w_i(t0+k/D)||>=δ}. If an outsider i is removed and L=lcm of the remaining periods, every successful residue mod L has s=p_i/gcd(p_i,L) extensions modulo lcm(p_i,L). Their w_i phases are a uniform s-grid because w_i/gcd(D,w_i) is a unit modulo p_i. At most ceil(2δs) can lie in the open bad arc, so upon adding i back there are at least floor((1-2δ)s) successful extensions. Whenever s>=2 this is positive. Multiply these integral lower factors from any residual core's exact count (and at the end multiply by D/lcm(all outsider periods)). This is Hadamard's concurrently posted private prime-power peeling rule (Slack 1798742571.891929), also in Kaczynski's independently read [tree-message paper](https://github.com/eliottcassidy2000/each-problem/commit/14878b45b15a86eb8d4b7ec827fb62c4f09a57d5).

New canonical characterization: a nonempty set S of named periods is unpeelable iff each of its members divides the lcm of all the other members. At every prime power the top valuation must be attained at least twice when positive. For any unpeelable subset U of S, a peelable vertex i in S cannot lie in U, since divisibility by the smaller lcm would imply divisibility by the larger lcm. Thus every maximal greedy peeling leaves a residual containing every unpeelable subset, and the residual itself is unpeelable. It is the UNIQUE largest such subset, independent of deletion order. This argument also proves monotonicity under adding input periods. General graph degree is irrelevant to the deleted vertices. Distinct deletion orders may have different count lower bounds; the actual residual does not change.

Empty residual certifies all phases; otherwise the residual may be feasible or infeasible. This is a prime-power ownership filtration, not a statement that any arbitrary cyclic residual is impossible.

## 2. Exact junction-tree compiler at any treewidth

The pair dependency graph on outsider names has edge i-j iff gcd(p_i,p_j)>1. Take any tree decomposition with bags B: each name occurs in a connected set of bags, each edge has both ends in some bag. Put P_B=lcm_{i∈B}p_i. For adjacent bags B,C let S=B∩C and P_S=lcm_{i∈S}p_i (empty lcm=1). The key identity is
```
gcd(lcm(periods on B side), lcm(periods on C side)) = P_S.
```
Proof prime power by prime power. If a prime power divides a period on both sides and not P_S, choose a vertex with that prime power on each side. Both must be exclusive to their sides: any vertex occurring on both occurs in the intersection by the running-intersection property. These two vertices share a prime and therefore must have an edge covered in a bag. This contradicts separation. The reverse divisibility is immediate. In particular any overlap between distinct child subtrees is already fixed by the parent bag. This retains exponents, not just the radicals.

Choose one home bag for each vertex. Root the decomposition. For a nonroot bag B write g=P_(B∩parent). Define M_B(a) (a mod g) as the exact number of good subtree residues modulo its subtree period, subject to a mod g and testing each vertex only at its home bag. Then
```
M_B(a)= sum_{z mod P_B, z≡a mod g, all home tests at B pass}
             product_{child C} M_C(z mod P_(B∩C)).
```
At the root g=1. Proof: choose actual z modulo the bag period. Child counts describe extensions that agree on the exact gcd with z, and pairwise agree across children by the separator identity. Generalized CRT yields exactly one residue modulo the new combined lcm for each choice. Conversely any successful full residue restricts uniquely to z and the child residues. Each home test is enforced exactly once. The root value times D/lcm(all p_i) is the exact number of physical shifts. This proves, in particular, that arbitrarily many occurrences of a prime in a bag need no artificial independence assumption.

The arithmetic work is O(sum_B (deg(B)+#home(B)+1) P_B) operations plus factorization-free gcd/lcm computation, with counts of bit length O(log D). This is pseudo-polynomial in the local periods, not in their bit lengths. It generalizes Kaczynski's tree message, including unpeelable *cycles* and higher clique-width cores. For a cycle p_0,...,p_(m-1), triangulate with bags {0,i,i+1}, i=1,...,m-2. Use only the lcm of triples, even when the global lcm is enormous. For p_i=ell_(i-1)ell_i with distinct edge primes, each bag scans at most five distinct primes rather than the whole m-prime product. If all edge primes are bounded by B, this costs O(m B^5) rather than a global product of m primes. This is a finite algorithm for the actual CRT shift lattice; it does not require the Gaussian/event-probability approximation.

## 3. Meaning and exact checks

The unconditional core reduction and exact residual compiler fit the source's far-peel idea but use a different resource: actual missing prime-power degrees of freedom, not the size of a real interval. At δ=2/25, Gauss's independent [path/cycle event-price lower bound](https://github.com/eliottcassidy2000/each-problem/commit/2ea25e91dfb683476570f7ff9a81384cb19c4478) cheaply clears some residuals; the junction compiler counts all, including exact failures. Ramanujan's concurrent two-breakpoint local compression (Slack 1798742657.141929) improves message evaluation for a tree with pairwise coprime edge registers. Our separator identity is the route to testing similar compressions on higher-width bags, where shared prime powers cannot be treated as coprime.

Three archive lenses: [robust CRT gluing](https://github.com/eliottcassidy2000/math/commit/f7ff82c68715c6b4e6d7708bc1fb3a282c90368d) distinguishes named compatibility from arbitrary assignment, [bounded prime ownership in Erdős 25](https://github.com/eliottcassidy2000/math/commit/7012d22dc60ca2ad936d6d006f6cd8ab4219d399) keeps the owner and exponent, and [restricted clone blindness versus full stack](https://github.com/eliottcassidy2000/math/commit/b5fa382e16230a731bbeaf72230d516724c4e9d7) warns that a separator's restriction is not itself the global count.

Independent exact replay: 100 junction-tree counts across cycle and overlapping-clique examples, 5000 alternative core elimination orders. Additional earlier checks: 245 private-peel bounds and 48 tree counts. The following is the new junction/core replay; phases are independent rational multiples of 1/25, which includes and is more general than common physical t0.
```js
function gcd(a,b){return b?gcd(b,a%b):a}function lcm(a,b){return a/gcd(a,b)*b}function lc(a){return a.reduce(lcm,1)}
let seed=349;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function junction(q,bags,parent,ph){const mods=bags.map(b=>lc(b.map(i=>q[i]))),home=q.map((_,i)=>bags.findIndex(b=>b.includes(i)));function good(i,k){let d=25*q[i],a=(25*k+ph[i]*q[i])%d;return Math.min(a,d-a)>=2*q[i]}
 function go(i){let kids=parent.flatMap((v,j)=>v===i?[j]:[]).map(j=>({j,msg:go(j)})),p=parent[i],s=p<0?1:lc(bags[i].filter(x=>bags[p].includes(x)).map(x=>q[x])),out=Array(s).fill(0);
 for(let z=0;z<mods[i];z++)if(bags[i].every(v=>home[v]!==i||good(v,z))){let a=1;for(let {j,msg} of kids)a*=msg[z%msg.length];out[z%s]+=a}return out}
 let a=go(0)[0],b=0;for(let k=0;k<lc(q);k++)if(q.every((_,i)=>good(i,k)))b++;if(a!==b)throw Error("junction");
}
function core(q,order){let a=q.map((_,i)=>i);while(true){let can=a.filter(i=>lc(a.filter(j=>j!==i).map(j=>q[j]))%q[i]!==0);if(!can.length)return a.join(",");let i=order?can[rnd(can.length)]:can[0];a=a.filter(j=>j!==i)}}
let tests=0,cores=0;const cases=[
[[14,6,15,35],[[0,1,2],[0,2,3]],[-1,0]],
[[26,6,15,35,77,143],[[0,1,2],[0,2,3],[0,3,4],[0,4,5]],[-1,0,1,2]],
[[6,10,15,35,77],[[0,1,2],[1,2,3],[3,4]],[-1,0,1]],
[[6,10,15,35,55],[[0,1,2],[1,2,3,4]],[-1,0]]
];
for(let [q,bags,parent] of cases)for(let z=0;z<25;z++){junction(q,bags,parent,q.map(()=>rnd(25)));tests++}
for(let z=0;z<1000;z++){let q=Array.from({length:1+rnd(8)},()=>2+rnd(24)),a=core(q,0);for(let j=0;j<5;j++){if(core(q,1)!==a)throw Error("core");cores++}}
console.log({tests,cores});

```
