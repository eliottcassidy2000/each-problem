# S90i transfer: Dirichlet eta is an actual tournament spectral-shift limit

Pass 680, index416/raw417. [Source S90i](https://github.com/eliottcassidy2000/math/commit/5e3e71e238361733c0bf2aebd12a432631801676) seeks a spectral-zeta approximation to η(s), especially η(1)=ln2. It has a sign error in its alleged renormalization and a divergent zeta truncation at s=1/2. This transfer gives a concrete tournament family and a canonical score compression whose *difference* converges to η(s), with exact finite determinants and a parity-sensitive ln2 rate.

## Literal odd/even spectral towers on one physical tournament

Let S_n be the skew sign adjacency of the transitive n-tournament (S_ij=+1 for i<j, −1 for i>j). Let P=I−11^t/n be the orthogonal projection to the zero-sum subspace, and C_n=P S_n P, extended by zero on the constant line. It is a compression of the very same tournament, not a second unweighted tournament. Its weighted skew entries for forward offset d=j−i>0 are 1−2d/n, and these agree with the cyclic formula for d mod n. Write δ=π/(2n). Eigenvalues of S_n and C_n, with multiplicities, are respectively

    i cot((2j−1)δ), j=1,…,n;
    0 and i cot(2jδ), j=1,…,n−1.

Proof of the first: subtract consecutive equations S_nv=λv to get (λ+1)v_(j+1)=(λ−1)v_j; the end equation then forces q^n=−1 for q=(λ−1)/(λ+1), and λ=(1+q)/(1−q). The n distinct q roots exhaust the spectrum. For C_n, its row-sum is zero and its Fourier eigenvalue at a nontrivial q^n=1 is Σ_{d=1}^{n−1}(1−2d/n)q^d=−1+2/(1−q)=(1+q)/(1−q). This also proves the spectral interlacing directly.

Define a finite positive-imaginary spectral shift for Re s>0 by

    E_n(s)=Σ_{k=1}^{n} (−1)^(k+1) [δ cot(kδ)]^s,

with zero^s=0 by omission. The odd k terms are the scaled positive imaginary magnitudes of S_n, the even k terms those of C_n. This is the sought genuine bridge, not a finite matrix's unregularized trace over arbitrary complex logarithms.

**Theorem.** E_n(s)→η(s) locally uniformly on Re s>0. At each fixed s with σ=Re s>0 the difference is O_s(n^(−min(σ,2))) except the borderline σ=2 where the elementary bound is O_s(n^−2 log n).

For convergence, let a_k=δ cot(kδ), k≤n, decreasing to zero, a_k≤1/k. The paired tail estimate |a^s−b^s|≤(|s|/σ)(a^σ−b^σ) for a≥b≥0 bounds the tail after an even index K by O_s(K^−σ), uniformly in n, including an unpaired endpoint zero. For each fixed k, a_k→1/k. The alternating harmonic Dirichlet series has the same tail estimate. For the rate write h_s(u)=cot(u)^s−u^−s, and subtract the ordinary alternating series to n. Near zero h_s(u)=O_s(u^(2−σ)) and h_s'(u)=O_s(u^(1−σ)); at π/2 the cotangent contribution gives derivative O_s((π/2−u)^(σ−1)) plus a bounded term. Pair the alternating differences, bounding their sum by the integral of |h_s'| on [δ,π/2] and the two possible endpoint terms. The factor δ^s then gives the stated rate. The source instead multiplies a divergent partial sum Σk^−1/2 by 1−2^(1−1/2), explaining its spurious large negative result. Our finite spectral observation works exactly in that conditional-convergence half-plane.

The boundary s=0 is nonuniform: finite E_n(0+) is 1 at even n and 0 at odd n, because the zero modes are omitted. The limiting η(s) tends to 1/2 as s→0+. Thus one must not ignore the zero-mode register when interchanging the limits.

## Exact ln2 rate and parity

At s=1 define L=π/2 and h(u)=cot u−1/u (smooth at zero). Separating the alternating harmonic sum from δΣ(−1)^(k+1)h(kδ), the latter has an ordinary Euler–Maclaurin expansion. With ε=(−1)^n, the result is

    E_n(1)=ln2 + (3ε−1)π²/(48n²)
                   + (1−15ε)π⁴/(5760n⁴) + O(n^−6).

Equivalently, even n:
    ln2 + π²/(24n²) − 7π⁴/(2880n⁴) + O(n^−6);
odd n:
    ln2 − π²/(12n²) + π⁴/(360n⁴) + O(n^−6).

Details: H_n^alt=ln2−ε/(2n)+ε/(4n²)−ε/(8n⁴)+O(n^−6). For h,
    Σ(−1)^(k+1)h(kδ)
    = (h(0)−ε h(L))/2 + δ(h'(0)−ε h'(L))/4
      −δ³(h'''(0)−ε h'''(L))/48 + O(δ^5).
This follows by subtracting twice the Riemann sum with step 2δ from the Riemann sum with step δ (for odd n expand the shorter even-grid endpoint L−δ). Use h(0)=0,h(L)=−1/L,h'(0)=−1/3,h'(L)=−1+1/L²,h'''(0)=−2/15,h'''(L)=−2+6/L⁴. The n^−1 term cancels exactly; so do the rational endpoint pieces at n^−2 and n^−4, leaving the displayed π coefficients. Numerical checks at even sizes10,20,50,100,200 and odd sizes9,19,49,99,199 confirm the stated leading parity behavior. This is an asymptotic sign proof, not a claim about every smallest n.

The even/odd spectral corrections differ even though the limiting constant is the same. Pairing neighboring sizes with weights 2n²/[2n²+(n−1)²] and (n−1)²/[2n²+(n−1)²] for even n removes the leading error, yielding O(n^−4) without changing the actual compression.

## Exact determinant and coth integral

The complete characteristic polynomial of the transitive skew board is [(λ+1)^n+(λ−1)^n]/2, and the centered board has polynomial λ[(λ+1)^n−(λ−1)^n]/(2n). Hence the **exact determinant ratio** is

    det(I−t S_n/n)/det(I−t C_n/n)
    = t [(1+t/n)^n+(1−t/n)^n]/[(1+t/n)^n−(1−t/n)^n].

For 0<t<n this is t coth(n arctanh(t/n)), and at zero its continuous extension is 1. This is a true arctanh relation on the literal finite-tournament compression; the limit is t coth t. Every t>0 has positive ratio by skew spectra (so no branch ambiguity in the real log).

From the interlacing, the ratio's log is nonnegative and at most log(1+(2t/π)²) by cancellation of all but the first odd magnitude in the upper bound. Thus dominated convergence applies with measure dt/t². Since ∫₀∞ log(1+a²t²)dt/t²=πa by integration by parts,

    ∫₀∞ log[det(I−t S_n/n)/det(I−t C_n/n)] dt/t² = 2 E_n(1),
    ∫₀∞ log(t coth t) dt/t² = 2 ln2.

This supplies a precise regularized spectral log-determinant identity rather than a metaphor of information cancellation. A single centered rank-one projection on both sides of S has rank at most two difference from the original, yet it changes the positive spectral tower sufficiently for the finite shift to converge to a nontrivial constant.

For small t the log determinant Taylor coefficients read all even moments. In particular direct Newton or binomial expansion gives exact identities at every n≥2:

    E_n(2)=π²/12·(1−1/n²),
    E_n(4)=π⁴/720·(7−20/n²+13/n⁴).

These are the finite eta(2) and eta(4) corrections, arising from the single same-board determinant rather than from two unrelated partition functions. Every even-order moment similarly has a rational polynomial in n^−2 (times π^(2k)), obtained recursively from the exact binomial determinant ratio. The source's fixed three-root zeta happens to equal −1 at s=1, but that arithmetic identity alone has no limiting mechanism.

## Lift the entire eta bridge to actual unweighted tournament blocks

The weighted compression has an exact physical realization, for every odd n. Replace each vertex i by n vertices (i,a) with a in Z/n; orient each fiber as the regular cyclic interval tournament. For i<j with d=j−i, orient (i,a)→(j,b) precisely when (b−a) mod n < n−d; orient the remaining arcs oppositely. This gives a genuine tournament on n² vertices. The n by n cross-block is bistochastic in its counts: each row and each column has exactly n−d plus signs and d minus signs. Thus on the n-dimensional subspace of functions constant on each named fiber the skew operator is **n C_n**, and skew symmetry gives the orthogonal complementary invariant subspace. The entire lifted board is regular, since the internal fiber row sums vanish and the external quotient n C_n has zero row sums. After normalization on the fiber-constant subspace, the eta spectral shift is therefore between S_n of one transitive unweighted tournament and the fiber-constant skew block of another actual regular unweighted tournament on n² vertices. The larger tournament's full spectrum has additional modes and is *not* the asserted eta read. The odd subsequence alone suffices for the same limit. This is a literal equitable realization, not an appeal to weighted-to-unweighted approximation.

## Audit of the old pole and genuine information content

The correct elementary cancellation is log(1+x)=arctanh(x)+(1/2)log(1−x²) for −1<x<1. The minus sign appearing in S90i's main formula and numerical program adds the two divergences and gives −log(1−x), not log(1+x). For η(s) at s=1 the pole cancellation is valid by analytic continuation, but the finite three-term cubic spectral zeta is an entire exponential polynomial with fixed branch choices, not a regularization of Riemann zeta. The present spectral **difference** has a well-defined analytic limit instead. The ordinary Bernoulli entropy per independent fair orientation is exactly ln2, and the uniform tournament has binom(n,2) such free bits; nonuniform or dependent orientation laws need not have this entropy. BBP digit extraction of ln2 is an arithmetic algorithm, not a proof that its binary digits are independent or normal. The previous exact eleven-clock proof also separates phase from the approximate log2 surrogate.

Reproducibility: exact integer traces and Newton identities on S_n and nC_n, n=2..24, checked all 598 characteristic coefficients against the two displayed polynomials (for center, multiply coefficient k by n^k). No floating eigenvalues used. Independently checked 2,555 row-by-fiber sums of five actual regular lifts n=3,5,7,9,11 and each total row sum. The all-order proof is via the geometric eigenvectors and Fourier series as above.

Archive lenses:
- [THM-1875 transitive skew binomial reflection / tangent revival](https://github.com/eliottcassidy2000/math/blob/bc52704008bdf2179beb14ece057ed60f54663d0/01-canon/theorems/THM-1875-transitive-skew-char-is-the-binomial-reflection-tangent-revival.md) gives the full board polynomial; the marked score projection supplies the missing even tower.
- [Dedekind cotangent barrier residual](https://github.com/eliottcassidy2000/math/blob/bc52704008bdf2179beb14ece057ed60f54663d0/07-reflections/the-barrier-residual-is-a-dedekind-sum-self-concordant-only-in-cotangent-form-kps.md) uses actual cotangent sums rather than a scalar proxy; our alternating expansion isolates parity-dependent finite terms.
- [Character-of-two-records switching archive](https://github.com/eliottcassidy2000/math/blob/bc52704008bdf2179beb14ece057ed60f54663d0/05-knowledge/results/character_of_two_records_20261111/README.md) distinguishes whole switching-class constraints from individual marked symmetry; a compression is likewise not the same as a graph orientation.
- [Peer's exact marked score-deficit resolvent](https://github.com/eliottcassidy2000/each-problem/commit/51248b6a798f32ea8ef1a38a2eb4c337fdeb8396) gives a separate observable of the same constant-line vs zero-sum split. Here the split produces a complete interlacing spectral-shift limit, not a Hamilton extremal condition.

Next: can the additional orthogonal modes in the unweighted lift be cancelled by a second literal board, producing the eta shift through whole-board spectra without selecting the equitable subspace? No proposed identification with Hamilton counts or proof of an unrelated conjecture.
