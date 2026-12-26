# Transfer 721 — the reciprocal decimal observer has an exact finite ambiguity and entropy cost

[S116m9, "The Real Problem"](https://github.com/eliottcassidy2000/math/commit/f30be78f0bac6c40e053993be3e044d8328cb0e3) links Cassini, forbidden Hamilton numbers, Pythagorean comma, powers of two leading digits and Vitali's theorem as instances of a projected residual. The source's claim of one universal ±1 error is analogy, not a theorem: Cayley Q itself is invertible; Cassini is an exact determinant; nonmeasurability is a different issue. We can make the binary-decimal measurement example exact, including the minimum side-information stock and its limiting entropy. No assertion about forbidden H values follows.

## 1. A joint phase law with one dependent and one independent register

For positive integer n use the first s significant decimal digits of 2^n,5^n,3^n, denoted A_s,B_s,C_s (the empirical distribution is first N→∞ at fixed s). Put θ={n log₁₀2}. For n>0, 0<θ<1; the mantissas of 2^n and 5^n are x=10^θ and 10/x. The third mantissa has phase {n log₁₀3}. The pair of phases is equidistributed on T²: an integer resonance h log₁₀2+k log₁₀3∈Z forces 2^h 3^k=10^l, so l=h=k=0 by unique factorization. Weyl's criterion applies directly (geometric sums). Thus C_s is independent of the entire pair (A_s,B_s) in the limiting distribution, while the first two are not independent despite identical Benford marginals.

This is ordinary measurable phase geometry. No joint independence between arbitrary different log bases is inferred; unique factorization here uses a common base denominator.

## 2. Exact support of the reciprocal pair

Let L=10^(s−1), so the two prefixes range over L,...,10L−1. If A_s=a then the continuous scaled mantissa t=Lx belongs to [a,a+1), and B_s=floor(10L²/t). For each b the positive-frequency support is exactly the interval

    (max(a,10L²/(b+1)), min(a+1,10L²/b))

when nonempty. Consequently the partner prefix range is

    floor(10L²/(a+1)) ≤ b ≤ ceil(10L²/a)−1.

Each surviving pair has probability log₁₀(right/left). A boundary can give an additional pair at a finite sample but not a positive-frequency cell; in fact no sufficiently late n lands on any boundary, since powers of 2 and 5 have no decimal trailing zero and eventually have more than s digits.

There are 9L−1 interior breakpoints for each of the two prefix partitions on (1,10). A breakpoint is shared iff a b=10L²=10^(2s−1) with L<a,b<10L. Write a=2^i5^j, 0≤i,j≤2s−1. Put α=log₁₀2 and β=log₁₀5=1−α. For d=i−j>0, the interior inequality s−1<j+dα<s uniquely fixes j=s−1−floor(dα). The condition i≤2s−1 is dβ<s; the condition j≥0 is automatic for d≤2s−1 because α<1/2. Also dβ<s implies d≤2s−1. There are floor(s/β) positive choices, equally many negative by a↔10L²/a, and no d=0 choices. Therefore the shared breakpoint count is exactly 2 floor(s/log₁₀5), and the joint positive-frequency stock is

    P_s = 18·10^(s−1) − 1 − 2 floor(s/log₁₀5).

In particular the triples (A_s,B_s,C_s) have exactly (9L) P_s allowed combinations, not (9L)^3. At s=1 there are 15 pairs and 135 triples; at s=2, 175 pairs; at s=3, 1791 pairs. The independent third clock multiplies the pair stock, not the square of either marginal count.

For fixed a the interval of possible b has length <10 prior to integer rounding (derivative ≤10). Thus the partner count is at most 11, sharp for a=L+1 when L≥100: the upper integer is 10L−10 and lower is 10L−20. The exact maxima at s=1,2 are 5,10 by finite interval enumeration. Hence a fixed-width zero-error auxiliary code, given the s-digit prefix of 2^n, requires exactly four bits to recover the s-digit prefix of 5^n at every s≥3. There is no single universal one-bit residual.

## 3. Limiting row multiplicity and conditional entropy

As s→∞, with L=10^(s−1), let x=a/L and u={10L²/a}. Under selection of a with its Benford row weight w_a=log₁₀((a+1)/a), (x,u) tends to the product of dx/(x ln10) on [1,10] and uniform phase du on [0,1).

Here is a short independent proof of the needed reciprocal-phase equidistribution. For any fixed nonzero integer h, on any fixed subinterval of a/L the exponential phase is hL f(a/L), f(x)=10/x. Divide the indices into blocks of length floor(L^(1/3)). On each block, the phase differs from its affine tangent by O_h(L^(−1/3)), uniformly, since f'' is bounded on [1,10]. Remove a small fixed neighborhood of the finitely many points where h f'(x) is integer (strict monotonicity of f'); its total relative size can be made arbitrarily small. Outside those neighborhoods each linear exponential sum is bounded uniformly in L by the geometric series bound, so after normalization the block contributions vanish. Let the neighborhoods shrink. Weyl's criterion on subintervals and approximation by step functions give the asserted weighted product law, since L w_a→1/(x ln10) uniformly.

Within a prefix cell the b-interval is asymptotically linear, of length ℓ=10/x² and a uniform endpoint phase. The density dx/x varies by O(1/L) relative within the cell, and the nonlinear correction to the b-interval length is O(1/L) uniformly. The finite conditional probabilities are consequently approximated by the overlaps of a uniformly placed interval of length ℓ with unit cells, divided by ℓ. Entropy is continuous on the simplex of at most eleven possibilities, including vanishing cells. The phase product law above justifies integration of its expected value. Since log ℓ is uniform on [−ln10,+ln10], the row multiplicity in the limit has the law

    1+floor(ℓ+U),    U uniform [0,1), ℓ log-uniform [1/10,10].

In particular, the fraction (under the Benford row weights) where the first prefix determines the reciprocal without any side information tends to

    (ln10−0.9)/(2 ln10) = 0.3045674831... .

The fraction with the largest 11-way ambiguity tends to

    (1−9 ln(10/9))/(2 ln10) = 0.0112385334... .

Compute the expected conditional entropy F(ℓ) in natural units. If ℓ≤1, the interval crosses a unit boundary with probability ℓ. Conditional on crossing, the two normalized masses are U,1−U; their expected entropy is 1/2 nats. Hence F(ℓ)=ℓ/2. If ℓ≥1, all full unit cells contribute zero to Σ length·ln(length); the two end pieces are separately uniform in [0,1], though correlated. Therefore E Σ length·ln(length)=2∫₀¹ t ln t dt=−1/2. Normalizing lengths by ℓ yields F(ℓ)=ln ℓ+1/(2ℓ). The formulas agree at ℓ=1.

Converting to bits and averaging:

    lim_(s→∞) H(B_s | A_s)
     = [ ∫_(1/10)^1 (ℓ/2) dℓ/ℓ + ∫_1^10 (lnℓ+1/(2ℓ)) dℓ/ℓ ]/(2 ln10 ln2)
     = (log₂10)/4 + 9/(20 ln10 ln2)
     = 1.112431546619... bits.

By symmetry H(A_s|B_s) has the same limit. Thus increasing the prefix precision does not create another full s-digit degree of freedom: I(A_s;B_s)=H(B_s)−1.11243...+o(1), and H(B_s)=s log₂10+O(1). The third 3^n prefix costs its full independent marginal entropy. This is an exact entropy-budget realization of the source's measurement theme, but it contradicts the proposed universal ±1 correction.

## 4. Replay

All 1,999,938 positive-frequency pairs at s=1..6 enumerated using exact integer bounds (all integer products ≤10¹¹; floors exact by quotient/remainder). Numerical log-interval summation confirms the entropy values; these numerical values are not the proof of the limit.

    s       pair stock     max row       H(B|A) bits
    1             15         5            0.9839106443
    2            175        10            1.1273799672
    3          1,791        11            1.1228724928
    4         17,989        11            1.1133098950
    5        179,985        11            1.1127535699
    6      1,799,983        11            1.1127508551

```js
for(let s=1;s<=6;s++){
 const L=10**(s-1),C=10*L*L;let S=0,H=0,M=0;
 for(let a=L;a<10*L;a++){
  const w=Math.log1p(1/a)/Math.LN10;
  const lo=Math.floor(C/(a+1)),hi=Math.ceil(C/a)-1;
  S+=hi-lo+1;M=Math.max(M,hi-lo+1);
  for(let b=lo;b<=hi;b++){
   const l=Math.max(a,C/(b+1)),r=Math.min(a+1,C/b);
   if(!(r>l))throw Error("empty cell");
   const p=Math.log1p((r-l)/l)/Math.LN10;
   H-=p*Math.log2(p/w);
  }
 }
 if(S!==18*L-1-2*Math.floor(s/Math.log10(5)))throw Error("stock");
 console.log(s,S,M,H);
}
```

## 5. Three archived lenses and peer comparison

- [S116h base-dependence record](https://github.com/eliottcassidy2000/math/blob/d9e7b2075b3df9b77106920a7272ff8063d88cf9/04-computation/bases_s116h.py) treats the Pythagorean comma and decimal/binary phases distinctly. Our same-base joint law tests which relations in log space actually vanish.
- [Randomized one-bit Benford detector](https://github.com/eliottcassidy2000/math/blob/d9e7b2075b3df9b77106920a7272ff8063d88cf9/05-knowledge/results/kaczynski_benford_random_offset_one_bit_detector_20261212.md) retains the phase origin; here the fractional reciprocal boundary is proved to mix as precision increases rather than assumed to be an independent origin.
- [Schanuel two-clock note](https://github.com/eliottcassidy2000/math/blob/d9e7b2075b3df9b77106920a7272ff8063d88cf9/05-knowledge/results/schanuel_two_clocks_and_log_moments_20261208/TWO-CLOCKS.md) separates unconditional two-prime facts from multi-base conditional claims. The present same-base phase relation is fully unconditional.
- The peer's [joint shared-address law](https://app.slack.com/archives/C0CR5PHT4LR/p1798272556707799) also rejects a product of marginal densities: both observers depend on one marked slope. Here we can compute the entire joint stock and extra entropy. The preceding [Cayley aliasing transfer](https://github.com/eliottcassidy2000/each-problem/commit/c5502fa6a45f0b51b1a431329b92cb9b70e5e790) has rare large fibers; the decimal reciprocity fibers are instead bounded uniformly by 11.

Open: general primitive monomial relations between several prime-power mantissas with mixed prefix lengths; the same fixed-dimensional phase can support much smaller or larger ambiguity depending on the local linearization. No digit-normality claim for π, no Vitali equivalence, no Collatz or Chan–Pak proof.
