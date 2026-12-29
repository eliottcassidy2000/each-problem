# Compare the actual signed arithmetic means on density-one cutoff shells

Use the [all-scale fractional bounds](https://github.com/eliottcassidy2000/each-problem/commit/fbd45353a246265114807ed52cc1fa87e3b70e61) and the [profile-based error transfer](https://github.com/eliottcassidy2000/each-problem/commit/c14b9875443704d1beab589e4cc333e62c1f97e2). The comparison here does **not** assume a proposed profile or slow variation on all scales. Write F(n)=log(n/r_3(n)), G(n)=log χ_f([n]), f=F+d log log n−B, g=G+d log log n−B. As in [dossier issue #5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) fix d>=0 and B and choose n0 so both shifted functions are positive. For a fixed integer p>=2 put E_p^v(n)=v(n^(p^2))−v(n^p)^2/v(n) and M_p^v(N)=N^(-1)Σ_(n0<=n<=N) E_p^v(n).

Then for J→infinity,
```
(1/J) sum_(j=J)^(2J-1) sup_(2^j<=N<2^(j+1)) |M_p^f(N)-M_p^g(N)|
    = O_p,d,B(log J / sqrt J).
```
The same bound holds with the average of pointwise absolute differences of E inside the supremum. In particular either set of signed arithmetic means transfers to the other on a density-one set of entire cutoff shells, with one exceptional set for p=2,3. This does not assert natural-density transfer, all-cutoff convergence, or either mean itself.

Proof. Put Δ=G−F, so 0<=Δ<=log 2. The digit product gives F(n^p)<=pF(n)+O_p(1); using the [growth input](https://arxiv.org/abs/2302.05537) to absorb the shifts, f(n^p)/f(n) is bounded. Since g>=f and g−f is bounded, the same holds for g(n^p)/g(n). Expand the two rational terms, changing numerator then denominator, to obtain
```
|E_p^f(n)-E_p^g(n)| <= C[Δ(n)+Δ(n^p)+Δ(n^(p^2))]
```
uniformly for n>=n0. In detail the first change is bounded by Δ(n^p)(g(n^p)+f(n^p))/f(n), and the second by Δ(n) g(n^p)^2/(f(n)g(n)).

Let N∈[2^j,2^(j+1)), let h be a positive integer with h=o(J), and discard the n<N·2^(-h) terms at cost O(2^(-h)) in the mean. For remaining n and q∈{1,p,p^2}, write L=n^q, M=2^h L, i=qj-(q+1)h and u=q(j+1)+2h. Then L>=2^(i+h), M<=2^(u-h). Define D_b=F(2^b), an increasing sequence by interval partition, with D_b=O(sqrt b) by Behrend. Partition [L] into blocks of size <=2^i for F(L)>=D_i−log(1+2^i/L); partition [2^u] into blocks of size <=M for F(M)<=D_u+log(1+M/2^u). The clipped-translate inequality now gives
```
Δ(L) <= D_u−D_i+O(2^(-h)).
```
The endpoints depend on j,q,h but not on N or n in the retained part. For each fixed q, each nonnegative increment D_(b+1)−D_b occurs in at most O_q(h) of the j-windows. Total cost is O(h sqrt J) by telescoping across the full scale range. Taking h=ceil(log_2 J) gives the claim, including uniformity over N within good cutoff shells. By Markov, the proportion of cutoff shells where the discrepancy exceeds any fixed threshold tends to zero.

This locates the potential failure of an unconditional fractional-to-integral signed-mean transfer in exceptional *cutoff shells*, not in the three power samples separately and not in the dual program at a typical length. A proof controlling all these exceptional shells or determining the leading profile is still needed.

Archive parallels: [max versus mean dispatch](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L21172-L21177), [coupled phase residue histogram](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L32751-L32756), and [excluded-volume moment filtering](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55221-L55226).
