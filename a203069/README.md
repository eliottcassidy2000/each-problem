# A203069: odd-composite greedy permutation

[Original rule](https://oeis.org/A203069). At each step take the least unused positive integer making an odd composite sum with the previous entry. The supplied context reports sharp displacement and step maxima 8 and 11. The [analytic proof](https://github.com/eliottcassidy2000/math/commit/71bab4f14282e13f96e37b68770b8a67b18dfa0d) gives absolute bounded displacement by a prime-sum rectangle and a square-root bootstrap, and gives an expansion of fixed-window statistics into bounded-gap prime tuple counts. It does not derive those sharp maxima or assume a prime-tuple asymptotic.

[Translation card](https://github.com/eliottcassidy2000/translations/blob/main/a203069/prime-rectangles-analytic-displacement-and-clusters.md). Next test: which signed windows distinguish different prime-cluster shapes?
