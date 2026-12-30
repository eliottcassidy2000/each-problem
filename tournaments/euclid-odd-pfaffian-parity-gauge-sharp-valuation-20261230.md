# Odd Pfaffian gauge: exact dyadic score deficit and first nonregular rung

Transfer 721: Klein S338 (2026-07-20), [original session](https://github.com/eliottcassidy2000/math/commit/cb61cb8f018d4bcc66a6f48ad7232fa3a5f8a3c1), renumbered [THM-1470](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-1470-even-tournaments-are-the-tournament-two-graph-theorem.md). The parity-switch bijection is the source result, not new. Its uniform score parity representative has parity m mod 2 at N=2m+1 (even at N=1 mod4, odd at N=3 mod4). The latter also gives a unique invariant representative; [kind-pasteur's subsequent correction](https://github.com/eliottcassidy2000/math/commit/22a781f67bf0cd3e98b70a77ba9171978e86cbf2) treats the previously missing odd-order half.

## Exact invariant

For odd N>=3, set S_ij=+1 for i->j, -1 otherwise, diagonal zero. Let k_i=(-1)^i Pf(S without i) with zero-based indices. Each k_i is odd (mod 2 the Pfaffian is the count (N-2)!!), and Sk=0 by Pfaffian expansion. Every even principal submatrix has odd determinant, so the rational kernel is precisely the line k. Mark a root r. Switch by the diagonal signs D_i so that D_i k_i/k_r=1 mod4, D_r=1. This exists uniquely modulo the global sign. Write T=DSD and v=Dk/k_r; v_r=1. Fractions here live in Z_2, with odd denominators.

T v=0, v=1 mod4, hence T1=0 mod4. Since (T1)_i=2(s_i-m), this is exactly the unique score-parity gauge of the source. Conversely if the scores have that parity, T1=0 mod4 implies its root-normalized kernel is 1 mod4 by solving with the even principal submatrix at r.

Define
    h=min_i v2(s_i-m),
    w=min_i v2(k_i^2-k_r^2),
with v2(0)=infinity. Then **w=h+2**, independently of the root and all switching signs. Indeed x=v-1 has x_r=0 and T x=-T1. Delete row and column r: the even principal matrix is invertible over Z_2, so min v2(x_i)=min_{i != r} v2((T1)_i). The sum of T1 is zero, so this is the minimum over all rows, namely h+1. Since each v_i=1 mod4, v2(v_i+1)=1 and v2(v_i^2-1)=v2(v_i-1)+1. Multiplying by k_r^2 changes no valuation. This proves the identity, including infinity. In particular equal squared principal Pfaffians iff the switching class contains a regular tournament.

If h is finite, the first nonzero bit of the normalized kernel is also a **named** read: for every i,
    (v_i-1)/2^(h+1) = ((s_i-m)-(s_r-m))/2^h mod 2.
This follows by reducing the equation for x divided by 2^(h+1) mod2, where T=J+I. The difference of rows i,r cancels the common sum. The scalar valuation does not recover later digits; the even principal inverse gives the exact recurrence for those.

## Sharp nonregular threshold, not just a modulus coincidence

If the canonical gauge is not regular and h>=a>=1, at least one nonzero score deviation has magnitude >=2^a; but all deviations lie between -m and m. Thus N>=2^(a+1)+1. At the first possible N=2^(a+1)+1, necessarily the only nonzero deviations are one +m and one -m: two sources or two sinks cannot coexist, and the deviations sum to zero. Removing this source and sink leaves a regular tournament on N-2 vertices. Conversely an added source and sink to any regular tournament of N-2 vertices produces exactly that valuation. The source beats the sink and all middle vertices; the middle beats the sink, each middle score rises by one. Therefore the first nonregular switching class passing agreement mod 2^(a+2) of squared Pfaffians has order **2^(a+1)+1**, with precisely this structure in its canonical gauge.

For every larger odd N the same valuation is attainable. Add two vertices u,v; u->v; choose (N_old-1)/2 old vertices for u to beat, and let v beat all remaining old vertices. Every old score increases by one, while u and v each have the new midpoint score. This preserves the whole old score-deviation vector, with two new zero entries. Consequently the maximum finite h at each odd N>=5 is floor(log2((N-1)/2)); every integer a in [1,floor(log2(m))] is attained by padding its first rung. At N=3 all switching classes are regular in the gauge. Note the first rungs 5,9,17,33,65,129,257 are binary, not a primality characterization or Fermat-prime finiteness theorem.

## Exact arithmetic replay

Exhaustive all labeled boards at N=3,5; 100 deterministic pseudorandom boards at each N=7,9,11. In each board verify Sk=0, constant kernel sign mod4 after gauge, T1=0 mod4, min v2(k_i²-k_r²)=1+min v2((T1)_i), and the named first-bit formula whenever finite. 1,332 boards, no exception. At N=5 exactly 640 have h=1 and 384 have h=infinity; at N=3 all eight have h=infinity. Finite larger samples are only checks; the principal-inverse proof and the source/sink construction establish all orders.

Reproducible pseudocode: recursively compute Pf([])=1 and Pf(M)=sum_{j=1}^{len(M)-1} (-1)^(j+1)*M[0,j]*Pf(M with indices 0,j removed); then form k and D as above. Test the first-bit congruence without rational division using (D_i k_i-k_r)/2^(h+1) mod2, since k_r odd.

Related archives: [the self-dual middle](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/the-self-dual-middle-where-parity-lives.md), [six-vertex bicycle modular abelianization cycle](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2597-six-vertex-bicycle-modular-abelianization-cycle.md), [finite kernel versus infinite exhaustion](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/lagrange_staircase_parity_and_consecutive_power_obstruction_20261212.md). Their integral, marked, and finite-vs-infinite distinctions explain why a parity observer can become exact with a valuation but a finite cutoff cannot prove Collatz. See also [regular ray realization via actual odd Pfaffian kernels](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/tournament_regular_ray_realization_odd_pfaffian_imbalances_20261210.md): we use the literal primitive line, not a real approximate eigenvector. No general Hamilton extremal or Collatz result is asserted.
