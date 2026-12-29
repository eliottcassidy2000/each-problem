# Fixed excess: terminal exponent spikes and their height contribution

Use [the physical length concentration](https://github.com/eliottcassidy2000/each-problem/commit/a0d57dab22cf52aea2ef38816ba9ba5d3b461251), including its certified 1.17462 growth bank at z=.71, and the lower count a_e≥c(1000/673)^e. Among exact excess e departure words, all but an exponentially small fraction have **last exponent minus one less than .19e**. More explicitly, if the last step is removed, the logarithmic height of the parent vertex is at least the logarithmic height of the endpoint minus .19e−O(1). This prices a marked last edge; it does not improve the full endpoint-height interval by itself.

For each possible last exponent k, deleting it leaves a prefix of excess e−k+1 and length h−1 (possibly zero). The prefix is precisely a word counted by the unit pressure bank, since a nonunit can occur only on the final step. The prefix and k determine the entire word. Drop the exponentially small population with h>.733e using the linked result. On the remaining words, the sum over all prefix lengths is bounded by a geometric series with leading term O(z^(−e+k−1) λ^(.733e)), where λ=1.17462>1, uniformly in k. Summing k−1≥.19e introduces only a further geometric constant, since z<1. Thus the number is at most C[(100/71)^(.81)(117462/100000)^(.733)]^e. Its base is strictly below 1000/673, certified by
```js
if (!(100n**810n * 117462n**733n * 673n**1000n <
      71n**810n * 100000n**733n * 1000n**1000n))
  throw Error("exponential margin");
```
Dividing by the lower count proves the claim. Finally x=(2^k y+1)/3 implies log₂(x/y)=k−log₂3+O(1) uniformly for positive y. This gives the marked height comparison.

A stronger joint form keeps the actual cutoff h≤te and endpoint budget k−1≥fe: the same exponent is (1−f)log₂(100/71)+t log₂λ. The physical telescope gives the separate endpoint cost 1−t log₂(3/2) for a lower length cutoff. Optimizing both can control a named terminal jump and a specified height window simultaneously; no independence of jumps is assumed.

Three connections: [near-fence mixed-degree joins](https://github.com/eliottcassidy2000/each-problem/commit/18ff1ce7cbbf39686767eae3cddbdeb895011cb7) retain a named pivot, rather than just elapsed time; [the two-scale folded ledger](https://github.com/eliottcassidy2000/math/blob/1ffa92a73cef3667e45dc43da5623cb57a9ce754/07-reflections/the-two-scale-arc-s332-s343.md) suggests removing a marked terminal contribution before summing; [moment-tail decomposition](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301) distinguishes cumulative mass from the physical excursion. No ordinary convergence claim.
