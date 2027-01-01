# Exact marked Dedekind phase components (rotation S23)

Source: [codex June 19 S23](https://github.com/eliottcassidy2000/math/commit/2095fc90842a9d2d44d501e8a19c2dff5a12ed3c), specifically the actual two-large Dedekind script and output. This is an all-ambient-degree extension of its d=9 shell census, not a bound on physical reciprocal hyperplanes.

## Component formula

Let p be an odd prime, q a positive even support size, h=d-q>=0. On the p-cycle write f_T(j)=1_T(j) for T subset of the nonzero sites, so f_T(0)=0. For a marked residue list a, frequency m, define e_j=# of i with -m a_i=j mod p. Define

P_m(z)=sum_T (-z)^|T| product_j (f_T(j)-f_T(j-1))^e_j,

where edges of exponent zero contribute one. The source's p=7,q=6 finite coimage is exactly
S_d(a) = - 7^5 / ((2 pi)^6 7^h) sum_m sum_t [z^t]P_m(z) (7-t)^h.
Indeed r chat(r,T)=(2 pi i)^(-1) sum_j (f_T(j)-f_T(j-1)) times the *negative* Fourier sign, depending on the difference convention. Directly from the source chat: sum_r r chat(r,T) exp(2 pi i m a r/p) = -p/(2 pi i) (f_T(ma)-f_T(ma-1)); using frequency -m in the all-frequency sum gives the stated expression. The even support kills the common minus sign and i^6=-1. The zero-residue Fourier term in the inner transform is zero (the sum of cyclic differences vanishes), so no extra term is omitted. More generally the prefactor is p^(q-1)/( (2 pi i)^q p^h).

The polynomial P_m has a closed component factorization. Retain the cycle edges j-1--j with e_j>0. A term is nonzero iff its endpoints have opposite binary labels for every retained edge. Each component is a path (isolated vertices allowed), unless the entire odd cycle is retained, in which case P_m=0. For a component C, take its two alternating vertex labelings b, excluding the labeling with b_0=1 if 0 is in C. Multiply the following factors over components C:
    sum_{admissible b} (-z)^(sum_{v in C} b_v) product_{j: edge j in C} (b_j-b_(j-1))^e_j.
This factorization is exact by independent choice of the alternating labelings. In particular every free isolated site gives 1-z. It depends on the parity of the positive edge multiplicities and on the marked anchor, not on their sizes. This avoids enumeration of 2^(p-1) masks. The whole cycle cannot contribute for odd p. For composite odd moduli the same boundary-mask algebra and component factorization still apply.

## Uniform zero-frequency term

At m=0 all q edges land on the single edge p-1--0. Since q is positive even, P_0(z)=-z(1-z)^(p-2), independently of the marked speed residues. Its evaluated moment is minus the (p-2)nd backward difference of x^h at x=p-1, identically zero for h<p-2 and strictly negative for h>=p-2 (integral of the corresponding derivative on a positive cube). Thus discarding m=0 in the source's d=9 experiment is harmless, but it is not a uniform operation. For p=7 it starts affecting the actual coimage at d=11.

## Exact seven-sector conjugate-shell table

Write v(B,h)=sum_t B_t(7-t)^h. For a=(1,1,1,1,a,b), let Z=P_0 and Q_j=P_j+P_(7-j), j=1,2,3. (The source orders some conjugate shells by the square instead of j.) The following polynomials have coefficient vectors in ascending powers 0,...,6. Exact integer mask sums and the independent component product agree on every frequency of all 28 unordered pairs, 196 comparisons.

- (0,0): [0,-1,5,-10,10,-5,1] ; [0,-1,5,-10,10,-5,1] ; [0,0,4,-12,12,-4,0] ; [0,0,4,-12,12,-4,0]
- (0,1): [0,-1,5,-10,10,-5,1] ; [0,1,-5,10,-10,5,-1] ; [0,0,0,0,0,0,0] ; [0,0,0,0,0,0,0]
- (0,2): [0,-1,5,-10,10,-5,1] ; [0,0,2,-6,6,-2,0] ; [0,0,0,0,0,0,0] ; [0,0,-2,6,-6,2,0]
- (0,3): [0,-1,5,-10,10,-5,1] ; [0,0,0,0,0,0,0] ; [0,0,-2,6,-6,2,0] ; [0,0,0,0,0,0,0]
- (0,4): [0,-1,5,-10,10,-5,1] ; [0,0,0,0,0,0,0] ; [0,0,-2,6,-6,2,0] ; [0,0,0,0,0,0,0]
- (0,5): [0,-1,5,-10,10,-5,1] ; [0,0,0,0,0,0,0] ; [0,0,0,0,0,0,0] ; [0,0,-2,6,-6,2,0]
- (0,6): [0,-1,5,-10,10,-5,1] ; [0,0,-2,6,-6,2,0] ; [0,0,0,0,0,0,0] ; [0,0,0,0,0,0,0]
- (1,1): [0,-1,5,-10,10,-5,1] ; [0,-3,13,-22,18,-7,1] ; [0,-4,16,-24,16,-4,0] ; [0,-4,16,-24,16,-4,0]
- (1,2): [0,-1,5,-10,10,-5,1] ; [0,2,-8,12,-8,2,0] ; [0,0,0,0,0,0,0] ; [0,0,0,0,0,0,0]
- (1,3): [0,-1,5,-10,10,-5,1] ; [0,0,0,0,0,0,0] ; [0,0,0,0,0,0,0] ; [0,2,-8,12,-8,2,0]
- (1,4): [0,-1,5,-10,10,-5,1] ; [0,0,0,0,0,0,0] ; [0,2,-8,12,-8,2,0] ; [0,0,0,0,0,0,0]
- (1,5): [0,-1,5,-10,10,-5,1] ; [0,0,0,0,0,0,0] ; [0,2,-8,12,-8,2,0] ; [0,0,0,0,0,0,0]
- (1,6): [0,-1,5,-10,10,-5,1] ; [0,0,0,0,0,0,0] ; [0,0,0,0,0,0,0] ; [0,2,-8,12,-8,2,0]
- (2,2): [0,-1,5,-10,10,-5,1] ; [0,-2,8,-12,8,-2,0] ; [0,0,8,-16,8,0,0] ; [0,0,6,-14,10,-2,0]
- (2,3): [0,-1,5,-10,10,-5,1] ; [0,0,-3,7,-5,1,0] ; [0,0,0,0,0,0,0] ; [0,0,-1,1,1,-1,0]
- (2,4): [0,-1,5,-10,10,-5,1] ; [0,0,0,0,0,0,0] ; [0,0,0,0,0,0,0] ; [0,0,-4,8,-4,0,0]
- (2,5): [0,-1,5,-10,10,-5,1] ; [0,0,0,0,0,0,0] ; [0,0,-4,8,-4,0,0] ; [0,0,0,0,0,0,0]
- (2,6): [0,-1,5,-10,10,-5,1] ; [0,0,1,-1,-1,1,0] ; [0,0,-4,8,-4,0,0] ; [0,0,1,-1,-1,1,0]
- (3,3): [0,-1,5,-10,10,-5,1] ; [0,0,6,-14,10,-2,0] ; [0,0,6,-14,10,-2,0] ; [0,-2,8,-12,8,-2,0]
- (3,4): [0,-1,5,-10,10,-5,1] ; [0,0,-3,7,-5,1,0] ; [0,0,-1,1,1,-1,0] ; [0,0,0,0,0,0,0]
- (3,5): [0,-1,5,-10,10,-5,1] ; [0,0,0,0,0,0,0] ; [0,0,1,-1,-1,1,0] ; [0,0,-3,7,-5,1,0]
- (3,6): [0,-1,5,-10,10,-5,1] ; [0,0,0,0,0,0,0] ; [0,0,-4,8,-4,0,0] ; [0,0,4,-8,4,0,0]
- (4,4): [0,-1,5,-10,10,-5,1] ; [0,0,6,-14,10,-2,0] ; [0,-2,8,-12,8,-2,0] ; [0,0,8,-16,8,0,0]
- (4,5): [0,-1,5,-10,10,-5,1] ; [0,0,-3,7,-5,1,0] ; [0,0,3,-7,5,-1,0] ; [0,0,0,0,0,0,0]
- (4,6): [0,-1,5,-10,10,-5,1] ; [0,0,0,0,0,0,0] ; [0,0,0,0,0,0,0] ; [0,0,-4,8,-4,0,0]
- (5,5): [0,-1,5,-10,10,-5,1] ; [0,0,6,-14,10,-2,0] ; [0,-2,8,-12,8,-2,0] ; [0,0,6,-14,10,-2,0]
- (5,6): [0,-1,5,-10,10,-5,1] ; [0,0,-3,7,-5,1,0] ; [0,0,0,0,0,0,0] ; [0,0,-1,1,1,-1,0]
- (6,6): [0,-1,5,-10,10,-5,1] ; [0,0,4,-12,12,-4,0] ; [0,0,8,-16,8,0,0] ; [0,-2,8,-12,8,-2,0]

Two consequences not visible from the fixed d=9 table:

1. The affine zero lane (0,2),(3,6),(4,5) has Q_1+Q_2+Q_3=0 *as a polynomial*, i.e. all nonzero frequencies cancel identically at every d. Each row has only Z=-z(1-z)^5 remaining. Therefore exactly this baseline gives their first nonzero contribution at d=11, where S=120*7^(5-5)/(2 pi)^6. For d>=11 it is strictly positive. No finite residue phase difference survives on that lane.
2. For all five nonidentity diagonal unit pairs (a,a), a=2,...,6, the source's sign-definite-shell statement fails as soon as h=4 (d=10), and remains false at every h>=4. Exactly one nonzero-frequency shell is -2z(1-z)^4, whose moment is strictly negative for h>=4. The other two shells are among 8z²(1-z)², 2z²(1-z)²(3-z), and 4z²(1-z)^3. Their moments are positive for h>=4 by backward differences: for the middle polynomial use 3Δ²(5)-Δ²(4)>0 for x^h. Thus grouping only conjugate frequencies is not a uniform sharp absolute bound. At h=3 the negative shell vanishes, explaining the source's apparent sign definiteness.

This is an exact finite phase obstruction and transfer rule, not a proof of LRC14. A true reciprocal-tail estimate still has to control the physical denominators inside each frequency, not replace them by this finite coimage. 
