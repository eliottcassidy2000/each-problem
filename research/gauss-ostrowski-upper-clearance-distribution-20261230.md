# Full high-clearance law for the archived Ostrowski ladder

Transfer [mac-mini 2026-07-04 S38](https://github.com/eliottcassidy2000/math/commit/2c6481bfaf98d9e65b29c193fcf1aac320d9ec97). The archive identified the values [0;n−1,k] from an AP core and a V= k(n−1) killer. The earlier [consecutive-core maximum theorem](https://github.com/eliottcassidy2000/each-problem) gives the maximum in this family; here the *entire upper clearance distribution*, including the identity of each endpoint and its extra-runner phase, is computed exactly.

Set n>=3, A={1,...,n−1}, B=A union {V} with integer V>=n. Let f_B(t)=min_{v in B}||vt|| and h in (1/(n+1),1/n]. Define the continuous periodic-integral primitive
 J_h(y)=floor(y)(1−2h)+max(0,min({y},1−h)−h).
It is the integral from 0 to y of the periodic indicator ||u||>=h, with oriented integrals for negative y. For each 1<=s<n coprime to n write a_s for its inverse modulo n in [1,n−1], and c_s=V a_s/n, L_s=(V/s)(1/n−h). Then exactly
 measure{t modulo 1 : f_B(t)>=h}
   =(2/V) sum_(s units mod n) [J_h(c_s)−J_h(c_s−L_s)].

Proof: on each Farey cell of order n−1 with endpoints u/v,w/z, the core clearance is the lower envelope of vt−u and w−zt; this follows by expressing any integer numerator-denominator pair in the unimodular endpoint basis (the coefficients cannot both be positive, since v+z>n−1). Its peak is 1/(v+z) at the mediant. A peak reaching height h>1/(n+1) must have v+z=n. Thus all eligible peak times are exactly reduced a/n. On the left slope s, the left Farey neighbor solves a s−u n=1; hence a=a_s. The left segment has length (1/n−h)/s. Extra speed V maps it to [c_s−L_s,c_s]; change of variables gives the integral divided by V. The right segment is the reflection of the corresponding left segment through t->1−t; its total is equal. Intersections of these pieces are endpoints only. This proves the full formula, not a bound on just the maximum.

For V=kn it simplifies to (2/V)∑J_h(L_s). The top of each named slope has attainable height k/(kn+s), provided this lies in the high band (otherwise no high piece there). Indeed f_A=1/n−sδ, ||Vt||<=Vδ, and the intersection occurs at δ=(1/n)/(V+s); then Vδ<1/2, so the inequality is equality. The overall top is k/(kn+1); for k>1 the only maximizing times are k/(kn+1) and its reflection, since height>1/(n+1) and only slopes s=1 can attain that height. For k=1 all primitive fractions of denominator n+1 are maximizers of the enlarged consecutive bank. This connects each slope to a modified continued-fraction numerator, not just the extremal value.

Let s_2 be the next unit after 1 (exists for n>=3). For k>1, in the interval
 max(1/(n+1), k/(kn+s_2), (k−1)/(kn−1)) < h < k/(kn+1)
only the slope-one contribution appears and its first window is unsaturated. Hence the exact top-tail length is
 2 (1+1/V) (k/(kn+1)−h).
The full formula tracks all subsequent window births, including several disjoint windows for large k. If n does not divide V, the peaks a/n are all still legal at height 1/n: V a mod n is nonzero for a unit a. Thus the known consecutive-core maximum follows, but this distribution additionally retains the inverse residue a_s and physical extra-runner phase.

Exact rational replay: n=3..15, V=n..4n, h=1/(n+1)+(j/10)(1/n−1/(n+1)), j=1..9 (3276 cases). Compare the formula with direct segmentation at all endpoints (m+h)/v,(m+1−h)/v for v in B. Common integer time denominator 10n(n+1) lcm(1,...,n−1,V) and midpoint numerator doubled suffices; equality of the two integer length numerators in every case.

Archive connections: [S38 Ostrowski ladder](https://github.com/eliottcassidy2000/math/commit/2c6481bfaf98d9e65b29c193fcf1aac320d9ec97), [S37 folded sharp interval](https://github.com/eliottcassidy2000/each-problem/commit/ebdd2043e4e07cc18bf9cb85b3944c2179111ade), [root perspective](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-cycle-observations/README.md) for retaining a_s rather than its count. Note: the archived claim that three gaps alone forces the arithmetic progression is not a proof. This is an exact restricted-family formula, not unrestricted Lonely Runner or covering-min.
