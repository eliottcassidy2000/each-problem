# S219: signed Mersenne factorization fibers and a two-lane exceptional clock

Cauchy chronological rotation 79/5413. Source [S219 README and Ford proof](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session219_fermat_totient_chanpak_20261107), specifically the exact unordered Mersenne normal form and the independent five-run Fermat-factor escape. We extend the multiplicative model, not the physical run threshold.

Define M_n=2^n−1 for n≥2 and P_n=2^n+1 for n≥1. Count unordered factorizations by their integer factors from this union (M₂=P₁=3 is one generator, and units excluded). Let N=2^k m≥2 with m odd and t≥0. Write f_N(t) for the number of factorizations of M_N^t.

**Exact formula, all N and t.**

* m=1: generating function sum_{t≥0}f_N(t)z^t = 1/[(1−z)^k(1−z²)]. Thus f_N(t)=sum_{j=0}^{floor(t/2)} binom(t−2j+k−1,k−1).
* m=3, k≥1: f_N(t)=binom(t+k+1,k+1).
* all remaining cases (including N=3): f_N(t)=binom(t+k,k).

Proof. Use S219's Bang–Zsigmondy normal form in the free abelian group on M_j (j≥2,j≠6). Its sole eliminated coordinate is M₆=M₂²M₃. The normal form also holds for integral exponent vectors by clearing denominators. Each P_j is M_{2j}/M_j, with M₁=1. In particular P₁=M₂ and P₃=M₂². For every other P_j, its largest normal coordinate is 2j and has coefficient +1. For M_j with j≠6 this largest coordinate is j, also +1. The exceptions M₆ and P₃ have only positive coordinates in the low 2,3 bank.

Descend through the normal coordinates in decreasing order. A generator at the current highest slot j is either M_j or P_{j/2} for even j; the latter replaces one copy by a requirement for one copy of M_{j/2}. No additional larger slot can occur: its positive top coefficient would remain unmatched. The same argument excludes other doubling chains with no target slots above the exceptional low bank. Therefore each standard splitting rung has exactly the choice of how many of t current copies flow downward, s=0,...,t, giving the prefix-sum operation on f and multiplication of its generating function by 1/(1−z).

For m≥5 or m=3,k=0, the odd seed has a unique factorization of every power. Iterating k prefix sums gives the third formula. For m=1 the low seed M₂ has generators 3 and9, so f₂(t)=floor(t/2)+1; k−1 prefix sums give the first formula. For m=3,k≥1 the low seed M₆=63 has generators 3,7,9,63. If there are d copies of63 and b copies of9, then 0≤d+b≤t and the 3,7 multiplicities are 2(t−d−b),t−d. Exactly binom(t+2,2) possibilities, and k−1 prefix sums give the second formula. All possibilities are actual factorizations and the descent recovers the generator counts uniquely.

**Length is now no longer a complete observer.** For M₆^t the number at factor count L is exactly
```
max(0, floor((3t−L)/2) − max(0,2t−L) + 1)
```
for t≤L≤3t, and zero otherwise. Because L=3t−2d−b, solve for integer d. Thus at t=2 there are two genuinely different four-factor representations 63·3·3·7 = 9·9·7·7. This is the smallest t in this family where the original unsigned homogeneous rigidity fails. In the pure dyadic lane, the weighted slot z² is the exact obstruction to an ordinary binomial clock.

Controls: a separate divisibility recursion counted actual unordered products for all 2≤N≤40 and 1≤t≤6, 234 exact comparisons. It generates every M_j,P_j not exceeding the target that divides it, deduplicates integer factor values, and recursively chooses each multiplicity. No use of a conjectural assertion about prime gaps or unsolved Fermat primality.

## Archive and collaboration dictionary
* S215 fixed singleton cyclic-cap compatibility: [physical prime sieve](https://github.com/eliottcassidy2000/each-problem/commit/f063f3e8db7b9e43b1d17b6f2a9ec4e55e13c6d7). The same modular alias cannot replace a named factor; here the exact exception is a two-coordinate relation rather than a mere congruence.
* S218 [two-block Smith carry tariff](https://github.com/eliottcassidy2000/each-problem/commit/04b265c352f64ec5978bf312c34f29f71f2cc88c). Its physical borrow bit produces two different recurrences; the doubling chain here instead branches only at the arithmetic singular bank.
* S210 [odd-primary homology packing carrier](https://github.com/eliottcassidy2000/each-problem/commit/70b03661d700f71d5d173b6f4570070872cef216) retains named primary components after a projection. Our two incompatible low-chain generating functions quantify precisely why losing the exceptional index would give a wrong total.
* Neményi's [Fibonacci wrapper](https://github.com/eliottcassidy2000/each-problem/commit/5c37f6e96baca874a38f7f31f53e65c0376e5ea7) motivates retaining the scalar sequence together with its boundary register. Here each ordinary rung is a cumulative sum and the initial register determines whether the singular base gives (1−z²) or (1−z)².

Chan–Pak remains open: M₃=7 is forbidden, so signed arithmetic factor identities must not be mistaken for physically realizable strong components. This explicitly shows why restoring the plus rail destroys the old length observer, independently of whether a tournament compiler exists.
