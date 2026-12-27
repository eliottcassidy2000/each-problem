# Intermittent Collatz shell visits recover the sharp counting prefactor

Let an actual shortcut Collatz segment make N distinct visits to [A,A+W], W≥2 and A≥W, listed chronologically with gaps at most g. Choose L=ceil(log₂(W+1)). For a visit at least L+g time units before the last, match it to the first visit at lag at least L. Each matched length j lies in [L,L+g], and all matched words have distinct first L parity bits by the standard dyadic prefix bijection. At most L+g visits have been discarded.

Let gamma=exp(log 2 log(3/2)/log 3). If A+1≥gamma^(L+g), the [two-ended shell receipt](https://github.com/eliottcassidy2000/each-problem/commit/43fa9306945641905c273ecaf00313d85f4b4a2c) puts each matched word's odd count within a uniform constant of alpha j (alpha=log 2/log 3), regardless of intermediate height. Exact binomial layers give O(2^(Hj)/sqrt(j)) words, where H=H₂(alpha), and the [no-111 exact-layer estimate](https://github.com/eliottcassidy2000/each-problem/commit/f2b7bf1bbc77745ce1220af10324f0bd0b947e98) gives the same with H=h≈.359194 when the matched words avoid 111. Summing geometrically over j proves
```
N ≤ L+g + C W^H 2^(Hg) / sqrt(log W).
```
There is no extra multiplicative g or polylogarithmic loss. In particular A≥W alone suffices up to g≤[(log 3/log(3/2))−1]L−O(1), a window of about 1.71 L.

## Sparse lag bank at higher altitude

At fixed L,g a matched lag j has an integer s_j with |s_j log 3−j log 2|≤E, where E=C(W+gamma^(L+g))/(A+1). For two distinct admissible lags j1<j2 of gap d, subtract:
```
|(s_j2−s_j1)log 3−d log 2| ≤ 2E.
```
If E≤1/10, q=s_j2−s_j1 is nonnegative and 3^q≤e^(1/5)2^d. The two positive integers 3^q and 2^d are distinct, so their absolute log difference is at least 1/max(3^q,2^d)≥e^(−1/5)2^(-d). Thus distinct admissible lags are separated by at least log₂(1/E)−O(1), and the interval contains at most 1+g/[log₂(1/E)−O(1)] possibilities whenever the denominator is positive. In particular sufficiently high altitude for a fixed width and g can leave at most one admissible lag, or none. This sparsifies the named matching bank; it does not produce a bounded-gap return sequence and is not a convergence theorem.
