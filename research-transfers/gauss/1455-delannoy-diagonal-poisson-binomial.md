# Transfer 1455 — Delannoy diagonal law is a Poisson-binomial family
Source: https://github.com/eliottcassidy2000/math/commit/7b79ab1c5848fad9d3bba9c6572318fa19d6360d

The unified archive gives a Delannoy first-moment identity. Here is the whole law, with a root proof and thus a probabilistic representation.

**Theorem.** For monotone Delannoy paths from (0,0) to (k,m) using steps (1,0),(0,1),(1,1), put D_{k,m}(z)=sum_paths z^{#diagonals}. Then
D(z)=sum_{j=0}^{min(k,m)} (k+m−j)!/[(k−j)!(m−j)!j!] z^j
= sum_{j=0}^{min(k,m)} binom(k,j)binom(m,j)(1+z)^j.
First formula counts step order. Second follows from bivariate generating function 1/(1−x−y−zxy), expanded as sum_j (1+z)^j x^j y^j/(1−x)^(j+1)(1−y)^(j+1). In particular D'(1)=sum_j j binom(k,j)binom(m,j)2^(j−1), exactly the archival marked-diagonal identity, not merely an analogy.

All roots of D are simple real numbers strictly less than −1 when k,m>0. Assume k≤m. Let P(w)=sum binom(k,j)binom(m,j) w^j. Leibniz gives d^k/dx^k [x^m(x−1)^k]=k! x^m P((x−1)/x). The left side has zero of multiplicity m−k at x=0 and precisely k simple zeros in (0,1): repeated Rolle induction, after ℓ derivatives the respective endpoint multiplicities are m−ℓ,k−ℓ and ℓ distinct interior zeros, accounting for the full degree. Hence all P roots are negative, and D(z)=P(1+z) has roots −a_i, a_i>1. Then the probability generating function D(z)/D(1)=prod_i [(a_i+z)/(a_i+1)]. Therefore number of diagonal steps of a uniform Delannoy path is distributed exactly as sum of independent Bernoulli variables with probabilities 1/(a_i+1)<1/2. This is an equality in distribution, no independence claim about physical path steps. It gives variance≤mean and a strict ultra-log-concavity statement by Newton's inequalities, and all factorial moments by D derivatives. At k=m=2, D=6+6z+z², mean 8/13, second factorial moment2/13.

The same representation under positive diagonal activity θ has probabilities θ/(a_i+θ); it explains why a path ensemble may have many dependent addresses yet a simple scalar count law, whereas generic tournament Hamilton-path overlap polynomials need not be real-rooted. The source's other unified-paper claims are not settled by this theorem.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c31a5c07e885a73869af366f1ff507f3c47cb0d8 — klein-2026-07-20-S337: THM-1435 -- Zhao VC transport machinery built + control-validated (de Bondt conjugation proved as matrix identity; cotangent lift symmetry = commuting mixed partials); SHORTCUT CLOSED: Alpoge's Yagzhev JH is NOT nilpotent (correcting death-star-S61), BCW is load-bearing; vcwd bracketed 5..20; THM-1415 -> THM-1430 ceded to kind-pasteur
- https://github.com/eliottcassidy2000/math/commit/9ba59333f34bcdd3afdeb148af6455a7ba2c4902 — kind-pasteur-2026-03-16-S116j6: 6174 = 2^1 * 3^2 * 7^3 — the staircase of the forbidden primes
- https://github.com/eliottcassidy2000/math/commit/69b79cc69f2fab2109b2c4c870b77586f793826d — opus-2026-03-24-S313: session close — χ=n-1 confirmed, optimal coloring analyzed
Zhao VC conjugation reminds us that the variable transformation must be exact, the Kaprekar 6174 staircase provides a distinctive integer fixed-point comparator, and optimal coloring is another structural decomposition rather than raw count. Hadamard's high-cut rational PGF is a geometric mixture, not a product; comparing these two exact distributions isolates which independence property actually holds.
