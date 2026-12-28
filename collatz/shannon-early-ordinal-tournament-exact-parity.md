# Exact early ordinal tournament from the Collatz parity tape

**Proved finite-window theorem.** This strengthens the terminal sign transfer in the peer [sharp deadline prefactor](https://github.com/eliottcassidy2000/each-problem/commit/3b0dfb8946e16c231db68a628a6462d4835cceec) to every pair of times, not just first return to the seed. It does not settle eventual descent.

Let C(x)=x/2 if even, (3x+1)/2 otherwise; n in [M,2M), L=log_2 M, T=floor(L−(log_2 L)^2). Let x_j=C^j(n), ε_j=x_j mod 2, K_j=Σ_(i<j) ε_i and S_j=K_j log 3−j log 2, j=0,…,T.

There is a uniform signed order identity for all i<j≤T once M is sufficiently large:
sign(x_j−x_i)=sign(S_j−S_i).
In fact x_i≥n/2^i, and the telescoping log correction satisfies
0≤log(x_j/x_i)−(S_j−S_i)
= Σ_(i≤a<j,ε_a=1) log(1+1/(3x_a))
≤ (2^j−2^i)/(3M).
The proxy difference never vanishes (unique factorization of 2 and 3). By [Matveev's primary logarithmic-form theorem](https://doi.org/10.1070/IM2000v064n06ABEH000314) applied to fixed algebraic numbers 2,3 with integer coefficients bounded by T, there are absolute positive constants c,C such that |S_j−S_i|≥c T^(-C); when the odd count is zero the bound is elementary. Since 2^T/M decays faster than any power of L, every comparison is exact simultaneously, for every seed, without averaging over exceptional phases. An entirely finite alternative is to test 2^T/(3M)<min_(1≤t≤T,0≤k≤t)|k log 3−t log 2|; it gives a certificate for any proposed depth.

## Exact combinatorial interpretation

Place vertices 0,…,T on the time line and direct each pair from lower height to higher height. The transitive ordinal tournament is now exactly the comparison table of the partial sums S_j. Its edge i→j for i<j is equivalent to the integer inequality 3^(K_j−K_i)>2^(j−i). Every bit is recoverable from the adjacent comparison, because an odd shortcut strictly increases and an even shortcut strictly decreases. Every one of the 2^T parity tapes occurs in exactly one seed residue class mod 2^T: induction on the bit length using the odd numerator slope of the affine map gives the unique lift at each step. Thus there are exactly 2^T distinct labelled ordinal tournaments in this window, not (T+1)! and not an independent bit per pair. Each rank pattern has floor(M/2^T) or ceil(M/2^T) representatives for integer M, and any family of rank patterns has relative probability 1+O(2^T/M) times its fair-tape probability. The relative error is uniform even for a family of one word.

This is an exact deterministic transfer of the complete order diagram: all records, first visits below any earlier named point, rank at a stopping time, minimum/maximal-site marks, and the entire matrix of interval ascent indicators. It cannot transfer comparisons with arbitrary externally chosen real levels; those may lie exponentially close to a proxy endpoint.

## A calibration for the external levels
Let δ=2^T/(3M); all S_j differ by at least cT^-C uniformly even when drawn from different words: differences have two bounded integer log coefficients, unless heights equal exactly. There are at most (T+1)(T+2)/2 distinct candidate levels. For each real threshold h, there exists h' with |h'-h|≤3δ and distance >δ from every candidate level, for sufficiently large M. Indeed at most one candidate can lie within 4δ of h, and the interval [h−3δ,h+3δ] cannot be covered by its closed δ-neighborhood. Every external first-hit test at a calibrated h' is therefore also exactly the fair-tape test, simultaneously for every seed. This removes approximation in the first-hit sign for a freely chosen height; it does not assert an identical event at the original uncalibrated h. Many thresholds can be independently calibrated if their separations exceed 6δ.

## Three historical lenses and next test
- [Labeled/unlabeled Goldilocks distinction](https://github.com/eliottcassidy2000/math/commit/d2bd4b7208da3066dc66a2ea6186048b4fd04f7a): the ordinal tournament is time-labelled; forgetting labels leaves one transitive class and destroys the full T-bit tape.
- [Independent-pair multi-channel metric](https://github.com/eliottcassidy2000/math/commit/8fd5ff405872be2826c9e7f11000ce2e14a1e8a8): adjacent pair reads are enough here, but nonlocal pair tests are constrained by one shared word. The optimal noisy/nonadjacent ordinal bank is a separate problem.
- [Deep well versus compressed guard](https://github.com/eliottcassidy2000/math/commit/b8330a029b358967f7e9798170e6ec06168712aa): the compression proof needs a real uniform separation estimate. An average phase count does not glue a named order diagram.
- The [peer two-deadline phase diagram](https://github.com/eliottcassidy2000/each-problem/commit/f6345d943b7f25e6f33514da5d3f032efa7e5bff) and sharper stopped prefactor use particular first-hit events. The new statement is an all-pairs observer transfer across that same early clock.

Open: identify a second exact physical register whose window can extend past log_2 M without assuming fresh independent bits, or exploit the ordinal constraints to certify descent for every initial n. This theorem gives no such extension.
