# Elementary exterior-root finite nullcone test: binom(M+N,M) moments suffice

Transfer 699: [S128c124 / THM-1710](https://github.com/eliottcassidy2000/math/blob/91d8c4a77d1b6918eaa40e89db50ac644ad55f63/agents/broadcast/MSG-2645-from-kind-pasteur-2026-07-20-kind-pasteur-s128c124-a-stron.md) conjectures that the first D=M+N toral moments suffice for all M,N, based on finite leading-recurrence checks. The following proof is unconditional over arbitrary complex coefficients with nonzero extreme terms. It improves the [earlier binomial-times-quadratic finite moment bound](https://github.com/eliottcassidy2000/each-problem/commit/7d518580092183fc5f5daa48025029da0623fbdf) to the pure binomial, and **does not need the Duistermaat–van der Kallen theorem or any recurrence leading-coefficient proviso**. The historical conjecture of a linear D cap in the mixed M,N>=2 case remains open here.

## The finite detector

Let L(z)=z^{-M}R(z) with R(z)=r_0+...+r_D z^D, D=M+N, M,N>0, r_0r_D!=0. Define a_m=CT L(z)^m, m>=1. Then some a_m with
\[
1\le m\le \binom{D}{M}
\]
is nonzero. Conversely if a Laurent polynomial has no zero charge and its support lies on one strict side of the origin, every positive constant moment is zero; if it has an endpoint at charge zero and no opposite charge, its first moment is nonzero. These observations plus the detector give a finite proof of the one-variable nullcone classification.

### Proof, using a polynomial of subset products rather than a sum of residues

Put G(z)=z^M−tR(z), with D root germs near t=0. For sufficiently small nonzero t, exactly M roots are small, of leading order t^{1/M}, and the remaining N large roots have leading order t^{-1/N}. This follows directly by the substitutions z=t^{1/M}u for the small roots and z=t^{-1/N}u for the large ones and the implicit function theorem at the respective distinct nonzero leading roots. The branches are distinct there even if R itself has multiple roots.

Let U(t) be the product of the M small roots, which is invariant under local continuation around zero and analytic at zero with U(t)=C t+..., where C=(-1)^{M-1}r_0 is nonzero. Differentiating the root equations yields
\[
1+\sum_{m\ge1}a_m t^m
=\frac{1}{2\pi i}\oint\frac{z^{M-1}dz}{G(z)}
=\sum_{i\,\mathrm{small}}\frac{t z_i'(t)}{z_i(t)}
=\frac{tU'(t)}{U(t)}.
\]
Choose a fixed contour separating small and large roots, e.g. the unit circle for small enough t. The equality is also valid as an identity of convergent local power series or formal Puiseux series.

Put B=binom(D,M), and form the exterior-product polynomial
\[
E_M(t,y)=\prod_{|I|=M}\Bigl(y-\prod_{i\in I}z_i(t)\Bigr).
\]
This is monic of degree B in y. The coefficients are symmetric polynomials in ALL D roots. Their elementary symmetric functions are coefficients of the monic polynomial G(z)/(-t r_D), hence polynomial in t^{-1}, NOT positive powers of t. Therefore E_M(t,Ct) is a Laurent polynomial in t all of whose powers are ≤B, and whose highest term is exactly C^B t^B. Only y^B can contribute that highest power; no cancellation is possible. In particular it is not identically zero. This already implies U(t)−Ct is not identically zero, without invoking the infinite constant-term theorem.

Let m=ord_t(U−Ct)−1≥1, equivalently the first nonzero positive index of tU'/U. For every other M-subset I, suppose it contains k<M small roots. Then
\[
e_I=\operatorname{ord}_t\prod_{i\in I}z_i
=\frac{k}{M}-\frac{M-k}{N}<1.
\]
Its factor Ct−product has exactly order e_I because the exponents differ and the leading coefficient of the root product is nonzero. Every root is included in binom(D−1,M−1) subsets, so
\[
\sum_{|I|=M}e_I=\binom{D-1}{M-1}\bigl(M/M-N/N\bigr)=0.
\]
The all-small subset contributes 1 to this sum. Its actual factor Ct−U has order m+1, while the other factors sum to −1. Consequently ord_t E_M(t,Ct)=m. Since this nonzero Laurent polynomial has highest power B, m≤B. This proves the theorem, including all nongeneric coefficient specializations with nonzero extremes.

## Explicit computation of the witness

E_M is the characteristic polynomial of the Mth exterior power of a companion matrix of the monic G. This is a finite determinant of order B over C[t^{-1}], and the first nonzero index m is exactly the lowest exponent of E_M(t,Ct), not merely bounded by its degree. No root-selection search is needed. The above proof also shows all negative powers and the constant term cancel. Dividing by t gives a polynomial of degree B−1 including the first-detection factor.

If M=1 or N=1 then B=D, giving the archived bound with equality for the two-term examples R=r_0+r_D z^D. In general that two-term family has first nonzero index D/gcd(M,N). For both M,N>=2, B is larger than D, and this argument does not decide whether the sharper D bound holds. It must not be quoted as proof of that conjecture.

## Application to the Gaussian moment certificate

In the earlier prime-isolation construction, the lower-face Laurent polynomial R_f^b has extremes -b a,b c where b is the denominator of the face's diagonal intercept. Replace its previous proof-dependent witness bound H by binom(b(a+c),b a), using the exterior product directly. The same multinomial valuation and Frobenius isolation then gives an explicit primitive-recursive nonzero Gaussian moment at q p for rational coefficients with mixed charges, with q=b times this finite witness index. This supplies a self-contained elementary replacement for the one-variable constant-term dependency in the prime-isolation route. The general two-variable Gaussian support theorem is credited to [Wilson's subsequent lower-face isolation proof](https://arxiv.org/html/2607.23887v1); its full argument is not rewritten or claimed novel here.

## Distinction from the previous generic branch theorem

The *residue sum* F=tU'/U has generic algebraic degree B as proved in [transfer 697](https://github.com/eliottcassidy2000/each-problem/commit/6caa198afdeabdbb4545f366f513e9c9140815ec); the monic product eliminant in this proof has degree B regardless of specialization, and the valuation argument does not require its roots to be distinct as subset products. The key is the unique highest valuation at the all-small subset, not an unproved claim about the trailing coefficient of a minimal recurrence. This is an elementary finite witness theorem for an already known nullcone classification, not a proof of cubic rational solubility.

## Literature and independent audit

The sharper D cap is the actual **Sturmfels unit-ideal conjecture**, as stated in Conjecture 1 of [Erman–Smith–Várilly-Alvarado, Laurent polynomials and Eulerian numbers, arXiv:0908.2609](https://arxiv.org/abs/0908.2609). The doubly monic normalization is permitted over C by rescaling z and the full polynomial, so it is the same finite question. The original [Duistermaat–van der Kallen 1998 §2](https://webspace.science.uu.nl/~kalle101/powers.pdf) uses residue continuation and asymptotic nonvanishing, not the degree bound above. No priority claim is made for the binomial bound. Independent audit passed all steps for arbitrary nongeneric coefficients, including contour/logarithmic derivative, small-product sign, polynomial-in-t^-1 eliminant, and exact order. Exact exterior-companion tests (120 integer polynomials, 2<=D<=5, every split M) matched first witness and degree B. No sharp linear D claim.
