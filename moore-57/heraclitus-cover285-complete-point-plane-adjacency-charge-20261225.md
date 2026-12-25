# Degree-57 Moore change-cover 285: complete-point projective obstruction and resolved-shore adjacency charge

25 Dec 2026. Conditional theorem: any two actual Moore-57 graphs whose adjacency difference has a vertex cover C of size c≤285 are isomorphic, by a permutation supported in C plus at most six outside vertices. This builds on [cover273's equality plane](https://github.com/eliottcassidy2000/each-problem/commit/056172f34ec2c77f9eb78ee62b07086895425a98), [cover272 discounted partial stars](https://github.com/eliottcassidy2000/each-problem/commit/c3dadaffc6122664d6b30543a3c28c396d1a8a55), and Lagrange's subsequent near-plane and matching-budget handoffs. The new proof uses the seven named row groups, not a general near-plane completion theorem, and charges the actual internal edges of the unresolved shore in the pair bound. No unrestricted degree-57 existence assertion.

## 1. A 43-row nonstar remains impossible with twelve excess slots
In the prior K-bound, for B=227 and s=29,j=7 (also at every lower row cap), the algebraic maximum is43 and its unique maximizing parameters are (k,a,b,B0)=(7,6,6,36). Thus a 43-row nonstar clique with a 7-or-smaller seed has seed size7, seven groups of six rows, and each row size≥7. The seed and rows use baseline excess budget215. There are at most 12 excess sites beyond this baseline, hence at most 12 exceptional nonseed rows of size greater than7.

A point outside the seed that belongs to a size-seven row is *complete*: the row's six offseed points must meet all six rows in each other group, each exactly once. Thus each offseed point of such a row belongs to precisely one row of each of the seven groups. Let P denote all complete points. For any pair of groups, 36 cross-row pairs meet in 36 distinct points; all except the pairs between exceptional rows have a complete intersection. If some group has no exceptions, |P|=36. Otherwise all seven contain exceptions; at most 12 exceptional rows ensures at least two groups have exactly one each, giving |P|≥35. Always |P|≤36.

Within each group, the six rows partition P, with each row containing at most six complete points (compare its intersections in a different group). If |P|=36, keep the complete points and discard every incomplete one. Every row then has exactly six retained offseed points, and every pair of different-group rows intersects once. If |P|=35, each group has exactly one row with five complete points, all others six. Between any two groups, the unique missing complete intersection is exactly between their two deficient rows; insert one new point on all seven deficient rows, and discard every incomplete point. In both cases the seed and the 42 rows, with their complete or newly completed points, form 43 seven-point rows on 43 points, any pair meeting once. Every point pair is covered once by pair counting. Thus a finite projective plane of order6 would exist, impossible by [Bruck–Ryser 1949](https://doi.org/10.4153/CJM-1949-009-2). This directly proves the required near-equality exclusion without invoking completion of arbitrary 31- or 38-line configurations.

## 2. Recovery through 285
It suffices to treat 279≤c≤285 after the peer's cover278 extension; the same proof also covers 274..278 with the harmless larger outside denominator used below. Alternatively run the following for 274..285 with outside bound 2976 and identical arithmetic. Choose X as original rows of size≥44. Seven such rows would have union at least 7·44−21=287>285, so t≤6. Excess budget c−58≤227. Ordinary feasible-star recovery gives the s43, j6, K48, H49 pass, leaving s≤floor((285+6)/10)=29. Then the refined j7 bound above gives K≤42 and threshold H43; new cap ≤18. Exhaust singleton rows each time.

Apply the discounted partial-star completion lemma of cover272 at s=18, using z omitted neighbours and budget B_z=227−42z. All chosen thresholds exceed 18, so an oversized feasible clique gives complete retained star by meeting every one of its rows, independently of the omitted incidences in the other graph. Exact table:
|z|B_z|j|K|H_z|lower internal degree|
|---:|---:|---:|---:|---:|---:|
|0|227|7|42 (actual)|43|15|
|1|185|6|37|38|19|
|2|143|6|31|32|24|
|3|101|5|25|26|29|
|4|59|4|21|22|32|
|5|17|2|19|20|33|
z6 is impossible by budget. Thus every remaining centre satisfies d_C(v)≥15+3d_X(v).

## 3. Unresolved-shore enhanced Jensen bound
As before R0 is the unresolved set, r=|R0|, S=Σ d_C(v), Z=Σ d_X(v), E=57r−S−Z, so S≥15r+3Z and Z≤r+15. No-private incidence gives r(57−r)≤c+15≤300, excluding 6..51. For r≥52 use M=2976 as an upper bound on the physical retained outside sites for c≥274.

**New internal charge:** let T=Σ_(v∈R0)d_R0(v)=2e_A(R0) in the actual graph being counted. The number of common-neighbour pairs for R0 is at most binom(r,2)−e_A(R0), since adjacent pairs cannot share a neighbour. Count contributions from C split into R0 and C\R0. Adding T to the twice-pair count cancels the linear term for the R0 rows. Thus for r<c the internal bound together with adjacency exclusion is
    T²/r+(S−T)²/(c−r)−(S−T)
      ≥ S²/c−S+Sr/c−r(c−r)/(4c),
by completing the square in T. For r=c the same final bound is S²/c (direct Jensen). For fixed S,r this bound decreases with c since it is (S+r/2)^2/c−S−r/4, so replace c by285.

Outside rows still contribute max(E,E²/M−E). Therefore
    r(r−1) ≥ (S+r/2)^2/285−S−r/4+max(E,E²/2976−E).
This right side is increasing in S≥15r+3Z: the derivative on the linear branch is 2(S+r/2)/285−2, and on the quadratic branch 2(S+r/2)/285−2E/2976; both positive because r≥52 and E≤42r. At S=15r+3Z, E=42r−4Z≥0, each branch is increasing in Z: derivatives 6(S+r/2)/285−7 and 6(S+r/2)/285+1−8E/2976, positive. Thus evaluate at Z=0,S=15r,E=42r. Exact integer scan 52..285 excludes all r (positive excess at least 790). Hence r≤5.

## 4. Deferred matching net charge
After aligning recovered columns and arbitrary residual labels, use the prior same-sign edge inequalities. Seven disjoint same-sign changes would yield
    399 ≤ Σ_(u∈U)d_C(u)+Σ_(u∈U)d_X(u)+Σ_(v∈V)d_R0(v),
where U has 14 endpoints and V seven distinguished endpoints. In the same actual graph, outside X common-neighbour incidences consume the available U-pair bank. Thus the sharp internal-neighbour union bound is
    Σ_(u∈U)d_C(u) ≤ c+84 − Σ_(x∈X) binom(d_U(x),2).
Each x net term d_U(x)−binom(d_U(x),2) is ≤1, so total X net charge≤6. For the seven distinguished sites, Σ binom(d_R0(v),2)≤binom(5,2)=10. If their R0 incidence total were ≥16, discrete convexity (as equal as possible) would give at least 11 pairs, impossible. Hence that charge≤15. Altogether 399≤c+84+6+15≤390, contradiction. The residual changed-cover is ≤24+6+5=35, closed by the earlier ≤56 small-cover theorem. All relabeling support lies in C∪X.

## Exact arithmetic
```js
function K(s,j,d){let q=0,w=[];for(let k=2;k<=Math.min(s,j);k++)for(let a=1;a<s;a++)for(let b=1;b<=a;b++){let R=d-(k-2)-a*(b-1);if(R<0)continue;let B=a===1?(k-1)*b:Math.min((k-1)*b,Math.floor(R/(a-1)));if(B>=b){let v=1+a+B;if(v>q){q=v;w=[]}if(v===q)w.push([k,a,b,B])}}return [q,w]}
if(K(43,6,227)[0]!==48||JSON.stringify(K(29,7,227))!=="[43,[[7,6,6,36]]]"||JSON.stringify(K(18,7,227))!=="[43,[[7,6,6,36]]]")throw Error("equality");
for(let [z,j,k,h] of [[1,6,37,38],[2,6,31,32],[3,5,25,26],[4,4,21,22],[5,2,19,20]]){let d=227-42*z;if(K(18,j,d)[0]!==k||Math.max(k+1,Math.floor(d/(j-1))+1,19)!==h||58-h-z<15+3*z)throw Error("discount")}
for(let r=52;r<=285;r++){let S=15*r,E=42*r,C=285,M=2976;
 let internal=(2*S+r)**2-4*C*S-C*r;
 let target=4*C*r*(r-1);
 let lin=M*(internal+4*C*E-target),quad=M*(internal-4*C*E-target)+4*C*E*E;
 if(Math.max(lin,quad)<=0)throw Error("large r");
}
```

Three archive lenses: [hidden-cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [relative acyclicity through deletion](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753), and [shared-apex incidence budget](https://github.com/eliottcassidy2000/math/commit/ada4b759a38c2f4422550dbb3e6e66c523cf67c4). The next possible nonstar at c286 allows thirteen extra slots, so a seven-group pattern (1,2,2,2,2,2,2) is the first not handled by the two-group complete-point completion. This is a boundary of the method, not a counterexample or a theorem on existence.
