# Transfer 756 — KPS S17: exact cluster-gcd phase projection beats the density tariff
Logical index 3038, source [S17](https://github.com/eliottcassidy2000/math/commit/6d0e075136cb5079c6ef95850b57f1e515561ea0). Read actual [cluster-gcd draft](https://github.com/eliottcassidy2000/math/blob/6d0e075136cb5079c6ef95850b57f1e515561ea0/03-artifacts/drafts/cluster-gcd-ladder-kps-S17.md) and [LRCMultiFoldRows.lean](https://github.com/eliottcassidy2000/math/blob/6d0e075136cb5079c6ef95850b57f1e515561ea0/04-computation/lean/TournamentH7/TournamentH7/LRCMultiFoldRows.lean). Source corrected multi-fold law at l=4,5 with actual witnesses 17/155,19/155; kernel statements give the corresponding lower bounds, not maximizer upper bounds. Source cluster-gcd argument: if a set T of retained runners has a 2/25-margin at t0 and common gcd d, every t0+j/d retains that margin; if full bank has no such point, all these d marks must be blocked by the remaining C of c<=6 labels. Source bounds every single-arc count by (4/25)d+2|w|, hence d≤50Σ|w|/(25−4c). This is a conditional reduction using the stated retained-card margin; no unrestricted LRC claimed.

## 1. Exact single-label ceiling
Let b=4/25, g_w=gcd(d,|w|), d'=d/g_w. The d marks under w give a rotated equally spaced d'-grid with multiplicity g_w. A connected OPEN circular arc of length b<1 contains at most ceil(b d') distinct points. Proof: unwrap at its own left endpoint, not at zero. If it contains m points, the first and last have separation (m−1)/d' strictly below b, giving m≤ceil(b d'). This maximum is achievable by shifting the grid so that its first and last point are strictly in the arc (including when b d' is integral). Thus every fully blocked grid satisfies
\[
d\le\sum_{w\in C}g_w\left\lceil\frac{4d}{25g_w}\right\rceil,
\qquad (25-4c)d<25\sum_{w\in C}g_w\le25\sum_{w\in C}|w|.
\]
This replaces +2|w| by the actual circular gcd multiplicity and a strict one-unit tariff; if 25 divides d/g_w, the ceiling costs zero excess. The sum bound is necessary, not sufficient, because the unfavorable rotations need not agree on one common phase.

## 2. Exact phase-uniform projection, including endpoint-only good marks
For a fixed complement C define G={t in R/Z: ||wt||>=2/25 for every w in C}. It is a finite closed union of intervals and isolated points with rational endpoints. Write π_d(t)=dt mod 1. A fully blocked rotated d-grid exists iff π_d(G)≠R/Z:
indeed the fiber of π_d at x consists exactly of one set of d equally spaced marks, so a phase x misses G exactly when its fiber is fully blocked. Conversely if π_d(G)=R/Z then at EVERY phase, at least one mark is good for C. If T has a 2/25 good mark and gcd(T)=d, that fiber consists entirely of good T marks, so the full bank is loose. This is stronger than the independent-label ceiling and is a necessary-and-sufficient *phase-uniform* test. It does not assert the actual good T fiber hits a particular bad phase when π_d(G) is not full.

The exact compiler uses D=25 lcm(|w|:w∈C). Sort all endpoints (25j±2) D/(25w) modulo D, and evaluate the strict/weak margins both at each endpoint and each open interval midpoint. Include even isolated G-points. For each closed good interval [a,b] in those integer coordinates, its π_d image has width d(b−a); if ≥D, it already covers the phase circle. Else take endpoints da mod D and da mod D+d(b−a), splitting at D. Merge closed projected intervals. Their union exhausts [0,D] iff all phases have a good mark. This is exact integer arithmetic, not a sampling heuristic. To test all admissible gcds, use the strict ceiling tariff in §1 to bound d first.

## 3. New explicit ladder census
For the source floating seven-cluster C={1,2,3,4,5}, the source bound was d≤150. The exact ceiling allows at most d=40; the phase projection in fact excludes every d except {1,2,3,4,5,7}. At d=6 it excludes fully blocked copies and at d=7 it does not: admissibility need not be monotone. This reduces the source common multiplier S to <=7, conditional only on its stated good retained-card hypothesis. The numerical 7 is actual phase compatibility, not a special prime assumption.

| C | source upper floor | max satisfying ceiling | phase-uniform obstruction list |
|---|---:|---:|---|
| 1 | 2 | 1 | 1 |
| 1,2 | 8 | 2 | 1,2 |
| 1,2,3 | 23 | 6 | 1,2,3 |
| 1,2,3,4 | 55 | 14 | 1,2,3,4 |
| 1,2,3,4,5 | 150 | 40 | 1,2,3,4,5,7 |
| 1,2,3,4,5,6 | 1050 | 276 | 1,2,3,4,5,6,7,13 |
| 2,3,8 | 50 | 8 | 1,2,3,4,8 |
| 3,7,11 | 80 | 11 | 1,2,3,7,11 |
| 5,9,13,17,23 | 670 | 69 | 1,2,3,4,5,8,9,13,17,23 |

The listed d are precisely those for which SOME rotated grid has all its marks in the strict union of the complement's danger combs; not claims that any spectral-gap violator exists there. 1,043 exact comparisons against a separate enumeration of every phase event and midpoint agree. Counting is independent of the S17 finite controls. The algorithm extends to banks of size>=7 without the finite universal tariff (one still needs a finite d bound).

Replay:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
function build(W){const D=25*W.reduce(lcm,1);let E=new Set([0,D]);
 for(const w of W){let s=D/(25*w);for(let j=0;j<w;j++){E.add(((25*j+2)*s)%D);E.add(((25*j-2)*s%D+D)%D)}}
 let X=[...E].sort((a,b)=>a-b),I=[];
 function ok(z){return W.every(w=>{let a=(w*z)%(2*D);return Math.min(a,2*D-a)*25>=4*D})}
 for(let i=0;i<X.length;i++){if(ok(2*X[i]))I.push([X[i],X[i]]);if(i+1<X.length&&ok(X[i]+X[i+1]))I.push([X[i],X[i+1]])}
 return {D,I,X}}
function covered(D,I,d){let A=[];for(let [a,b] of I){let len=d*(b-a);if(len>=D)return true;let l=(a*d)%D,r=l+len;if(r<=D)A.push([l,r]);else A.push([l,D],[0,r-D]);}A.sort((a,b)=>a[0]-b[0]);let e=0;for(let [l,r]of A){if(l>e)return false;e=Math.max(e,r)}return e===D}
function brute(W,D,X,d){let E=[...new Set([0,D,...X.map(x=>x*d%D)])].sort((a,b)=>a-b),den=2*d*D;const bad=z=>W.some(w=>{let r=w*z%den;return 25*Math.min(r,den-r)<2*den});for(let i=0;i<E.length-1;i++)for(let z of [2*E[i],E[i]+E[i+1]]){let all=true;for(let j=0;j<d;j++)if(!bad(z+2*j*D)){all=false;break}if(all)return true}return false}
let checks=0,rows=[];for(let W of [[1],[1,2],[1,2,3],[1,2,3,4],[1,2,3,4,5],[1,2,3,4,5,6],[2,3,8],[3,7,11],[5,9,13,17,23]]){let {D,I,X}=build(W);let N=Math.floor(25*W.reduce((a,b)=>a+b,0)/(25-4*W.length));let cs=[],ps=[];for(let d=1;d<=N;d++){let C=W.reduce((sum,w)=>{let g=gcd(w,d);return sum+g*Math.ceil(4*d/(25*g))},0)>=d;if(C)cs.push(d);let U=!covered(D,I,d);if(U)ps.push(d);if(U!==brute(W,D,X,d))throw Error("mismatch");checks++}rows.push({W,ceilingMax:cs.at(-1),trueMax:ps.at(-1),trueList:ps})}console.log({checks,rows})
```

Three fresh archive lenses: [seven-wall Fano gcd discrepancy](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-1166-seven-wall-fano-gcd-discrepancy.md) preserves endpoint ownership; [safe-box folded boundary](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/07-reflections/lrc-safe-box-connection-atlas-s569.md) distinguishes short relations from safe measure; [pincer calculus](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/hypotheses/HYP-2123-lrc-pincer-calculus.md) keeps the actual hinge. Peer [marked endpoint sweep](https://github.com/eliottcassidy2000/each-problem/commit/62de383cb216535cb0b769bb1023a05c29f70129) specifically prices the same simultaneous-folding distinction; here the observable is the entire phase-circle image of the good set, not net arc counts. Atlas: across-fold seam and fixed-fiber ledger. Next test: retain the actual T-safe phase image rather than only showing it is nonempty; this could eliminate d in the small exceptional list. No proof for small-gcd arbitrary tops or unrestricted LRC.
