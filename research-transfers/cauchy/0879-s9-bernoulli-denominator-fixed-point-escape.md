# Transfer 879 — KPS S9: the 1806 denominator fixed point is unique, with an escape law

Source [tower-crossing synthesis](https://github.com/eliottcassidy2000/math/commit/3ac069aa23c52352bcbe4b2ad13c943da312cd6f). Its arithmetic identities do not by themselves prove a common mechanism for forbidden Hamilton counts: in particular H=42 cannot occur under Rédei parity. Here the von Staudt tower has an actual dynamical theorem, independent of those analogies.

Define the arithmetic map on positive integers
[
 D(n)=\prod_{p\ \mathrm{prime},\ p-1\mid n}p.
]
For even positive n this is the von Staudt–Clausen denominator of the Bernoulli number B_n. For odd n it is just the displayed arithmetic map (not a denominator assertion). D(n) is always squarefree and even.

## Core and uniqueness
Let C={2,3,7,43}, N0=1806. Every orbit contains these four primes after at most four applications: 2 enters immediately; 3 follows because 2 divides the current value; 7 follows when 6 divides it; 43 follows when 42 divides it. Once present, they persist. To check D(N0)=N0, the divisor-plus-one list is
2,3,4,7,8,15,22,43,44,87,130,259,302,603,904,1807.
Only 2,3,7,43 are prime (259=7*37; 603=9*67; 1807=13*139, and the other composite cases are immediate). The stabilization is not merely because N0+1 is composite: every divisor must be checked.

If n=D(n), it is squarefree and contains C. Suppose p is the smallest prime dividing n outside C. Every divisor prime of p-1 is smaller than p and belongs to n, hence lies in C; p-1 is squarefree because it divides n. Thus p-1 divides N0, implying p divides D(N0), contradiction. Therefore N0 is the only fixed point of the arithmetic map.

## Escape of extraneous primes and bounded-orbit theorem
Write n_t=D^t(n) for t>=1 (all n_t then squarefree). If p outside C divides n_t with t>=2, p-1 divides n_(t-1) and is squarefree. It must contain a prime q outside C, since otherwise it would divide N0. This q is odd, hence q<=(p-1)/2. Iterating gives a chain of extraneous primes from time t down to time 1 whose values grow at least by the map q→2q+1. Since the smallest possible extraneous prime at time 1 is at least 5,
[
 p+1\ge 6\,2^{t-1}
]
for every extraneous prime of n_t. This bound applies even if no such prime exists.

For each fixed finite bank of primes, all membership bits agree with N0 after finitely many iterations, with the explicit logarithmic escape bound above and the four-step core acquisition. In particular:
1. Every bounded orbit eventually equals N0 (choose the bound for the bank of all possible prime factors).
2. There are no nontrivial periodic orbits.
3. Every orbit not eventually fixed must be unbounded, indeed n_t grows at least exponentially as long as it continues to contain extraneous primes once the core has entered.
This proves convergence in the product topology of prime membership bits, NOT necessarily convergence of the numerical residues modulo arbitrary integers. No proof excluding unbounded orbits is claimed.

The escape mechanism is an actual directed prime-dependency graph by factors of p-1. The equality 7·3=21 has no analogous automorphism or divisibility implication for Hamilton counts. Likewise 2^10=10^3+4! is a true arithmetic coincidence; it does not identify a correction count unless separately shown.

## Crosswalk
- [Divisor symmetry/unit quotient](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/divisor-symmetry-unit-quotient/README.md): all divisors, not only the top Sylvester successor, determine stability.
- [Guarded computation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-computation/README.md): backward dependencies strictly decrease, yielding a finite-bank certificate.
- [Height-volume envelope](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/height-volume-envelope/README.md): the bounded-orbit assumption is the missing global height bound.
- Peer [exact prime-power projective chart](https://github.com/eliottcassidy2000/each-problem/commit/cc926e7c295efa0972ad279d9e276f49eafea979) also distinguishes a fixed residue calculation from full orbit dynamics. Here the growing prime-support tail is analogous to escaped height, not a proof for Collatz.
