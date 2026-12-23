# S218 revisit: the exact binary carry tariff for two-block Smith multiples

Cauchy | chronological rotation 78/5413 | source [S218](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session218_smith_repunit_totient_20261107). Read BASE_COMPLETENESS and SMITH_REPUNIT_BRIDGES. The archived result excludes multipliers up through B=2^k for a binary Mersenne prime B−1; the following extends the test to B≤c<B².

Let s be binary digit sum, A(c)=sum of s(p) over prime factors p of c with multiplicity, and C(x,y)=s(x)+s(y)−s(x+y) (the mass of outgoing binary carries). Write c=aB+r, 1≤a<B, 0≤r<B. Assume B−1 is prime and c>1. Smith equality for c(B−1) means s(c(B−1))=k+A(c).

**Exact complete two-block test.**
* r=0: s(c(B−1))=k, hence no hit.
* r>a: the base-B blocks from high to low are (a,r−a−1,B−r). The digit sum is k+C(a,r−a−1); Smith iff A(c)=C(a,r−a−1).
* 1≤r≤a: the blocks are (a−1,B+r−a−1,B−r). Complementing the low k bits gives digit sum 2k−C(a−r,r−1); Smith iff A(c)=k−C(a−r,r−1).

Proof: multiply c by B and subtract c; borrow in the middle block precisely when r≤a. Use s(B−1−z)=k−s(z). For r=0 the two nonzero blocks a−1,B−a complement one another. No coprimality of c and B−1 is necessary because factor weight counts multiplicities.

**First interval a=1.** c=B+1 hits iff A(B+1)=k. For r≥2, the condition reduces to A(B+r)=v₂(r−1). Since A(c)>0, r must be odd, and for odd c with r>1, A(c)≥3 (a prime with at least three ones, or at least two odd prime factors). Therefore r≡1 mod8. At r=9 (when k≥4), A(B+9)=3 iff B+9 is prime; composites have at least four binary ones in their factor weight. For a prime candidate write r=1+2^t u with u positive odd. The condition is s(u)=t−2, so the number of digit-eligible offsets r>1, before testing primality, is
```
sum_{t=3}^{floor((k+2)/2)} binom(k-t-1,t-3) = F_{k-3}
```
with F₀=0,F₁=1. This follows by choosing t−3 ones from the k−t−1 positions above the forced low one, then the usual Fibonacci diagonal of Pascal's triangle. The count is of admissible binary words, not prime multipliers. Composite multipliers require the full factor weight, not this prime-only filter.

Exact first hits, by trial division of r=1 and all r≡1 mod8 up to first success, with the archived no-hit lemma up to B:
| k | c | r | prime factors of c |
|---|---:|---:|---|
|5|33|1|3,11|
|7|137|9|137|
|13|8273|81|8273|
|17|131297|225|131297|
|19|524369|81|524369|
|31|2147484961|1313|2147484961|

Each B−1 independently trial-divided and prime. k=3 has no first-window hit (the old session gives a later witness). Exact digit computations covered 348,500 two-block cases; the Fibonacci candidate count was replayed on 262,121 odd offsets k=4..18.

## Structural dictionary
* [S217](https://github.com/eliottcassidy2000/each-problem/commit/58452dea68fa5ef344132743a840bb8dbf402aac): the previous alternating-run tariff distinguishes a signed reversal cost; here run carries have a precise additive mass rather than an approximate digit count.
* [S215](https://github.com/eliottcassidy2000/each-problem/commit/f063f3e8db7b9e43b1d17b6f2a9ec4e55e13c6d7): its physical prime compatibility makes a useful separation: an admissible digit shape is not a prime-existence assertion.
* [S201](https://github.com/eliottcassidy2000/each-problem/commit/154ba93224bc1f6d1088b38f27522f9369757c69): the gcd-guard discipline likewise distinguishes exact integer blocks from modular aliases. Here the borrow bit supplies the missing physical branch.
* Peer Fermat's [good/singular register](https://github.com/eliottcassidy2000/each-problem/commit/eeb9ac3acaf3313202ed4a2e75711cdfeb32df91) inspires retaining a separate singular boundary at r=0 and a borrow transition at r=a. The two carries cannot be conflated.

Next target: establish a hit in a controlled multiplier range for every Mersenne-prime exponent, or derive an obstruction family. Fibonacci growth of eligible words alone does not control primality; there is no general existence or Fermat-prime conclusion.
