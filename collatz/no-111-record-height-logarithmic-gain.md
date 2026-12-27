# A square-root counting gain in the no-111 Collatz record bound

For the shortcut Collatz map suppose a positive orbit never repeats and eventually avoids 111 in its parity word. Beginning after the avoided prefix, let M(N) be the largest of the first N states. Put alpha=log 2/log 3 and choose t>0 so that the law on lengths 1,2,3 proportional to t^j has mean 1/(1−alpha); write Z=t+t²+t³ and h=((1−alpha)log Z−log t)/log 2. Then for sufficiently large N,
```
M(N) ≥ c N^(1/h) (log N)^(1/(2h)).
```
Here h≈0.359194 and 1/h≈2.78401. This strengthens the unadorned power record bound; no uniform high odd density of individual windows is assumed. It is not a descent or convergence claim.

## Conservation of the average

Write S_N for the odd count of the first N updates. Telescoping logarithms gives log x_N = log x_0+S_N log 3−N log 2 plus a nonnegative error at most (1/3) sum_(i<N)1/x_i = O(log N), since the x_i are distinct positive integers. As x_N≥1, S_N≥alpha N−O(log N). For windows of length L beginning at the first N states, their average odd count is at least alpha L−O((L log N+L²)/N); endpoint multiplicities give the L² term. Define L=ceil(log₂ M(N)). Their starts are distinct modulo 2^L, and the length-L parity prefix is bijective on residues: induct one bit at a time, shifting the seed by 2^j to flip exactly the j-th as-yet unused parity bit. The N windows are therefore distinct. It suffices to treat L≤C log N for a sufficiently large fixed C; larger L gives the desired height directly. In that regime the average deficit in odd *count*, not density, is o(1).

## Price the excess rather than a positive fraction of windows

A no-111 word with s ones and z=L−s zeros consists of z blocks 0,10,110 and a terminal string of at most two ones. For a fixed tail length e, its count is
```
Z^z t^(−(L−e)) Pr(J_1+...+J_z=L−e),
Pr(J=j)=t^j/Z, j=1,2,3.
```
Since z≥(L−2)/3 and the three probabilities are positive, the maximal atom of this sum is O(z^−1/2): its characteristic function has modulus bounded by exp(−c dist(theta,2pi Z)^2), and integrate the z-th power. Summing the three tails, the number of exact-s words is at most
```
C 2^(hL) / sqrt(L) · Z^(−(s−alpha L)).
```
For all selected windows, sum the nonnegative score (1+s−alpha L)_+. Their total score is at least N(1−o(1)) by the actual average. Over *all* words the total score is at most C 2^(hL)/sqrt(L), since the geometrically tilted sum over integer s−alpha L≥−1 is bounded uniformly in its fractional offset. Thus N sqrt(L)≤C 2^(hL)≤C' M(N)^h. Distinctness already gives L≥log₂ N, proving the gain.

Context: the [tilted entropy law](https://github.com/eliottcassidy2000/each-problem/commit/656666a151eb4c59827a620ab30147d63586bd5e) provides the same exponent; the gain comes from keeping exact count layers and pricing their positive excess rather than just bounding the number above a fixed-density threshold.
