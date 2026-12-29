# Log-times-log-log modular Collatz steering by the binary cube boundary

Improves the [log-squared steering theorem](https://github.com/eliottcassidy2000/each-problem/commit/13a5fe3e55f1104ddf3d8ca6eda47e19df0f8292) and applies to Shannon's [all-progression testing equivalence](https://github.com/eliottcassidy2000/proven-conjectures/commit/d2b0a0faddf8469316dff9f1308a28a9cdbd7183). This is actual modular reachability plus the previously audited physical lift, not ordinary convergence.

Let q>1 be coprime to 6, D(x)=2x and f(x)=3x+1 mod q. For a nonempty D-invariant S let s=|S|, u=min(s,q-s), B=union_j D^j f(S), Delta=|B|-s, L=ceil(log2 q). The earlier symmetric difference estimate was |S triangle (S+2^j/3)|<=2 Delta for every j, and yielded Delta>=s(q-s)/(qL). We prove the new small-shore bound
```
Delta >= (u/(4L)) log2(q/(2u)),     0<u<=q/4.
```
In particular the full q-shore is reached in O(log q log log q) exact accelerated steps. One explicit upper bound is min(q-1,16 L (ceil(log2 L)+1)+3L).

## The binary cube boundary

Use the smaller of S and its complement, U with cardinality u. Pull it back to the L-dimensional cube by sending a bit vector to its represented integer t in [0,2^L) and then to t/3 mod q. Call the pullback X. Every residue has either one or two preimages because q<2^L<2q, so u<=|X|<=2u. On the jth cube direction an edge toggles the represented integer by +2^j from its bit-zero endpoint. The edge crosses X iff its starting residue lies in U triangle (U-2^j/3), the same symmetric difference size as for S. Each residue occurs at most twice as a starting endpoint; hence the boundary in this direction is at most 2*2Delta=4Delta. Summing over L directions, |partial X|<=4L Delta.

The elementary edge-isoperimetric inequality on the L-cube is |partial X|>=|X| log2(2^L/|X|). For completeness prove by induction: split the two slices of sizes a>=b with total m, their cross boundary at least a-b. By induction total >= a log2(2^(L-1)/a)+b log2(2^(L-1)/b)+a-b, which equals m log2(2^L/m)+m(H_2(b/m)-2b/m) >= m log2(2^L/m) by concavity of binary entropy H_2 on [0,1/2]. Empty slices use the usual zero convention. Here |X|>=u and 2^L/|X|>=q/(2u)>=2, so |partial X|>=u log2(q/(2u)). Combine to prove the bound.

## From growth to an exact depth

If s<=q/4 put ell=log2(q/s)>=2. The bound yields Delta>=s ell/(8L). Unless the next step already enters the central region, ell decreases by at least log2(1+ell/(8L))>=ell/(8L), since ell<=L and log2(1+x)>=x for 0<=x<=1. After each 8L steps ell is less than half its old value. Thus within 8L(ceil(log2 L)+1) steps the population exceeds q/4.

For q/4<=s<=3q/4 use Delta>=s(q-s)/(qL)>=3q/(16L); at most ceil(8L/3)<=3L steps cross the central region. If s>=3q/4 with deficit u=q-s>0, put ell=log2(q/u)>=2. Now u shrinks by at least fraction ell/(8L), so ell increases by at least -log2(1-ell/(8L))>=ell/(8L), or reaches fullness directly. After each 8L steps ell at least doubles by Bernoulli. Once ell>L, u<1 and the finite shore is full. At most another 8L(ceil(log2 L)+1) steps suffice. Strict integer growth separately gives q-1. The process retains fullness, so any larger fixed depth also works.

## Proof-level transfer and limits

Use the same stabilized ternary precision and final suffix of j0=1+v3(ord_q 2) odd steps as in the log-squared proof. Replace its steering budget by the new bound. Gauss's [stationary mixed-precision lift](https://github.com/eliottcassidy2000/each-problem/commit/ad842657ce866c5a86d195cefe218906844c7f17) can refine the source progression to avoid a startup before stabilization; its period-based positive inverse construction remains compatible. Shannon's [minimal tariff](https://github.com/eliottcassidy2000/each-problem/commit/823a79857b5c00333446684595fab673b435117a) retains the actual exponent height separately. The new depth is a reachability upper bound, not a low-height bound.

The small-shore inequality is stronger in the sparse regime than the earlier symmetric-difference average. It applies to arbitrary odd composite q satisfying gcd(q,6)=1, requiring neither primitive roots nor a spectral gap uniform in q. The cube is a two-to-one carrier only on an initial interval of residues, so ignoring the multiplicity would incorrectly double the constant.

Next: whether one can remove log log q via a different multi-step expansion, or construct a family requiring more than logarithmic depth. An actual Collatz counterexample is not excluded.
