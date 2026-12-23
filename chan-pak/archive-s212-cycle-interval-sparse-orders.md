# Complete cycle counts do not fill cycle supports at a fixed order

[S212](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session212/README.md) constructs every nonnegative Hamiltonian-cycle count and gives every value through (2^{N-4}+1) at fixed order N≥5 in its explicit family. The full Hamiltonian-path count remains a different observable. At (k≥2), the thresholds (4+\lceil\log_2(k-1)\rceil) and (4+\lceil\log_2 k\rceil), with the common floor 5, quantify the stated gated and nongated construction guarantees.

These two construction thresholds differ exactly by one when (k=2^j+1) with (j≥1), and agree otherwise: the ceiling changes only when the interval from k−1 to k crosses a power of two at its lower endpoint. Thus the top extra value of the forward family moves the order guarantee at isolated binary boundaries, not throughout one half of the integer domain. This need not be the optimal order in either class. The separate endpoint-count construction also cannot remove the mark to prove total-H coverage.

**Next test:** at the exceptional boundary targets (2^j+1), determine whether another nongated construction reaches the smaller order while preserving the two feedback vertices and sole exit.
