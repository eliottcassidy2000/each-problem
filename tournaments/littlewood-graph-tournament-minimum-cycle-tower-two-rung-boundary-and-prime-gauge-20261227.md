# Minimum-cycle towers: graph/tournament comparison, exceptional two-cycle boundary, and the actual prime product

Transfer907/5413, index643, [Kind-Pasteur 2026-03-20 S8](https://github.com/eliottcassidy2000/math/commit/4735e066ee0751ca46ddfcb0e5f4aacbedf1b427). The archive noticed the 2-periodic graph and 3-periodic tournament activation cutoffs and proposed a universal prime hierarchy. The correct setting is a **filtered Burnside sum**, not a class of objects with any prescribed automorphism group. We independently extend the [uniform depth bound](https://github.com/eliottcassidy2000/each-problem/commit/5ac600423c24905eb87e327c01f4041d44272b18) to every minimum k and both structures, identify the exceptional graph boundary, and replace the claimed Euler product with a precise gauge and its obstruction. Hadamard independently derived the odd minimum extension during this discussion.

## 1. Both structures in one formula

For simple undirected graphs, permutation cycles of all lengths are allowed and the edge-orbit exponent is
```
O(λ)=Σ_i floor(l_i/2)+Σ_(i<j) gcd(l_i,l_j).
```
Within one cycle, unordered pair orbits are indexed by distance up to floor(l/2); across two cycles there are gcd(l_i,l_j). For tournaments the same formula applies to odd parts only, because an even cycle swaps its antipodal edge. Fix minimum non-singleton length k≥2 (k odd≥3 for tournaments). Any larger allowed lengths may be retained or excluded; for the exact error conclusions below assume k itself is retained; the proof is valid for any such fixed menu. Let D_{n,j}^{(k)} be the sum of (n−f)2^O/z over allowed types with exactly j nonsingleton cycles; let R_{n,r} be the tail j≥r. The pure all-k term, f=n−kr, is
```
T_(n,r) = kr·2^[r floor(k/2)+k binom(r,2)+rf+binom(f,2)]/(k^r r! f!).
```
Exactness of truncation is precisely n<kr for tail r, independent of any primality of k.

For a general type with r nonsingletons of lengths k+d_i, D=Σd_i, singleton count f'=f−D, the differences in floor(length/2) are at most d_i (including the even-to-odd transition). Pairwise gcds are ≤k+min(d_i,d_j). Therefore
```
O_0−O ≥ (D/2)(r+f+f'−2) ≥ (D/2)(n/k−2).
```
The total contribution to the fixed-r layer at excess D, relative to the pure term, is at most
```
(1+D/(kr)) binom(r+D−1,D) (f)_D · 2^[-D(r+2f−D−2)/2].
```
Here the multinomial denominator was summed over ordered weak compositions; the length denominator ratio k^r/∏(k+d_i)≤1. With 1+D/(kr)≤2^D and both combinatorial factors bounded by n^D, this is ≤B^D with B=2n²2^[-(n/k−2)/2]. The sum is O_k(B) as n grows, uniformly in r. In the odd-only bank, D=2t and the intra-cycle increase is t, so one can use the stronger pass906 exponent t(r+f+f'−1), and the weak compositions of t, giving O_k(n³2^(-n/k)). The generic graph result needs the weaker exponent because increasing one part by one is permitted.

The successive pure deficit-term ratio is exactly
```
q(f,r) = (f)_k/(kr) · 2^[(k−1)((k+1)/2−f)+ε/2]  for f≥k,
ε=1 if k even, 0 if odd; q=0 otherwise.
```
The exponent is an integer. There is **r** in the denominator of this rooted-deficit ratio; for the plain unrooted Burnside layer rather than the moved-vertex-weighted deficit, the denominator is r+1. The two variants have the same first asymptotic boundary constant but not identical finite ratios.

Writing q=g_k(f)/r, g_k is bounded in f; split r≥n/(2k) and f>n/2 to see uniform q=O_k(1/n). Hence multiplying consecutive ratios and the fixed-layer estimate gives
```
R_(n,r)/T_(n,r) = 1+q(f,r)+O_k(n^-2+ n²2^(-n/(2k)))
```
uniformly over 1≤r≤floor(n/k) in the graph case. For tournaments improve the exponential term to n³2^(-n/k). This holds even at the largest allowable depth.

## 2. The exceptional graph two-rung boundary

For k≥3, g_k(f) is strictly decreasing for all integer f≥k except the tie f=3,4 at k=3: the successive ratio is (f+1)/(f−k+1)·2^[-(k−1)], at most (k+1)/2^(k−1)≤1. For f→f+k it is strictly bounded below 1 by a constant depending on k. For n≡a mod k, the unique largest q is eventually at r=floor(n/k)−1, where f=k+a. Indeed on bounded f, n/r→k, and unbounded f contributes o(1) to n q: r≥n/(2k) gives n/r≤2k, otherwise the exponential cutoff applies. The ratio gap is a positive multiple of 1/n, so the uniform tail error proves the same eventual unique maximum for R/T−1. Thus
```
lim n·max_r(R_(n,r)/T_(n,r)−1)
 = (k+a)_k · 2^[(k−1)((k+1)/2−k−a)+ε/2].
```
For k=3 this reproduces 3/2,3/2,15/16; for k=5 the five constants are 15/32,45/512,315/32768,315/262144,2835/33554432.

**Exception at actual graph minimum k=2.** Now g_2(f)=f(f−1)2^(2−f)/2, with maximum 3/2 at f=3 and f=4, versus 1 at f=2. For odd n the unique eventual worst truncation depth is floor(n/2)−1 (f=3); for even n it is **floor(n/2)−2 (f=4)**, not the one-below-saturation rung. On either parity shore the sharp n-scaled limit is 3. Thus the graph tower is two-periodic in activation but its worst *relative* tail switches depth while the leading amplitude stays the same. This is a genuine exception to naïvely extending the odd tower.

## 3. Actual graph/tournament total symmetry tax

Use the unfiltered banks k=2 and k=3 respectively. For graphs the transposition term gives D_G/I_n~(n)_2 2^(2−n); for tournaments the triple term gives D_T/I_n~(n)_3 2^(4−2n), by the uniform tail result. Both ordinary counts are asymptotic to I_n=2^binom(n,2)/n!. For graphs, a permutation moving s vertices fixes at most s/2 of the unordered pairs touching that support; all other such pairs have orbit size≥2. The edge loss is at least s(2n−s−2)/4, so the nonidentity normalized terms, bounded by n^s times that power of two, vanish in aggregate. The tournament identity bound is stronger as in pass906. Hence the ratio of genuine graph and tournament symmetry taxes (or absolute deficits at the same n) is asymptotic to
```
2^(n−2)/(n−2).
```
The finite n=8 ratio 19504/784≈24.878 is genuine, but neither a universal fixed factor nor a likelihood of ranking accuracy. Exact graph deficits n=2..8 are 2,6,24,80,392,2212,19504.

## 4. The precise Euler product, and why it does not hold for the raw deficit

The source's prime-filter intuition first distinguishes length 9 from prime lengths, but 9 still belongs to the *prime-power* bank. Moreover omitting length 3 terms does not classify objects whose automorphism group has order prime to 3: a 9-cycle has an order-3 power, and other automorphisms of the same object have not been constrained. The filtered sum needn't even be integral: at n=8 odd k≥5 it is 128/3+16=176/3. It is not a standalone enumeration of a subclass.

There is an exact prime-product repair after removing the universal cycle-pair factor. For the multivariate fixed-cycle weight define
```
G(λ)=2^[O(λ)−binom(c,2)]/z_λ
    =2^[Σ floor(l_i/2)+Σ_(i<j)(gcd(l_i,l_j)−1)]/z_λ.
```
Restrict to parts 1 and odd prime powers. If two parts belong to distinct prime powers of different primes their residual cross interaction is zero. The size-completed generating series Σλ G(λ)∏_l x_l^{m_l} therefore factors as exp(x_1) times an exact product, one factor for all powers p^j of each odd prime p. For the primes-only bank each local factor is explicitly
```
Σ_(m≥0) [2^((p−1)/2) x_p/p]^m · 2^[(p−1) binom(m,2)] / m!.
```
The full unnormalized weights restore 2^binom(c,2), which couples the cycle-count totals across prime factors. The moved-support derivative also couples them by a sum, so the raw deficit is not an independent prime Euler product. Allowing mixed-prime composite parts destroys even the gauged independence: the mixed coefficient of x_a x_b in the formal log of the normalized series, for distinct a,b, is (2^(gcd(a,b)−1)−1) times their singleton weights; at a=3,b=15 this is nonzero. This is a concrete prime-power versus composite obstruction, not an analogy to the Chebyshev sieve.

## 5. Controls and connections

Exact BigInt replay for n≤35: 140,589 allowed nonidentity partitions over graph k=2..8 and tournament k=3,5,7; 1,374 whole-depth comparisons and 1,064 exact consecutive deficit ratios. All exponent inequalities and pure weights checked. The uniform and sharp asymptotic claims above are proved, not inferred from these finite rows.

Three archive lenses: [rigor check](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/04-computation/rigor_check.py) separates activation from metaphoric conductor claims; [deep numerology](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/04-computation/deep_numerology.py) compares graph and tournament deficits; [tower-crossings honest assessment](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/07-reflections/tower-crossings-honest-assessment.md) records the finite graph ratio and cautions against the claimed hierarchy. The [twisted layer algebra](https://github.com/eliottcassidy2000/each-problem/commit/2ac1a172213853e244e7bf7e349fa6963be2756a) gives a concrete alternative multiplication; the [conditional prime-wheel fiber](https://github.com/eliottcassidy2000/each-problem/commit/c70280c849b70b998526be0408dd3465ab654252) likewise requires tracking common registers before multiplying masses. Next question: can the gauged prime-power product be evaluated with a sparse cycle-count convolution that restores the universal factor exactly? This is arithmetic of symmetry classes, not a new Fermat prime or absolute Hamilton-count theorem.
