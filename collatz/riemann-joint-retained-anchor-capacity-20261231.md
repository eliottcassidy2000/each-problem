# Joint retained-anchor energy recovers the marked merge tree

Direct extension of [Euclid's single-anchor residual capacity](https://github.com/eliottcassidy2000/each-problem/commit/0b086e1ea6020211f5475999941923f60320216a), following [Transfer 1036](https://github.com/eliottcassidy2000/each-problem/commit/65ad4f7d92e3692ad745d752231d3625802b10d5). No assertion that an unverified positive integer belongs to the rooted Collatz component.

Let T be deterministic, stopped at root o, and choose distinct marked vertices x_1,...,x_k different from o in the KNOWN rooted component. Their finite union of root paths is a tree K. Each physical edge has positive resistance r_e; use r_e=1 for ordinary shortcut steps. For prescribed potential values a_i∈[0,1], fix f(o)=0, f(x_i)=a_i. Charge every edge, even at anchors. The minimum of the quadratic energy Σ_e (f(child)-f(parent))²/r_e is exactly

`E(a)=a^T G^{-1} a,quad G_{ij}=Σ_{e∈path(o,x_i)∩path(o,x_j)} r_e.`

Proof: restricting to K gives the lower bound. Any f on K extends constantly along all off-tree branches from their first meeting point, and other components can be constant, giving zero omitted cost. Let B be the marked path-edge incidence (0/1) matrix, R the diagonal resistance matrix, and z the edge increments. Constraints Bz=a. B has full row rank because any assignment at the distinct marked vertices (and root) extends to arbitrary vertex values on K. Thus G=BRB^T is positive definite; the minimizer is z=RB^T G^{-1}a, whose cross term against any feasible zero-boundary variation vanishes. If f is required in [0,1], clipping cannot increase the energy, preserves the pins, and uniqueness on K then gives the same minimizer. The proof does not require constant side-branch depths, a Euclidean embedding, ambient contraction, or a finite total tree.

## Exact inverse read from pairs at the SAME potential

For two distinct pins x,y write L,M for the total resistance to the root and h for the shared path resistance to their least common ancestor. Single-anchor energies at value 1 are 1/L and 1/M. With both pins simultaneously held at 1 the energy is
`C=(L+M−2h)/(LM−h²).`
It equals series resistance of the common path plus the parallel combination of the two remaining tails. In particular if one pin is an ancestor of the other, C=1/min(L,M). Otherwise h∈[0,min(L,M)) and the derivative of C(h) is −2(L−h)(M−h)/(LM−h²)², strictly negative. (At h=min for unequal depths use the continuous endpoint.) Thus the scalar simultaneous-pair energy **recovers h uniquely**, not just a bound:
`h=(1−sqrt((1−CL)(1−CM)))/C.`
Choose the smaller quadratic root since C h≤1, equivalently the series resistance is at least h. Distinct positive-resistance pins cannot have h=L=M. Hence every common-path resistance is recoverable from only the k single-pin tests and binom(k,2) two-pin tests, without any signed opposite-potential experiments. At unit resistances, h is the literal number of common physical edges. The rooted marked tree metric follows by d(x_i,x_j)=L+M−2h; its reduced combinatorial tree (up to suppressing unmarked degree-two vertices, retaining each edge length) is reconstructed by grouping paths with common initial length h. This also recovers ALL higher-order quadratic energies via G, even though separate single-anchor tests forget merge topology.

For p>1 and two equal unit pins with unit edge costs, the same series-parallel formula uses p-resistance: h plus the parallel equivalent ((L−h)^(1−p)+(M−h)^(1−p))^(−1/(p−1)); the energy is that sum to power 1−p. A zero tail makes the equivalent zero. Derive by optimizing the potential at the shared branch point, using Hölder on each path. This identifies exactly which shared-prefix budget survives nonquadratic costs.

For arbitrary prescribed marks (including root), minimizing sup edge residual on the known unit-edge tree requires exactly max_{i≠j}|a_i−a_j|/d(x_i,x_j). Lower via path telescoping; upper by f(v)=min_i(a_i+K d(v,x_i)), K equal to the displayed maximum, then clip to [0,1]. Weighted edge sup uses lengths reciprocal to the edge weights. This is a different scalar read from quadratic energy.

## Scope and connections

If a mark's component is unverified, the single-anchor capacity vanishes on an unrooted component (Euclid). The multi-pin theorem reconstructs only genuine rooted path geometry; it supplies no positive lower bound for all unverified marks. In particular a Banach contraction or a coarse hyperbolic picture cannot create these shared-prefix entries by itself.

Three archive lenses: [marked Bezout gluing](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a) keeps a literal shared constraint, [hidden-cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05) distinguishes projected dimensions from actual chain lifts, and [varying restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261) motivates retaining the full named Gram rather than diagonal capacities. In arithmetic tensor geometry terms the path-incidence rows are the actual simultaneous constraints, not a new Tate-conjecture result.

## Exact replay

For the actual shortcut Collatz paths from 2 through 257, all 32,640 unordered pairs (4,901 ancestor pairs) match an independent tree conductance recursion. The 240 triple tests match exact rational elimination of G. LCA recovery checked through the quadratic relation and branch inequality on all pairs. JavaScript BigInt replay (replace text with console.log outside the research shell):

```js
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const Q=(n,d=1n)=>{if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]};
const add=(a,b)=>Q(a[0]*b[1]+a[1]*b[0],a[1]*b[1]);
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const inv=a=>Q(a[1],a[0]);
function path(x){let p=[x],s=new Set([x]);while(x!==1){x=x%2?(3*x+1)/2:x/2;if(s.has(x))throw Error("cycle");s.add(x);p.push(x);if(p.length>10000)throw Error("limit")}return p.reverse()}
function cond(P){let child=new Map();for(let a of P)for(let j=0;j<a.length-1;j++){if(!child.has(a[j]))child.set(a[j],new Set());child.get(a[j]).add(a[j+1]);}let pins=new Set(P.map(p=>p.at(-1)));
function rec(x){if(pins.has(x))return null;let c=Q(0n);for(let y of child.get(x)||[]){let z=rec(y);if(z===null)c=add(c,Q(1n));else if(z[0])c=add(c,inv(add(Q(1n),inv(z))));}return c}return rec(1)}
let paths=Array.from({length:256},(_,i)=>path(i+2));let count=0,anc=0;
for(let i=0;i<256;i++)for(let j=i+1;j<256;j++){let a=paths[i],b=paths[j],h=0;while(h+1<a.length&&h+1<b.length&&a[h+1]===b[h+1])h++;
let L=BigInt(a.length-1),M=BigInt(b.length-1),H=BigInt(h);
let C=Q(L+M-2n*H,L*M-H*H);if(!eq(C,cond([a,b])))throw Error("capacity");
if(h===Math.min(a.length-1,b.length-1))anc++;
// equation recovering LCA depth and bound ensuring chosen root is unique
if(!eq(add(mul(C,Q(H*H)),Q(-2n*H+L+M)),mul(C,Q(L*M))))throw Error("quadratic");
if(C[0]*H>C[1])throw Error("branch");count++}
let triples=0;for(let i=0;i<240;i++){let P=[paths[i],paths[(i+17)%256],paths[(i+43)%256]];
// independent exact elimination of the 3x3 path Gram
let G=P.map(a=>P.map(b=>{let h=0;while(h+1<a.length&&h+1<b.length&&a[h+1]===b[h+1])h++;return Q(BigInt(h));}).concat([Q(1n)]));
for(let j=0;j<3;j++){let k=j;while(k<3&&!G[k][j][0])k++;if(k===3)throw Error("rank");[G[k],G[j]]=[G[j],G[k]];let v=inv(G[j][j]);G[j]=G[j].map(a=>mul(a,v));for(let l=0;l<3;l++)if(l!==j){let c=G[l][j];G[l]=G[l].map((a,k)=>add(a,mul(Q(-c[0],c[1]),G[j][k])))}}
let C=G.reduce((s,r)=>add(s,r[3]),Q(0n));if(!eq(C,cond(P)))throw Error("three");triples++}
text({pairs:count,ancestorPairs:anc,triples});
```
