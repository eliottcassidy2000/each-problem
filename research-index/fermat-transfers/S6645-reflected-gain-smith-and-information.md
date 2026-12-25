# S6645: The reflected gain diamond has an exact Smith lattice and nonvanishing mutual information

Source: [chronological archived session](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/reflection_protected_gain_rectangle_20261202/README.md) (base 1943, pinned).

## Transfer

In the archive's pinned rectangle let K=2^m, X,Y independently range over 0..K−1. Remove calibrated offsets to obtain gA=14(X−Y), gB=−12(X+Y). The integral two-by-two map has gcd of entries 2 and determinant magnitude336, so its Smith factors are 2,168. In modular arithmetic mod M the image index is gcd(M,2)*gcd(M,168); each reachable residue has exactly that many input residue preimages. When K>=M every modular input occurs in the physical box, but an arbitrary absolute gain is still subject to the original diamond and width restrictions. The modular index is not a magnitude inverse.

There is a distinct statistical issue even though the two gains have zero mixed *edit* response and, under uniform X,Y, zero covariance. Put D=X−Y and S=X+Y. Their joint law is uniform over K² named pairs, since the map is injective. Each marginal has the same triangular multiplicity multiset, P(D=d)=(K−|d|)/K² for |d|<=K−1, with S shifted symmetrically. In natural logs H(D)=log K−(1/K) sum_{d=−K+1}^{K−1}(1−|d|/K)log(1−|d|/K)=log K+1/2+o(1), by Riemann sum and integral −2∫_0^1 t log t dt=1/2. H(S) is identical. Since joint entropy=2 log K, mutual information tends to 1 nat (1/log 2 bits). Thus protection of the two gains and zero covariance do not imply statistically independent readouts. The residual dependence is the exact diamond support and its parity register. No assertion about all Hamilton targets follows.
