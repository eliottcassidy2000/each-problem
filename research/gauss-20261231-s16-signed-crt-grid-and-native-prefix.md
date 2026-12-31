# S16 transfer: exact signed CRT obstruction and physical same-prefix returns

Source: [kind-pasteur 2026-07-05 S16, actual log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L27307-L27319). It folds 3/38 into a parity-residue problem but leaves the global maximum-attained obstruction open. Here we solve the *entire grid and first-derivative* problem, and show why it cannot suffice. Separately answer Littlewood's same-prefix Collatz question.

## 1. Signed CRT minimum for every q=2p (p>=7 prime)

Let a finite list of positive speeds be such that at t=1/(2p) its minimum clearance is >=3/(2p), while at every a/(2p) it is <=3/(2p). Require also that whenever equality occurs at a grid point, the minimum of the piecewise linear distance functions has a local maximum there (both positive and negative slopes among the active constraints). Residues may be repeated with distinct positive physical speeds. The least possible list length is exactly (p+1)/2.

Proof. Write G=F_p^*/{+1,-1}, size g=(p-1)/2. Let O_x record the presence of the odd residue class modulo 2p whose reduction modulo p is +/-x; E_x records the even class reducing to +/-2x. Each is an absolute residue class with two signs. Let P record residue p. Residue zero is forbidden, as are O_1 and E_1, by the clearance at 1/(2p).

For unit grid numerators, indexed by x (inverse multiplier mod p up to sign), strict prevention requires O_x or E_x. If both absent, equality requires O_{3x}, with opposite signs both present (unique active absolute class). Denote by H the holes x for which neither O_x nor E_x appears, and by D the number of indices with both present. Then H contains 1, 3H is disjoint from H, and the required duplicates are at distinct classes O_{3x} for x in H. Hence the required number of speeds (minimal for the chosen support) is g+D+P.

Even grid numerators require strict prevention, since their absolute distances modulo 2p are even. This holds iff P is present or O_x or E_{x/2} for every x. Finally numerator p (time 1/2) requires at least one even speed. These conditions are necessary and sufficient for the stated grid and slope constraints: no other types of grid numerators exist.

If P=1, the cost is >=g+1. If P=0, even-grid coverage requires at least g occupied absolute classes O/E; their count is g-|H|+D, so D>=|H|>=1. Thus the same lower bound. It is attained with P=1, H={1}, O_{3} present twice with opposite signs, choose at least one E on an index outside {1,3}, and one arbitrary O or E at the other indices. Such an index exists for p>=7. This list has exactly g+1 speeds and realizes every grid constraint. Every speed can be taken arbitrarily large in its prescribed residue class. This proof certifies all grid points and local slope conditions, *not* a global maximum.

## 2. Exact minimal support census

P=0 at minimum: D=1, H={1}. Write o_x,e_x in {0,1}; even-grid coverage must be equality o_x+e_{x/2}=1, or e_x=1-o_{2x}. The hole at 1 is a 0->1 transition of o under doubling, the unique double is the 1->0 transition, and all other doubling cycles are constant. Require o_3=1. Let d=ord_G(2), c=g/d. If 3=2^j in G with 1<=j<d, the count of minimal supports is (d-j)2^(c-1). Else it is (d-1)2^(c-2), since the cycle containing 3 is forced to be 1 and the other cycles free. There is necessarily an even class because o_1=0. All necessary duplicate classes are already determined by H.

P=1 at minimum: D=0. H is any independent set in the cycle graph of multiplication by 3 on G containing 1 (H cap 3H empty). Its targets 3H are forced O, other nonhole positions have O/E choices. Excluding the all-O assignment (no even), there are 2^(g-2|H|)-1 choices. Summing over H proves the claimed count by an ordinary weighted independence polynomial, a product over disjoint cycles with a marked occupied vertex on the cycle of 1.

For p=19 the exact minimum is ten, with 5 minimal supports without P and 387 with P. Exhaustive mask replay (2^(p-2)-1 masks, direct every a=1..p and exact required duplicates) gives:
p=7: min4, counts1+1; p=11: min6, counts2+9; p=13: min7, counts2+24; p=17: min9, counts3+156; p=19: min10, counts5+387.
At p=19 exactly 6030 absolute support masks have required cost <=12. The additional two speeds can be arbitrary copies of allowed residues. For example take all O except O_1 and the odd residue 17, replace 17 by even residue 34, add residue 19, and duplicate 3 by opposite residue 35. The resulting list 3,35,5,7,9,11,13,15,19,34 has the claimed grid properties (tested below). No conclusion on continuous clearance or integer covering follows.

Thus a proof of the first Farey void cannot consist solely of the entire denominator-38 grid plus all local slope signs (even including the denominator-19 pin). It needs off-grid competitors/height or covering constraints.

## 3. Native Collatz: precise multi-return prefix law

Let T_k(x)=(3x+1)/2^k for positive odd x, with exact valuation k>=1. For a specified finite word k_1,...,k_r, write K=sum k_i and T_word(x)=(3^r x+B)/2^K, B=sum_{i=0}^{r-1}3^(r-1-i) 2^(k_1+...+k_i). For s>=1, the integers satisfying x_r=x mod 2^s are exactly the single residue
    x = B/(2^K-3^r) mod 2^(K+s).
The denominator is odd and B odd. This equality implies that all intermediate odd steps are physical: divisibility of the full numerator by 2^K first forces the initial valuation at least k_1, and after division the remaining affine relation forces intermediate oddness recursively (suffix constant odd; final point odd because x is odd). Alternatively solve backwards from the odd endpoint modulo successive powers of 2. Every sufficiently large positive representative gives a literal valid orbit segment. This is an exact cylinder, not a genuine numerical return.

A stronger question is to stay in the SAME odd prefix u modulo 2^s at EVERY odd step. For k<s the prefix condition (2^k-3)u=1 mod2^s fixes a unique k (the powers 2^k are distinct modulo 2^s); for k>=s all collapse to the single plateau u=-1/3 mod2^s. These s distinct prefix classes exhaust the eligible classes (Littlewood's theorem).

For a nonplateau u with its unique k<s, r successive same-prefix steps are possible iff
    v_2((2^k-3)x-1) >= s+rk.
Indeed the affine fixed point x*=1/(2^k-3) is a 2-adic unit and T_k^j(x)-x*=(3/2^k)^j(x-x*). This gives both the exact cylinder and exact maximum run length floor((v_2((2^k-3)x-1)-s)/k) for x in the eligible prefix, except x=x* where the run can be infinite. The only positive integer fixed point among these k is 1 at k=2. In particular no other positive integer can remain forever in such a nonplateau prefix.

For the plateau at s>=2, all k>=s and thus T_k(x)<x for x>1. No orbit can remain there forever except by reaching 1 (and remaining at 1 is only compatible with s=2). The conditional Haar mass of an r-step same-prefix run is exactly (2^(1-s))^r: for each word of k_i>=s the cylinder has relative mass 2^-K, cylinders are disjoint by exact valuations, and sum factors geometrically. Nonplateau conditional mass is exactly 2^(-rk). These are density statements on actual integer cylinders; they do not address words that leave and later revisit the prefix, and density decay is not by itself a proof of Collatz.

Archive lenses: [sum-free seam](https://github.com/eliottcassidy2000/math/commit/ab93cb20a2fb33724246f770295df09cca4d352c); [clopen endpoint addresses](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352); [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64). Connects Littlewood's prefix-return law and Heraclitus's invariant interval test: an itinerary may be arbitrarily long but remaining in one marked physical chamber has a sharp tariff.
