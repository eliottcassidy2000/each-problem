# The complete binary factor of the universal forward-moment gcd

Use the [exact unsigned moment gcd formula](https://github.com/eliottcassidy2000/each-problem/commit/a9b9f095c66259b4972588f9bb14dbf3a9788bbb) and [the reflected Stirling lemma](https://github.com/eliottcassidy2000/each-problem/commit/4d24e4328fe533b41ffbb8a02bb4cae93080c274). Let G_n be the gcd of raw positive moments over tournaments, and D_n the gcd of same-order differences. Put

    L(N)=floor(log₂N), Q(N)=L(N)+1−s₂(N),
    C(N)=max(0,L(N)−v₂(N+1)).

Here C(N) is the maximal valuation of a binomial coefficient in row N by the binary borrow formula. For n≥3 define the loss of a gcd to be v₂(n!) minus its own valuation. Then

| Order | Raw G_n loss | Difference D_n loss |
|---|---:|---:|
| n odd | max(C(n)−1,Q(n)) | C(n)−1 |
| n=2N even | max(C(N),1+Q(N)) | C(N) |

The difference loss can be negative. The known odd-prime factors plus this table give the complete prime valuations. At n=2, G_2=1 and all same-order differences are zero.

## Parity-gated binary carries

The largest v₂ binom(N,b) among 1≤b<N with S(N,b) odd is Q(N). Indeed write k=N−b. The source's Lucas parity criterion says k AND (ceil(b/2)−1)=0. If b=2j+1, it implies s₂(k)+s₂(b)=1+s₂(k+j)≤L(N)+1, since k+j≤N−1<2^(L+1)−1. For b=2j use s₂(j)≤1+s₂(j−1) and carry-free k+(j−1) to get the same bound. Subtracting s₂(N) gives Q(N). For attainment write N=2^L+r. Unless r=2^L−1 take b=2r+1, k=2^L−r−1, so k is the L-bit complement of r, attains the digit sum, and passes the parity test. At the all-ones order use b=1.

## Reflected odd column retains exactly a smaller Stirling parity

For b=2j−1 and any even argument 2N≥b, pair the generating-denominator factors i and 2j−i for 1≤i<j. Modulo 2^(v₂(j)+1) the paired product is even in z. The only unpaired factor is 1−jz. Thus the odd part of the reciprocal is, at that precision,

    j z (1−j²z²)⁻¹ ∏_(i=1)^(j−1) (1−i²z²)⁻¹.

After extracting j, the remaining parity factor has exactly ceil(j/2) odd squares, counting the midpoint j as well. Taking the coefficient of z^(2N−2j+1) gives

    2^v₂(j) divides S(2N,2j−1),
    S(2N,2j−1)/2^v₂(j) ≡ S(N,j) (mod 2).

This strengthens the old lower bound, retaining the parity of the residual.

## Applying the two reads

The loss of the base generator at b is v₂ binom(n,b)−v₂ S(n,b); a difference generator at h≥1 has loss v₂ binom(n,b)−1−v₂ S(n−2h,b), with zero generators ignored. For odd n, the binomial maximum is attained at an admissible even k=n−b because binomial symmetry exchanges the parities. Take h=k/2 to obtain S(b,b)=1. Hence the difference loss is C(n)−1. The only base generators that can beat it have odd Stirling number; the parity-gated maximum above proves the first row.

For even n=2N and even b=2j, factorial digit sums give v₂ binom(2N,2j)=v₂ binom(N,j). Hence base loss at most C(N), difference at most C(N)−1. For odd b=2j−1, use binom(2N,2j−1)/(2j)=binom(2N+1,2j)/(2N+1). Digit sums on the right give

    v₂ binom(2N,2j−1) = 1+v₂(j)+v₂ binom(N,j).

The reflected lower bound therefore gives difference loss at most C(N), attained by a maximizing 1≤j<N at argument 2j, because S(2j,2j−1)=j(2j−1). For a base generator the reflected parity says it can beat C(N) only when S(N,j) is odd, attaining 1+Q(N) at the parity-gated maximizing j. This gives the second row. Exact replay checks n=3,...,400 against the original full Stirling gcd formula.

Three archive perspectives: [isolating three assembly legs rather than combining errors](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L18714-L18721); [address-first transfer](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53105-L53112); [decorated owners versus ambient metric](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L74530-L74537). The marked-integral-lattice perspective motivates dividing out the forced valuation before asking which binary bit survives.
