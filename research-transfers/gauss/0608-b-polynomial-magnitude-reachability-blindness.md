# Transfer 608 — three exact blindness fences for the proposed knot/tournament bridge

Source [KPS S70](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e), which proposes the directed Tutte B-polynomial, magnitude/path spectral sequence and reachability homology as routes to Hamilton categorification. We use the actual definitions, not the names of the theories.

## Awan–Bernardi two-color fence

The [B-polynomial, Theorem 3.1](https://arxiv.org/html/1610.01839v3) sums over q-colorings of vertices, weighting arcs between unlike colors by y or z according to their relative color order. For tournaments let s_i be centered skew score outdegree minus indegree. At q=2, choosing one color class U of size t gives total unlike arcs D=t(n−t), and directional difference ∑_(i∈U)s_i, because the internal sign sums cancel. Thus

`B_T(2,y,z)=∑_(U⊆V) y^((D+∑_U s_i)/2) z^((D−∑_U s_i)/2).`

Swapping conventions for y,z makes no difference to the sum. This polynomial is entirely determined by the unordered score multiset; it cannot generally recover H. More generally B_T(q,t,t) is independent of T, since a pair of unequal colors contributes one arc regardless of its orientation. At z=0, only weakly forward colorings survive: every SCC must have one common color, and the sequence of colors of the SCCs is weakly increasing. Hence this specialization records only the ordered SCC sizes, not the internal tournaments. This last statement is a specialization of their general acyclicity mechanism.

Exact five-vertex witness: row masks (24,5,1,6,14) and (16,9,3,5,14) both have sorted outdegrees 1,2,2,2,3 and respectively H=11,15. Therefore their full two-color polynomials coincide. Three colors already distinguish the pair, e.g. the coefficient of y⁴z⁴ differs by −18 (first minus second), found by direct enumeration of all 3⁵ colorings. So this does not preclude a relation involving the full trivariate B-polynomial.

## Hepworth–Roff reachability fence

[Reachability homology](https://arxiv.org/html/2312.01378v3) is the normalized nerve homology of the vertex reachability preorder. For any nonempty tournament its SCC quotient is a total directed order. Every vertex reaches any chosen vertex r in the last SCC. Thus r is a terminal object of the thin reachability category, and its nerve is contractible (append r to a simplex for the usual cone homotopy). Reduced reachability homology vanishes, ordinary H_0 is Z and all higher groups vanish, for every nonempty tournament. This is a decisive limit on categorifying H by this unfiltered final invariant: it forgets everything except nonemptiness. The conclusion does not apply to intermediate path homology, which can be nontrivial. The [Asao spectral sequence](https://arxiv.org/abs/2201.08047) relates magnitude and path homology before the final target; the intermediate cancellations are the relevant question.

## Magnitude Euler fence on regular boards

For a regular tournament on n=2m+1≥3 vertices, every missing direct arc u→v has a two-step path: the m out-neighbors of u and m in-neighbors of v are subsets of the same n−2=2m−1 available names and intersect. Thus from each vertex there are m distance-one and m distance-two choices. In the magnitude chain complex the generators at chain degree k and length ℓ are tuples with consecutive names unequal and total directed distance ℓ. Consequently their length-graded rank generating function at degree k is exactly n[mq+mq²]^k. Taking the alternating chain degree Euler sum yields

`Mag_T(q)=n/[1+m(q+q²)]`

as a formal power series (coefficientwise finite since any nonidentity step costs ≥1). This is the Euler series, not the separate bigraded homology groups. It is identical across all regular tournaments of a given order. On seven names take circulant steps {1,2,3} (H=175) and Paley steps {1,2,4} (H=189). Thus even before reachability collapse the magnitude Euler series can miss Hamilton counts.

### Replay (B and H)
```js
function hist(A,q){let n=A.length,M=new Map;for(let c=0;c<q**n;c++){let a=[],x=c;for(let i=0;i<n;i++)a.push(x%q),x=Math.floor(x/q);let u=0,v=0;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(A[i]>>j&1){u+=a[i]<a[j];v+=a[i]>a[j]}let k=u+","+v;M.set(k,(M.get(k)||0)+1)}return M}
function H(A){let n=A.length,N=1<<n,D=new Int32Array(N*n);for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(D[m*n+i])for(let j=0;j<n;j++)if((A[i]>>j&1)&&!(m>>j&1))D[(m|1<<j)*n+j]+=D[m*n+i];return D.slice((N-1)*n).reduce((a,b)=>a+b,0)}
let A=[24,5,1,6,14],B=[16,9,3,5,14];console.log(H(A),H(B),hist(A,3).get("4,4")-hist(B,3).get("4,4"));
for(let S of [[1,2,3],[1,2,4]])console.log(H(Array.from({length:7},(_,i)=>S.reduce((r,j)=>r|1<<((i+j)%7),0))));
```

## Historical crosswalk
* [Product-sum ternary uniqueness](https://github.com/eliottcassidy2000/math/commit/df9add1932e81ecff5896c60f432da60dea5f038) illustrates why two registers need not retain all three variables.
* [Covering-min phase cloud](https://github.com/eliottcassidy2000/math/commit/c64caff335e3babf8f73813c8a01bb335da515a2) keeps literal contact marks separately from the observer.
* [Rational witness gate and region partition](https://github.com/eliottcassidy2000/math/commit/7bd052cd7de73427c69af4b84701526f55566a02) separates existence of a witness from equivalence of two summaries.
The recent [rank-two spectral gauge](https://github.com/eliottcassidy2000/each-problem/commit/0659254492c3b3ac2931ed4c0800cda54eb694f6) likewise gives a physical failure of an unmarked observer. These are precise negative controls, not a proof that no enriched categorification is possible.