# The minimum displacement of a Gilbreath reflection reset

The [bounded reflection register](https://github.com/eliottcassidy2000/math/blob/1f2d825a1b034113f7f0054d0f79344796e3f056/research/gilbreath-hole-ledger-bounded-reflection-register.md) keeps all relevant hole bits. Its address folds are F_a(j)=|j−a|. [The midpoint rule](https://github.com/eliottcassidy2000/each-problem/blob/336bf563f5d970a9b706e7f3589521355aa8c2b0/gilbreath/reflection-register-sharp-reset-word.md) gives the least number of folds to reset from [0,A] to two adjacent addresses. A *different* cost is the total displacement Σa, exactly the number of new positions appended to the frozen ledger. Count positive centers only (otherwise arbitrary zero folds create irrelevant repetitions).

On any address interval [L,U] a fold preserves its width if the center lies outside. If a lies inside, the loss in width is min(a−L,U−a)≤a. Thus any reset costs at least A−1 total displacement. Equality holds precisely when every fold in **address order** on the current interval [0,w] has 1≤a≤floor(w/2). Then w decreases by exactly a. Choosing floor(w/2) attains both the minimum number of folds and the minimum displacement. More generally the minimum displacement to width b∈[1,A] is A−b.

Read in actual chronological register order, all cheapest parity resets are exactly the words
```
sum a_i=A−1,       1 <= a_i <= 1 + sum_(j<i) a_j .
```
The last condition says each new center can be absorbed by the already available interval of subset sums of the prefix. It is a literal integer-packing rule, not just a count of partitions. A cheapest reset must begin with 1. For restricted centers of gcd g containing g, the cheapest reset to width g costs g(ceil(A/g)−1), by rounding A−g up to a multiple of g and repeatedly using g. If A is divisible by g and the alphabet does not contain g, that unrounded lower bound cannot be tight: looking at the last fold in address order would force its size to be at most g. This supplements the [gcd survival test](https://github.com/eliottcassidy2000/math/blob/75bfb36a16860bd5443a736f5d890d3e1138a3bf/research/weil-gilbreath-bounded-fold-address-gcd.md).

## Number of cheapest resets

Let f(A) count them. Then f(1)=1 and
```
f(A) = sum_(r=ceil(A/2))^(A−1) f(r).
```
At A=13 this gives 654 cheapest words, irrespective of the number of folds. If F(x)=sum_(A>=1) f(A)x^A, subtraction of consecutive rows gives
```
(1−2x)F(x)=x−x²−x F(x²).
```
Indeed the subtracted term is f(m) at A=2m+1, and the separate A=2 coefficient needs the −x² correction. Since all words are compositions of A−1, f(A)≤2^(A−2) for A≥2. The normalized counts f(A)/2^A converge to c=1/4−F(1/4)/2, with error O(2^(−A/2)): telescope the recurrence, using that composition bound for the remaining odd-index losses. In particular c>0, for f(4)/2^4=1/8 and the subsequent losses sum to at most 1/16. Numerically c≈0.0791710434132. So the exact fraction of ordinary compositions that reset at the shortest displacement tends to about **31.6684%**, not an exponentially small fraction. The arithmetic series error estimate only uses the composition bound, not an independent random-fold approximation.

Direct chronology replay enumerated 5,235 admissible words across A=1,…,15 and agreed with the recurrence. This is a result about designed bounded folds, not the frequency of such words in consecutive primes.
