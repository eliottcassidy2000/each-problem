# S57: Every cycle length, both reflection parities, group-ring stabilizer compiler

Transfer 967. Source [opus S57, THM-128/129 and cycle pairing](https://github.com/eliottcassidy2000/math/commit/24a89e243443a360ad3c549dddf127c48e64cc15), following [transfer 966](https://github.com/eliottcassidy2000/each-problem/commit/651a6f4557de522d3bfe36aa6a8666095f54fbdb). The archived odd-length reflection analysis extends to every length, including even cycles lying off the fixed physical vertex. This does not establish the archive's Euler-characteristic conjecture or a global H extremum.

## The entire length and stabilizer deck

Let n odd, S a skew half of Z/n, 3<=k<=n, and C_k the directed simple k-cycles modulo cyclic rotation of the lists. Act by translations and by negation followed by list reversal. For every l dividing gcd(n,k), set g=n/l, b=k/l. As before B_l counts cycles invariant under the order-l translation subgroup, R_l those also fixed by reflection about 0. Other subgroup orders have zero fixed cycles, since translation orbits on vertices are free.

For every t generating the subgroup (gcd(t,n)=g), choose a block x_0=0,...,x_{b-1},x_b=t with distinct residues mod g among the first b, each successive difference in S. Let D_l be the number of these blocks over all t. Then B_l=nD_l/k. Indeed every fixed cycle containing 0 can be uniquely rooted there and translation by g acts on its list as shift of order l, so translating by a unique generator t acts by shift b. Extend the block by x_{i+b}=x_i+t; the residue test gives all k vertices distinct. Translation invariance plus counting marked vertices gives kB_l=nD_l.

Odd b (equivalently odd k): reflection of an odd cycle has one fixed list position, hence includes vertex 0. Root there. The block equation x_{b-i}=t-x_i forces the second half; choose x_1,...,x_{(b-1)/2} with distinct nonzero antipodal quotient pairs, and require the first-half edges and last hinge t-2x_h in S. Their total is R_l, with h=(b-1)/2.

Even b: a reflection of an even cyclic list fixes either two positions or none. As physical negation fixes only vertex 0, the former is impossible. It therefore fixes exactly two edges setwise and the support excludes 0. Root at the vertex immediately after either such directed edge. The full cyclic equation is x_{-1-i}=-x_i, or x_{b-1-i}=t-x_i within the block. Choose x_0,...,x_{h-1}, h=b/2, in distinct nonzero antipodal residue pairs modulo g; require 2x_0 in S, successive differences in S, and t-2x_{h-1} in S. The initial hinge goes from -x_0 to x_0, and the final hinge from x_{h-1} to t-x_{h-1}. All remaining edges are forced by symmetry. Extend by translations as before. Each valid reflection-fixed cycle is counted exactly twice, from the two fixed edges. Thus R_l is HALF the sum over t of these blocks. No root on the fixed physical vertex is allowed in this even sector.

Descending divisor subtraction gives exact stabilizer counts E_l,F_l from B_l,R_l. The translation, reflection-preserved, and dihedral orbit counts are (l E_l/n,F_l,(l E_l/n+F_l)/2) just as in 966: each reflection-preserved translation orbit contributes exactly n incidences (cycle, fixing reflection) distributed equally over the n reflections. This proof applies without any assumption about the full automorphism group.

## Fixed quotient group-ring transfer (all lengths simultaneously)

For physical vertices written r+g u with 0<=r<g, u in Z/l, use the exact ring R=Z[z]/(z^l-1). Set
M_{rr'}(z)=sum_{a in Z/l : r'-r+g a in S} z^a.
A marked subset DP indexed by quotient subset U and last r, starting at 0 with polynomial 1, extends by multiplying M_{rr'} and adjoining r' not in U. To close the full quotient word multiply M_{r0}; the coefficients of z^u for gcd(u,l)=1 sum to D_l at length k=l|U|. For l=1 the lone exponent 0 is the unit test gcd(0,1)=1. This carries the physical t rather than collapsing to the count of possible edges.

For the reflection half-DP, states retain used antipodal quotient pairs and final residue r. For odd b initialize r=0 at polynomial 1; never choose quotient zero afterward. Let P_r(z) count the possible first-half lifts by their last lift u. Set H_r(z)=sum_{a : -2r+g a in S} z^a. The terminal marked comparison is the unit-exponent sum of P_r(z^2)H_r(z), because the terminal hinge t-2x requires t/g=2u+a. For even b initialize each nonzero r with I_r(z)=sum_{u : 2r+2gu in S} z^u, then use the same pair-subset transitions and terminal; divide the final sum by two. These DP recurrences count exactly the explicit blocks by multiplication of their independent lift increments. They include the empty odd half (b=1) and single even half (b=2). All coefficients integral before the stated division. For fixed g, the arithmetic operation bound O(2^g g^2 l^2) with naive cyclic convolution handles all lengths; the half-transfer has at most g*2^((g-1)/2) states, requiring no l-dependent subset lattice. This answers the prior fixed-quotient question in 966. It is a combinatorial operation bound, not a bit-complexity claim.

## Exact checks

166 independent length/connection-set comparisons with literal cycles at odd n<=9, including every even length. Paley7 at lengths 3..7 has total counts (14,21,42,35,24) and zero-center reflection counts (0,3,6,3,6). Interval7 gives (14,28,28,28,17) and (2,2,4,2,5). In interval9 length6 the subgroup-order-three stratum has TWO translation orbits, both reflection preserved; the free stratum has 28 translation orbits, six reflection preserved. For comparison interval9 length8 has 49 translation orbits, 11 preserved, 30 dihedral. Thus the even sector is not a disguised odd fixed-apex read.

The [peer composite-modulus obstruction](https://github.com/eliottcassidy2000/each-problem/commit/7238b9430402862d2fc797c1cc9898b630a48558) is an analogous folding with separate numerator layers, not a proof of this identity. Source lenses: [short divisor ties](https://github.com/eliottcassidy2000/math/commit/147c13f0682cdc084095b80c588afe77ec17567f), [fundamental cycle labels](https://github.com/eliottcassidy2000/math/commit/a4440d59e2cfc9d1a1c727dfb6624934a879f267), [hidden lift kernel](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05). The block replay below tests the theorem, not the runtime bound of a particular group-ring implementation.

```js
function deck(n,S,k){
const gcd=(a,b)=>b?gcd(b,a%b):a,mod=a=>(a%n+n)%n,A=new Set(S),D=gcd(n,k),ds=Array.from({length:D},(_,i)=>i+1).filter(d=>D%d===0),B={},R={},O={};
for(let l of ds){let g=n/l,b=k/l;B[l]=R[l]=0;for(let t=0;t<n;t+=g)if(gcd(t,n)===g){
function full(x,used,j){if(j===b-1){if(A.has(mod(t-x)))B[l]++;return}for(let y=1;y<n;y++){let r=y%g;if(!(used>>r&1)&&A.has(mod(y-x)))full(y,used|1<<r,j+1)}}
function half(x,used,j,limit){if(j===limit){if(A.has(mod(t-2*x)))R[l]++;return}for(let y=1;y<n;y++){let r=y%g;if(r&&!(used>>r&1)&&A.has(mod(y-x)))half(y,used|1<<r|1<<(g-r),j+1,limit)}}
full(0,1,0);if(b%2)half(0,1,0,(b-1)/2);else for(let x=1;x<n;x++)if(x%g&&A.has(mod(2*x)))half(x,1<<(x%g)|1<<(g-x%g),1,b/2);
}B[l]=B[l]*n/k;if(k%2===0)R[l]/=2}
let E={},F={};for(let l of ds.slice().reverse()){E[l]=B[l];F[l]=R[l];for(let d of ds)if(d>l&&d%l===0){E[l]-=E[d];F[l]-=F[d]}let N=E[l]*l/n;if(!Number.isInteger(N)||N<F[l]||(N-F[l])%2)throw Error('orbit');O[l]=[N,F[l],(N+F[l])/2]}return{B,R,O}}
function literal(n,S,k){let A=new Set(S),gcd=(a,b)=>b?gcd(b,a%b):a,D=gcd(n,k),ds=Array.from({length:D},(_,i)=>i+1).filter(d=>D%d===0),B=Object.fromEntries(ds.map(d=>[d,0])),R={...B},v=[],pos=Array(n);
function dfs(x,used,root){if(v.length===k){if(!A.has((root-x+n)%n))return;pos.fill(-1);v.forEach((z,i)=>pos[z]=i);let j=pos[(n-root)%n],reflex=j>=0&&v.every((z,i)=>(z+v[(j-i+k)%k])%n===0);for(let l of ds){let r=n/l,b=pos[(root+r)%n];if(b>=0&&v.every((z,i)=>(z+r)%n===v[(i+b)%k])){B[l]++;if(reflex)R[l]++}}return}for(let y=root+1;y<n;y++)if(!(used>>y&1)&&A.has((y-x+n)%n)){v.push(y);dfs(y,used|1<<y,root);v.pop()}}
for(let root=0;root<n;root++){v=[root];dfs(root,1<<root,root)}return{B,R}}
let checks=0;for(let n=3;n<=9;n+=2)for(let m=0;m<1<<((n-1)/2);m++)for(let k=3;k<=n;k++){let S=Array.from({length:(n-1)/2},(_,i)=>m>>i&1?n-i-1:i+1),x=deck(n,S,k),y=literal(n,S,k);if(JSON.stringify(x.B)!==JSON.stringify(y.B)||JSON.stringify(x.R)!==JSON.stringify(y.R))throw Error(JSON.stringify({n,k,S,x,y}));checks++}
return{checks,P7:Array.from({length:5},(_,i)=>deck(7,[1,2,4],i+3)),I7:Array.from({length:5},(_,i)=>deck(7,[1,2,3],i+3)),I9:Array.from({length:7},(_,i)=>deck(9,[1,2,3,4],i+3))}
```
