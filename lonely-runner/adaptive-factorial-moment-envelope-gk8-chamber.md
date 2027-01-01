# Transfer 2416 — exact adaptive factorial-moment envelope, and a physical escape from the gK8 chamber

Source: [codex S79](https://github.com/eliottcassidy2000/math/commit/ce646549a3ac5f3f41d760f5c75fac44b29365b1), actual HYP-2823 addendum and [LRCFactorialAtom.lean](https://github.com/eliottcassidy2000/math/blob/ce646549a3ac5f3f41d760f5c75fac44b29365b1/04-computation/lean/TournamentH7/TournamentH7/LRCFactorialAtom.lean). Read the actual theorem bodies and stored build diff. This is a mathematical extension, not a fresh Lean build.

## Exact finite-grid dual theorem

Let N in {0,...,m}, q its probability law, and S_j=E binom(N,j). For 1<=d<=m the largest possible q_0 among nonnegative laws matching S_0,...,S_d equals the minimum of E G_R(N), where R runs over d-element subsets of {1,...,m}, G_R(x)=prod_{r in R}(r-x)/r, subject to G_R(i)>=0 for i=1,...,m. Equivalently the sorted roots occur in consecutive pairs (r_1,r_2),(r_3,r_4),...; if d is odd the last root is m. The dual polynomials are literal finite certificates and their Newton coefficients are finite differences at zero.

Proof: primal is a feasible bounded finite LP. Its dual minimizes E P(N) with degree <=d, P(0)>=1 and P(i)>=0 for i>0. Rescaling a feasible P by P(0) cannot increase its objective, so set P(0)=1. This polyhedron in d variables is pointed: a direction along a line would vanish at all m positive grid points and zero. Linear programming therefore attains the optimum at a vertex. At a vertex d independent inequalities are active, hence P has exactly d distinct positive integer roots. Vandermonde invertibility shows each feasible such root tuple is a vertex. Signs flip at each simple root, and negative gaps must contain no grid points; for odd d the last root must be m. LP duality completes the proof. This is universal for *moment information*, not a claim that a maximizing law is physically realizable.

For m=6, d=2,3,4 there are 5,4,6 candidate polynomials respectively. The archived gK8 is exactly the normalized polynomial G_{1,2,4,5}, with values (1,0,0,1/10,0,0,1). The archived lower-degree rows are G_{2,3,6} and G_{3,4}.

## Exact gK8 chamber (all nonnegative laws)

The gK8 bound is optimal with S_0..S_4 iff the following three named inequalities hold:
- 2 q_1 >= q_3 + 8 q_6;
- 2 q_4 + q_3 >= 10 q_6;
- 10 q_5 + 40 q_6 >= q_3.

Indeed equality in the gK8 dual forces q'_3=q'_6=0. Interpolating at nodes 0,1,2,4,5 gives the unique matching law:
q'_0=q_0+q_3/10+q_6;
q'_1=q_1-q_3/2-4q_6;
q'_2=q_2+q_3+5q_6;
q'_4=q_4+q_3/2-5q_6;
q'_5=q_5-q_3/10+4q_6.
These are the Lagrange interpolation weights at 3 and 6. Nonnegativity of q'_0,q'_2 is automatic, leaving precisely the three displayed inequalities. Necessity is complementary slackness, sufficiency is feasibility and equality. Thus the fixed quartic's adaptive optimality is an explicit local chamber, not an unconditional polynomial dominance claim.

## Exact physical scan and escape

Anchor 0, positive distinct integer speeds subset of [1,18], primitive gcd=1. Missing count N is the number of unoccupied sectors among the six other than the anchored sector 0, using intervals [j/7,(j+1)/7). The exact integer grid D=85,765,680 has 714 common endpoint cells. For each named subset J of the six sectors, deposit its cell length at the mask of all speeds avoiding J. Superset zeta transforms by |J| yield all seven S_j simultaneously. We exhaustively minimize each degree's root bank on each physical profile.

|k|primitive rows|adaptive d2 cap failures|adaptive d3 cap failures|adaptive d4 cap failures|d4 max|
|---:|---:|---:|---:|---:|---:|
|8|31788|44|1|0|2633/7350|
|9|43749|36|0|0|3259/7350|
|10|48619|17|0|0|37/70|
|11|43758|0|0|0|26603/44100|
|12|31824|0|0|0|29287/44100|
|13|18564|0|0|0|61529/88200|

Cap comparisons use the source caps 2243/5880, 9895/20020, 55/91, 66/91, 6/7, 1; failure means >= cap. In every one of 218,302 rows gK8 is an adaptive quartic minimizer. Hence the source's quartic maxima are unchanged; this establishes that merely adapting degree-four duals cannot improve these bounded-row maxima. Direct cell/histogram checks on 500 seeded rows verify every candidate evaluation. Degree three already clears k>=9 on this bank; degree two clears k>=11. These are bounded-span facts, not global cap theorems.

The gK8 chamber nevertheless has an actual physical escape: E=(0,1,2,4,8,16,32,64). The exact 448-point length grid yields q=(31,122,161,99,31,3,1)/448. Here 10q5+40q6-q3=-29/448. The optimal quartic is G_{1,2,3,4}, with bound 39/448, strictly better than the gK8 bound 419/4480 (gap 29/4480). The actual p0 is 31/448. This is a physical failure of the fixed dual's optimality, not of its validity or the cap. More generally speeds 7^j give truly independent sector labels from disjoint base-seven digits, so physical decorrelation can leave the same chamber.

Next: characterize the three chamber inequalities by named relation depth, or establish a uniform adaptive certificate across bounded-core affine rays. The moment-polytope envelope is analogous to the earlier adjacent-root live-mass dual, with the root zero excluded rather than one.
