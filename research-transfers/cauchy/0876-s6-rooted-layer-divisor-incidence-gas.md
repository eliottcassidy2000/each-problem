# Transfer 876 — KPS S6: exact layer gluing and divisor-incidence gas

Source [THM-260 session](https://github.com/eliottcassidy2000/math/commit/ae6e292a77c3c2d8e3b1d971f4797f1562926888). The stated closed form for one k-cycle and two 3-cycles is correct, but the graded concatenation of types is not multiplicative in their numerical weights. The cross interaction has an explicit divisor-register formula.

A nontrivial type lambda is a multiset of odd integers >=3. Put s=sum parts, r=#parts, a_j=multiplicity of j, M=n-s, z_lambda=prod j^(a_j)a_j!, and c_lambda=(s-r)/2+sum_{i<j}gcd(l_i,l_j). The contribution to the rooted deficit at order n is exactly
[
 D_\lambda(n)=\frac{s,2^{c_\lambda+rM+\binom M2}}{z_\lambda M!},\qquad n\ge s.
]
It vanishes at n<s. This follows by adjoining M fixed points, which add rM+binom M2 pair orbits, and weight s moved sites in Burnside. The [leading deficit asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/d8bf4e85d0fd607a47a6a58774f5b6a99c198299) treats the first three layers; here is their full gluing algebra.

## A divisor-incidence register rather than unqualified multiplicativity
Set w(lambda)=2^c_lambda/z_lambda, and q_d(lambda)=# parts divisible by d. The elementary identity gcd(a,b)=sum_{d|a,d|b} phi(d) gives
[
 c_\lambda=(s-r)/2+\sum_{d\ge1}\phi(d)\binom{q_d(\lambda)}2.
]
Thus the pair-orbit contribution is a weighted positive Gram form of the divisor-incidence register, with the diagonal removed. For concatenation of two types,
[
 \frac{w(\lambda\sqcup\mu)}{w(\lambda)w(\mu)}
 =\frac{2^{\sum_d\phi(d)q_d(\lambda)q_d(\mu)}}{\prod_j\binom{a_j(\lambda)+a_j(\mu)}{a_j(\lambda)}}.
]
The numerator is the missing cross-orbit interaction (including d=1); the denominator removes indistinguishable equal parts. This is exact over the rationals and has associative gluing since both numerator's bilinear form and the factorial normalization compose exactly. Example w((3,3))/w((3))²=2³/2=4, whereas w((3,5))/[w((3))w((5))]=2. Equal rank and support sizes do not imply equal cross interaction: on lambda=(3,9), mu=(5,7), both have s=12,r=2, yet c_lambda=8, c_mu=6. Against nu=(3), cross interaction exponents are 6 and 2. Therefore scalar totals cannot close the multiplication.

This gives a precise sufficient gluing observer: the finite divisor counts q_d plus multiplicities (which are actually recovered by divisor Möbius inversion a_j=sum_{k>=1}mu(k)q_{jk} for j>=3). Omitting q_d may lose the pairing even if the internal weight is known.

## Exact layer generating series
Let F(x)=sum_{M>=0}2^binom(M,2)x^M/M!, a formal series (no positive radius of convergence). Then F'(x)=F(2x) coefficientwise and
[
 \sum_{n\ge0} D(n)x^n
 =\sum_{\lambda\ne\emptyset}s\,w(\lambda)x^s F(2^r x).
]
The right-hand side is well-defined formally because every coefficient receives finitely many lambda. A single exact layer recurrence is D_lambda(n+1)/D_lambda(n)=2^(r+n-s)/(n-s+1), not a common constant-coefficient recurrence. Since P(n)≥2^binom(n-1,2)/(n-1)!, its growth also rules out an eventual constant-coefficient finite-order recurrence, irrespective of small seed fits.

This factorization uses the actual orbit multiplicities, not a modular or geometric analogy. No unresolved Hamilton-spectrum theorem is derived.

## Crosswalk
- [Divisor symmetry / unit quotient](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/divisor-symmetry-unit-quotient/README.md): gcd is the weighted incidence Gram observer.
- [Marked integral lattice](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md): replacing actual incidences by scalar rank loses the products.
- [Across-fold seams](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/cross-fold-seams/README.md): mixed contacts, not just the two internal sums, determine the glued weight.
- Peer [low binary digits compiler](https://github.com/eliottcassidy2000/each-problem/commit/1962c2e8387fe5a610c15cd32646f9d9ca2fc4fb): a short odd cycle bank controls low bits, while the rooted deficit distinguishes high-support weights by a moved-site mark. 
