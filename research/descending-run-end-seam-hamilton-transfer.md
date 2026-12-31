# A single end-to-end sibling seam changes the Hamilton grammar exactly

Extends Hadamard's descending-run tournament grammar and marked square-sum node-to-edge transport. Let P_n be the tournament on 0,...,n-1, all arcs oriented forward in the numerical order except adjacent arcs, which point backward. Let P'_n reverse only 0→n-1 to n-1→0, n>=3.

In P_n every path on a subset is a sequence of descending runs of consecutive integers: all descending steps are by one. Distinct runs have disjoint numerical intervals, and their connecting forward arcs force them to be listed by increasing interval. Two adjacent singleton runs cannot connect when their sites differ by one. For a Hamilton path this is precisely a composition of n with no adjacent ones, giving H(z)=(1-z²)/(1-z-z²-z³) (with H_0=1).

A Hamilton path of P_n that uses 0→n-1 must begin with a run ending at 0 and continue with a run starting at n-1. These two runs cover the full numerical interval, since the run ending at 0 is the first, the run starting at n-1 is the last, and they are adjacent in the path. There are exactly n-1 possible cuts. All are legal for n>=3.

Conversely a new Hamilton path using n-1→0 splits uniquely into two ordered-run paths: one ending at n-1, the other starting at 0. Number the consecutive numerical intervals of their descending runs, colored P (before the reversed edge) or Q (after). The first numerical run is necessarily the singleton 0 of color Q, and the last is the singleton n-1 of color P. The intervening ordered colored composition is arbitrary subject only to no consecutive singleton runs of the same color. Indeed each color's runs form its separate ordered path, and singleton runs separated by a nonempty intervening interval have numerical difference >=2. A long run has no obstruction at either adjoining boundary. This is a bijection since the interval partition and colors reconstruct both paths and their marked connecting edge.

Let F(z) count the middle colored compositions with the initial Q singleton and the final P singleton fixed (those two boundary vertices not counted). Track P,Q,N according as the previous block is a P singleton, Q singleton, or a block of length >=2, including the two color choices in N. With B=z²/(1-z),
    P=z(Q+N)
    Q=1+z(P+N)
    N=2B(P+Q+N)
and F=Q+N to permit the final P. Therefore
    F(z)=(1-z)/(1-z-3z²-3z³-2z⁴).
The exact count is
    H(P'_n)=H(P_n)−(n−1)+[z^(n−2)]F(z).
For n=3,...,11 this gives 1,5,11,29,69,169,411,1021,2569. Independent subset DP agrees at every listed n. The one extra arc increases the exponential rate: the denominator of F has a positive root smaller than the positive root of 1-z-z²-z³, since the former is strictly smaller on (0,1); positive coefficient transfer has this pole. This is a marked single-arc sensitivity theorem, not unrestricted Chan–Pak surjectivity.

The same colored-run description works for an arbitrary extra reversed forward arc i→j: count old paths using that named boundary, then new two-color interval partitions for which the last P block has minimum j and the first Q block has maximum i. It is a finite-state transfer with endpoint marks; for multiple extra arcs more colors and the actual order of exceptional arcs become necessary. This gives a controlled enlargement of the path composition grammar without declaring that arbitrary odd Hamilton counts are attained.
