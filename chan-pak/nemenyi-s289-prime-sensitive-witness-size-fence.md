# S289 — sharper frozen witness budget retaining the prime factors 3 and 5

Archive [S289 absence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session289_joint_births_20261112/absence/PROOF.md) uses Busch's cited strong-order Hamilton-path floor to freeze absent-value bands and obtain size <=3 log_3 H. We retain that established floor, not reprove it. Here is an arithmetic refinement with sharp equality on an infinite multiplicative submonoid.

For an odd integer H>1 write a=v_3(H), b=v_5(H), R=H/(3^a5^b). For EVERY tournament of count H, delete its singleton SCCs. The remaining total order satisfies

    n_active <= 3a+4b+6 log_17 R.                       (1)

This is a bound on every active representative, not only the smallest witness; take the floor for an integer search. In particular if H is prime p>=7, any realization is a single strong block up to singleton padding and order <=floor(6 log_17 p). For H=7p with p odd prime !=7, the same strong-block assertion follows from H=7 being impossible, and the prime-sensitive formula applies (if p=3 or5 use its named valuation). No prime-lane existence assertion is made.

**Proof.** Let w(x)=3v_3(x)+4v_5(x)+6log_17(x/(3^v_3(x)5^v_5(x))). This is additive on products and >=6log_17 x because 3>6log_17 3 and 4>6log_17 5. It suffices to check |C|<=w(H(C)) for each nontrivial strong component. Let s=|C|. The cited Busch floor is f(3j)=3*5^(j-1), f(3j+1)=5^j, f(3j+2)=9*5^(j-1), j>=1. For s>=8, f(s)>17^(s/6): verify s8,9,10 by integer comparisons f(s)^6>17^s, then use f(s+3)=5 f(s), with 5>sqrt(17). Thus inequality is strict for those s.

For s=3..7, use H>=f(s) and oddness. All odd H>17^(s/6) are strict automatically. The remaining cases are:
- s3: H=3, w=3;
- s4: H=5, w=4;
- s5: H=9, w=6>5;
- s6: H=15 gives w=7>6; H=17 gives w=6;
- s7: H=25,27 give w=8,9>7.
These finite exceptional comparisons use no complete strong-class census. Equality holds exactly at (s,H)=(3,3),(4,5),(6,17). Sum over strong components using ordinal product for H and additivity of w; singleton factors contribute H=1 and were removed. QED.

**Sharpness.** For every triple a,b,c>=0 not all zero, the maximum active order at H=3^a5^b17^c is EXACTLY 3a+4b+6c. The upper bound is (1). An ordinal sum with a directed triangles, b strong four-tournaments of H5, and c strong six-tournaments of H17 attains equality. Literal row masks for these forms are (2,4,1), (6,12,8,1), (2,4,9,19,39,15). Direct path recursion gives H=3,5,17, and each is strong (a spanning cycle is immediate from the masks). Furthermore every maximizer of active order at these products consists solely of the three equality classes of (s,H) above, in any order; this is not a classification of individual strong isomorphism classes with H17. For H with another prime divisor equality in the real inequality is impossible, although the floor may be tight.

The 7-bearing lane obstruction of the 99*2^k+23 grammar remains: this theorem only shrinks the finite order within which a claimed missing target must be decided, or a witness found. In particular the new budget replaces an undifferentiated log H with named prime resources.

Three roots: old p,p^3,p^2qr factor classification, S282 neutral SCC stripping, and the fixed-core Farey partner height bound. This is directly related to the recent prime-content and named incidence tariffs but does not claim that a bound on active order generates all allowed targets.
