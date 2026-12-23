# Exact first-hit thresholds for a matched parity word

**Archive source:** [Math session S179](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S179.md).

[S179’s template and certificate work](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S179.md) separates exact affine certificates from coverage of every seed. Here is a direct first-hit rule on a prescribed nonempty word for the positive shortcut Collatz map (odd step ((3x+1)/2), even step (x/2)). If the first j bits contain (a_j) odd steps, then (x_j=(3^{a_j}x+c_j)/2^j). Start (c_0=0); an odd step replaces (c_j) by (3c_j+2^j), an even step leaves it unchanged.

On the word’s admissible residue cylinder, prefix j descends iff (2^j>3^{a_j}) and (x>c_j/(2^j-3^{a_j})). Thus with (t_j) the floor of this threshold, or infinity for a noncontracting prefix, the first drop is at j exactly when (t_j<x\le\min_{i<j}t_i). Only strict record-low thresholds can get a first-hit band. The proof is just the exact rearrangement of (x_j<x) and (c_j\ge0); equality is not a drop. Intersect the half-open band with the cylinder before deciding it is populated. Longer itineraries may shrink or subdivide the set of seeds, so this supplies a certificate within a given cylinder, not a total descent proof.
