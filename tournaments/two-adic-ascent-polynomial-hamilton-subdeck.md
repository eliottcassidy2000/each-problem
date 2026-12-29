# Two-adic ascent polynomial: Hamilton-subdeck register

The old [S38 mod-2 statement](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-085-from-kind-pasteur-2026-03-07-kind-pasteur-s38-thm-094-fk.md) was already proved in [THM-094/4756](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/01-canon/theorems/THM-094-fk-mod2-tournament-independent.md). The following all-precision subdeck expansion gives the next two powers of two explicitly.

Let y=x-1 and H_U the odd Hamilton-path count of the induced subtournament on each nonempty U. Let A_j count unordered directed path covers with j blocks. The block-permutation expansion gives F_T= sum_j j! A_j y^(n-j). By first partitioning the vertex set into j nonempty unordered blocks,
 A_j=sum_partitions prod_blocks H_U.
Thus A_j≡S(n,j) mod 2 (Stirling numbers of the second kind) by Rédei's theorem. Relative to the transitive tournament E_n(x) (the Eulerian polynomial), this already proves mod 4:
 F_T-E_n ≡ (H-1)y^(n-1) mod4.
Indeed j=2,3 have factorial valuation one and their A_j parity is fixed, while j>=4 has valuation >=3.

## All precisions
Put e_U=(H_U-1)/2, an integer. Expanding prod(1+2e_U) gives
 A_j = sum_{r=0}^j 2^r sum_{unordered disjoint nonempty U_1,...,U_r} (prod e_U_i) S(n-sum|U_i|, j-r).
Use S(0,0)=1 and S(m,0)=0 for m>0. At modulus 2^a only v2(j!)+r<a is needed. This is an exact hierarchy of marked disjoint induced-Hamilton interactions, and the j! term annihilates sufficiently long block counts. It does not imply every formal subdeck is attainable.

## Mod 8: just one further bit
For n>=3, j>=4 is killed; for j=2,3 retain r<=1. Define E= sum_{empty≠U⊊V} e_U mod2, G=sum_{1<=|U|<=n-2} e_U mod2, and h=(H-1)/2 mod2. Since S(m,1)=1 for m>=1 and S(m,2) is odd exactly for m>=2, the mod8 difference is
 F_T-E_n = (H-1)y^(n-1)+4 E y^(n-2)+4 G y^(n-3) mod8.
Both polynomials are reciprocal of degree n-1; substituting x→1/x and multiplying by x^(n-1) maps y^k to (-y)^k(1+y)^(n-1-k). Comparing the coefficient of y^(n-1) gives E+G=0 for odd n, h for even n. Equivalently
 sum_v (H(T-v)-1)/2 ≡ 0 (n odd), (H(T)-1)/2 (n even) mod2.
Thus H modulo 8 plus the single bit G recover the entire polynomial modulo 8, regardless of size. This is an upper bound on sufficient reads, not a claim that G is always independent of H. The formulas use ordinary unordered vertex blocks, not only interval subdecks. At mod4 no extra subdeck bit is required.

The exact all-precision expansion explains why a coefficient count retaining only H loses more information at larger powers. Contrast the odd-prime centered read ([preceding transfer](https://github.com/eliottcassidy2000/each-problem/commit/eee35e3d3408ae76364ed354c5f84f87c81951b6)): dividing by 2 is not permitted here, so the actual odd Hamilton counts supply the expansion instead.
