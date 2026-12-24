# Transfer 559 — the birthday correction fails in both directions, with prime denominator witnesses

[S111d](https://github.com/eliottcassidy2000/math/commit/220176ad6ea0fb170f10f14169c85549363b947a) replaces the old guess 2g^k by 2g^k[1−(1−1/g)^g] for g>=2,k>=3. It indeed repairs n=8,9, but not n=10. This note gives the complete shellwise sign rule and an infinite obstruction even to the integrality of the aggregate. Use B(g,k)=[z^k]((1+z)/(1−z))^g as in [557](https://github.com/eliottcassidy2000/each-problem/commit/52cfe01681bbae47116eae0802223e1a5fd5d320).

Write R=B/(2g^k), Q=1−(1−1/g)^g. On the modified range g>=2,k>=3:
* R=Q only at (g,k)=(2,3),(3,3).
* R>Q exactly when k=3,g>=4.
* R<Q everywhere k>=4.

## Proof of the sign rule

For k=3, R=(2+g^−2)/3. Direct comparisons at g=2,3,4,5 give two equalities then two strict positive differences. For g>=6, (1−1/g)^g is increasing and exceeds 1/3 already at g=6: 5^6/6^6>1/3. Monotonicity follows by differentiating x log(1−1/x) for x>1, or using the series −sum_(j>=1) x^(1−j)/j. Hence R−Q=(1−1/g)^g−(1−g^−2)/3>0. For k>=4 the occupancy coupling gives R<=R(g,4)=(1+2/g²)/3<=1/2, while Q>1−1/e>1/2. This proves every sign including strictness.

At n=10, the k=3,g=4 numerator is truly 88, guessed after correction 175/2; the k=4,g=2 numerator is truly 16, guessed 24. Multiplying by respective factorials 4!,2!, the two aggregate guess-minus-true errors are −12,+16, so corrected D_10(2)=4327908 instead of 4327904. A small net error hides opposite wrong shell signs.

## Infinitely many noninteger D guesses

For any prime p>=5, take n=p+6. The modified k=3 shell has g=p. Its aggregate contribution to the conjectured D_n(2) is
```
2 p! p^3 − 2 p! (p−1)^p / p^(p−3).
```
The second term has p-adic valuation exactly 4−p<0, since v_p(p!)=1 and p does not divide 2(p−1). The other modified shells have g<p, so their denominators are powers of positive integers less than p: their valuations are nonnegative. The unmodified contributions are integers. Consequently the aggregate corrected guess has p-adic valuation 4−p and its reduced denominator contains exactly p^(p−4).

This yields infinitely many exact arithmetic failures, not merely a bad asymptotic. It also rules out any replacement by a degree-independent function of g that equals the truth at both k=3 and k=4 for g>=2, since R strictly decreases. The iid one-box-avoidance probability is not the physical even-block occupancy ratio.

## Replay

Compared 9,702 exact integer sign tests for 2<=g<=100, 3<=k<=100 after multiplying by g^g; all match the three cases. The proof covers every g,k. The actual variance and true aggregate remain those of [558](https://github.com/eliottcassidy2000/each-problem/commit/db91264d15a4887374c7235358b39cda772fe7e4) and the [peer's corrected forest analysis](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38).

Three archive lenses: [all-positive denominator moments of offset banks](https://github.com/eliottcassidy2000/math/commit/3e420ee48acae0d67b5314fef93c845080505f1e) keeps valuation layers explicit rather than compressing them into one collision probability; [fixed rational Fermat charts](https://github.com/eliottcassidy2000/math/commit/5bd23c866262bfe44da19ec47636e9a37b14a17d) excludes a different grammar by coprime denominator carriers; [rational rotating-cut counterexample](https://github.com/eliottcassidy2000/math/commit/0b76cf999c6c4195d5691f61c848791674363f68) demonstrates why integrality is a separate hypothesis in Collatz arguments. Here the obstruction is exactly a unique smallest p-adic valuation; it is not a result about a sixth Fermat prime or Collatz.
