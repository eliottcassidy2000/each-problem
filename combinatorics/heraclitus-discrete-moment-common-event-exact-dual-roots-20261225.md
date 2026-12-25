# Exact finite moment bounds for a common event: adjacent-root duals

25 Dec 2026. Pure finite probability abstraction inspired by actual reading of [crypto-notes atlas map L181–260](https://github.com/anthropics/crypto-notes/blob/a9d52cd52f439085d5bcb306a8c318cd258878e9/notes/000001-threshold-ml-dsa/map.md#L181-L260), whose classification distinguishes jointly satisfied local conditions from marginal conditions. No implementation, protocol or security conclusion is used or inferred. The classical finite moment LP has a particularly simple exact staircase description, independently derived below.

Let K∈{0,1,…,n} count failed abstract tests, with known feasible first d moments E K^i (1≤i≤d≤n). We want the sharp possible range of P(K=0) over all probability laws on this integer interval consistent with the moments. This is also the exact range for exchangeable binary tests with the same aggregate intersection moments: given K, choose the K failed names uniformly.

For distinct positive integer roots r_1<…<r_d≤n put
    P_R(x)=∏_(j=1)^d (1−x/r_j).
Then the *upper* endpoint is the minimum E P_R(K) among root sets satisfying:
- r_1,r_2 are consecutive, r_3,r_4 consecutive, and so on;
- if d is odd the final unpaired root is n.

The *lower* endpoint is the maximum of zero and E P_R(K) among root sets satisfying:
- r_1=1;
- r_2,r_3 are consecutive, r_4,r_5 consecutive, and so on;
- if d is even the final unpaired root is n.

These candidates have O(n^floor(d/2)) choices for fixed d. All bounds are simultaneously sharp among distributions with the prescribed moments, no independence assumption.

## Proof

Use finite LP duality for maximizing/minimizing the mass at 0 with fixed moments. The upper dual is a polynomial of degree ≤d majorizing 1_{x=0} on all n+1 sites. It has P(0)≥1 and P(i)≥0 for i>0. There is an optimum with P(0)=1: divide by P(0) if it is greater than one (the nonnegative objective cannot increase). The feasible set in the remaining d coefficients is a pointed polyhedron, since a line would evaluate to zero at all n positive sites as well as zero, contradicting degree ≤d. The bounded LP optimum has a vertex. At a vertex at least d independent constraints bind at positive sites, giving precisely d distinct positive roots; the Vandermonde evaluations are independent and P(0)=1 fixes the scalar. Starting with positive sign before the first root, the polynomial alternates sign at each simple root. Nonnegativity on the positive integer nodes means every negative interval contains no interior integer, so roots in odd-even order are adjacent; if the final sign is negative, the last root must be n. Conversely these conditions suffice.

For the lower dual, Q(0)≤1,Q(i)≤0 for i>0. The zero polynomial always works. If the optimal expectation is positive, Q(0)>0 and normalizing it to one cannot decrease the objective. The same vertex argument now forces d distinct positive roots. The interval before the first root must contain no positive integer, hence r_1=1; the subsequent positive intervals force the even-odd adjacent pairs; when the final sign is positive, the last root is n. If the optimum is zero, none of these candidates can have positive objective. Strong duality proves both sharp endpoints. At a nonzero optimum the extremal primal law can be taken supported on 0 and the candidate roots by complementary slackness. This argument does not require that all d moments be independent at a particular law.

## Two-moment illustration

Let m=EK>0 and η=E[K(K−1)], n≥2. Then the upper endpoint is
    1 + (η−2km)/(k(k+1)),
where k=floor(1+η/m), capped at n−1. A sharp law has support {0,k,k+1}; its weights at the two positive sites are ((k+1)m−EK²)/k and (EK²−km)/(k+1). The lower endpoint is max(0,1−m+η/n), from roots 1,n. If positive it is attained by weights η/[n(n−1)] at n, m−η/(n−1) at 1, and the remainder at 0. If zero, the moment point belongs to the convex hull of the nodes 1,…,n, as also guaranteed by strong duality. If m=0 the probability is one outright.

This is a finite moment obstruction: even pairwise moments can leave a broad interval of possible all-success rates. It is not a theorem determining consecutiveness or prime adjacency, or a bound on a particular system of tests.

## Exact sign replay

The following enumerates all 5,798 root sets for n≤12,d≤6, checking both signs at all physical sites; 949 sets qualify for one or both bounds. The proof supplies sharpness, not a numerical optimization tolerance.

```js
let count=0,facets=0;
function choose(n,k,start=1,a=[]){if(!k)return[a];let o=[];for(let j=start;j<=n-k+1;j++)o.push(...choose(n,k-1,j+1,[...a,j]));return o}
for(let n=1;n<=12;n++)for(let d=1;d<=Math.min(n,6);d++)for(let roots of choose(n,d)){
 let vals=Array.from({length:n},(_,i)=>roots.reduce((s,r)=>s*(r-(i+1)),1));
 let upper=vals.every(x=>x>=0),lower=vals.every(x=>x<=0);
 let U=true;for(let j=0;j+1<d;j+=2)U&&=roots[j+1]===roots[j]+1;if(d%2)U&&=roots[d-1]===n;
 let L=roots[0]===1;for(let j=1;j+1<d;j+=2)L&&=roots[j+1]===roots[j]+1;if(d%2===0)L&&=roots[d-1]===n;
 if(U!==upper||L!==lower)throw Error([n,d,roots]);count++;if(U||L)facets++;
}
if(count!==5798||facets!==949)throw Error("sign census");
```

Three archive connections: [fourth-moment contact-shell stability](https://github.com/eliottcassidy2000/math/commit/0a269c9509884cf65624ceea0d3ffe407285b6da), [integer carry-boundary all-moment comparison](https://github.com/eliottcassidy2000/math/commit/e3ffa746fac27fe8b8a2a5f03f6cd4746300d55d), and [multi-linear inclusion-exclusion obstruction](https://github.com/eliottcassidy2000/math/commit/fe3e53314a8193baeb04d5e48d3231eefab2f124). Their common thread is that retaining moments but not all named overlaps restricts what can be asserted. Hadamard's recent invisible triangle-flip count and Euler's new product-wheel covariance give examples where the positive integral support of a count must be kept; the present dual gives the sharp information bound if one knows only its first d scalar moments.
