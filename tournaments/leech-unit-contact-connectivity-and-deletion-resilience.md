# The Leech unit-contact graph has exactly 196560 minimum vertex cuts

Let G be the graph on the 196560 normalized minimal Leech vectors, with unit-distance edges. Its vertex connectivity is 4600 and each minimum separator is the full neighborhood of a single vertex. In particular, deleting any 3749 vertices leaves a Hamilton-connected graph, and deleting any 3750 leaves a Hamiltonian graph. These deletion guarantees are sufficient, not claimed sharp. This strengthens [Hadamard's unit-spine existence proof](https://github.com/eliottcassidy2000/math/commit/25ebe2c093633ca2e76caa6eed81ea8d322c9ccd).

## Matrix input and exact minimum cuts

In the [published association scheme](https://arxiv.org/pdf/1401.1745#page=25), write A_i for the seven relations in the listed column order, including A_0=I. Squaring the second column of the P-matrix is exactly the following linear combination of its seven columns, as verified row by row:
```
A_1^2 = 4600 I + 891 A_1 + 275 A_2 + 44 A_3 + A_5 .
```
In particular distinct vertices have at most 891 common neighbors. The same column gives degree k=4600, second largest eigenvalue 2300, and least eigenvalue -20. Its unique top entry implies connectivity.

Suppose S is a separator with s<=4600, and select a smallest component U of G-S. Write a=|U| and N=196560. The centered indicator of U gives
```
e(U,S) >= 2300 a (1-a/N) >= 1150 a.
```
Since e(U,S)<=4600s, we have a<=18400. If 2<=a<100, two vertices of U have at least 2*4600-891 neighbors in union, all in U or S. Therefore s>=8309-a>4600, impossible.

If a>=100, let d_v=|N(v) intersect U|. Counting ordered pairs with a common neighbor yields
```
sum_{v in S} d_v^2 <= sum_{v in V(G)} d_v^2 <= 4600a + 891a(a-1).
```
Apply Cauchy-Schwarz on S and the unrounded first spectral bound:
```
s >= 2300^2 (1-a/N)^2 / (891 + 3709/a)
  >= 2300^2 (1-18400/196560)^2 / (891 + 3709/100)
  > 4600.
```
The final lower bound is greater than 4682. Thus a=1, and the separator must be exactly the neighborhood of that singleton. Conversely every neighborhood is a separator. No two neighborhoods are equal, by the common-neighbor cap, so there are exactly N such cuts. The same argument rules out a second disconnected component of size 2 through (N-s)/2, and two isolated vertices would have equal neighborhoods. Each minimum cut therefore leaves exactly two components, one a singleton.

## Deletion resilience and endpoint marks

The centered independent-set indicator and least eigenvalue give independent sets of size at most floor(196560*20/(4600+20))=850. After deleting an arbitrary set of t vertices, independence cannot increase and connectivity is at least 4600-t. [Chvátal–Erdős, Theorems 1 and 3](https://www.renyi.hu/~p_erdos/1972-02.pdf) give the stated cycle and endpoint-prescribed path guarantees. In particular, after any at most 3749 prescribed site deletions one can still start and end a unit spine at any two distinct survivors. Prepending the origin produces a source in the associated threshold tournament. This guarantee permits reordering the survivors and says nothing about surviving as a subsequence of one fixed original spine.
