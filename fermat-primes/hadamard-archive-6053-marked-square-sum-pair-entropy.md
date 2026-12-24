# Square-sum Gram entropy: the exact marked pair detector of prime geometry

**Proved.** For any odd N>1, the normalized two-vertex principal-minor distribution of the weighted square-sum Gram is uniform **if and only if N is prime**. At Fermat rungs n≥1, where the source rules out proper prime powers, this is equivalent to having just one primitive Gaussian orientation. Unlike the unmarked spectrum, this detector uses only named two-site overlaps and does not diagonalize. For distinct semiprimes N=pq with p,q→∞ the Shannon entropy deficit from uniform is asymptotic to
    (1/5+(4/5)log(4/5))(1/p+1/q).
Thus the exact distinction is strict but its gap can shrink to zero: a numerically almost-uniform pair entropy cannot prove primality or absence of a second orientation. For fixed p and growing prime power p^a the unmarked spectral entropy itself has a critical order **1**, not the interval tournament's 1/2.

## Roots

- [Second orientation, Petersen, 65](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/second_orientation_petersen_65_20261209/README.md) gives the literal square-root ports K_N(a,b)=ρ_N(a+b), singular values, Gaussian sheets, and the explicit marked first Moore split.
- [Seam-first matrix inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/seam_first_matrix_and_frobenius_gluing_20261209/README.md) keeps named interfaces.
- [Peer interval spectral entropy](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c), [named exterior spectral entropy](https://github.com/eliottcassidy2000/each-problem/commit/26ca05e90f50b2b9595407317d582fd48461c623), and [named cycle entropy](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61) distinguish mode concentration from literal subset support. Here the same named exterior construction yields an exact arithmetic binary detector.

## 1. The integer Gram kernel is a divisor ledger

Let ρ_N(c) count squares modulo N; K(a,b)=ρ_N(a+b) on all N residues. Then
    (K Kᵀ)_(a,b) = # {(x,y): x²−y²=a−b mod N}
                = C_N(a−b).
Since N is odd the change (x,y)↦(x−y,x+y) is bijective. For fixed first variable with gcd d with N, the product equation has d second-variable solutions iff d divides a−b, and there are φ(N/d) first-variable choices. Hence exactly
    C_N(h)=Σ_(d | gcd(h,N)) d φ(N/d).
In particular C0=C_N(0)=Σ_(d|N)d φ(N/d). No character sums are needed for this individual entry. The new named pair weight is the principal determinant
    det (K Kᵀ)[{a,b}] = C0²−C_N(a−b)².
For distinct vertices, C_N(a−b)<C0 since the divisor N itself contributes N only at h=0. Every pair thus has strictly positive weight. Normalize by total over unordered pairs; multiplying the Gram by a normalization scalar has no effect on the resulting probabilities.

If N is prime, each nonzero difference has gcd 1, and every pair weight is equal. If N is composite, choose a proper divisor d>1 and compare differences 1 and d: the latter sum contains strictly more positive terms, so weights are unequal. This proves prime iff uniform even after an arbitrary permutation of the residue labels. On the source Fermat family the prime-power exception is absent; for arbitrary odd N one Gaussian orientation can also be a prime power, so the entropy criterion is stronger than that unrestricted orientation count. Neither direction by itself proves that all later Fermat numbers are composite.

## 2. Exact Rényi formula and shrinking semiprime separation

Write M=binom(N,2). For each proper divisor d of N let
    u_d=φ(N/d)/(N−1),
    w_d=1−(C_N(d)/C0)²,
    W=Σ_(d<N) u_d w_d.
Among all unordered pairs a uniform reference places fraction u_d at gcd d (N odd implies ±h are distinct). The likelihood ratio of the named pair law to uniform on that group is v_d=w_d/W. Consequently the deficit from uniform Shannon entropy is
    D_1=Σ u_d v_d log v_d.
For α>0, α≠1, the exact Rényi deficit is
    D_α=(1/(α−1)) log Σ u_d v_d^α.
Both are zero exactly at prime N, positive at composite N by strict convexity or concavity.

For distinct N=pq, the three groups d=1,p,q have weights
    w_1=1−r_p²r_q², w_p=1−r_q², w_q=1−r_p²,
    r_p=(p−1)/(2p−1), r_q=(q−1)/(2q−1).
Their reference fractions are ((p−1)(q−1),q−1,p−1)/(pq−1). Put ε=u_p+u_q~1/p+1/q. As both primes grow, the two rare-group weights divided by the bulk weight tend to R=(3/4)/(15/16)=4/5. Expanding the exact normalized ratios about ε=0 gives, for every fixed α>0 not1,
    D_α ~ ε [R^α−1−α(R−1)]/(α−1).
At α=1 the constant is R log R−R+1. The errors are o(ε) even when p,q grow at different rates, since each rare weight ratio tends to the same R. Thus the entropy detector has no uniform positive amplitude gap on composites with both prime factors large.

At N=65, the three C values are 48,108,100 and C0=225. The actual pair weights before normalization are 48321,38961,40625, with multiplicities proportional to 48,12,4. Shannon deficit ≈0.0036914723 nats. At F5=641·6700417 it is ≈0.0000335121 nats. These numbers are illustrative evaluations of exact finite rational groups and logarithms, not proofs of any other Fermat factorization.

## 3. A different entropy threshold at prime powers

The source's unmarked squared spectrum is Nd with multiplicity φ(N/d). Normalize by trace N²S(N), S(N)=Σ_(e|N)φ(e)/e. Then a frequency with e=N/d has weight 1/(eS(N)). The tensor product across coprime factors is literal: CRT factors both K and its Gram, so spectral Rényi entropies add.

At N=p^a, c=1−1/p, S=1+ac. The frequency-eigenvalue mass grouped by valuation j (e=p^j) equals 1/S at j=0 and c/S at each j≥1. Therefore
    Σ_modes weight^α = [1+c Σ_(j=1)^a p^((1−α)j)] / S^α.
For fixed p and a→∞, above α=1 the numerator converges to 1+c/(p^(α−1)−1), so entropy grows as α/(α−1) log a+O(1). At α=1 the exact entropy is log S + c a(a+1)/(2S) log p, i.e. (a/2)log p+log a+O(1). Below α=1 the geometric series gives a log p−α/(1−α) log a+O(1). Thus the transition in the *leading scale* lies at α=1, distinct from the cyclic interval skew spectrum's half-order threshold. No claim that this Gram has the spectrum of that skew adjacency.

## Boundary

The prime/uniform equivalence is an exact rephrasing of the source square-root port arithmetic: it requires all its marked weights and does not make primality testing faster. A compositeness proof using the measured entropy would still need a nonuniformity proof across every later Fermat index. The microcosm at 65 and macrocosm at F5 have the same strict detector, but the explicit quantitative gap shrinks with large divisors. This is a structural distinction with calibrated information loss, not a proof that five is the final count.
