# Hamilton-count fibres: an eventual polynomial and the minimal arithmetic Chan–Pak targets

30 December 2026. Extends [the exact low-H SCC census](https://github.com/eliottcassidy2000/each-problem/commit/5e32f4b90224157ad5fdde64ae9cf496c6798332). The strong-order estimate used below is [Busch, A Note on the Number of Hamiltonian Paths in Strong Tournaments (2006)](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3), which gives H≥5^((n−1)/3). No assumption of Chan–Pak is used except in the explicitly stated equivalent target characterization.

## 1. Reduced core height, all H

In any tournament with H=m, remove every singleton SCC. The remaining ordered list of nontrivial strong components is its reduced core. A strong component of order n≥4 satisfies 5^((n−1)/3)>3^(n/3); this is equivalent to n log(5/3)>log 5 and needs only n≥4. For n=3 the cyclic triangle has H=3, so equality holds. Because Hamilton counts multiply across ordered SCCs, the number b of vertices in the reduced core satisfies
    b ≤ 3 log_3 m,
with equality iff every nontrivial SCC is a directed triangle. Thus for m=3^a the all-triangle core realizes the maximum reduced size 3a, and for any other realizable m the inequality is strict. An integer comparator 3^b≤m³ avoids numerical logarithms.

## 2. Fixed-H fibre series

Let S_d(z)=Σ_{C strong, H(C)=d, |C|≥3} z^|C|, over unlabeled strong isomorphism classes. For each d≥2 this is an explicitly finite polynomial, since |C|≤1+3 log_5 d. Let f_m(n) count unlabeled n-vertex tournaments with H=m (include empty only for m=1).

The ordered SCC decomposition gives the exact formula
    F_m(z)=Σ_n f_m(n)z^n
          =Σ_{k≥0} (1-z)^(-k-1) Σ_{d_1...d_k=m, d_i≥2} ∏ S_{d_i}(z).
Here the k+1 geometric factors count literal strings of singleton components in each gap around the ordered nontrivial ones. Empty product occurs only at m=1. All sums are finite at fixed m, k≤Ω(m) (total prime-factor multiplicity). Equivalently one can compute this using Dirichlet convolution:
    (1-z)F_m(z)=1[m=1]+Σ_{d|m,d>1} S_d(z) F_{m/d}(z).
No symmetry division across ordered positions is necessary.

For a specified core list of total size b and k components, the number of padded orders at size n is binom(n-b+k,k) for n≥b. Every b≤3log_3 m by §1. Therefore f_m(n) is exactly a polynomial in n for n≥floor(3log_3 m); its degree is the greatest realizable number k of nontrivial SCCs in a factorization of m, and its leading coefficient is (#ordered maximal-length core lists)/k!. The zero fibre is an exception to the degree convention. The numerator divided by the longest pole can be recovered using finite differences as an independent check on enumeration.

**Prime coverage read.** For a realizable m>1 the degree is Ω(m) iff EACH prime factor p of m has a strong p-count founder. Indeed a list of length Ω(m) requires each nontrivial Hamilton factor to be prime, and conversely all prime founders concatenate. In this case the leading coefficient is
    ∏_{p^e || m} S_p(1)^e / e!.
Thus the eventual polynomial's top degree detects prime obstructions in the arithmetic product, even when the composite height itself is realizable as a strong tournament.

## 3. Minimal multiplicative target set for Chan–Pak

The conjectural target is the multiplicative monoid of all positive odd m except 7 and 21 (1 included). Its exact nonunit multiplicative atoms are:
* each odd prime p≠7;
* 7p for each odd prime p≥5, p≠7;
* 49, 63, 343.

Proof: a number without factor 7 decomposes into its primes, and 7p for p≠3,7 has only the excluded divisor 7 and the prime p as nontrivial factorization. The three exceptional powers/combinations 49, 63 and 343 likewise have no decomposition into two allowed nonunits: 7·7, 3·21 or 7·9, and 7·49 respectively. Conversely write m=7^e u with gcd(u,7)=1. If e is even, use 49 blocks and the remaining allowed primes. If e is odd and ≥3, use one 343 block, 49 blocks and the remaining primes. If e=1 and u has a prime p≥5, remove 7p and factor the rest; otherwise u=3^a, and since m≠7,21 we have a≥2, so remove 63. This proves generation, irreducibility and minimality.

Accordingly, once H=7,21 are excluded, Chan–Pak is EQUIVALENT to existence of a **strong** tournament for precisely these atoms. Any tournament realizing one of the atoms must have only one nontrivial SCC (otherwise its Hamilton count would factor into two allowed nonunits). The strong founder search has the explicit logarithmic bound above. In particular suffices to establish all odd p≠7 and all 7p for p≥5,p≠7, plus 49,63,343. A missing atom is a genuine obstruction to multiplicative coverage rather than something repairable by another ordinal product.

For concrete small examples the cited low-H census gives S_3=z³,S_5=z⁴,S_9=2z⁵, so F_9=2z⁵/(1-z)²+z⁶/(1-z)³ and f_9(n)=2(n−4)+binom(n−4,2) once n≥6. For m=3^a, the maximum reduced size and degree are attained simultaneously by the all-triangle core, and the leading coefficient is 1/a! because there is only one directed-triangle isomorphism class.

Three archive lenses: [ordered SCC insertion](https://github.com/eliottcassidy2000/each-problem/commit/19cfdbb257ff04527b7550e28aff17448ec20de8), [relative surplus](https://github.com/eliottcassidy2000/math/commit/17c632fd33fac3c69e9b65933c7ddad211799375), and [Matula rooted-tree labeling](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) as an independent prime-factor/recursive structure analogy. The new degree read is a finite arithmetic certificate for which prime components are missing; it does not prove the existence of the infinite family of atoms.
