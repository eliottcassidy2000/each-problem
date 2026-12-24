# Paley–carousel trace alternation breaks: the exact eventual phase rule

[March 12 S56c](https://github.com/eliottcassidy2000/math/commit/7409de8dc4b66858827f709b2e33d06acdef81d0) records a proposed sign depending only on odd k modulo four. The displayed archive exponent conflicts with its prose; interpret the proposed sign as positive at k≡1 mod4 and negative at k≡3 mod4 (the prose, and the exact initial examples). That rule is false for unrestricted k. I checked a sharp first reversal for seven primes and proved the actual eventual rule at each fixed prime.

## The phase that survives

Let p≡3 mod4, p≥7 prime, and compare Paley adjacency P to the carousel adjacency C with positive steps 1,…,(p−1)/2. Ignore the common trivial eigenvalue (p−1)/2. The top carousel pair is at frequencies ±1, with

    λ_1 = −1/2 + (i/2) cot(π/2p)
        = R exp(i(π/2+π/2p)),   R = 1/(2 sin(π/2p)).

Indeed geometric summation gives magnitude 1/[2 sin(π k/2p)] for odd frequency k and 1/[2 cos(π k/2p)] for even k, for 1≤k<p. Thus ±1 strictly dominate the rest. Also R>√(p+1)/2, the nontrivial modulus of Paley, since sin(π/2p)<π/2p and π√(p+1)<2p for p≥7. The Paley modulus follows from P+Pᵀ=J−I and PᵀP having constant off-diagonal common-outneighbor count (p−3)/4. On the nontrivial subspace the latter has value (p+1)/4.

It follows that for some ρ<R (the maximum of the other moduli),

    tr(P^k)−tr(C^k)
        = −2 R^k cos(k(π/2+π/2p)) + E_k,
    |E_k| ≤ (2p−4) ρ^k.

For odd k not divisible by 2p the cosine has absolute value |sin(kπ/2p)|≥sin(π/2p)>0. Hence for every fixed p there is an explicit finite threshold (take (2p−4)(ρ/R)^k < 2 sin(π/2p)), beyond which

    sign(tr(P^k)−tr(C^k)) = (−1)^((k−1)/2) sign(sin(kπ/2p)).

In particular every p has infinitely many reversals of the proposed modulo-four rule; the additional register is the position within the period 4p. The proof does not claim the eventual rule already applies at k=2p+1 for every p.

## Exact simple replay

The earliest odd k≥5 violating the archive prose rule was 2p+1 in every checked case p=7,11,19,23,31,43,83. The first literal counterexample p=7,k=15 has tr(P^15)−tr(C^15)=7·11830>0. At k=13 the sign still agrees. To reproduce, begin with mass 1 at 0 and convolve k times by each step indicator on Z/p, using exact integers; the difference at 0 times p is the trace difference. This directly counts closed walks rather than rounded eigenvalues.

Archive roots: S56b's prime Fourier inverse, S55's exact input distinction between simple and regular walks, and S56's disjoint-pack crossover. The phase rule is about closed walks, not simple cycles or Hamiltonian maximization. It shows explicitly why a scalar radius or k mod4 cannot choose the sign.