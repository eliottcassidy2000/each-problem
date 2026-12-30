# A bounded-height primitive-recursive reduction of Collatz to one sparse record bank

**Proved elementary equivalence and bounded compiler; not a decision algorithm for Collatz.** The remaining convergence statement on the infinite bank is open. No novelty claim over prior Collatz verification sieve methods. The result is output-oriented and includes every possible cycle or escaping orbit, unlike a typical-word or eligible-owner argument.

This generalizes the [deterministic heptagon landing bank](https://github.com/eliottcassidy2000/each-problem/commit/f3d83310065dd32eb55ecd8004ffc6f1f5136061) without requiring the heptagon blocks to occur in a prescribed proportion or pattern. We use a physical *record-height guard* instead.

## The explicit bank

Let T(x)=x/2 for even x, (3x+1)/2 for odd x. Fix a=793/500=1.586.

For each y>1000 choose the unique positive integer n with 3^(n-1)<y<=3^n. Define the allowed finite word bank as follows. Take any binary parity word of length N with exactly n odd letters, starting and ending with an odd letter, such that

    2^(500N) <= 2^(793n) (n+1)^500.               (1)

Here (1) is an integer-only form of N<=a n+log_2(n+1). Compute c by the usual affine accumulator c=0 initially, replace c by 3c+2^i on an odd letter at position i, and leave it unchanged on an even letter. Put y in B iff for at least one such word

    2^N y == c (mod 3^n).                          (2)

The equality T^N(u)=(3^n u+c)/2^N proves (2) for every actual history with that word. Membership of B is decidable by bounded enumeration: n<=y, N<=2n+ceil(log_2(n+1)), and at most 2^N words per N; this is primitive recursive. It can contain residues with no relevant positive integer ancestor, which is harmless for the implication. The terminal odd letter also forces y=2 mod3.

### Sparse count

Let z=3/8, and M=floor((a-1)n+log_2(n+1)). Without even using the first/last-letter restriction, the number of words is at most

    sum_{m=0..M} binom(n+m,n)
    <= z^(-M) (1-z)^(-n-1)
    <= (8/5) (n+1)^(log_2(8/3)) lambda^n,

where lambda=(8/5)(8/3)^(293/500). The generating function is the ordinary binomial generating function. Each word gives one residue mod 3^n, and the physical shell (3^(n-1),3^n] contains at most one integer per residue. Hence

    # {y<=X : y in B} = O(X^0.952),
    sum_{y in B} 1/y < infinity.

For the first assertion, lambda<3^(476/500) follows exactly from 8^793<5^500*3^769, so the strict exponential gap absorbs the polynomial in n and the union of smaller shells. Numerically log_3(lambda)=0.9509902468..., and any exponent larger than this number works. In particular, all the bank's (not generally all Collatz) sources have a summable harmonic charge.

## The marked record lemma

For an actual suffix u -> y with n odd steps and N total shortcut steps, telescope the multiplicative factors:

    2^N y/u= product_{odd sites v_j} (3+1/v_j).

If y>=u and the n odd sites are distinct, sort their positive integer values; the j-th is >=j. Thus

    2^N <= 3^n product_j(1+1/(3v_j))
        <= 3^n product_{j=1..n}(1+1/j)
        = 3^n(n+1).

This implies (1) since 3<2^a. If the suffix lies on a cycle with all sites >1000 instead, repetitions are allowed but 3+1/v_j<=3001/1000<2^a, so (1) follows even without its log term. The latter inequality is the exact integer comparison 3001^500 < 2^793*1000^500.

At a strict forward record y, the final letter is odd; the shortest backward suffix reaching n odd sites also begins with an odd letter. Its initial value is <=y. For a cycle, choose its maximum as endpoint and take this suffix around the repeated periodic orbit. The maximum is preceded by an odd letter (no even step can enter the maximum). There is at least one odd letter in every positive integer cycle. Thus in both cases the appropriate observed suffix gives actual membership in B, provided the record suffix is long enough.

## Uniform finite reduction and height cap

All x<=1000 reach 1 (finite replay below). For x>1000 put R=ceil(x^a); equivalently R is the least positive integer with R^500>=x^793. It can be found by bounded search up to x^2. Iterate the actual shortcut map until one of the following occurs:

1. A value <=1000 is reached. Return the verified GOOD terminal 1.
2. A value repeats below R before case 1. The repeated segment is a genuine cycle; return its maximum y. Every site on it is >1000, and y<R. The cycle version of the record lemma applies.
3. A value y>=R is reached before cases 1 and 2. This is a strict new height record, and y<2R. All sites up to it are distinct and >1000.

These three events exhaust the possibilities after at most R+1 steps, by pigeonhole on the integers <R. For case 3, let K be the total odd count from x to y. Every odd shortcut step increases by factor at most 3001/2000, and even steps decrease. So

    y <= x (3001/2000)^K.

If K<n=ceil(log_3 y), consistently with the shell convention, then K<log_3 y. The strict inequality (3001/2000)^793 < 3^293 gives

    y < x y^(293/793) <= y^(500/793) y^(293/793)=y,

where the last inequality uses y>=x^(793/500). Contradiction. Consequently the shortest preceding suffix with n odd steps exists. The distinct-site record lemma now ensures (1), and (2) holds automatically.

We have thus constructed a primitive-recursive finite procedure which either certifies x reaches 1, or returns an actual y in B in the same forward orbit, of height <=2 ceil(x^1.586). In the cycle case the returned maximum is already a concrete counterexample if the cycle avoids 1; the routine can retain its explicit certificate. In the record case membership is accompanied by the actual parity word of the suffix, not merely an arbitrary residue in B. Both the orbit loop and the witness extraction are bounded by x^2+1. There is no unbounded search disguised in this reduction.

**Equivalence.** Universal convergence of B implies universal Collatz convergence by the finite compiler. The reverse implication is immediate. Moreover every hypothetical nontrivial cycle has maximum in B, and every escaping orbit eventually has every strict record in B: the initial-height inequality above applies once the record exceeds x^a, and no orbit point repeats. This is a covering theorem, not a claim that a sparse bank must be good. In particular, it does not establish the absolute convergence of all semantic birth charges: many starts can map to the same endpoint.

The complementary root-selection/charge problem is now to prove convergence on B, or find a further finite reduction that decreases some well-founded complexity of B. The [conditional fixed-depth seed tariff](https://github.com/eliottcassidy2000/proven-conjectures/commit/17f6fdee0c32f90eddef7194dd7ff7c7a60d2660) is relevant because the present bank has an unconditional absolute count and, unlike the typical-crossing bank, covers every orbit via the bounded compiler. Any use of its D3 hypothesis remains conditional. This is not an unconditional full proof or a primitive-recursive Boolean solubility algorithm.

## Integer replay

```python
assert 3001**500 < 2**793 * 1000**500
assert 3001**793 < 3**293 * 2000**793
assert 8**793 < 5**500 * 3**769
for x in range(1,1001):
    y=x
    for _ in range(1000):
        if y==1: break
        y= (3*y+1)//2 if y%2 else y//2
    assert y==1
```

Independently replayed all 1000 starts (maximum stopping time to 1 in shortcut steps was 113) and the three displayed integer comparisons.

## Three archived bridges

* [Rule 172 finite chamber stopping times](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/fermat-rule172-exact-chamber-stopping-time.md): a guarded finite region has a literal retirement bound. Here the bound is for reaching a bank or detecting a repeat, not for stabilization.
* [Collatz wanted-entry stopping-time records](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/experiments/collatz_stopping_time_records_20261006.c): the historical record guard reduces a sweep of last-dip segments to record data. This proof uses **height** records rather than maximum stopping times, and proves an eventual sparse set for physical output integers.
* [Small representations preserve marked consumers](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/compression_contexts_20261015g.md): a finite-clock compression does not settle the complexity question it serves. Here the compiler carries the actual entering suffix, and the precise unresolved question is convergence of its sparse consumer bank.

The physical ternary residue map, not any abstract tree isomorphism, supplies the count. Hyperbolic heptagon covers may provide another observer of this bank, but no topological identification is needed in the proof.
