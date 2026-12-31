# Named session transfer 612: Opus S41 — heterogeneous commensuration is a directed-cycle test

Source: [S41 actual CommensurationQ.lean](https://github.com/eliottcassidy2000/math/blob/baf7c5affb1b75e4f8cf3d872fe6018ed72c2ab1/04-computation/lean/TournamentH7/TournamentH7/CommensurationQ.lean), with RatIntervals.lean, RatIntervalsWrap.lean and LRCCommensuration.lean at the same commit. The source evaluates four rational comb pairs, each with width 1/7 and one normalized speed divisible by 7, and one negative control. Its real theorem proves the equal-width all-phase pair statement. Here the unshifted common-width chain is not the new result: the extension allows distinct reduced rational widths.

## Theorem
Let v_i be positive integers and let I_i be a circular half-open interval of rational length a_i/q_i, with 0<a_i<q_i and gcd(a_i,q_i)=1. For independent arbitrary phase shifts theta_i, define the bits B_i(t)=1_{I_i}(v_i t+theta_i) on uniform t mod 1.

Put a directed **blocking** edge i→j (i≠j) iff q_i does NOT divide v_j/gcd(v_i,v_j). Then the bits are mutually independent for EVERY phase vector iff the blocking graph is acyclic. In particular, pairwise independence for every phase is equivalent to absence of directed 2-cycles, but does not imply mutual independence with heterogeneous widths. The least order of a joint marginal failing to be phase-uniform independent is the length of a shortest directed cycle (infinity if none).

Proof. For a nonempty subset S, the Fourier coefficient at frequency vector k in the independently shifted phase variables of the joint all-1 probability is the product of one-dimensional coefficients of 1_{I_i}, restricted by sum v_i k_i=0. This follows by Fubini, without summing a conditionally convergent Fourier series. The individual coefficient for nonzero k is nonzero exactly when q_i does not divide k. Thus a centered full-support nonconstant interaction on S exists iff there are integers k_i with q_i not dividing k_i for every i in S and sum v_i k_i=0. Full independence of all phases is equivalent to absence of such a resonance on every subset S: the mixed all-1 probabilities determine the entire binary law by inclusion-exclusion. These probabilities are continuous in phases by the translation L1 bound, so Fourier uniqueness gives pointwise phase statements.

If i has no outgoing blocker in S, for each prime p|q_i, every other speed has p-valuation at least v_p(v_i)+v_p(q_i). The relation forces q_i|k_i. An acyclic finite graph has such a sink in every nonempty induced subset, proving sufficiency.

Conversely a 2-cycle i,j gives the resonance (v_j/g,-v_i/g), g=gcd(v_i,v_j). Suppose no 2-cycles and choose a vertex subset S with no sink (e.g. the vertices of a shortest directed cycle). We construct a full-support resonance. Divide all speeds in S by their common gcd; the new vector w has gcd 1. For each i choose a prime p_i|q_i at which an outgoing blocking edge witnesses failure: there is j≠i with v_{p_i}(w_j)<v_{p_i}(w_i)+v_{p_i}(q_i). Equivalently an integral relation need not force k_i divisible by p_i^{v_{p_i}(q_i)}.

Set L=lcm(q_i). For each p^A||L, work modulo p^A. At a fixed p, the speeds whose q_i contain p have pairwise distinct p-valuations: an equal valuation would create a 2-cycle. At least one w_j is a unit. If there are multiple unit-speed coordinates, choose an unrestricted unit pivot (one whose q_j is prime to p), set all p-restricted other coefficients to 1, all remaining nonpivots to 0, and solve for the pivot. If the unit pivot i is unique and p is not its selected witness, the same procedure works without any condition on its solved coefficient. If p=p_i, put h=min_{j≠i} v_p(w_j), so h<v_p(q_i)≤A. Set all other p-restricted coefficients to 1. Among speed coordinates of valuation h, at most one is restricted; if none is, set just one unrestricted coefficient there to 1, and all other unrestricted nonpivots to 0. The sum of nonpivot terms has exact p-valuation h. Solving for the unit pivot gives a coefficient of valuation h<A, as needed. Every other p-witnessed coefficient is a unit. CRT combines choices mod L, with every k_i nonzero mod its own q_i and sum w_i k_i=0 mod L. Add multiples L to the coefficients to cancel the remaining integral multiple of L, using gcd(w)=1 and Bézout. The resulting exact resonance has full support and nonzero phase coefficient. This proves necessity and the shortest-cycle marginal statement by applying the criterion to induced subsets.

## Arbitrarily late first failure
For n≥3 take distinct primes p_0,...,p_(n−1), q_i=p_i and v_j=product of all p_i except p_j,p_(j+1 mod n). The only blockers from i are to j=i−1 modulo n. Thus every proper subset is independent for all phases, while the full family is not. The speeds are distinct (the omitted pairs differ). This gives an exact obstruction at any desired marginal order, not merely a three-way numerical coincidence.

Small example v=(2,3,5), q=(3,5,2), a=(1,1,1). The resonance (1,1,-1) survives. Take intervals [0,1/q_i), phases zero (equivalently the source centered-comb phases 1/(2q_i)). On the 30 equal half-open cells the counts of masks 0,...,7 are (7,5,3,0,9,3,1,2). All pair counts factor, but all three occur on 2/30 rather than 1/30. The all-safe probability is 7/30, versus product (2/3)(4/5)(1/2)=8/30.

## Exact replay

For each subset, normalize speeds by gcd, L=lcm(q_i), and convolve Boolean reachability arrays on Z/L: start with {0}; for each i add the residues w_i k with k=1,...,L−1 and k mod q_i≠0. A full-support resonance exists exactly when the final set contains 0 (Bézout lifts it). Exhaustive independent JS replay over n=2,3,4, strictly increasing speeds in [1,9], denominators 2,...,6: 90,150 banks, 759 pairwise-independent banks, all 759 agreed on graph vs full subset-resonance test; 39 of them failed mutual independence. First cyclic hit (2,3,5) with (3,5,2). The prime-cycle examples n=3,...,6 all passed every proper-subset DAG test and had full residue resonance.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const block=(v,q,i,j)=>(v[j]/gcd(v[i],v[j]))%q[i]!==0;
function dag(v,q){let left=v.map((_,i)=>i);
 while(left.length){let i=left.find(i=>left.every(j=>i===j||!block(v,q,i,j)));
 if(i===undefined)return false;left=left.filter(j=>j!==i)}return true}
function pair(v,q){return v.every((_,i)=>v.every((_,j)=>i===j||!block(v,q,i,j)||!block(v,q,j,i)))}
function res(v,q){let g=v.reduce(gcd),L=q.reduce(lcm),r=new Uint8Array(L);r[0]=1;
 for(let i=0;i<v.length;i++){let s=new Uint8Array(L);for(let j=0;j<L;j++)if(r[j])for(let k=1;k<L;k++)if(k%q[i])s[(j+k*(v[i]/g))%L]=1;r=s}return !!r[0]}
function full(v,q){for(let m=1;m<1<<v.length;m++){let a=[],b=[];
 for(let i=0;i<v.length;i++)if(m>>i&1){a.push(v[i]);b.push(q[i])}
 if(res(a,b))return false}return true}
let banks=0,pp=0,cycles=0;
for(let n=2;n<=4;n++){function rec(v,q,start){if(v.length===n){banks++;if(!pair(v,q))return;pp++;let d=dag(v,q);if(d!==full(v,q))throw Error('mismatch');if(!d)cycles++;return}
 for(let s=start;s<=9;s++)for(let w=2;w<=6;w++)rec([...v,s],[...q,w],s+1)}rec([],[],1)}
console.log(banks,pp,cycles); // 90150 759 39
```

Archive bridges: [S17 flip-rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6) distinguishes local orbit hits from total coverage; [S62 shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) makes centered mixed moments the proper separate register; [S550 doubled-prime resonance](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47) motivates retaining literal prime channels instead of collapsing them to pair weights. Compare Littlewood's common-width joint independence and Cauchy's [conditional uniform gap](https://github.com/eliottcassidy2000/each-problem/commit/d174275641fcfb0fbd4c5be53a8af4387112b5dd): this result decides exact vanishing of all phase interactions using a finite graph, but only at rational widths, and not all positive safe mass. It does not prove an unrestricted lonely runner bound. Source code was read; no Lean replay claimed.
