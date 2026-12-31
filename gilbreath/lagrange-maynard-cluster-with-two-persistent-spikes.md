# Genuine prime panels with a deep divisible interior between two persistent spikes

The [growing-depth string count](https://github.com/eliottcassidy2000/each-problem/commit/d081561160b7fa16484a52436c78f665279c69dd) gives large triangles vanishing modulo a fixed integer. Here the two exterior labels are controlled too. The [uniform wheel collar](https://github.com/eliottcassidy2000/each-problem/commit/dfc8c250ffb5f0ac1a1a1eee354a2e9b005f7833) concerns recovery of the admissible starting residue mask. A **different** reset asks when iterating absolute differences makes a whole row binary. Even forcing the former at every letter of an arbitrarily long window does not force the latter.

## Statement

Write T=log X. Fix 0<ε<1, k=⌊T^(ε/6)⌋ and H=⌊T/k²⌋. For every sufficiently large integer X and **each** integer 1≤q≤T^(1−ε), there are X^(1−o(1)) distinct clusters of consecutive primes in [X,3X] with the following properties. The clusters can depend on q.

* There are r≥c_ε log log X internal half-gaps h_i=(p_{i+1}−p_i)/2, each divisible by q, with total at most W=2qk log k.
* The immediately preceding and following half-gaps are both ≥H/6.
* In row t of the half-gap triangle (t=0 is the half-gaps), simultaneously for 0≤t≤r, the r−t internal cells are divisible by q. On **both** sides the adjoining cell has value at least H/6−tW. Even replacing every gap by **any** member of its same full dyadic bucket leaves both adjoining cells ≥H/12−2tW ≥ H/24. Divisibility is asserted only for the actual gaps.

In particular the first entirely binary row of a prime half-gap prefix through 4X, if one exists, has index Ω_ε(log log X). This obstruction survives every width of collar and even exact knowledge of all primes. It is about interior cells of a prefix, not a failed leading entry. Taking q close to T^(1−ε) and divisible by any fixed bank of primes (including 2) also makes **each gap in the window** large enough to reset each fixed odd wheel separately, even with parity given. The interior almost fills a triangle of growing depth where all those divisibilities coexist. The two *flanks* obstruct a bounded binary reset.

## Analytic input and placement

Use [Maynard, Dense clusters of primes in subsets, proof of Theorem 3.1, (6.13)–(6.14)](https://arxiv.org/pdf/1405.2593#page=9). The printed statement about consecutiveness alone is not the required input: the positive summands in the proof exclude **every other prime** in the interval of offsets up to ηT, where η=c₄/(k log k) with a fixed sufficiently small c₄>0. We use only its first H positions; H/(ηT)→0. To avoid dependence on an endpoint convention take the interior [1,H].

Let ℓ_i be the first k primes larger than k. Use the shifts

    b_i=⌊H/2⌋+2qℓ_i,     L_i(n)=n+b_i.

They are admissible. At primes ≤k either 2q vanishes or all ℓ_i are nonzero, so a residue is missed. Larger primes cannot be covered by k shifts. By the prime number theorem ℓ_k≤2k log k for large k, and 4qk log k=o(H) uniformly. Thus all b_i are between H/3 and 2H/3 and in particular satisfy the intercept bound T/k².

Take all integers and all primes, θ=1/3 and the exceptional factor B of [Maynard's proof of Theorem 3.2, (6.15)–(6.18)](https://arxiv.org/pdf/1405.2593#page=10). These estimates apply unchanged to the shifted intervals: the leading coefficient is one and translating either endpoint by O(T) changes each residue count by O(T), totaling O(X^(1/3) T) over the moduli. This is smaller than the prescribed distribution error since k≤T^(1/5) and k² log log X=o(√T). The integer-set conditions are immediate and the mean prime-density parameter can be taken as 1/2. In particular q is an offset multiplier, **not** a leading coefficient or a modulus requiring a prime distribution theorem at scale q times every sieve modulus.

The positive-weight argument for the second part of Theorem 3.1 now gives ≫ X/(T^k exp(Ck⁵)) = X^(1−o(1)) shifts n in [X,2X] with ≫log k selected primes and no others in n+[1,H]. Several n can yield the same cluster, but the first prime has only k possible offsets. Boundary prime gaps are at least H/3 up to rounding (indeed b_min≥⌊H/2⌋, b_max≤2H/3); Bertrand's postulate places the next prime below 4X+2H, or below 4X for all sufficiently large X by the prime number theorem. Internal half-gaps telescope to at most qℓ_k. This proves the placement and count.

## Why the two spikes persist

A cell built from the interior stays at most W: |a−b|≤max(a,b) for nonnegative inputs. Each step of either flank can therefore lower it by at most W. Under arbitrary dyadic bucket substitutions each value is between half and twice its original, so the same induction uses starting height H/12 and loss at most 2W per row. Since r<k and kW/H=O(T^(−ε) k⁴ log k)=o(1), the bounds hold simultaneously. Finally a gap tending to infinity has arbitrarily many same-parity representatives in its bucket. Their doubles cover every residue of any fixed odd modulus in steps of four. Mask recovery can therefore be instantaneous throughout this window without binary cooling.

This is an unconditional **lower** obstruction on possible uniform run exclusions and common binary depths. It gives neither a Cramér upper bound, nor a prime-free model of the leading wall, nor a disproof of Gilbreath.
