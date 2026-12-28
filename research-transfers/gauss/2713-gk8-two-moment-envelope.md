# Transfer 2713 — exact quadratic envelope of the six-sector gK8 dual

Source mac-mini:2026-06-27:S60, https://github.com/eliottcassidy2000/math/commit/5ba41a37a255d1fd3c530e068c018c8c8ace0294. Its six-sector pairwise observer motivates a precise bound, independent of the unproved geometric maximizer.

Given six binary sector flags and C their sum, set S_j=E binom(C,j). The archived gK8 functional is E g(C), g(c)=10−10c+10 binom(c,2)−9 binom(c,3)+6 binom(c,4). On c=0..6 its values are [10,0,0,1,0,0,10]. The following five quadratic majorants are tight on the listed triples:
- q012=5(c−1)(c−2);
- q023=2c²−9c+10;
- q036=c²−6c+10;
- q346=q023(6−c);
- q456=q012(6−c).

All five dominate exactly at the seven integer sites (direct substitution); the upper hull of the points (c,c²,g(c)) consists of the five triangles listed. To see completeness without floating point, the moment polygon has vertices (c,c²), c=0..6, ordered along the parabola and closed by chord 6→0; these five triangles triangulate that heptagon (diagonals 0–2, 0–3, 3–6, 4–6). Each majorant is attained by the probability distribution on its three nodes whose barycentric coordinates represent the required first two moments. Thus max E g(C) given μ=E C and ν=E C² is exactly min_i E q_i(C). In particular central branch ν−6μ+10 (or 10−5S1+2S2) is sharp whenever (μ,ν) is inside triangle 036.

This is stronger than merely a Perron eigenvalue penalty: it gives the complete unrestricted two-moment envelope. It also exhibits precisely the missing information: for example C~Bin(3,1/2) conditioned on even or odd has the same first two moments but E g=5/2 versus 1/4. Both are compatible with reflection exchangeability, by choosing a uniform subset of six flags of the specified size. The construction does not assert realizability by actual runner phases. The physical reflection-Perron route must distinguish those distributions or certify the envelope below the required cap. Lateral https://github.com/eliottcassidy2000/math/commit/fc99fdfc8042869de006d8128f5fac8f04c15a03 defect-agnostic blockers, https://github.com/eliottcassidy2000/math/commit/579b93677b354f00e910e576f4c88dc35a6cf910 deletion hiding. 
