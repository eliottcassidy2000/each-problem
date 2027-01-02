# Sparse timed-root degree recovery by descending interval counts

2027-01-02, prompted by [S41 translated walk obstruction](https://github.com/eliottcassidy2000/each-problem/commit/28172af47368fd4ccdcc2fe8783b41ee24fef242) and Euclid's 2W nonadaptive signed-jump decoder. This improves the actual number of scalar point evaluations, not merely the storage of an entire continuous-time read.

**Theorem.** Given a positive integer speed multiset with cap W and total multiplicity n (known from the initial outdegree), let s be its number of distinct speeds. One can recover the entire multiset from at most
Σ_{d=0}^{ceil(log₂W)−1} min(2^d,s)
point evaluations of the observer outdegree at explicitly rational times, with adaptive choice of query. In particular O(s log(W/s)+s), at most W−1 queries, and exact recovery of the optimizing clearance follows by ordinary breakpoint scan. W=1 needs zero extra evaluations. If n is not supplied, one extra query at t=1/(4W) gives it.

Proof. Let D(t)=Σ_v m_v 1_{0<{vt}<1/2}. On an unresolved interval [L,U], process faster speeds first, so all speeds >U have already been recovered. Set m=floor((L+U)/2), with L<U. Then U≤2m. At the rational t_m=1/(2m)−1/(8W²), every remaining speed v≤m contributes one, and every m<v≤U contributes zero: the former phase lies in (0,1/2), the latter in (1/2,1), including v=2m thanks to the left offset. There is no wrap on the remaining bank. The previously recovered speeds may wrap arbitrarily, but their contributions are explicitly known and can be subtracted.

Maintain the total multiplicity of unrecovered speeds and the exact multiplicity c in [L,U]. Query only if c>0 and L<U. Subtract contributions of all already known faster speeds from D(t_m), then subtract that answer from the total unrecovered multiplicity. This gives exactly the number c_hi in [m+1,U], since all as-yet-unrecovered speeds below L also contribute one. Recurse on [m+1,U] first with count c_hi, then on [L,m] with c−c_hi. Empty intervals require no samples and a single-site interval yields its multiplicity with no query. The algorithm follows a balanced binary interval tree in descending depth-first order. At depth d it visits at most min(2^d,s) nonempty nodes, and has no more than W−1 possible internal nodes. The stated count follows (take the smaller bound). The interval count is exact, not a heuristic monotonicity of D at arbitrary times; subtracting all faster recovered waves is what restores monotonicity.

For s=1,n known, at most ceil(log₂W) scalar evaluations; with n=1 this is information-theoretically necessary in worst case since each read has only two outputs. For distinct s=n, a generic information lower bound is log binom(W,n)/log(n+1), since each query has n+1 possible answers. No claim that the sparse compiler is fully optimal for n>1.

## A separate sign-erasure boundary

At m=1..W retain only absolute net degree jumps A_m=|Σ_{k≥1}(−1)^k m_{km}|. For DISTINCT speeds the binary m_m is uniquely recovered descending: the two possibilities are |B| and |B−1| for known integer B, always different. Thus even the sign of the jump can be discarded. For multiplicities this fails: [1,1,1,4] and [1,2,2,4] have the same complete absolute net-jump series at every contact (including multiplicity n=4). Their distinct supports {1,4} and {1,2,4} have maxima 2/5 and 1/3, respectively. Merely keeping locations of NONZERO net jumps fails even for distinct speeds: {1,5,6} and {2,5,6} have identical supports of net-jump times but maxima 2/7 and 4/11. These are stronger omissions than just discarding nonroot arcs. No positivity or continuity proof of general Lonely Runner follows.

## Archive lenses
- [hold-derivative Möbius descent](https://github.com/eliottcassidy2000/math/commit/c4747ae348f8eb0f7844d7b385463d736d674178): descending read removes known multiple contributions.
- [active square-wave reads](https://github.com/eliottcassidy2000/math/commit/05e2eb0593baa24890db9c9233001f8d0c480cbc): exact timed probes, not unlabeled activity count.
- [named rational-time finite bank](https://github.com/eliottcassidy2000/math/commit/6d91ee00282b2881fcf5d48d2cd6b17f0238487c): exact decodability, precision and sample efficiency are separate costs.

## Exact replay
20,464 complete input banks: every nonempty subset of [1,W] for W≤13, and every nonzero 6-coordinate multiplicity vector in {0,1,2,3}^6. No decoding failures. For three speeds 5,523,1011 at cap 1024 the algorithm used 27 point evaluations instead of 2048.

```js
function recover(counts){let W=counts.length,n=counts.reduce((a,b)=>a+b,0),found=new Int32Array(W),totalKnown=0,reads=0;
// D(t) at a common rational denominator, no floating point.
function degree(m,bank){let D=8*W*W*2*m,A=8*W*W-2*m,r=0;for(let i=0;i<W;i++){let z=((i+1)*A)%D;if(0<2*z&&2*z<D)r+=bank[i]}return r}
function visit(L,U,c){if(!c)return;if(L===U){found[L-1]=c;totalKnown+=c;return}
let m=(L+U)>>1, Dr=degree(m,counts)-degree(m,found),upper=n-totalKnown-Dr;reads++;if(upper<0||upper>c)throw Error("count");visit(m+1,U,upper);visit(L,m,c-upper)}
visit(1,W,n);if(found.some((v,i)=>v!==counts[i]))throw Error("recover");return reads}
let checks=0;for(let W=1;W<=13;W++)for(let s=1;s<1<<W;s++){recover(Array.from({length:W},(_,i)=>s>>i&1));checks++}
for(let m=1;m<4**6;m++){recover(Array.from({length:6},(_,i)=>m>>2*i&3));checks++}console.log(checks,recover(Array.from({length:1024},(_,i)=>[4,522,1010].includes(i)?1:0)))
```
