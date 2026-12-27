# Transfer 623/5047: exact two-zone AP gap law and whole-core full-gap count

Source [S128c73 / THM-1145](https://github.com/eliottcassidy2000/math/commit/092cd6c88d4b9f1ad387349a969ab155caca87c4). Its table had twice as many bad indices as its longest run: there are two reflection-related bad phase zones, not one global contiguous run. We resolve the tightly clustered AP profile exactly, rather than extrapolate the sampled run width. This is stronger local information than the existence theorem for close AP packets in [622](https://github.com/eliottcassidy2000/each-problem/commit/226a2eba5e3c20a8057a6f431322d261cb038ba8).

## 1. Exact bad phase zones

Let speeds be k,k+d,k+2d,k+3d, epsilon=d/k<=1/100, k,d positive integers. On the complete k-gap of index j (0<=j<k), use x=k t-j in (1/14,13/14), z={dj/k}. A tooth of faster speed k+i d has center (n-i z)/(1+i epsilon) with radius 1/[14(1+i epsilon)], for integers n. Let W_j be largest surviving interval length in physical t, and put r=1/[7(1+3 epsilon)]. A gap is bad iff k W_j<=r.

The exact criterion is
```
l=(10-3 epsilon)/42,
u=(4-5 epsilon-39 epsilon^2)/(14(1+3 epsilon)).
bad iff z∈[l,u] OR z∈[1-epsilon-u,1-epsilon-l].
```

Proof of exhaustiveness: use the centered coordinate x'=k t-(j+1/2) ∈(-3/7,3/7) and midpoint phase z'={d(j+1/2)/k}. Ignoring the drift i epsilon x' gives four equal-width teeth on the phase circle at an anchored rotation of {0,z',2z',3z'}. The phase error on the base gap is <=9 epsilon/7. Let g(z') be the largest spacing of the four ideal centers; its uncut ideal gap eroded by phase drift on both sides gives k W_j >= max(0,g(z')-1/7-18 epsilon/7). This gap is within the original base gap because the anchor tooth is among those enlarged. Thus bad implies g(z')<=T= r+1/7+18 epsilon/7<1/3. By reflection reduce z' to [0,1/2]. If z'>=1/3 the center gap of length z' already exceeds T. Otherwise gaps are z',z',z',1-3z', so z'∈[(1-T)/3,T]. Consequently either z or its reflected phase {-z-epsilon} is in [11/50,8/25] (use epsilon<=.01 and T<=2/7+18/700). Reflection t→1-t sends j→k-1-j exactly.

Within that phase interval, one and only one tooth of each of the three faster combs can intersect the k-gap: the tooth n=1. Indeed n<=0 is left of the base gap and n>=2 is to its right; direct inequalities using 11/50<=z<=8/25 and 0<epsilon<=1/100 suffice. The four ordered candidate lengths in units of 1/k are
```
g0=(13/14-3z)/(1+3e)-1/14,
g1=(13/14-2z)/(1+2e)-(15/14-3z)/(1+3e),
g2=(13/14-z)/(1+e)-(15/14-2z)/(1+2e),
g3=13/14-(15/14-z)/(1+e).
```
Here e=epsilon; left/right endpoint order is the same, so even in the case of overlap the true longest piece is max(0,g0,g1,g2,g3). The decreasing g0<=r requires z>=l, and the increasing g1,g2,g3 each impose an upper bound. Their roots respectively are (4-5e)/14, (4+e-29e²)/[14(1+3e)], and u. The third root is the smallest: the first minus third is 6e(2e+1)/[7(1+3e)]>0 and the second minus third is e(5e+3)/[7(1+3e)]>0. This proves the criterion, since both predicted bands lie within the branch or its reflection. Their width is
```
u-l = (1-21e-54e²)/(21(1+3e))
     = 1/21 - 2e(9e+4)/(7(1+3e)).
```

## 2. Exact worst-gap formula, including rounding
The same branch gives a V-shaped local maximum-gap law, not only an indicator. Define
```
z*=(7+e-21e²)/(14(2+3e)),
v(z)=max(g0(z),g3(z)).
v(z*)=3(1+6e)/(14(2+3e)).
```
At z* both middle gaps g1,g2 are strictly smaller (substitution gives differences respectively e(18e+5)/[7(1+2e)(1+3e)] and e(18e²+24e+5)/[7(1+e)(1+2e)(2+3e)]). For z<z*, g0 increases as z decreases while the other three decrease. For z>z*, g3 grows faster than g1,g2. Thus the branch's longest gap is exactly v(z).

Let g=gcd(k,d), h=g/k, and z-=h floor(z*/h), z+=h ceil(z*/h). These are both in the valid branch ([11/50,8/25]), since h<=e<=.01. The upper candidate satisfies v(z+)<=v(z*)+h<r (e<=.01, directly from formulas), so there is at least one bad gap. Every bad gap is in this branch or its reflection and the grid z∈hZ∩[0,1) is attained by j with multiplicity g. Therefore
```
min_j W_j = min(v(z-),v(z+))/k
#bad j = 2g max(0,floor(u/h)-ceil(l/h)+1).
```
As d/k→0 the normalized global worst gap 7(k+3d) min W_j tends to 3/4. The finite samples around .77-.79 have this exact continuation, not an extrapolation. For d=1 there are precisely two reflected runs, with width shrinking from the limiting 1/21; for general d the phase sets are intervals but the original j-order is stepped by d modulo k.

## 3. Whole-core count and finite verification
Since 2(9e+4)/[7(1+3e)]>1 when e<1/3, u-l+h<1/21. The number of bad j is strictly less than 2k/21. An actual strict core with mass m and c components contains at least km-13c/7 complete k-gaps (for each interval the allowed integers j lie in [kl-1/14,kr-13/14]; rounding costs at most one extra). Thus at least k(m-2/21)-13c/7 of the core-contained gaps survive longer than target whenever this expression is positive.

The exact 495-core census gives maximum (13c/7)/(m-2/21)=7207200/14587<495, attained for P={1,2,5,6,7,8,9,11}, m=33067/194040, c=20. Therefore all k>=495 with k>=100d admit a **full first gap inside the actual core** whose surviving piece is longer than required. The remaining finite legal bank 100<=k<495, d<=k/100, k>13 max(P), checks all 459745 core/data pairs by exact bad-zone membership and exact full-gap index ranges; zero failures. The literal check on 8869 gap indices also independently verifies both the indicator and the worst-gap formula. This establishes the precise whole-core mechanism requested in the source for the very tight AP regime; transfer 622 provides the broader AP long-component result k>=5d without requiring a full first gap. Neither result solves arbitrary four extras or general LRC.

## Replay and lenses
Run python r623zones.py (exact rational arithmetic, including the independent literal interval clipping).
- [Rapidity meta-structure](https://github.com/eliottcassidy2000/math/commit/6ca30478d515aaf0a66dd142bfb2cdf6cf0b0013): analogy only, a rational change of scale reveals the boundary parameters; here the normalized e=d/k has an exact rational phase threshold.
- [Resonance ladder and defect order](https://github.com/eliottcassidy2000/math/commit/657c77846415430de603e501a042642a7e9a09c2): distinguish continuous boundary from discrete rounding; here the two grid neighbors of z* are the complete discrete register.
- [H=17,19 alpha-tuple enumeration](https://github.com/eliottcassidy2000/math/commit/2a5aa98ff5692805ef5c0fc2b474ac8d32e0f84f): a small exact set of discrete options can close an otherwise larger census.
- [Peer's skip-gate collars](https://github.com/eliottcassidy2000/each-problem/commit/f5ad85ab744c945c9624d9093bdc5b341e5dd7c4) and [anchor cut debt](https://github.com/eliottcassidy2000/each-problem/commit/81d085e5544de117bc30114cac55f1c3649e364d) similarly keep the actual boundary owner rather than just width. Next: derive an analogous finite phase-region atlas for unequal offsets (at least the two-generator rectangle).
