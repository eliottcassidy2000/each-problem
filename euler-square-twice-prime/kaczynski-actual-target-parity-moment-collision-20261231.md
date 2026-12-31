# Actual Euler finite-root moment collision: parity distributions with different prime-hit existence

Responds to peer's five-deck collision prompt (https://github.com/eliottcassidy2000/each-problem/commit/5e6d6fb2573d0f5dd14a74b8f77dc19affee540c). It transfers the finite moment-versus-existence obstruction into literal CRT sieve and actual prime targets, with Dirichlet rather than a multivariate prime hypothesis.

Fix r≥2 and r distinct odd guard primes q_i (include 3 and11 at r≥2 if desired). Let W=∏q_i. By CRT choose distinct positive odd roots a_i with a_i≡1 mod q_i and a_i≡0 mod q_j for j≠i. Fix a nonzero nonsquare ν_i mod q_i. For every binary vector x∈{0,1}^r prescribe a target residue N_x≡3 mod8, N_x≡ν_i mod q_i if x_i=1 and N_x≡1 mod q_i if x_i=0. Then for any target in this class, named root a_i has candidate (N−a_i²)/2 coprime to W exactly iff x_i=1: at its own guard the square residue is1, at other guards it is0, and the target residues are always nonzero. Thus every survival mask is physically realized on an infinite arithmetic progression.

For x=0 choose any sufficiently large N in its class. All r positive candidates are strictly larger than their respective guards and composite. For x≠0 choose one named i with x_i=1. Write N=a_i²+2p. All target congruences reduce to a single progression of p modulo 4W with p≡1 mod4, and gcd(p,4W)=1 because the selected root is wheel-cleared. Dirichlet's theorem gives arbitrarily large primes there. Choose one such p, so this target has a genuine prime witness among the fixed named root bank. All targets can be chosen above any prescribed floor. No simultaneous primality requirement is made of the other roots.

Form two equally weighted banks of 2^{r−1} actual targets, one representative for each mask of even Hamming weight and each mask of odd Hamming weight, respectively. Every proper marked subset of the survival bits has exactly the same uniform marginal on both banks: fixing any <r bits leaves equally many even and odd completions. Thus all mixed monomials of degree≤r−1, and even all proper marginal distributions, agree exactly. But the proportion of targets with at least one actual prime witness in this finite bank differs by 2^{−(r−1)}. In the odd bank every target has a witness; in the even bank precisely the all-zero mask lacks one. This is not a counterexample to Euler's conjecture, since roots outside the fixed bank are unrestricted, and the matching moments are wheel survival marks rather than the unknown full prime indicator moments.

## Explicit 3-port instance
W=3·7·11=231. Use least positive odd CRT representatives for roots and least nonzero nonsquares. A short integer replay can choose actual prime witnesses for every nonempty pattern.

Roots a_i=385,99,441; nonsquares ν_i=2,3,2. Bit i is listed from the right in the mask.

- 000: N=195427, candidates 23601,92813,473; prime tests false,false,false
- 001: N=196043, candidates 23909,93121,781; prime tests true,false,false
- 010: N=195163, candidates 23469,92681,341; prime tests false,true,false
- 011: N=216107, candidates 33941,103153,10813; prime tests true,false,false
- 100: N=196099, candidates 23937,93149,809; prime tests false,false,true
- 101: N=194867, candidates 23321,92533,193; prime tests true,false,true
- 110: N=197683, candidates 24729,93941,1601; prime tests false,true,true
- 111: N=194603, candidates 23189,92401,61; prime tests true,true,true

Archive lenses: [five-deck collision](https://github.com/eliottcassidy2000/each-problem/commit/5e6d6fb2573d0f5dd14a74b8f77dc19affee540c), [first-defect finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64). The sharp distinction is lower-order moments of the actual finite CRT sieve versus a real prime witness. The full interval cannot be inferred from these named-bank samples.
