# Complete asymptotic repeat observer for automatic gate words, and an explicit survivor

Consider either of the physical 19-step gap-preserving Collatz gate banks, where every gate has 12 odd steps. At positive checkpoints the common expansion is A=3^12/2^19>1, with a bounded additive carry from a finite palette. Put eta=log_2(A)/19≈0.001029. The ordinary positive-seed repeat obstruction says that identical factors of k gates at positions i<j force 19k <= j log_2(A)+O_x(1), because both distinct checkpoints are O_x(A^j) in height and agree mod 2^(19k). This is independent of the earlier affine-palette and Mahler specializations.

## The complete asymptotic test is computable

For any aperiodic automatic controller w define
R(w)=limsup_(j->infinity) sup {ell/j : exists i<j with w[i..i+ell-1]=w[j..j+ell-1]}.
The supremum for a given j is finite: an unbounded match at a fixed pair would make the suffix periodic. A repeat at i<j is precisely an extension of a periodic prefix with preperiod i, period j-i, and total length j+ell. Conversely such an extension gives that repeat. Thus R(w)=Dio(w)-1, where Dio is the Diophantine exponent (arbitrarily long prefixes consisting of a prefix followed by a fractional power). In the aperiodic case unbounded prefix lengths necessarily have unbounded later start j.

By Theorem 22 of [Schaeffer–Shallit, The Critical Exponent is Computable for Automatic Sequences](https://arxiv.org/abs/1104.2303), Dio of a q-automatic word is rational or infinite, and computable. Equivalently the synchronized integer relation (ell,j) of a repeated factor is q-recognizable by first-order addition, order and output predicates; after projecting i, use their largest-special-point theorem on canonical encodings. Since a finite real threshold eta is irrational (otherwise unique prime factorization would equate a nonzero power of 3 with a power of 2), comparison is exact by rational enclosure:
- R(w)>eta excludes every positive integer realization.
- R(w)<eta means the entire asymptotic repeat inequality passes (all finitely many earlier pairs can be absorbed into an additive constant). It does not assert a physical seed.
There is no equality case for an automatic word. This decides the full repeat observer, including arbitrary offsets, not only named aligned substitution seams. An ultimately periodic controller is already impossible as a nonrepeating positive orbit.

## An explicit automatic word with R below eta

Let s=524287, coprime to 3 and odd. For n>=0 let t(n) be the integer obtained by reading the binary digits of n in base 3, reduced modulo s. It is 2-automatic: MSD-first transitions r -> 3r+digit mod s, start zero. The first 2^12 indices give pairwise distinct t-values, since their base-three evaluations have digits 0,1 and are at most (3^12−1)/2<s.

For any n with trailing-one count l in its binary expansion,
t(n+1)−t(n) ≡ (3^l+1)/2 mod s.
For n even this is 1. If two compared positions differ by an odd shift and agree in value at both ends of a unit transition, then the odd operand must satisfy 3^l≡1 mod s. Since 3≠1 mod s, its trailing-one count is at least 2, so it is congruent 3 mod4. Three consecutive matching transitions are impossible: one of the two operands would have to satisfy this condition at two odd indices separated by 2. Therefore equal factors at odd shifts have length at most 3.

For general shift d=2^k e with e odd, the identities
t(2^k a+b)≡3^k t(a)+t(b) mod s, 0<=b<2^k
reduce equality of aligned lower k digits to equality of the high-index t-values (3 is invertible modulo s). A matching factor is contained in at most three consecutive matching high-index blocks, so ell<=3*2^k. If its later start is j, then floor(j/2^k)>=2^12 because the earlier high index differs and all smaller high-index values are distinct. Hence **every repeat in t satisfies ell/j<=3/4096**. In particular t is not eventually periodic: a fixed positive shift cannot have unbounded matching length.

Encode each state a of t by a block of twenty gate symbols: one delimiter symbol # followed by its fixed 19-bit binary expansion over two other gate symbols. The map is injective. Such a uniform block output remains automatic (one can compute floor(n/20) and n mod20 by finite-state division in base 2). Any match of length at least 20 contains a delimiter and forces the same offset mod20. Its complete aligned blocks are repeated t-factors; at most 38 additional partial letters can be lost. Since their later aligned index is at most j/20+1, we obtain R(w)<=3/4096<eta. This is an explicit automatic survivor of the entire asymptotic observer, not a claim that its seed is rational or positive.

## Three actual gates

Use the following three gap-16 preludes from the [19-step bank](https://github.com/eliottcassidy2000/each-problem/commit/dd6e5a909d15dab6e67444839b25d3c02ec37593), one for # and one each for the payload bits. Each pair has L=19, h=12, ballot prefix slopes and receipt difference 16(3^12-2^19)=114448.
| upper | lower | C_upper | C_lower |
|---|---|---:|---:|
| 1111001101111010010 | 1111100111010011100 | 1139489 | 1025041 |
| 1111001101111101000 | 1111100111010110100 | 1016609 | 902161 |
| 1111001110101110010 | 1111100101110101100 | 1169441 | 1054993 |

Their disjoint cylinders and fixed gap receipt identify a unique 2-adic initial seed for every infinite controller. The positive-root question is separate. The explicit surviving controller proves that generalized named-repeat tests alone are insufficient, even on the actual three-gate subset. It does not contradict the [binary-source morphic block exclusion](https://github.com/eliottcassidy2000/each-problem/commit/5421a8b3a7ecfbf046b0217ccf340914592e3eed), the [finite carry closure criterion](https://github.com/eliottcassidy2000/each-problem/commit/b00873c3cc7be73d76fa9f82dc2e61949f9a25f8), or the [conditional real-growth complexity theorem](https://github.com/eliottcassidy2000/each-problem/commit/463042e8351ed6e3712777f0358150623e78df42). It uses a larger source alphabet and makes no algebraic-value assertion.

Archive lenses: [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee) distinguish gate from individual step, [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) distinguishes the physical read from a finite symbolic gate, and [shifted prefix valuations](https://github.com/eliottcassidy2000/math/commit/9fcddae296c5c7725a8b83e6c184bdb90aa42cb8) retain the actual marked start. The new result is a scope boundary for repeat arguments, not a counterexample to Collatz.
