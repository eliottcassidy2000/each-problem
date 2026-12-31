# S310: sharp strict-spine Walsh cutoff, exact interpolation dimension, no board compression

[Actual S310](https://github.com/eliottcassidy2000/math/commit/4c9697e7a5f7850d6f046e9d2bd00c64443ccfd2) observes band-limited Hamilton counts at n=5,6 and proposes m/2 cutoff, square-root subsampling, and board compression. The correct all-order bound is linear in n, with an explicit sharp support. It yields a genuine interpolation algorithm for an unknown bandlimited signal, not compression of the input tournament class.

Let n≥4 and m=binom(n−1,2) free chord signs in the strict Hamilton-spine chart. The real multilinear Walsh degree of the exact Hamilton count function on this cube is
  d = 2 floor((n−1)/2)
(n−1 when n odd, n−2 when n even).
For n=3 the single chord has degree1. Consequently the exact function lies in a space of dimension D=Σ_(j=0)^d binom(m,j), satisfying log₂ D=Θ(n log n), not half of the m coordinates or an unexplained cutoff at m/2.

## Proof of sharp degree
In the independent-sign full cube, each Hamilton path contributes ∏ over its n−1 directed path arcs of a degree-one indicator. The exact count is a polynomial of degree≤n−1. Moreover reversing every arc preserves the count by path reversal, hence all odd Walsh levels vanish. Pinning n−1 consecutive signs to +1 cannot raise degree, giving d above. This already explains the entire upper cutoff without a spectral numerical threshold.

For the lower bound, the [even-path Walsh coefficient theorem](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) gives nonzero coefficient on any single even-edge simple path in the full cube. For odd n≥5 take a path through all n vertices using free chords only: list even labels increasingly, then odd labels increasingly. Within each list the gaps are two, and the middle jump has length≥3. This path has n−1 even edges. For even n≥6 take an identical path on labels 1,…,n−1, with n−2 even free chords. At n=4, the path 3,1,4 is a two-chord path. Every selected support is entirely free; its full Walsh degree is already the global maximum d, so no higher-degree support containing fixed spine edges can contribute to it or cancel it upon pinning. Thus it retains its nonzero coefficient exactly. At n=3 the two possible chart values are 1,3, giving degree1. This proves sharpness at every stated order.

## Exact black-box interpolation count
On bit variables b_e∈{0,1}, changing from Walsh characters to squarefree monomials ∏ b_e does not change polynomial degree. If an unknown scalar signal f on the cube has degree≤d, its coefficients are recovered from values f(1_U) with |U|≤d:
  c_S=Σ_(U⊆S)(−1)^(|S|−|U|) f(1_U),  |S|≤d.
There are D such evaluations, and the resulting polynomial gives every f value. Conversely fewer than D scalar evaluations cannot uniquely determine an arbitrary real degree≤d signal in this D-dimensional vector space, even adaptively: along any fixed query-answer transcript they leave a nonzero kernel polynomial vanishing at all queried sites. This is a worst-case linear identification statement, not a lower bound for computing the one specific known Hamilton function (standard subset DP already computes H).

For m∼n²/2 and d∼n, the elementary binomial bounds (m/d)^d≤binom(m,d)≤(em/d)^d and D≤(d+1)binom(m,d) for d≤m/2 give log D=Θ(n log n). Hence one can interpolate with 2^{Θ(n log n)} samples, exponentially fewer than 2^m, but there is no general 2× compression or universal square-root power law from the observed cutoff. In fact for large n the exact bound is subexponential in m, much smaller than 2^(m/2). This is a function-space dimension, not an information count of the individual tournament input.

## The input carrier still needs quadratically many bits
There are at least 2^N/n! ordinary classes, N=binom(n,2), and at least half that many merged. Any lossless representation of all classes by a fixed b-bit label therefore requires b≥N−log₂(n!)−1 = m−O(n log n). The same count yields a worst-case lower bound on variable bounded label lengths up to one bit. Since H itself is noninjective even with other chart summaries (compare the [complete chart polynomial collision](https://github.com/eliottcassidy2000/each-problem/commit/841617ea1634cae88444112e4c83687422babe30)), bandlimiting H does not halve tournament information or detect arbitrary corrupted chord masks. A corrupted input is simply another legitimate board unless additional protected data are supplied.

Three archive lenses: [S310 actual bandlimit claim](https://github.com/eliottcassidy2000/math/commit/4c9697e7a5f7850d6f046e9d2bd00c64443ccfd2), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [proper Fourier projection](https://github.com/eliottcassidy2000/math/commit/77dffff5a6f8beab455bf5b8d1c4ff9b6e3e2fc1). This separates exact polynomial bandlimit, exact scalar interpolation, and lossless class encoding.
