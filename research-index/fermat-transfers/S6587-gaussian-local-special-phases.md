# All prime-norm Gaussian seed pair phases

Source: [Cullen–Woodall Gaussian certificates](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/cullen_woodall_gaussian_affine_moore_20261202/README.md). Transfer 652/7425, base 1885.

Generalize the local norm-17 phase census. For odd prime q≡1 mod4, quadratic character chi, define A_q={X mod q: chi(X-1)=chi(X+1)=-1}. Then
 |A_q|=(q-3+2 chi(2))/4.
Proof: sum (1-chi(X-1))(1-chi(X+1))/4 over X≠±1. Each single sum is -chi(2) because chi(-1)=1; the product sum is -1. For the last identity count y²=X²−1 using (X-y)(X+y)=1; there are q−1 solutions, hence sum chi(X²−1)=-1. Thus q=5 gives none, q=13 gives 2, q=17 gives 4. For q prime of form 1+t² (integer t even), this is exactly the simultaneous negative Jacobi phase bank for the source's Gaussian seed at center X=n2^n: ordinary reciprocity transfers to q since q≡1 mod4. The q=13 case is a character example, not a Gaussian integer seed of that form.

For any finite list of trial primes distinct from q, every phase in A_q survives on infinitely many n: prescribe n≡0 mod ord_q(2), n≡X mod q, and n≡0 mod every other trial prime. All zero congruences combine by lcm, coprime to q since ord_q(2)|q−1. Then n2^n has prescribed residue mod q and zero at every other prime. At q both candidates are units by construction. At 2 they are odd. This is only a local Jacobi obstruction to finite sieves, not a primality result or cutoff on Fermat primes. It isolates the exact amount of shared sign freedom before the true half-power certificate.

The archive's norm-17 example is therefore the first viable constant integer Gaussian seed, and its count is explained by the quadratic conic rather than a finite coincidence.
