# Quantitative minor-arc lattice primitives for Bernert §5

Partial constant audit for the high-rank cubic/Laver comparison. The goal here is to remove the implicit constants in the two geometry-of-numbers operations and the Rankin divisor bank, not to claim the entire circle-method constant has been audited. Source: [Bernert, §5](https://arxiv.org/html/2310.02039v1#S5); the congruence count follows the method of [Heath-Brown, §5](https://ora.ox.ac.uk/objects/uuid%3A3f95ec95-3e87-4a7e-8f61-1705d494199c/files/m456215f8a1725bd427d34b4556d28a9a).

## 1. Explicit symmetric shrinking lemma

Let L be a real symmetric n by n matrix and a>0. Let N(Z) be Bernert's Lemma 8 count, with ||u||_infty≤a Z and distance of each (Lu)_i to an integer < Z/a. Then, for 0<Z≤1,
N(1) ≤ (16n+1)^(2n) 5^n Z^(-n) N(Z).
For n=14 the constant is <2^260.

If a<2 then at most 3^n integer u occur at scale 1, while zero is counted at every positive scale. Otherwise nearest v∈Z^n is unique at scale ≤1 (strict bound). Use the lattice
Λ={(u/a, a(Lu-v)):u,v∈Z^n}.
The canonical symplectic pairing of any two lattice vectors is integral: the Lu terms cancel by symmetry. Partition the unit sup-cube into at most (16n+1)^(2n) half-open cubes of side 1/(8n). Within one occupied cube choose a point p. All point differences from p have sup norm ≤1/(8n); the symplectic pairing of any two such differences has modulus ≤2n/(8n)^2<1. Thus their span W is isotropic, of dimension r≤n. All the differences lie in the sup-ball in W of radius 1/(8n). Choose a maximal Z/2-separated set of these differences (distance in the induced sup norm); disjoint balls of radius Z/4 around the selected centers lie in a ball of radius 1/(8n)+Z/4 in W. The volume packing ratio is at most (1+1/(2nZ))^r ≤5^n Z^(-n), including dimension zero. Assign each difference to a center at distance ≤Z/2. The cluster's translation to its center is an injective set of actual lattice vectors of sup norm ≤Z/2, hence size≤N(Z) (including strict residual inequality). Sum over cubes. No unquantified lattice theorem is needed.

## 2. Explicit lattice point estimate for varying pivot primes

For a full-rank lattice Λ⊂Z^n with qZ^n⊂Λ, determinant divisible by q^r, and B≥1,
#(Λ∩[-B,B]^n) ≤ (1+4√n)^n B^(n-r) (1+B/q)^r.
In n=14, constant <2^57.

Proof: write λ_1≤...≤λ_n for Euclidean successive minima. A finite set of lattice points in the cube has diameter at most 2√n B. Split into classes modulo 2^kΛ, starting at k=0. Within one such class, differences divided by 2^k lie in Λ and in the Euclidean ball of radius 2√n B/2^k. Their real span W has dimension d_k=#{i:λ_i≤2√n B/2^k}. The intersection W∩Λ is saturated, so its mod-2 image has size at most 2^d_k; hence at most 2^d_k subclasses modulo 2^(k+1)Λ occur. Iterating until singleton classes gives a count <= product_i max(1,4√n B/λ_i). This is <= product_i (1+4√n B/λ_i). Here 1≤λ_i≤q and product λ_i≥det Λ≥q^r (choose independent shortest vectors and apply Hadamard). Set t_i=log λ_i. The logarithm of the last product is a convex decreasing function summed over 0≤t_i≤log q, sum t_i≥r log q. Its maximum occurs at sum exactly r log q and an extreme point with r coordinates log q and n-r zero. (For q=1 the result follows directly.) This yields the displayed bound.

Apply with q=q_2, the product of type-II prime powers in §5.4. The index divisibility follows from the Smith factors or the injective multiplication-p proof in Heath-Brown. This removes the need for a single common invertible row/column minor across the type-II primes.

## 3. Explicit smooth-prime Rankin bank

For 0<ε,δ≤1 let m be a nonzero integer. The number of integers j≤2T supported on prime factors of m is at most
(2T)^ε |m|^δ (4/ε)^[ceil(2^(1/ε+1/δ))].
Proof: bound by (2T)^ε product_{p|m}(1-p^-ε)^(-1). For p≥2^(1/ε+1/δ), p^-ε≤1/2 and p^δ≥2, so the Euler factor is≤p^δ. For the smaller primes there are at most ceil(2^(1/ε+1/δ)) factors, each ≤(1-2^-ε)^(-1)≤4/ε, by the elementary exponential inequality. This is deliberately excessive, but a fixed double-exponential in the selected epsilon inverse. The determinant M_0 has size ≤r! (nMH)^r using its actual entries, so tune δ to absorb this exponent into P^ε or M^ε *after* the final scaling relations. The displayed bound in Bernert after (5.13) suppresses that choice; S^ε cannot be dropped uniformly merely from S≤R without a bound on R.

The other ε costs from harmonic sums and dyadic counts can use (log P)^b ≤ (b/(e ε))^b P^ε for all P≥1. There is no issue of an uncomputed transcendental constant in these three pieces.

## 4. Two bookkeeping corrections

- In the displayed line immediately before (5.6), |S(q,a)|² is bounded by q^(2n+ε) (1/H+1/√(qZ))^14 from the preceding sum, not with 1/(qZ). The intended (5.6) follows after square root and Z~1/(MH); thus its exponent is unchanged.
- Twice-differencing yields the linear phase 6B_i. When passing from q|6B_i to q|B_i, use q'=q/gcd(q,6) instead of q (or put 2,3 into the exceptional-prime bank with the lost powers accounted explicitly). Replacing q by q' costs at most a factor 6 in the modulus, then fixed powers of 6 in all n=14 bounds. This is not an asymptotic issue but it matters in a numerical-constant audit.

The estimates above do not yet quantitatively certify all §5 Gaussian tail and §7 region bookkeeping, the rank-variety counting constant, or the singular series. No unconditional numerical Bernert height constant is claimed.
