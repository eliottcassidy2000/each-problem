# S147 — Haar/Baire carriers at infinity, and the marked-order obstruction for Sierpiński

Source: [math S147 log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69938-L69970), actual [script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_baire_haar_anyangle_codex_s147.py), output and reflection at the same pin read. Finite arc-union carrier is correct for measure; a touching endpoint must not be erased when reading existence. We give two infinite-limit separations, including a Sierpiński-shaped marked-order carrier. No unrestricted LRC or Sierpiński minimality claim.

## 1. Named finite endpoint audit

For each speed v enumerate (14j±1)/(14v) mod 1, reduce and deduplicate. At a/b the weak safety test is 14 min(av mod b,b−av mod b)≥b for every v. Test adjacent midpoint cells to distinguish isolated weak witnesses from interval ends. Exact integer replay of the source five rows:

| row | distinct raw walls | safe wall points | isolated safe points |
|---|---:|---:|---:|
| AP |176|6|6|
| GW 12→24 |200|6|6|
| near 12→36 |224|10|6|
| petal 10→20 |196|10|6|
| petal 13→26 |200|10|6|

The first four isolated banks are precisely {1,3,5,9,11,13}/14. For the last they are {3,5,9,11}/14 together with 13/28,15/28. The source merging touching arcs is appropriate for Haar length but not for weak safety: AP/GW have empty strict-safe set and six weak witnesses. This is a concrete named boundary debt.

## 2. Infinite fixed-threshold speed banks: zero mass, but possibly dimension one

For 0<δ<1/2 and an unbounded sequence of positive integer speeds v, put S=∩_v {t: ||vt||≥δ} on R/Z. Then S is closed, nowhere dense and Haar-null.

For any interval I and speed v, integration of the periodic indicator of D_v={||vt||<δ} gives |μ(I∩D_v)−2δ μ(I)|≤2δ(1−2δ)/v: a primitive of 1_D−2δ has oscillation exactly 2δ(1−2δ) on one unit period. Sum over any finite union of m disjoint intervals to get m times this bound. Approximate 1_S in L¹ by finite interval unions. Along v→∞ the estimate implies μ(S∩D_v)→2δμ(S), whereas every intersection is empty. Thus μ(S)=0. Since S is closed, no nonempty open arc lies in S. In particular the danger union is dense open and conull.

At δ=1/14 the possible limit topology still ranges from empty (all positive speeds, by elementary pigeonhole approximation or a rational exact multiple), to finite (all odd speeds), to full Hausdorff dimension. For odd speeds an irrational t has dense odd multiples, and for rational t=a/b reduced, odd b gives an exact zero while even b gives minimum 1/b. The safe set is exactly the reduced fractions of even denominator b≤14.

For a full-dimensional example take v_j=2^(j²), j≥1. Fix binary digits j²+1 and j²+2 to 0,1 respectively; all other digits are free. Then every ||v_j t||≥1/4 (the fractional part lies in [1/4,1/2]), so this compact binary set lies in S. Among the first N digits at most 2√N are fixed. The fair independent measure on free digits gives every dyadic interval length 2^−N mass ≤2^−N+2√N. Any interval of comparable length meets at most three such cells. For every s<1 its mass is therefore ≤C_s |I|^s. The mass distribution principle gives dimension ≥s for every s<1, hence exactly one. Finite-stage Haar mass tends to zero while the endpoint tree can retain full-dimensional complexity.

## 3. A contrasting profinite obstruction using genuine base-2 prime orders

The exponent address space for divisibility is the profinite integers Z-hat, not the real circle. For odd prime q, let d=ord_q(2). Either no exponents satisfy q|(k2^n+1), or their address set is one clopen residue class n≡r mod d. The statement is valid for integer k, and for a profinite multiplier κ using its mod-q coordinate. The countable union of these clopen classes is open. If it covers the whole compact space it has a finite subcover. But covering every positive integer is strictly weaker, even with *actual* base-2 orders and fully independent clocks.

**Theorem.** For every 0<ε<1 there is a sequence of distinct odd primes q_i, with pairwise distinct prime orders d_i=ord_{q_i}(2), such that:

* the union U of i mod d_i, i≥1, contains every positive integer, is dense open, and μ(U)<ε;
* its closed nowhere-dense complement has Haar mass ∏_i(1−1/d_i)>1−ε;
* all these divisibility rules hold simultaneously for a single profinite odd κ; each finite initial bank is realizable by an ordinary odd positive integer k, arbitrarily large, with q_i proper factors at n=i.

Choose primes d_i>2^(i+1)/ε, all distinct, and any prime factor q_i of 2^(d_i)−1. Its order divides prime d_i but is not 1, hence equals d_i. The q_i are distinct. By CRT the finite residue events are independent on Z-hat and their union has measure at most Σ1/d_i<ε; continuity of probability yields the product formula. Since N_{>0} is dense in Z-hat, U is dense. Prescribe κ≡−2^(−i) mod q_i and κ≡1 mod 2. CRT over each finite bank, followed by compactness, gives κ. In a finite bank, any sufficiently large positive odd representative in its CRT class makes q_i<k2^i+1. The infinite κ need not be an ordinary integer: this construction is a countermodel to a sieve/category inference, **not** a counterexample to the Sierpiński conjecture.

Concrete exact replay: d=(13,17,19,23,31), q=(8191,131071,524287,47,2147483647), r=(1,2,3,4,5). The odd multiplier k=151773278924601887711438473 satisfies all five proper divisibility tests; the modulus 2∏q=113624071427053753687621726. The fraction of exponent addresses outside the five classes is 2280960/2993887, yet every n=1,..,5 is composite. Check using modular exponentiation with the five prime factors (the four Mersenne primes can also be certified by trial division, the other is 47).

## 4. Consequences and the next genuine fixed-multiplier question

On the real circle unbounded frequencies force common safety to zero mass (fixed positive local density); the profinite prime-order construction shows that increasing periods can leave almost full surviving mass while every *physical integer address* is killed. Neither positive limiting Haar mass nor a finite-cover exclusion alone supplies a prime at a fixed k. One also cannot identify the whole countable divisor union with the composite addresses unless the divisor is proper: a prime value itself supplies a divisor.

For a bank of q_i and marked n_i the residue requirement on k is one CRT class modulo ∏q_i (or 2∏q_i if oddness is retained). Once the product exceeds the bounded multiplier range, that bank has at most one possible k. This is the missing archimedean mark in the countermodel: in contrast to profinite κ, the physical k must remain the very same bounded integer. The next proposed route is a uniform fixed-k marked-address theorem using this height constraint, not an unmarked Haar estimate. Alternatively, for any concrete surviving exponent n, sieve to sqrt(k2^n+1) or apply a valid prime certificate; exclusion of bounded primes only is not a certificate.

The five unresolved multipliers listed by [PrimeGrid](https://www.primegrid.com/forum_thread.php?id=9614) are 21181, 22699, 24737, 55459 and 67607. This work eliminates none; it identifies a specific false inference to avoid in attempts at minimality.

