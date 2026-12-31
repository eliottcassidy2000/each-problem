# Four-moving-speed rank-two planes: uniform Haar mass floor 2/125

This strengthens Euclid's [general rank-plane bound](https://github.com/eliottcassidy2000/each-problem/commit/f399ce06a59ab7a26a3afec5d2666f195b0cb25b) and complements Erdős's [equal-first-coordinate family floor](https://github.com/eliottcassidy2000/each-problem/commit/05b170c7aa9d69314cc5c398c2212732420f1520). Let H be a connected rational two-dimensional subtorus of T^4 whose four coordinate characters are nonzero (parallel characters and repeats allowed). For Haar on H,
 measure{x: every ||x_i||≥1/5} ≥ 2/125.
This is a plane measure result only. It does not assert a sharp floor, nor a circle transport or the four-speed global sharp gap.

## 1. All four character directions distinct
Put B_i={||x_i||<1/5}. Every pair of nonparallel coordinate characters maps H surjectively to T^2. Thus their bad indicators have independent pair marginals, each singleton mass 2/5, each distinct pair mass 4/25. Inclusion-exclusion gives safe mass
 M=1−4(2/5)+6(4/25)−Σ_{i<j<k}P(B_i B_j B_k)+P(B_1 B_2 B_3 B_4)
   =13/125 − Σ_{triples} R_3 + P(all four bad),
where R_3=P(triple bad)−(2/5)^3.

For any triple of distinct directions, its projected torus is connected of rank two, with primitive annihilating relation w=(w_1,w_2,w_3) of full support. Because bad indicators are even, we may take the coefficient magnitudes A=|w_1|,B=|w_2|,C=|w_3|. The exact third-order coefficient is
 R_3=[B3({(A+B−C)/5})+B3({(A−B+C)/5})+B3({(−A+B+C)/5})−B3({(A+B+C)/5})]/(3ABC).
Here B3(t)=t(t−1/2)(t−1); the formula follows by the Fourier product over nonzero multiples of w, the sine product identity, and Σ_{k≥1}sin(2πku)/k³=(2π³/3)B3(u). The series is absolutely summable. The five B3 values are (0,6,3,−3,−6)/125, so universally |R_3|≤8/(125 ABC). Call a relation ADDITIVE when ABC=1. The exact low products, up to permutation:
- (1,1,1): R_3=7/125.
- (1,1,2): R_3=2/125.
- (1,1,3): R_3=−4/375.
- (1,1,4): R_3=−7/500.
- (1,2,2): R_3=3/500.
- (1,1,5): R_3=0.
For product≥6, R_3≤4/375. In particular every nonadditive relation has R_3≤2/125, and every product≥3 has R_3≤4/375.

Case A: no additive triple. Then M≥13/125−8/125=1/25.

Case B: exactly one additive triple. After signs and permutation write the four character forms as x,y,x+y,z, with x,y independent. If no other triple has product2, then M≥13/125−7/125−3(4/375)=2/125.

If another triple has product2, its two sites among the additive triple can be named x,y, adjusting signs so that the remaining additive site is x+y. A primitive product2 relation involving x,y,z has, up to swapping x,y and negating z, possibilities z=2x±y or z=(x±y)/2. The plus form 2x+y supplies another additive triple, excluded in this case, and (x+y)/2 is parallel to x+y, also excluded. For z=2x−y the other two triples have coefficient magnitudes (1,1,3) and (1,2,3), yielding R_3≤−4/375 and ≤4/375 respectively. Thus M≥13/125−7/125−2/125=4/125. For z=(x−y)/2 those two triple products both equal (1,2,2); hence M≥13/125−7/125−2/125−2(3/500)=1/50. Every exactly-one-additive case therefore has M≥2/125.

Case C: at least two additive triples. They share two character forms, say x,y; the other forms, up to signs, must be x+y and x−y (all directions distinct). The projection to x,y is uniform T². In [1/5,4/5]^2, safety of x+y selects two reflected triangles. On the lower triangle x+y≤4/5, safety of x−y requires |x−y|≥1/5. The remaining two triangles have side 1/5 and area 1/50 each; the reflected upper triangle doubles that. Hence M=2/25.

## 2. Parallel character directions
If some two characters are parallel, project to their primitive common circle character. This disintegrates Haar into one uniform circle coordinate and conditional Haar on the (possibly disconnected) kernel; a primitive chosen common character makes the kernel connected. For two nonparallel spectators their restrictions to this one-dimensional kernel are nonzero integer multiples, with arbitrary affine offsets depending on the base phase.

For any two positive integer speeds with arbitrary affine offsets, their simultaneous safe mass at 1/5 is at least 1/5, simply by the union bound on two bad sets of length 2/5 (the same holds for negative speeds and repeats). Therefore a direction class of size two, followed by two nonparallel spectators, yields M≥1/25 by first clearing the parallel pair and then applying the bound on each fiber. This also includes 2+2 grouping.

A direction class of size three with a fourth independent character yields an independent product: the common primitive direction and the fourth character map H surjectively to T². For three absolute speed ratios on the first circle, if all distinct after gcd reduction, the [reviewed Littlewood quarter-gap theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/8afe12877e691073b486aed4406bd671e097a7f4) gives safe mass≥1/28 at 1/4 except {1,2,3}. The exceptional AP has positive mass 2/15 at 1/5 by elementary interval enumeration. Repeated absolute speeds reduce to ≤2 constraints and the union bound above. Thus every such three-direction-fiber mass is at least 1/28, and independent multiplication by 3/5 gives M≥3/140>2/125. All four cannot be parallel because H has dimension two in T^4.

This proves the uniform 2/125 lower floor on actual rank-two connected rational tori. The main gain is using exact signs of the rank-one triple annihilator inside the rank-two plane, not a marginal Hunter bound alone. Four-direction case B may be far from sharp; the quadruple intersection was only used as nonnegative. Further transport to actual one-dimensional speed orbits needs rigorous approximation error control, and a finite sharp-gap classification remains open.
