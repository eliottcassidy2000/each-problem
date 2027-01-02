# Joint Fermat phase mass: a coset, not an individual residue

Fix odd k>1 and m=2^j, F=2^m+1. For n modulo t=2m define g_n=gcd(F,k2^n+1). The individual hexagonal short-relation bound is the starting point, not a new claim here. There is an effective simultaneous generalization over ANY set of phases in a coset of the order group.

For h|t and a residue a modulo t/h put G=product of g_n over n≡a mod t/h, 0≤n<t (or any subset). Then G|F and for every positive integer Q,

  G ≤ k^{hQ} 2^{floor(m/(Q+1))}+1.

If m>4h log_2(k)/3, the sharper uniform bound is

  log_2 G ≤ 1+sqrt(4 h m log_2(k)/3).

In particular the logarithmic fraction of the entire Fermat level available to any such coset is O_k(sqrt(h/m)); it vanishes uniformly for h=o(m). The cost is sqrt(h), not h times the one-phase bound. For a named set, take h=t/gcd(t,n_i−n_0 for all i); no subgroup selection ambiguity. This also holds for all subsets of the coset.

Proof. Every prime divisor of F has order exactly 2m since m is a power of two. Consequently the g_n are pairwise coprime for distinct n modulo 2m, including their full prime powers. Put b=h u. At each phase in the coset, k^b ≡ (-1)^b 2^{-bn} ≡ (-1)^b 2^{-ba} modulo g_n, since b(n−a) is divisible by 2m. CRT makes the last congruence hold modulo G. Reduce −ba modulo m instead of 2m, using 2^m≡−1 modulo G: k^{hu}≡±2^v when v≡−hau mod m, with the SAME sign for the entire G.

For the explicit rectangular bound, the Q+1 residues −ha u mod m for u=0,...,Q have two circularly separated by at most floor(m/(Q+1)), giving 1≤u≤Q and |v|≤floor(m/(Q+1)). Thus G divides k^{hu}±2^v if v≥0 or k^{hu}2^{−v}±1 if v<0. These integers cannot be zero: k is odd and larger than one. Their absolute values are at most the bound.

For the tight geometric estimate, take the lattice (u,v)∈Z² with v≡−ha u mod m and rescale the first coordinate by h log_2 k. The determinant is m h log_2 k. The centrally symmetric hexagon max(|x|,|y|,|x−y|)≤R has area 3R². Minkowski gives a nonzero point for R>sqrt(4mh log_2 k/3); under the hypothesis choose R<m, so u≠0 (a vertical nonzero vector has |v|≥m). Negate if necessary. The exact two integers above have both summands bounded by 2^R, hence log_2 G≤R+1. Let R decrease to the threshold.

Exact integer replay: for j=2,...,10, the seven multipliers 3,5,21181,22699,24737,55459,67607 and each power-of-two h≤2m, enumerate each of the 2m/h cosets. All 57,169 rows verify G|F and the rectangular inequality. Pseudocode: compute arrays g_n by bigint gcd; for h=1,2,4,...,2m and r=0,...,2m/h−1 multiply g_{r+i(2m/h)}; set Q=max(1,floor(sqrt(m/(h log2(k))))); compare G≤(k^(hQ)<<floor(m/(Q+1)))+1 exactly.

## Arbitrary prescribed order

The same proof applies to disjoint prime-power guards of a fixed exact order t, dividing 2^t−1, over an exponent coset with h|t, replacing m by t throughout (no sign from reducing modulo m is then required). Restrict to primes of exact order t, so disjointness is retained. For prime-power moduli with exact order t but potentially smaller order mod p, first group each prime once; do not count overlapping prime powers across phases. 

This complements the subspace-theorem global o(log F) active-mass bound with an explicit and effective, locality-sensitive finite certificate, independent of an ineffective cutoff. It excludes any hypothetical cover mechanism which requires a positive fraction of a Fermat level within an o(m)-sized phase subgroup, but a comb with one small factor at each depth is not excluded. It is not a proof of a prime among the five remaining sequences, nor of Sierpinski minimality.

Three archival mechanisms: [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) keep the coset labels; [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) keeps shared exponents; [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) explains why the nonzero literal integer is essential.
