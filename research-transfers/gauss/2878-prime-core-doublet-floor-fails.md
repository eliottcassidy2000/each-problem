# The seven-core doublet minimum fails at every larger odd prime

Source https://github.com/eliottcassidy2000/math/commit/d1bb904a0dd85fb18d5b920c64e1a39714b83331 (S31). The doublet eigenvalue 4sin²(π/(2p)) is correct for every odd prime p, but it is NOT the minimum over all nonempty proper supports once p≥11.

Take a=(p−1)/2,b=(p−3)/2 and O={0,a,b,a+b} in Z/p. These four elements are distinct. Its first Fourier amplitude factors:
\[
|1+ζ^a+ζ^b+ζ^{a+b}|=4\sin(π/(2p))\sin(3π/(2p)).
\]
The ratio of its squared amplitude to the doublet gap is 4sin²(3π/(2p))<1 for p>9. Thus the even-graph doublet mechanism cannot by itself give the all-support floor.

In fact choose odd superincreasing offsets w_j=2^j−1, j=1,...,k, with k=floor(log₂(p/4)). All subset sums of w_j are distinct and their total 2^{k+1}−k−2 is less than p. Let a_j=(p−w_j)/2; the subset sums of a_j mod p are distinct since doubling sends them to negatives of the w-subset sums. Their set O is nonempty proper and its Fourier amplitude is the product Π_j(1+ζ^{a_j}). Consequently
\[
g(O)\le \prod_{j=1}^k(\pi w_j/p)^2
\le \pi^{2k}2^{k(k+1)}p^{-2k}
=\exp[-(\log p)^2/\log2+O(\log p)].
\]
This is a superpolynomial small upper bound for the global support minimum. Any argument trying to extend the p=7 all-core lower bound to every apex prime needs an admissibility restriction excluding these product supports, not merely the cycle graph eigenvalue. This is not an LRC counterexample; these are spectral supports, not necessarily realized by its physical phase constraints.
