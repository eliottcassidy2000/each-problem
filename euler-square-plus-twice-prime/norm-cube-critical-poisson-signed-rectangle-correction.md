# A sharp signed Poisson correction for the full norm-owner cube

In the [cyclic sign-cube experiment](https://github.com/eliottcassidy2000/each-problem/commit/0ed96a5277d5fdb111b2e08f28c87d108b0a5e53), let x₁,…,x_d,u be independent uniform in Z/h, and Z the number of v∈{0,1}^d satisfying v·x=u. Write λ=2^d/h. For any fixed upper bound on λ, uniformly in integer h including composite moduli, in **coefficient ℓ¹ norm in z**,

    E z^Z = exp(λ(z−1)) [1 + (λ³/8)(3/4)^d (z−1)^4]
              + O((5/8)^(d+o(d))).

In particular the total-variation distance from Poisson(λ) is Θ((3/4)^d) when λ stays in a compact subset of (0,∞). At z=0 the difference is positive with main term e^(−λ) λ³(3/4)^d/8. This resums the rectangle contribution at critical scale, not just at fixed order in the [sparse expansion](https://github.com/eliottcassidy2000/each-problem/commit/ca4619f3c2d4cdfcfc35e79606b7ecd762122726). The law is local and norm-conditioned; it does not concern independent primality.

## 1. Charge independent subsets, not high factorial moments

Use rows (1,v) and **real** linear independence. For independent S of size s let D(S) count expressions a+b−c that are binary vectors, where a,b,c are distinct in S and a,b are unordered. Each gives a fourth vertex outside S and different expressions have different outputs, by independence. Moreover this vertex must be a hit whenever S consists of hits, over any modulus.

Set K=ceil(3d/log d), w=z−1. For the random set H of hits consider

    P_H = Σ_{independent S⊆H, |S|<K} w^|S| (1 + w D(S)/4).

If rank H<K and H is independent, this is exactly z^Z. It is also exact if a basis spans just one further cube vertex and that vertex completes a rectangle with three basis elements. Indeed H is then either independent or one circuit of size four with extra independent rows. The dependent subsets contain the four-cycle, and each is obtained precisely four ways by deleting a circuit member. This explains the 1/4.

Call a basis exceptional if its span contains a further cube point not of this rectangle form, or at least two further cube points. If the formula fails with rank H=s<K then **every** basis of H is exceptional. Every independent subset extends to a basis. Thus its total possible error, in coefficient norm, is bounded by the number of exceptional hit bases of size s times C(1+s)³3^s: sum 2^j binom(s,j), use D≤3 binom(j,3), and include the norm 1 of z^Z. If rank H≥K use the same bound with all independent K-sets of hits, since each smaller independent set extends that far. Even very large dependent hit sets are covered by this charge.

## 2. A gap below the rectangle

Draw s independent uniform cube labels with replacement, arranged as rows. For s≤K, the probability that they have full real row rank after augmentation but are exceptional is at most

    binom(d+1,s) 2^(2s+1) (5/8)^(d−s).

To see this, expose any invertible s-column pivot minor. Each prospective extra vertex is determined by its 0/1 entries on these columns. Its coefficients in the basis sum to one (discard candidates that fail this check), and it must be binary at every remaining random column. Allow up to two candidates and union bound over pivots.

For one noncoordinate coefficient vector with f nonzero entries, membership of its dot product in {0,1} has probability ≤5/8 unless it is a permutation of (1,1,−1,0,…). Indeed append a coefficient −1 and an independent fair bit. The desired probability is twice the atom at zero. Complement the input bits on negative coefficients; the sets producing a fixed sum of strictly positive weights form an antichain. For f≥4, twice the central binomial proportion on f+1 bits is ≤5/8. For f=2 only the empty and full subsets pass. For f=3 the empty and full subsets pass, and a singleton and its complement pass exactly when its coefficient is 1. Two such coefficients give precisely the rectangle. For a pair of distinct rectangle forms both must pass. Each failure event has probability 1/4 and requires the two positive bits equal and opposite to the negative one. If their triples differ, a new bit is constrained by the second condition, so simultaneous failure costs at most 1/8; if their triples agree but the negative positions differ, simultaneous failure is impossible. Hence joint success is ≤5/8. This proves the gap.

## 3. Uniform arithmetic cost

For independent S the hit probability is h^(−s) times a Smith multiplier ≤s^(s/2) by Hadamard. The multiplier is one unless rank drops modulo a prime dividing h. For a fixed prime, reveal rows in order. The previous row span meets the binary cube in at most 2^(s−1) points by coordinate projection. Thus modular rank loss has probability ≤s 2^(s−1−d) for an iid tuple. Union over the at most log₂ h prime divisors. Real dependence alone obeys the same one-field estimate without the log factor.

On converting iid tuples to unordered independent sets the prefactor is λ^s/s!. Thus the cost of replacing the multiplier by one, even with the polynomial norm charges above, is O(2^(−d+o(d))). Indeed λ^s log h ≤ C^s (d+1) for s≥1 under the assumed upper bound on λ, and Σ_s C^s(1+s)^4 s^(s/2)/s! converges. This absorbs all exceptional primes at once, including the binary and ternary defects. The expected exceptional-basis charge in section 1 is ≤(5/8)^(d+o(d)) since binom(d+1,s)≤exp(o(d)) uniformly up to K. The unrestricted K-set charge is exp(−(3/2+o(1))d) by Stirling. Consequently P_H can replace z^Z in expectation with the claimed error.

## 4. Compute the main term

After removing Smith multipliers we may include all iid tuples, with repeated positions allowed, at cost 2^(−d+o(d)) by the real-rank estimate. Define D by the same count on distinct **indices** even on these added tuples. Its iid mean is 3 binom(s,3)(3/4)^d, since six of the eight bit triples produce a binary result. Extending the exponential series beyond K incurs exp(−(3+o(1))d) error. The answer is therefore

    Σ_{s≥0} (λw)^s/s! [1 + (3w/4) binom(s,3)(3/4)^d],

as stated. The proof uses no expansion of high moments of the full random hit count, which could charge the same dependent set far too often.
