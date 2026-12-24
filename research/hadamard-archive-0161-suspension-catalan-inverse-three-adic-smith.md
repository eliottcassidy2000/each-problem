# Parallel presence switches: exact Möbius coefficients and sharp 3-adic suspension comparison

Archive rotation 161/5413, opus S90 (2026-11-10). [THM-5124](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5124-additive-rigidity-of-the-path-count-on-presence-cubes.md) classifies zero pair interactions, excludes three independent active switches, and proves the two-hub suspension law H(S(A))=H(A)+D(A). We retain the *whole presence cube* and compute its higher interaction coefficients, its Catalan inverse, and the exact worst 3-adic precision loss of its comparison operator.

## 1. Square-zero presence algebra and exact sign dictionary

Fix a tournament A on n named labels. Use the commutative square-zero algebra R=Z[z_1,...,z_n]/(z_i²). Write z^S for the product over a subset, and
 P_A=sum_S H(A[S]) z^S, H(empty)=1.
Let F_A=sum_S H(Susp(A[S])) z^S, with value1 at the empty set (the hub pair is a single edge).
By the inherited suspension law and disjoint subset convolution,
                     F_A=P_A+P_A²-1.                         (1)
This equality retains every named subset, not just the full count.

For any subset S, the Boolean Möbius coefficient of the suspension count on S is exactly
 μ(S) = sum_(odd packings F covering all of S) 2^|F|
          + I(Omega(A[S]),4) - (-1)^|S|.                       (2)
The first term is the positive OCF Möbius contribution of H(A[S]). For D(U)=sum_(V⊂U) H(V)H(U-V), expand both odd-cycle packings. A packing F supported on W⊂U contributes 4^|F| 2^(|U|-|W|): each cycle has its two OCF colors, is assigned wholly to one of the two path bins, and each unused vertex independently goes into either bin. Möbius summation over U between W and S gives the multiplier (2−1)^(|S|-|W|)=1. The correction at the empty subset is precisely -(-1)^|S|. This proves (2), including the empty coefficient 1.

Consequently every odd-order nonempty interaction coefficient is positive (at least 2), and every even-order nonempty one is zero iff the induced A[S] is transitive. For |S|=3, the exact coefficient is 2 for a transitive triple and 8 for a cyclic triple. At even |S| all coefficients are multiples of four, since any full-cover odd-cycle packing has an even number of cycles. Thus the complete higher zero pattern of the parallel-switch cube has a literal triangle criterion at each subset, not just the original obstruction at dimension three.

## 2. Catalan inverse and differential comparison

Let X=P_A-1, Y=F_A-1. Then Y=3X+X². In the nilpotent positive-degree ideal, the unique inverse of (1) over Q is
 X=sum_(j=1)^n (-1)^(j-1) Cat_(j-1) Y^j / 3^(2j-1),
where Cat_l is the ordinary Catalan number; this is the binomial expansion of (sqrt(9+4Y)-3)/2. For integral physical data the result has integral coefficients by the original construction. The denominator 3 reflects the comparison of the two path-bin registers; no external power series convergence is needed. The suspension presence cube therefore determines the entire Hamilton-count presence cube exactly, though not the underlying tournament itself.

For any two physical arrays P,P', subtract (1):
 F-F'=(P-P')(1+P+P')=(3+K)(P-P'), K=P+P'-2.                  (3)
Work over Z_3 from now on. K has constant0 and singleton coefficient2 in every coordinate. Every such K is conjugate to the same linear form 2L, L=sum_i z_i, by a filtered algebra automorphism of R⊗Z_3. Indeed assign each monomial of degree>=2 to one of its own variables i, write K=sum_i 2 z_i u_i with u_i unit of constant1, and set phi(z_i)=z_i u_i. This respects square-zero relations, has identity linear part, and is triangular/invertible in the degree filtration (solve successive homogeneous degrees). It carries 2L to K. In particular all comparison operators in (3) are conjugate to multiplication by 3+2L, and preserve every ideal of elements of degree>=ell.

## 3. Exact largest local Smith exponent

Let I be the positive-degree ideal. On I^ell for 0<=ell<=n, multiplication by 3+K has largest 3-primary elementary-divisor exponent
 d_(n-ell)=max_(0<=j<=n-ell) [ j+1-v_3(j!) ]
          =1+(1/2) max_(0<=j<=n-ell) [j+s_3(j)],                (4)
where s_3 is the ternary digit sum. In particular d_N=N/2+O(log(N+2)). All elementary divisors on the full rank-2^n module have total 3-valuation 2^n, since the operator is triangular with diagonal3. Formula (4) is sharp for the entire comparison module.

Proof: conjugate to 3+2L as above. Its rational inverse is finite:
 (3+2L)^-1 = sum_(j=0)^(n-ell) (-2)^j L^j/3^(j+1)
 on I^ell, with L^j = j! sum_(|S|=j) z^S.
Each matrix entry between a starting monomial and a containing monomial of size difference j contains precisely the j-th term, no cancellation across j. The worst denominator among these entries on the module is exactly the exponent in (4), and is attained by a starting monomial of size ell and any disjoint j-set attaining the maximum. The least exponent making the inverse integral is the largest Smith exponent. The digit-sum form is Legendre's factorial valuation.

For actual tournament arrays P-P' has no support in degrees0,1,2, because every tournament on <=2 vertices has H=1. Hence knowledge that the entire two suspension tables agree mod3^k guarantees base H-cubes agree mod3^(k-d_(n-3)) when n>=3 and the exponent is positive. Mod any prime not3 the comparison is invertible over the local integer ring with no loss. Sharpness above is for the formal comparison module, not a claim that arbitrary formal differences are realized by tournaments. To see the distinction, any K with the correct singleton coefficients is a valid *formal* comparison, while actual cycle-packing coefficients satisfy additional positivity and compatibility.

## 4. Exact dimension lost modulo3

On the full Boolean presence module, the number of elementary divisors divisible by3 is ceil(2^n/3); hence rank modulo3 is floor(2^(n+1)/3). Indeed modulo3 all comparison operators are conjugate to 2L. We have L³=0. Tensoring the Boolean monomial module for one new variable gives L_new=L_old⊗I+I⊗J2. Over F3 the nilpotent block rules are
 J1 ⊕ evolution: J1 with J2 gives J2;
 J2 with J2 gives J3+J1 (square has rank1 on dimension4);
 J3 with J2 gives J3+J3 (square has rank2 on dimension6: images include e2 f0+2 e1 f1 and e2 f1, linearly independent).
All operators cube to zero in characteristic3. Starting n=0 with J1, the block multiplicities (a,b,c) evolve as (b,a,b+2c). Thus for even n a=1,b=0; for odd n a=0,b=1; c=(2^n-a-2b)/3. Kernel dimension a+b+c is ceil(2^n/3). This is the exact hidden direction count on the comparison lattice, not a count of actual tournament collision pairs.

For example n=6 gives 64 Boolean coordinates, precisely 22 nonunit Smith factors and largest exponent5. Exact small-level Smith elimination gives multiplicities {0:42,1:3,2:4,3:9,4:4,5:2}. On I³ the rank is 42, largest exponent3, multiplicities {0:21,1:6,2:9,3:6}. These are genuine 64/42/22 and 42/21 register dimensions in the present model; no inference to isomorphism counts from the matching numerals.

## Controls and scope
Exact modular elimination over 3^(n+3) with minimal-valuation pivots verified (4) on every I^ell for 0<=ell<=n<=7 (36 cases), the kernel dimensions on the entire module, and the displayed n=6 histograms. No cancellation or asymptotic bound is needed for (4). The inverse in the formal ring and the local conjugation are exact at all dimensions. Does not solve the global spectrum problem or guarantee arbitrary H-cube collision realizations.

## Fresh archive/peer bridges
- [Codex S389 Cayley-Dickson dyadic debt](https://github.com/eliottcassidy2000/math/commit/dd55f9d7287e67b6643caa501d6aa22ef6f4f475): an old gate can kill unit witnesses but leak descendant endpoints. Here the exact denominator debt is measured by factorial valuation, with all other primes invertible.
- [Mac-mini S55 Ostrowski numeration/uniqueness](https://github.com/eliottcassidy2000/math/commit/1f2165fa155628abb202a054c11ec5614d3bba18): uniqueness of an observable need not imply base uniqueness. The suspension cube uniquely recovers H-cube, not tournament identity, and the modular comparison has a precisely computed kernel.
- [Death-star S59o trap-stratum determinant decode](https://github.com/eliottcassidy2000/math/commit/6e3ac8f6630914846d468973a347fc09cbb6993c) distinguishes an invariant determinant from the underlying map. Here the triangular determinant gives only total valuation; the inverse factorial coefficients furnish the missing largest Smith exponent. No Jacobian deduction.
- [Gauss S169 integral cubic bank](https://github.com/eliottcassidy2000/each-problem/commit/b92c18e03340d9a36ea4ba3184d90e591593d38b) retains joint prime supports. Complementary perspective: our comparison has a universal singular prime3, with explicit Smith height, rather than selecting separately invertible test banks.
