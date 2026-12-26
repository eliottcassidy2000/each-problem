# Transfer 1370 — reversible resampling is not the literal class process

Source https://github.com/eliottcassidy2000/math/commit/94ddbc479bf08c8d0abb840e6f3c74af3d598a73. Fix strict chart size 2^m, flip a uniform tile, write P for the symmetric cube transition operator and E for conditional averaging over a chosen class partition (ordinary or converse-merged). The archive's symmetric flow and detailed balance are exact for the *resampled* quotient: W_CD counts directed physical chart flips, W symmetric by reversal, row=m times chart fiber size, Q=EPE on class functions. Its stationary law is chart fiber size/2^m, not n!/Aut over the full orientation cube. The actual class-valued walk may not be Markov at all.

Exact memory identity: its equilibrium two-step conditional transition on classes is R2=EP²E. Then
R2-Q² = EP(I-E)PE = ((I-E)PE)*((I-E)PE)
is positive semidefinite in the stationary class inner product. It vanishes iff P maps class functions into class functions, i.e. strong lumpability. For each starting class C the excess return diagonal is nonnegative; summed against equilibrium masses it equals the average over chart masks x of the conditional-within-class variance of the whole vector (p_D(x))_D, where p_D(x)=fraction of its m neighbors in class D. This follows by expanding the squared norms of P1_D minus their class averages and summing. Thus literal history increases the equilibrium two-step return relative to independent uniform resampling of the intermediate chart fiber. This is an exact diagnostic, not an ordinary gap estimate.

At n4 with tiles 02,03,13 low to high bits and increasing base path, chart ordinary canonical masks by x=0..7 are 0,2,4,4,5,4,4,4. Mask 2 in class4 has neighbor class multiset {4,0,4}, but mask7 in class4 has {4,4,4}. So lumpability fails already in the 3-dimensional chart; this also fails after converse merging. The equilibrium mean two-step return discrepancy is exactly 13/180 ordinary and 7/90 merged. Full census:
```json
[
 {
  "n": 3,
  "ordinary": {
   "nonLump": 0,
   "classes": 2,
   "meanReturnGap": 0
  },
  "merged": {
   "nonLump": 0,
   "classes": 2,
   "meanReturnGap": 0
  }
 },
 {
  "n": 4,
  "ordinary": {
   "nonLump": 1,
   "classes": 4,
   "meanReturnGap": 0.07222222222222223
  },
  "merged": {
   "nonLump": 1,
   "classes": 3,
   "meanReturnGap": 0.07777777777777778
  }
 },
 {
  "n": 5,
  "ordinary": {
   "nonLump": 8,
   "classes": 12,
   "meanReturnGap": 0.05405065613398938
  },
  "merged": {
   "nonLump": 7,
   "classes": 10,
   "meanReturnGap": 0.05364866614866613
  }
 },
 {
  "n": 6,
  "ordinary": {
   "nonLump": 50,
   "classes": 56,
   "meanReturnGap": 0.02705677070906945
  },
  "merged": {
   "nonLump": 30,
   "classes": 34,
   "meanReturnGap": 0.027475135026401077
  }
 },
 {
  "n": 7,
  "ordinary": {
   "nonLump": 446,
   "classes": 456,
   "meanReturnGap": 0.016674347036062548
  },
  "merged": {
   "nonLump": 265,
   "classes": 272,
   "meanReturnGap": 0.016874675699589566
  }
 }
]
```
For n7, 446/456 ordinary classes and 265/272 merged classes are nonlumpable at the one-step row level. To replay, enumerate strict chart masks and ordinary classes, collect each mask's neighbor histogram. For the discrepancy sum squared histogram entries over x, subtract sum of squared aggregate histogram entries divided by fiber size for each current class, divide by 2^m m². The printed decimals are evaluations of this exact rational expression.

The full labeled orientation cube is different: class orbits under relabeling really are equitable, so E commutes with its physical flip P. This discrepancy is a rigorous measurement of fixing the path in advance. Symmetric W, detailed balance and row masses alone do not justify a Markov or OU interpretation for the actual projected strict chart walk.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/bbe8b77fec465552b7b884828efb40da68c4399a — klein-2026-07-16-S318: checkpoint - THM-892 (K)+(C*) hearts GREEN (Thm892Shadows: tent second-difference general P; Thm892Jordan: J2 Dirichlet algebra) + 11-module root wiring + manifest/canon statuses + session log; root rebuild in flight
- https://github.com/eliottcassidy2000/math/commit/22f936885a4c1f7275d79326be363e3efbc558c9 — opus-2026-03-09-S53: EXHAUSTIVE beta_3≤1 at n=7, Paley exception, session close
- https://github.com/eliottcassidy2000/math/commit/a9f1baf14b5fc50b6e887d583c28dc1a5f61510a — kind-pasteur-2026-03-22-S20ai: G_6 meta-graph -- 56 vertices, 290 edges, 292K chains
Tent second-differences, the Paley exception and the original G6 edge catalogue motivate reading a residual operator and not just its diagonal. Heraclitus' mixed tensor pullback defect (https://github.com/eliottcassidy2000/absolute-shtuka/commit/556b5749c68e38a5132c5c2bea01b546550dfdff) is a parallel in which projecting and composing do not commute. The two-step term here is a literal squared off-block operator, not a shtuka analogy promoted to equivalence.
