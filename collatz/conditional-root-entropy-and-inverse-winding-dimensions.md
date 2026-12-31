# A contraction, its inverse fibers and the 7/4 winding

Use raw shortcut time, with one symbol per step. All logarithms are binary unless a base is indicated. These are consequences of the [Plasma L14046 offset estimates](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L14046_power_sums_of_ternary_offsets/_proof.md) (in particular their entropy rates and their last fixed-weight maximum). That source credits [Garcia-Labiad](https://doi.org/10.5281/zenodo.24295035) for the geometric-gap case. The estimates are inputs, not new claims here.

The question is what they say about a **given tree**, not just how many words can land in one congruence class. Compare the [3+1 inverse tree](https://github.com/eliottcassidy2000/each-problem/commit/40b0ce7ad1c8818d868b3675cfe7085c82a990d8), the [visual bounds](https://github.com/eliottcassidy2000/each-problem/commit/1d59cb613c74cfe72e0d576da8d476211e2a8ddf) and the [stationary arithmetic bounds](https://github.com/eliottcassidy2000/each-problem/commit/9556dcb7292c760519861fc8b011de2748d0dc14).

## Three different dimensions

For a 3-adic unit y, branch by D(y)=2y and B(y)=(2y−1)/3 whenever the latter is integral. Use the **live tree** if we also require the result to be a unit. Outside the units only an infinite doubling ray remains. Give two rays distance 2^(−r) for a common prefix of length r, i.e. r is the number of identical initial symbols before the first disagreement. At y=4 this is the actual shortcut tree feeding the positive 1–2 cycle, with or without its terminal hairs. No assertion about other components is needed.

* Every unit root, including 4: the Assouad dimension of either boundary is exactly log₂(4/3) = 0.415037499… . This is also an upper bound for its Hausdorff dimension.
* For every such root, the rays having 7j−4n ≥ 0 infinitely often (j inverse odd symbols in the first n steps) have Hausdorff dimension at most (3/7) log₂(3/2) = 0.250698214… . For the stationary law with odd probability 4/7, almost every root instead has **exactly** h(4/7)−(4/7)log₂3 = 0.079535278… for this subset, where h is binary entropy.
* For the 1/4 stationary law, the **arithmetic** dimension of the root measure is one. Almost every root for that law has **visual Hausdorff** dimension log₂(4/3). Neither almost-everywhere assertion singles out the integer 4.

## 1. Banach contraction and the conditional trits

Write F₀(z)=z/2, F₁(z)=(3z+1)/2 on the 3-adic units. Choose symbol 1 with probability p in (0,1). Coupling the same symbol gives Wasserstein-1 contraction factor at most 1−2p/3 on probabilities on this compact space. The unique stationary law νₚ is that of

    Y = sum_{i≥1} 3^(i−1) 2^(−H_i),

where H_i is the position, starting at 1, of the i-th one in the iid word. Indeed the tail after n symbols is multiplied by 3^j 2^(−n), tending to zero 3-adically almost surely. The first symbol is the **outermost** function. The gaps have distribution p(1−p)^(g−1) for g≥1. This is not the forward distribution of a specified positive integer.

With B_k(y) the ball modulo 3^k, L14046 gives

    sup_y νₚ(B_k(y)) = max(p,1/3)^(k+o(k)).

Moreover its affine block argument gives, uniformly in j and all positive-mass prefixes,

    νₚ(B_{j+k}(y))/νₚ(B_j(y)) ≤ sup_z νₚ(B_k(z)).

Condition first on the first j gaps. Above the j prescribed trits what remains is a translate of a unit multiple of an independent copy of Y. Forgetting the gaps while retaining the trits just mixes the isometries. Thus the supremum of the exponents s for which all such ratios are ≤ C_s 3^(−sk) is exactly min(1,−log₃p); taking j=0 proves sharpness. At p=1/4 this implies dimension one by the ball bound for each s<1. It does not bound the density at the endpoint s=1.

## 2. Zooming inside a fixed root

A prefix w of length n with j ones has image

    F_w(Z₃) = Y_w + 3^j Z₃,    Y_w = sum_{i≤j} 3^(i−1) 2^(−H_i).

Membership means precisely that the inverse steps can be taken: the terminal label is 2^n(y−Y_w)/3^j, and composing forwards from it gives integral intermediate labels. Requiring a unit at the terminal label also forces units all the way back. For j=0 there is just the doubling word. Thus unrestricted counts at fixed j are exactly the L14046 counts, reversing word order to match their convention.

Write x=j/n. Their maximum over roots is bounded by 2^(n(g(x)+o(1))) uniformly in j, where

    g(x) = h(x)−x log₂3       for 0≤x≤1/3,
           (1−x) log₂(3/2)   for 1/3≤x≤1.

For the upper bound alone: a word has probability p^j(1−p)^(n−j) and forces the j low trits. Apply the maximum mass in §1 with p=min(x,1/3) along a convergent sequence of slopes, using the limiting positive slope for p, and the binomial bound at slope zero. Compactness gives uniformity. The maximum is log₂(4/3) at x=1/4. The same bound applies at every subtree; a nonunit vertex has just one continuation. Summing over j costs only n+1. This is exactly the upper covering bound in the definition of Assouad dimension, with any positive slack in the exponent. For the winding limsup restrict to x≥4/7, where g decreases, and sum the costs of the depth-n cylinders over n for any dimension parameter above g(4/7).

For the matching **local** lower bound, a given w is live at a fraction exactly 3^(−j) of unit roots: among the 2·3^j unit residues modulo 3^(j+1), two make the last label a unit. The mean number of live length-n words is therefore (4/3)^n. Some unit residue modulo 3^(n+1) attains at least this mean. From ANY given unit root, sufficiently many doublings can reach precisely this residue, because 2 generates the units modulo every 3-power (use v₃(4^(3^r)−1)=r+1 by the binomial theorem). All these live prefixes extend by doubling. Thus inside an actual cylinder there are at least (4/3)^n distinct cylinders n levels farther down. The waiting time is irrelevant for Assouad dimension and may be exponential in n. That is why this proof is not a Hausdorff lower bound at 4.

## 3. Information left after naming the root

For 1/4≤p≤4/7 put b(p)=h(p)−p log₂3, positive by concavity and the endpoint values. In fact for νₚ-almost every y, both the rays with odd frequency tending to p and the rays with j≥pn infinitely often have Hausdorff dimension exactly b(p).

**Lower bound.** Let W be the iid word, let Q_y be its conditional law given Y=y, and let q_a(y) be the probability of the first symbol a under Q_y. These regular conditional laws exist on the compact metrizable spaces. Given the first symbol, the rest of the word is iid before observing y, and F_a is injective. Hence the conditional law of the rest is Q at the unique inverse label. Iterating (on a single full-measure set, since there are countably many prefixes) gives

    −log Q_Y([W₁…W_n]) = sum_{i=0}^{n−1} (−log q_{W_{i+1}}(Y(shift^i W))).

The summand is integrable, with expectation H(W₁ | Y)≤1. Write H_k=H(Y mod 3^k) in this paragraph only. By conditioning on the two first-symbol choices,

    I(W₁;Y mod 3^k) = p(H_k−H_{k−1}).

Indeed F₀ preserves all k trits and F₁ keeps precisely k−1. The left side increases to I(W₁;Y) by convergence of conditional probabilities. Thus the increments converge to the rate H_k/k, which is log₂3 by L14046 since the geometric gap entropy is h(p)/p. Birkhoff for the iid shift now gives conditional cylinder exponent b(p) almost surely. Disintegration gives this conclusion Q_y-almost surely for νₚ-almost every y. The same is true of frequency convergence and j≥pn infinitely often by the strong law and oscillation of centered iid Bernoulli sums (or the law of the iterated logarithm). All tails have infinitely many ones, so inverse labels remain units. On a positive-mass subset the cylinder bound with any exponent below b(p) holds from a common level onward. This proves both Hausdorff lower bounds.

**Upper bound.** For q>1 close enough to one, the order-q geometric gap entropy still exceeds log₂3. L14046 gives sum_B νₚ(B)^q = 3^(−(q−1)j+o(j)) for trit depth j. The νₚ-mass of roots with νₚ(B_j(y))>3^(−j)2^(εj) is therefore summable in j for every ε>0. For almost every root we can consequently use the sharper local mass 3^(−j)2^o(j). To avoid any typicality assumption on individual words, count heavy **word fibers** too: there are at most binom(n,j)/K residues having at least K words. With K=2^(nδ) binom(n,j) 3^(−j), the mass of those residues among roots satisfying the preceding light-ball bound at j is ≤ 2^(−nδ+εj). Sum over j≥pn/2 and n, taking ε<δ. Borel–Cantelli then gives the simultaneous count bound for all large n. Take rational δ down to zero. For j≥pn the exponent h(x)−x log₂3 is maximal at p, and for frequency convergence use shrinking neighborhoods of p. The depth-n covers prove the two upper bounds. The upper bound for the limsup alone also holds for Haar-almost every unit by the identical counting argument.

At p=1/4, §2 upgrades the typical lower bound to equality for the whole boundary. At p=4/7 the result measures the heptagon winding subset: a raw B adds 3, a D subtracts 4. Modulo seven they are identical; forgetting the whole turn loses the very event being measured. Neither this coding nor the topology of a collapsed finite tree establishes global Collatz descent.

## Finite sanity check

This compares a direct branch recursion to the unit-residue count on all 88,560 triples (n,j,y mod 3^(j+1)) with 1≤n≤9 and unit y. It checks conventions only, not the limiting input.

```python
from collections import Counter
from itertools import product
from math import comb

tested=0
for n in range(1,10):
 for j in range(n+1):
  m=3**(j+1)
  C=Counter()
  for w in product((0,1),repeat=n):
   if sum(w)!=j: continue
   y=0
   for b in reversed(w): y=((1+2*b)*y+b)*pow(2,-1,m)%m
   for d in (1,2): C[(y+d*3**j)%m]+=1
  assert sum(C.values())==2*comb(n,j)
  for z in range(1,m):
   if z%3==0: continue
   A={(z,0):1}
   for r in range(n):
    D=Counter()
    for (a,b),cnt in A.items():
     if b+n-r>j: D[2*a,b]+=cnt
     if b<j and a%9 in (2,8): D[(2*a-1)//3,b+1]+=cnt
    A=D
   assert sum(A.values())==C[z]
   tested+=1
print(tested)
```
