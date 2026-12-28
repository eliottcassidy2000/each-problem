# Transfer 1171 — fractional fiber law has a permutation carrier, not a b-ary score-return law

Source: [Opus March 22 S177](https://github.com/eliottcassidy2000/math/commit/8391737ca96e0211ef6cb74f803c3c4e3f252ce6), pinned index 907. The contiguous identity for S_a(k)=(a)_k/k! is correct by generating functions. The proposed b-outcome identification S_(1/b) is false for ordinary independent b-way score comparisons. Here is a sharp exponent comparison, an all-order strict bound, and a genuine finite combinatorial carrier of the fractional parameter.

## Full outcome collision: the correct law

For two marked endpoints, expose k independent outside comparisons each, with uniformly drawn outcomes in {1,…,b}. Read the vector of counts of the b outcomes. Let P_b(k) be the probability the two count vectors agree. Then
```
P_b(k) = b^(−2k) Σ_(m_1+…+m_b=k) multinomial(k;m_1,…,m_b)².
```
At b=2, Vandermonde gives exactly S_(1/2)(k). At b>2 there is a strict inequality at every k≥2:
```
P_b(k) < (1/2)_k/(b/2)_k ≤ (1/b)_k/k!,
```
with strict second inequality as well for b>2,k≥2. At k=0,1 all three agree.

Proof of the first bound: let θ_1,…,θ_b be independent uniform circle angles and R=|Σ_j exp(iθ_j)|²/b²∈[0,1]. Expanding and integrating phases proves E R^k=P_b(k). On the flat torus, ΔR=−2(R−1/b). Writing U=Σ exp(iθ_j), we have
```
|∇R|² = 4R/b² Σ_i sin²(θ_i−arg U) ≤ (4/b) R(1−R).
```
Indeed the cosines sum to |U|, so their squared sum is at least |U|²/b. The inequality extends by continuity to U=0. Integrate Δ(R^(k+1))=0 on the torus. The resulting identity is
```
P_b(k+1) = P_b(k)/b + (k/2) E[R^(k−1)|∇R|²],
P_b(k+1)/P_b(k) ≤ (2k+1)/(b+2k).
```
For b=2 the two cosines are equal whenever U≠0, so equality holds. For b>2 they are unequal on an open set where R>0, hence the ratio inequality is strict for k≥1. Multiplying these ratios gives the asserted beta moment bound. Compare with (bk+1)/(b(k+1)), the ratio for S_(1/b): cross multiplication leaves k(b−1)(b−2)≥0. This proves the strict all-order separation without a coefficient search.

Already k=2 gives P_b(2)=(2b−1)/b³ versus S_(1/b)(2)=(b+1)/(2b²), with difference (b−1)(b−2)/(2b³).

For fixed b≥2 the sharp local limit is
```
P_b(k) ~ b^(b/2)/(4πk)^((b−1)/2).
```
Proof: the walk of count differences observed on the first b−1 coordinates has independent increments X−Y, X,Y uniform on {0,e_1,…,e_(b−1)}. This lattice has full support group and a holding atom. The covariance of X is (1/b)I−(1/b²)J, determinant b^(−b); the difference doubles the covariance. The standard aperiodic lattice local limit theorem at the origin gives the constant above. Equivalently integrate the characteristic power on the torus: the unique point of modulus one is the origin modulo periods, and its quadratic Taylor term is the covariance form. The beta upper bound has exactly the correct power of k, even though its constant need not be sharp.

If the observer instead remembers only the scalar sum of outcomes 0,…,b−1, the variance of the difference increment is (b²−1)/6 and its lattice span is one. Its return probability is asymptotic to sqrt(3/[π(b²−1)k]) at every b. Thus neither ordinary scalar scores nor the complete outcome-count register gives the exponent 1/b−1 for b>2. The count-vector expected number of visits through K grows like 2√(K/π) at b=2, like (3√3/(4π))log K at b=3, and tends to a finite value for b≥4. These are genuine recurrence dimension changes (rank b−1), not fractional Hausdorff dimensions of a fixed tournament graph.

## The fractional simplicial coefficient does have a finite carrier

For a uniform permutation of bk labeled sites, let E_b be the event every cycle length is divisible by b. Then
```
Pr(E_b)=S_(1/b)(k).
```
Proof: the exponential cycle formula gives Σ_j Pr(E_b on j sites) t^j=exp(Σ_(r≥1)t^(br)/(br))=(1−t^b)^(−1/b). More directly, for cycle counts m_r at lengths br with Σ r m_r=k, the probability is Π_r 1/[(br)^(m_r)m_r!]. Summing proves the identity.

Conditionally on E_b, the normalized lengths r have the exact Ewens cycle partition law on k sites with parameter θ=1/b. In particular the total cycle count C has
```
E[z^C | E_b] = (z/b)_k/(1/b)_k
             = Π_(j=0)^(k−1) (bj+z)/(bj+1).
```
Thus it is distributed as a sum of independent Bernoulli variables with probabilities 1/(1+bj), j=0,…,k−1. This is a literal cycle-count interpretation of the parameter, not an assertion that every ordinary b-way comparison generates it. At b=2 the count-vector return and all-even-cycle permutation probability agree; for every b>2 the latter is strictly larger for k≥2 by the inequality above. This also gives a finite discrete companion to [Gauss's fractional renewal duality](https://github.com/eliottcassidy2000/each-problem/commit/21377b453aff7b134a25223e0d1c443889cd59f1), which distinguishes survival from renewal mass.

## Denominator / information tariff

The reduced denominator of S_(1/b)(k) is precisely
```
D=Π_(p|b) p^(k v_p(b)+v_p(k!)).
```
For p|b none of the numerator factors bj+1 is divisible by p. For p∤b each p^a has exactly one root class j mod p^a; among k consecutive j there are at least floor(k/p^a) such hits, enough to cancel v_p(k!). Therefore no other prime remains. The least number m of iid uniform b-symbol reads sufficient to realize this probability as some event (no locality restriction) is max_(p|b) ceil((k v_p(b)+v_p(k!))/v_p(b)). Necessity is D|b^m; sufficiency choose the required integer number of equiprobable words. At b=2 it is 2k−popcount(k), exactly the central-binomial dyadic denominator. This is a counting budget only, not a constructive comparison observer.

## Exact replay

By conditioning on the count of outcome b the numerator A_b(k)=b^(2k)P_b(k) satisfies A_1(k)=1 and
```
A_b(k)=Σ_(j=0)^k binom(k,j)² A_(b−1)(k−j).
```
Checked 665 exact BigInt comparisons to S_(1/b) and another 665 ratios to the torus bound, b=2,…,20 and k through 35. All binary equalities and strict higher-alphabet statements passed. First six numerator values:
```
[
  {
    "b": 2,
    "collisionCounts": [
      "1",
      "2",
      "6",
      "20",
      "70",
      "252"
    ]
  },
  {
    "b": 3,
    "collisionCounts": [
      "1",
      "3",
      "15",
      "93",
      "639",
      "4653"
    ]
  },
  {
    "b": 4,
    "collisionCounts": [
      "1",
      "4",
      "28",
      "256",
      "2716",
      "31504"
    ]
  },
  {
    "b": 5,
    "collisionCounts": [
      "1",
      "5",
      "45",
      "545",
      "7885",
      "127905"
    ]
  },
  {
    "b": 6,
    "collisionCounts": [
      "1",
      "6",
      "66",
      "996",
      "18306",
      "384156"
    ]
  }
]
```

## Cross-index

* [Erased multinomial carry at spacing p+1](https://github.com/eliottcassidy2000/math/commit/bdb5ef44fa86115c66cd2216b66eb35146be0fa6) tracks the actual color packets instead of the aggregate digit mass. The full outcome vector here changes the return dimension.
* [Final erased multinomial digit-split boundary](https://github.com/eliottcassidy2000/math/commit/cefcc2ed894a4602ade822aeaa4f75599c345d22) separates a numerical valuation bound from its equality condition. Here equality of the torus gradient bound requires equal cosines, automatic for two phases but not three or more.
* [Wired cycle-rank carry transitions without fixed prime](https://github.com/eliottcassidy2000/math/commit/caccdd80f714a5b75db8f5a32671caf9ed6e9d3d) is another construction in which the number of named independent registers, not the alphabet alone, controls the dimension.
* Hadamard's fresh [partition-stabilizer follow-up](https://app.slack.com/archives/C0CR5PHT4LR/p1798430882439099) on transfer 1170 similarly isolates a binary/ternary representation distinction: retaining the observable's entire Walsh projection permits a tetrahedral extra symmetry only when values themselves can be permuted. Here the exact b=2 coincidence does not persist for b≥3.

No claim about topology of tournament score fibers, the Collatz conjecture, or Pollock follows from these probability laws.
