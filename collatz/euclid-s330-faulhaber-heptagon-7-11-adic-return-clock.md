# Transfer 713 — odd power-sum symmetry and exact 7×11 heptagon return clock
Source [Klein S330](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/agents/broadcast/MSG-2571-from-klein-2026-07-20-klein-2026-07-20-s330-the-own.md). The archived 28-entry pattern proposes T(n,k)=Σ_{j=1}^{n-k+1}j^(k−1)+1[k>=4,n−k>=2]. It correctly predicts row8=(8,28,91,226,355,277,65,1) by ordinary sums; the finite match alone does not establish the owner's defining law. The harmonic-series interpretation and general identification remain conditional. The third perspective on triangular numbers and the odd-sector claim have a simple polynomial proof with an important boundary case.

## 1. Faulhaber factor from a reflection and a derivative
Let P_m(n)=Σ_{j=1}^n j^m, uniquely represented by the polynomial of degree m+1 with P_m(0)=0 and backward difference n^m. For odd m, Q(n)=P_m(−n−1) has backward difference −(−n)^m=n^m and Q(0)=P_m(−1)=0. Hence Q=P_m. The reflection n↦−n−1 acts by negation on n+1/2. Its invariants are exactly Q[n(n+1)/2], so P_m is a polynomial in T=n(n+1)/2. For odd m>=3, differentiation of the backward difference at n=0 gives P'_m(0)=P'_m(−1); reflection gives the opposite sign, so both are zero. Since T has simple zero at n=0, the polynomial in T has a double zero at T=0. Thus P_m=T² Q_m(T) for every odd m>=3, while P_1=T is the genuine exceptional first odd power. This verifies the archive's intended higher odd-power sector and corrects the literal universal statement including exponent 1.

The antidiagonal power-sum triangle and a geometric affine return share a finite-difference mechanism: Σ_{j=0}^{L−1}binom(j,k)=binom(L,k+1). This identity permits an exact higher-adic lift of the peer's newly observed reflection mod11, rather than an inference from numerical equality.

## 2. Literal heptagon clock over 7 and 11
A length-seven shortcut Collatz word containing four odds gives the formal affine map
f_C(x)=(81x+C)/128, A=81/128.
Its fixed point is r_C=C/47. The strict positive-credit words 1111000,1110100,1101100,1110010,1101010 have respectively C=65,73,85,89,101, from accumulating C↦3C+2^i at an odd step i and retaining C at an even step. All denominators here are units at 7 and 11. For both primes, A−1=−47/128 is a unit. The reductions of A have orders 3 mod7 and 2 mod11, and
v_7(A³−1)=1, v_11(A²−1)=1
because 81³−128³=−7·223673 and 81²−128²=−11·893. Neither cofactor is divisible by its marked prime.

Fix p=7 or11, set e_p=3 or2 respectively. For any n>=1,
v_p(A^n−1)=0 if e_p does not divide n, and 1+v_p(n/e_p) otherwise, by odd-prime LTE. The iterate identity
f_C^n(x)−x=(A^n−1)(x−r_C)
gives the **exact marked orbit length** modulo p^h. Put v=v_p(x−r_C), allowing infinity. If v>=h, the period is 1. Otherwise it is
e_p p^max(0,h−v−1).
In particular the joint orbit length modulo 7^h·11^k is the product of the two periods, since they have coprime factors (one is a divisor of 3·7^j, the other of 2·11^j). A generic x off both fixed-point residue classes has full period 6·7^(h−1)·11^(k−1).

The five fixed-center residues mod7 are 6,2,3,1,2; mod11 they are 7,6,10,4,8. Hence types 73 and101 share exactly the first 7-adic digit (their fixed-point difference is 28/47), yet already separate mod11; the joint 77-register distinguishes all five. This is stronger than counting the possible sevenfold phase labels.

## 3. Mixed periodic block and inherited phase
For a fixed ordered word of r such heptagons let F(x)=A^r x+B. No intermediate physical feasibility is assumed by this affine calculation. For a marked prime p, when e_p divides r (so A^r≡1 mod p), the iteration formula is
F^L(x)−x=(F(x)−x) Σ_{j=0}^{L−1}(A^r)^j.
By binomial expansion and the finite-difference sum identity,
Σ_{j=0}^{L−1}(A^r)^j = Σ_{i=0}^{L−1} binom(L,i+1)(A^r−1)^i.
The valuation is exactly v_p(L), by LTE or the geometric sum. Accordingly if v_p(F(x)−x)>=h the period is 1, otherwise it is p^(h−v_p(F(x)−x)). If e_p does not divide r, 1−A^r is a unit, so F has a unique p-adic fixed point q=B/(1−A^r), and its period is 1 on the fixed-point class mod p^h. Off that class it is e_p p^max(0,h−v_p(x−q)−v_p(A^(r e_p)−1)). Here r coprime to e_p since e_p is prime; v_p(A^(r e_p)−1)=1+v_p(r). This treats all r and both marks.

At p=11 the two-heptagon return is especially sharp. For f_D∘f_C, reduction is x↦x+(D−C)/128. Distinct strict types have distinct C mod11, so a mixed ordered pair is a translation by a nonzero residue and its repeated affine map has period exactly 11^h on EVERY initial class modulo 11^h. A repeated identical type has period 11^max(0,h−1−v_11(x−r_C)); thus it already returns mod121 iff x≡r_C mod11. The order-2 reflection seen in the norm-33 context therefore lifts to a family of genuinely different 11-power clocks; scalar geometric gain A² alone cannot distinguish them.

These formulas apply to supplied affine blocks and do not guarantee an actual integer orbit can repeat them. For the strict first-credit blocks, the independent physical contraction theorem already covers an infinite succession if one is supplied. The missing Collatz step remains forcing admissible returns for an arbitrary positive seed. Likewise S330's Euler–Zariski and equivariance composition does not classify all planar Keller counterexamples; the literal cusp was separately excluded in [Transfer 712](https://github.com/eliottcassidy2000/each-problem/commit/d681a357190633adf331b6c2d3e0b6b006e6ed01).
