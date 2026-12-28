# A uniform integrated floor despite zero dyadic sheets

The [sharp capacity theorem](https://github.com/eliottcassidy2000/each-problem/commit/185fcb6a8b74382332db788bb4a22e127a3c9c9c) gives physical examples with gap 4 and six odd speeds for which a positive-length interval has no surviving sheet at clearance 1/14. Nevertheless, with **at most four actual downstream speeds**, the aggregate lift probability through this gap is at least **1/58**. In particular the zero-sheet interval cannot exhaust the downstream safe set or make the conditional lift probability arbitrarily small in this ten-speed class. This bound is not claimed sharp.

Write O for six distinct odd speeds, E for four distinct positive integer speeds, D=16, and B={u: ||e u||≥1/14 for all e in E}, b=μ(B). The full speed set is O∪16E. Smaller banks follow by adding constraints, or by the same argument with the actual bank sizes (the conditional lower bound increases when the downstream bank has fewer than four speeds). The pointwise capacity statement alternates according to the number of sheets eliminated; it is not contradicted.

**Positive correlation in a named zero-centered flag.** For 0<a<1/2, let f_a(x)=(1−||x||/a)_+. Its Fourier coefficients are nonnegative: f_a is the circular convolution of the indicator of the centered arc of width a with itself, divided by a. Its mean is a. For any positive integer speeds r,s, the zero Fourier terms alone in the integral of f_a(rt)f_c(st) give
```
μ({||rt||<a} ∩ {||st||<c}) ≥ a c.
```
The Fourier series are absolutely summable, and all resonant products are nonnegative. No independence or upper restriction on r/s is used. Starting the bad-set union with any one of the e's, each later bad arc bank overlaps that first bank in measure at least 1/196. Consequently b≥1−4/7+3/196=87/196.

**Integrated sheet count.** By the exact phase flag from the capacity theorem, each odd o eliminates exactly 2+1[||ou||<1/7] of the 16 lifts of u. Indeed q=floor(16/7)=2, even, and the excess fractional width is 2/7. Let F_o be this zero-centered high flag. Take any one e in E; its excluded phase bank intersects F_o in measure at least (1/14)(1/7)=1/98, so μ(B∩F_o)≤2/7−1/98=27/98. The physical surviving sheet count M_O(u) is bounded below by 16−12−Σ_o 1[F_o(u)], whether or not the flagged blocked sheets are disjoint. Thus
```
μ(A_(1/14)(O ∪ 16E)) / μ(B)
  = (1/(16b)) ∫_B M_O(u) du
 ≥ (4b−6·27/98)/(16b) ≥ 1/58.
```
The last substitution uses monotonicity in b. The joint measure is at least 3/392. For one to three downstream speeds the same bound applies with b≥1−ℓ/7+(ℓ−1)/196; if E is empty the union bound alone gives ≥1/7. For fewer than six odd speeds the original lower bound only increases.

The zero center is essential to this particular proof; an odd q puts the high flag at phase 1/2, and the nonnegative Fourier argument cannot be reused with its phases unchanged. For five or more downstream speeds at this gap the displayed estimates do not yield the same positive guarantee. This does not solve unrestricted Lonely Runner.

Archive lenses: [translate-block escape](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L25234-L25243) distinguishes a physical loose branch from a tight phase chart; [unsummed Pascal slope](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46885-L46894) motivates retaining each high flag rather than summing lift counts at the start; [Fejér root-sign shadow](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60121-L60130) suggests enforcing a sign before averaging rather than assuming phase independence.
