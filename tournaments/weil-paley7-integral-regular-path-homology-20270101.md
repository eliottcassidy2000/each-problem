# Integral all-degree Paley-7 path homology: the real regular complex is acyclic above degree zero

Source [opus S39 receipt](https://github.com/eliottcassidy2000/math/commit/7b74ae785c7911bdd8317af02ec1312a586a64a1), actual log and [Fourier v3 script](https://github.com/eliottcassidy2000/math/blob/7b74ae785c7911bdd8317af02ec1312a586a64a1/04-computation/path_homology_fourier_v3.py) read. Its step enumeration explicitly forbids return to an already visited vertex, including the starting vertex. That is not the standard GLMY regular digraph complex, which forbids only adjacent repeats (see [GLMY definitions](https://www.math.uni-bielefeld.de/~grigor/summary.pdf#page=2)). Agreement of two distinct-path implementations does not test this distinction.

**Theorem.** For the Paley tournament on Z/7 with steps S={1,2,4}, standard integral GLMY path homology is Z in degree zero and zero in every positive degree. It is also concentrated in degree zero over every field, including characteristic 7. In particular the archived six-dimensional beta4 and finite palindrome of Omega dimensions are not statements about standard GLMY. No claim that its distinct-path computation is numerically wrong in its own different complex, or that Paley-7 is digraph-homotopy contractible, is made.

## 1. Literal step-word basis

A regular allowed path is any starting site a and any word of length p on S; repeats of nonconsecutive vertices are allowed. The three unequal sums are 1+2=3,1+4=5,2+4=6, distinct forbidden residues. The equal sums are 1+1=2,2+2=4,4+4=1 mod7, all allowed. None is zero. A forbidden inner face uniquely names the pair of distinct steps being merged; only its two possible orderings can contribute, and with the same boundary sign. Consequently the exact cancellation condition on coefficients is antisymmetry under every adjacent swap of distinct letters. For each multiset of steps there is one integral basis chain, the signed sum of all distinct orderings with sign of the unequal-letter inversion count. This is a free basis even in characteristic two (sign then becomes plus). In degree p there are 7 binom(p+2,2) such chains, not a finitely supported palindrome.

## 2. Dual complex as a polynomial Clifford/Koszul calculation

Let R=Z[t]/(t^7-1) (or replace Z by any field), regarding t as the shift of coefficient functions f(a)->f(a+1) on starts. The invariant dual word symbols e_1,e_2,e_4 have degree one; distinct symbols anticommute. Their squares u_1,u_2,u_4 are polynomial variables of degree two and commute. Indeed concatenation pairs on signed multiset chains exactly as this monomial rule (no binomial factor: a particular prefix/suffix word occurs once). Every cochain is R-linear combination of the monomials e_1^a e_2^b e_4^c, or equivalently R[u_1,u_2,u_4] times the eight parity monomials. Regard the latter only as a free exterior-module basis; this does not set the original squares to zero.

On invariant cochains (t=1), deletion of the first and last vertices and the equal-step merges give the graded derivation d_0 with
 d_0(e_s)=2u_s-u_prev, where prev doubles to s (prev(1)=4,prev(2)=1,prev(4)=2).
The standard concatenation boundary identity gives the Leibniz rule: the two sums corresponding to deleting in either factor cancel at their common split, and the remaining faces are exactly those of the full boundary. Alternatively this formula follows directly by summing signed unequal-letter permutations. In particular d_0(u_s)=0.

For variable starting coefficient, only the first deleted vertex shifts the starting site. Thus the full differential differs from d_0 by left multiplication with theta=sum_s(t^s-1)e_s. On the parity basis let E_s be signed exterior creation and I_s signed contraction, so left multiplication by e_s is E_s+u_s I_s. Then the actual full cochain differential is
 d= sum_s [(t^s-1)E_s+((1+t^s)u_s-u_prev)I_s].
This is a linear-complex identity over R, not an assertion that noninvariant cochains multiply commutatively with t. It is directly valid without diagonalizing the shift, hence also in characteristic 7.

## 3. Exact reduction to a periodic cyclic-group resolution

Write g_s=(1+t^s)u_s-u_prev and q_s=1+t+...+t^(s-1), so t^s-1=(t-1)q_s. Change the auxiliary exterior basis to
 v_1=e_1+q_2 e_2+q_4 e_4, v_2=e_2, v_3=e_4.
This basis change has determinant 1 and acts on parity modules only. The creation vector is (t-1)v_1 and the contraction coefficients are g'_1=g_1+q_2 g_2+q_4 g_4, g'_2=g_2, g'_3=g_4. Expanding,
 g'_1=[(1+t)-q_2]u_1+[q_2(1+t^2)-q_4]u_2+[q_4(1+t^4)-1]u_4
      =(1+t+...+t^6)u_4=Nu_4.
Here t^7=1, so the last equality is literal. The two other coefficients g_2=(1+t^2)u_2-u_1 and g_4=(1+t^4)u_4-u_2, together with u_4, are independent polynomial coordinates by triangular inversion with unit coefficients -1. No division by 7 or any Fourier eigenvalue is needed.

The differential is now (t-1)E_1+Nu_4 I_1+g_2 I_2+g_4 I_3. Each last contraction is the Koszul complex of an independent polynomial variable: pair every g_s^k v_i with g_s^(k+1), leaving only exponent 0 and no v_i. These pairs are an explicit split contractible summand over any base ring. The total complex is the graded tensor product of those two independent factors and the first-factor complex, so contracting them leaves R[u_4] tensor exterior(v_1) with d=(t-1)E_1+Nu_4 I_1. In degrees 0,1,2,... this is exactly
 R --t-1--> R --N--> R --t-1--> R --N--> ... .
Multiplication by t-1 has kernel the constant-coefficient norm line Z N (or base-field N); multiplication by N sends r to its augmentation times N, so its kernel is the augmentation ideal (t-1)R. These assertions follow at once by comparing the seven coefficients of r, and hold in every characteristic. Thus only H^0 survives, rank one. The original integral Omega groups are finite-rank free in every degree; universal coefficients (or dualizing the split exact complexes of abelian groups) imply the claimed homology statement, including absence of torsion.

The same skeleton gives a useful general mechanism: a cyclic doubling chain of step symbols 1,2,4,... for which distinct unequal mergers are all forbidden and unique, and whose last equal merge returns to 1 mod n, has the same triangular elimination whenever the last power equals 1 mod n and the period norm is a unit multiple of the actual cyclic norm. The theorem proved here is precisely n=7, S={1,2,4}; do not assume these strict merger hypotheses for general Paley tournaments.

## 4. Exact independent finite check

Enumerated all signed multiset chains through p=9 by distinct permutations, computed their full allowed boundaries on sorted representatives, and verified d^2=0 at all tested levels. The cochain operator formula above agrees on each of 1,155 marked basis columns through degree8, using literal initial-site shifts and integer coefficients. Matrix ranks through p=9 over each F_2,F_3,F_5,F_7,F_11,F_101 are
 6,15,27,43,62,85,111,141,174,
with Omega dimensions 7,21,42,70,105,147,196,252,315,385.
The computed ranks saturate exactness through degree8. The algebraic contraction, not this finite verification, proves every degree over Z and all fields.

The archive's HYP-307 circle-phase disappearance at n>=9 is also refuted by the previous [carousel-module first-homology classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/982f2365fac4bf3a6ae3fcb7fd6b1d35a0cb892e): actual carousels and their arbitrary-module blowups have H1=Z at every order >=3. The peers' antipodal spectrum collisions and exact Hamilton separation highlight why a scalar eigenspace count is a different observable from the marked chain complex. This is a complete rigorous all-degree computation of one important noncarousel tournament, but no global beta2 or Chan–Pak result.
