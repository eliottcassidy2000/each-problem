# Physical carry inputs: optimal error bank and joint first-row erasure repair

Extends [Euler's physical kernel](https://app.slack.com/archives/C0CR5PHT4LR/p1798515351791879), not the polynomial-input Smith kernel. Fix the first and last bit of a word of length N=2^a, a>=2. A read of a named coefficient of the q-truncated first row is a binary singleton or pair XOR; a triangle query returns the difference mod 3 of the two input bits after subtracting the known spine arc.

## Trusted first row
For h>=2, Euler's kernel consists of d=max(0,floor(N/2^(h+1))-1) independently free singleton bits; the other bits are determined. If d=0 no extra query. Otherwise the exact minimum number of distinct additional pair queries for answer distance k is
```
d                        k=1
ceil(k(d+1)/2)           2<=k<=d
kd-binom(d,2)            d<k<=N-1.
```
Beyond N-1 impossible: one unknown bit can affect at most N-1 named pair queries. Contract all known vertices to an anchor; internal hidden edges have capacity one and anchor edges capacity N-d. Every nonempty subset of hidden vertices must have at least k crossing edges. This is necessary and sufficient by Euler's cut witness: flip a subset from an all-equal assignment of its hidden bits, possible independently of the trusted row. Known bits can differ but every query crossing the changed set still changes. For k<=d use a Harary graph on d+1 supervertices. For k>d each hidden vertex degree >=k, and internal hidden edges can save at most binom(d,2) in their degree sum. Equality is realized by the hidden clique and k-d+1 distinct contacts per hidden vertex to known vertices. A subset of size s has cut s(k+1-s)>=k for 1<=s<=d<=k. At h=1 there are d=N/2-1 independent directions (some paired), and exactly the same Harary bound is attainable for k<=d by choosing one representative per free direction and a known endpoint. Even if paired coordinates have opposite signs the representative bank still obeys the cut criterion; a worst-case homogeneous paired input gives the matching lower bound for banks independent of the first-row values. No high-k optimum for h=1 asserted.

## Joint errors in the first row: exact one-erasure repair
Now individual named coefficient reports in the first row are allowed to suffer one erasure, as are added triangle queries. A polynomial row is not erased as one packet. At h>=2 make a multigraph on interior input sites plus one anchor (the known first/last bits). Each visible singleton coefficient forms an anchor edge, each pair XOR a graph edge, duplicates kept. Constant reports ignored. Difference mod 3 on extra queries changes on every cut crossing, while XOR changes exactly on crossing edges. Every pair of input words differs on a subset of interior sites; answer distance is at least its cut and equals the cut for a pair flipping that subset in a common direction. Thus the combined observer has distance >=2 iff no nonempty interior cut has size <2.

For each four-site block the inputs 4j+1,4j+2 share the coefficient at row 4j+3 and 4j+1 has an anchor edge at row 4j+2. The second input has another anchor edge iff row 4j+4 is in range and its carry exponent v2(4j+4)-1<h. Nonzero addresses 4j have two anchor edges. Odd addresses 4j+3 (not the last) have two, one, or zero anchor edges according as v2(4j+4)<h, =h, or >h. These follow from the carry exponents for adding 1 or 2: v2(i+1) and v2(floor(i/2)+1). The first and last inputs are fixed.

Let L count degree-one vertices and Z isolated interior vertices. Each degree-one vertex is the leaf of a distinct anchored branch (singleton or two-edge path). Other edges are already cycle-protected (parallel anchors or anchored triangles). If h<a, put Q=N/2^(h+1); L=2Q and Z=Q-1. If h>=a, L=1,Z=0 because the second-to-last address lacks its overflow edge.

Degree deficits require at least Z+ceil(L/2) extra reads. At h<a pair the L leaves arbitrarily, join each pair by a path through distinct isolated vertices, assigning all Z isolates along those paths. Exactly Z+L/2 distinct new reads close all bridges and connect all isolates on cycles. At h>=a add one query from the sole leaf to a known endpoint. Hence the exact repair cost for one erasure anywhere in the combined physical coefficient/triangle bank is
```
N/2^h-1    (2<=h<a)
1          (h>=a).
```
This differs from the trusted-row zero-error dimension, even beyond the precision where that dimension vanishes. This is a graph/carry theorem, not a Gilbreath proof.
