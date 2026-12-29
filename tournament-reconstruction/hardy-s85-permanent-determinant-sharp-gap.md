# Permanent–determinant separation at every order: one-return cycle-cover product

Transfer S85 from the [archived March 14 session](https://github.com/eliottcassidy2000/math/commit/58d50d0f9a252ba8476cf38b076b88a95347190b). Here A is the ordinary zero-diagonal 0/1 directed adjacency, not the skew matrix. H denotes Hamilton paths; the permanent counts spanning directed cycle covers, not H.

For any tournament let C_T(z) be the generating polynomial of vertex-disjoint directed cycles covering every vertex, weighted by z per cycle. Then per A=C_T(1), det A=(-1)^n C_T(-1). If E,O are the counts of covers with even and odd numbers of cycles, per²−det²=4EO. Every component cycle has size at least three, so the difference is identically zero through n=5.

**Theorem.** For every n≥6 the smallest *positive* value of per²−det² on strong tournaments is exactly 4. In fact there is a strong tournament with per A=2 and det A=0 at every such order.

More generally let a₁,…,a_k≥3, k≥2, of sum n. In each shore use the transitive order except reverse its end edge (max→min), then direct every cross arc forward in shore order except reverse the edge from the first shore's minimum to the last shore's maximum. This tournament is strong, and its exact cycle-cover polynomial is

C(z)=z^k+z∏_(2≤i≤k−1)[(2^(a_i−2)+1)+(2^(a_i−2)−1)z].

The resulting numerical identities are

per A = 1+2^(Σ_(2≤i≤k−1)(a_i−1)),
det A = (-1)^n [(-1)^k−2^(k−2)].

The empty middle product for k=2 gives C=z²+z and the sharp gap 4. Thus determinant zero is possible even with an actual Hamilton cycle and only two spanning covers. The positive gap lower bound follows from integer E,O≥1 and is achieved at every order, with any split n=a₁+a₂≥6.

Proof: each internal cycle must contain its shore's two extreme vertices. A complete internal cycle cover is the unique Hamilton cycle, since its increasing portion is forced. A cover with no global return edge must therefore be the k individual shore cycles. A cover using the global return edge has exactly one cross-shore cycle, going monotonically through some subset of the shores from the first minimum to the last maximum. Its first and last shores must be used in full, since their respective required endpoints are already used and the remaining sites have no internal directed cycle. Their traversals are forced increasing. For an intermediate shore taken in full, its directed Hamilton path is either the unique increasing path, or uses the end-return edge, in which case each of the a_i−2 other vertices may be assigned freely to the increasing run before the maximum or that after the minimum. This gives 2^(a_i−2)+1 options. If not taken in full, the extrema must remain for the residual local cycle, and at least one additional site must remain. The global cycle can take any proper subset, including the empty subset, of the a_i−2 internal sites in increasing order, with exact count 2^(a_i−2)−1; the residual cycle is unique. There are no other covers since any cross-shore cycle must use the single backward global arc. This gives the displayed polynomial by independent choices at intermediate shores, preserving actual cover signs.

Also for a general single return from b∈B to a∈A in an ordered join, write P(X)=per X and D(X)=det X, and M_{ij}(X) for the submatrix with row i and column j removed. With A,B now denoting the individual matrices, the exact identities are
P(T)=P(A)P(B)+(Σ_i P(M_ia(A)))(Σ_j P(M_bj(B)))−P(M_aa(A))P(M_bb(B)),
D(T)=D(A)D(B)−(Σ_i (−1)^(i+a)D(M_ia(A)))(Σ_j (−1)^(b+j)D(M_bj(B)))+D(M_aa(A))D(M_bb(B)).
Here i and j run over their respective shores. Any nonlocal permutation must use the return edge b→a and exactly one forward cross edge i→j; the excluded old arc a→b removes the product of diagonal minors. The signed cross term is minus the product of the two cofactor sums, via the block transposition of one selected column between shores. These formulas require no inverses and work even on singular matrices.

Exact replay: all 175 ordered block compositions with total 6–15, all a_i≥3, using independent subset permutation DP for the permanent and determinant, agree.

```javascript
function comps(n,k){if(k===1)return n>=3?[[n]]:[];let a=[];for(let x=3;x<=n-3*(k-1);x++)for(let y of comps(n-x,k-1))a.push([x,...y]);return a}
function pop(x){let j=0;while(x){x&=x-1;j++}return j}
function calc(ns){
 let n=ns.reduce((a,b)=>a+b),start=0,A=Array(n).fill(0);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)A[i]|=1<<j;
 for(let b of ns){A[start]^=1<<(start+b-1);A[start+b-1]|=1<<start;start+=b}
 A[0]^=1<<(n-1);A[n-1]|=1;
 let P=Array(1<<n).fill(0),D=P.slice();P[0]=D[0]=1;
 for(let s=0;s<(1<<n)-1;s++){let i=pop(s);for(let b=A[i]&~s;b;b&=b-1){let k=b&-b,t=s|k;P[t]+=P[s];D[t]+=D[s]*(pop(s&~(k-1))%2?-1:1)}}
 let per=1+2**ns.slice(1,-1).reduce((a,b)=>a+b-1,0),det=(-1)**n*((-1)**ns.length-2**(ns.length-2));
 if(per!==P.at(-1)||det!==D.at(-1))throw Error(ns);
}
let count=0;for(let n=6;n<=15;n++)for(let k=2;k<=Math.floor(n/3);k++)for(let ns of comps(n,k)){calc(ns);count++}
console.log(count)
```

Three source lenses: [one-apex port-chain transfer THM-5070](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/01-canon/theorems/THM-5070-port-chain-transfer-for-odd-cycle-packing-counts-and-ternary-coverage-to-a-million.md), [permanental companion THM-506](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/01-canon/theorems/THM-506-permanental-companion.md), [first-return isolation THM-1770](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md). Nemenyi's [all-order nonreal odd-cycle PACKING family](https://github.com/eliottcassidy2000/each-problem/commit/9af6f2d989f3b7b9738b8a8cea2ea9f4484f3cc2) is a related but different polynomial, allowing uncovered sites and only odd cycles. Here requiring full coverage removes almost all intermediate choices, while keeping signed parity. No claim that permanent or spectrum determines H, or that this solves Chan–Pak.