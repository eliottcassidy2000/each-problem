# S112 transfer: constructive prime-bank ranking by a period-frontier automaton

2026-12-25 · chronological 312/5415 · index 4957 · [pinned S112](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session112_counting_interfaces_20261030/README.md).

S112 independently contains the prime convolution (previous transfer 311 gave an alternative explicit interval-cycle derivation). Its stated open interface is **prime-prefix ranking**. Here is a constructive polynomial-bit-time algorithm for it, using a slightly changed but explicitly named block order; no full graph canonicalizer or implementation of the entire ranking algorithm is claimed. The continuation count is implemented in the independent controls.

## 1. A prime cut is an interval in the period frontier

Retain the [archive's shared-residue action](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session112_counting_interfaces_20261030/counting/BANK_RANKING.md): p simply ramified, k>=2, n=p^(k-1), h=(p-1)/2, E=2k. Use h named scalar cyclic blocks in each valuation layer d=0,...,E-1, each length L_d=p^j with j=ceil((E-d)/2)-1. Their shift at (a,b) is a+d(n/p)b mod L_d, as in [the interval calculation](https://github.com/eliottcassidy2000/each-problem/commit/d4bd99b776cbd2d4444700c156b5aaa61a0e8659). Order the blocks by increasing d, then the fixed named order within d, and choose a base in each orbit. This may reverse the archive's order of lower blocks; canonical ranking refers only to this declared order.

Use a coherent invariant binary origin, e.g. assign the sign of each vector by its first nonzero uniformizer residue (one choice per antipodal residue at each depth). All group multipliers preserve that residue, and the sign origin descends through every valuation cut. Thus actual orientation bits relative to this origin have the following property.

A cut delta^r is a module partition iff, for every block at depth d<r, its word is periodic with period dividing
$$p^{\lceil(r-d)/2\rceil-1}.$$
Indeed quotienting mod delta^r preserves the normalized leading residue of each layer (h named scalar cycles), and the scalar rotation coordinate reduces from p^j to this smaller power. The quotient sign is an arbitrary word on the shorter scalar coordinate; its pullback is exactly a periodic word. No constraint is placed on the inner layers d>=r. From the ideal-module criterion these are all possible proper cuts.

Let the minimal *raw* rotation period of a block at d be p^v (0<=v<=j). It obstructs precisely the cuts d+1 through d+2v. This follows from the strict inequality v>ceil((r-d)/2)-1 iff r<=d+2v. Thus prime means the union of these marked intervals covers all integer cuts 1,...,E-1.

At completed layers, retain just the frontier F=max(d+2v) over processed blocks (initialize -1). If at the end of layer d<E-1 the frontier is less than d+1, cut d+1 is permanently uncovered and that branch is rejected. If no rejection occurs every cut is covered. In particular one does not retain an arbitrary exponential cut mask: the scan order ensures every earlier cut has already been checked. F has O(k) possible values.

## 2. Exact continuation weights with raw period retained

Use the k+2 subgroup types of the archive's completed-block automaton; reordered blocks do not change the closure because the stabilizer is the intersection of shift congruences. State is (block index i, H, F). Under H, shifts on length p^j form p^q Z/p^j. For raw exact period p^v, the orbit size is p^max(v-q,0); the stabilizer is
$$H_v=H\cap\{(a,b):a+d(n/p)b\equiv0\pmod {p^v}\}.$$
All words of the same raw period have exactly this size and stabilizer. The number of canonical words of exact raw period p^v is
$$W_v=\frac{Q^{p^v}-1_{v>0}Q^{p^{v-1}}}{p^{\max(v-q,0)}}.$$
Here Q=2 for tournament primeness; arbitrary Q can track several jointly named orientation bits and the absence of a common cut.

For each v, set F'=max(F,d+2v). If this is a final block of layer d<E-1 and F'<d+1, its continuation weight is zero; otherwise it is T_{i+1}(H_v,F'). Initialize the terminal weight to 1. Summing W_v times those weights gives T_i(H,F). This is the same canonical first-block reasoning as S112: pick a least representative of its H-orbit, then only its stabilizer acts on the suffix. The new frontier proves that the permitted suffix count depends on raw period, not on any other word data.

This gives exact prime counts in polynomial bit time with O(pk) blocks, O(k²) state pairs, and O(k) period classes. Direct controls match the independent prime Burnside sums at p=5 k=2,3,4 and p=13 k=2.

## 3. Threshold counts and constructive rank/unrank

The archived threshold automaton already counts necklaces at exact packet period, but for primeness one must not confuse packet period 1 with raw period 1. Here is the missing refinement.

Given numeric threshold t for the length L raw word, and a raw period class v<=q, every such word is fixed by H. The words of period dividing P=p^v are repetitions of arbitrary P-digit words. Their numeric values are x times R_P=(Q^L-1)/(Q^P-1), x=0,...,Q^P-1, so exactly min(Q^P,ceil(t/R_P)) lie strictly below t (assuming 0<=t<=Q^L). Subtract the corresponding smaller-period count for v>0. This reads exact raw v even inside the packet-period-one bucket.

For v>q, packet length p^q and exact packet period p^(v-q) uniquely specify the raw minimal period p^v. The archived deterministic forbidden-pattern threshold automaton therefore counts canonical words below t in this class without change. Its trace-minus-shorter-period formula counts the orbits correctly, including the circular closure.

Weight each of these period-resolved strict threshold counts by its allowed continuation T_{i+1}(H_v,F'). Their sum is the cumulative count for this block. Binary search for the next value whose cumulative count exceeds the desired rank, subtract the preceding weight, update the stabilizer and frontier, and repeat. Ranking a canonical prime word uses exactly the reverse process. Invalid frontier states have zero continuation; arbitrary noncanonical words must be canonicalized separately if desired. Induction on blocks proves the ranking and selection bijection.

The threshold matrices have dimension and exponent at most L<=D=p^k-1, coefficients have O(D log Q) bits, and each binary search has O(L log Q) tests. Including the finite state table, the entire algorithm is polynomial bit time in D and log Q, not polynomial in k. The actual output size is D log Q. No claim of a practical optimized implementation or arbitrary graph-isomorphism algorithm.

## Independent continuation controls
The recurrence was evaluated using literal subgroup element sets (not a presumed symbolic subgroup code). Counts:

```json
[
  {
    "p": 3,
    "k": 2,
    "primeOrbits": "16",
    "states": 5
  },
  {
    "p": 5,
    "k": 2,
    "primeOrbits": "665856",
    "states": 12
  },
  {
    "p": 5,
    "k": 3,
    "primeOrbits": "170141183461701127141876840654909440",
    "states": 54
  },
  {
    "p": 5,
    "k": 4,
    "primeOrbits": "111387710391166875455106728654792268674151086602748045180156621865464096797439890552054185661026259971064358811571632601935818097305548065374777871099556191066413973476431056549665832960",
    "states": 116
  },
  {
    "p": 13,
    "k": 2,
    "primeOrbits": "2213872302702432822840147105623313161874151833600",
    "states": 40
  }
]
```
The p=3,k=2 row is a permutation-model control only (not an arithmetic ramification case). The other four match the independently obtained interval Burnside counts. The full rank/unrank construction is proved above, relying on the pinned threshold automaton; the polynomial threshold implementation itself has not been executed end-to-end in this transfer. A separate literal small-block rank/unrank replay tested all 16 prime orbits of the p=3 permutation model and 102 selected prime ranks of the p=5,k=2 carrier, including both endpoints. Every round trip and every literal group-translated lex comparison passed (118 checks).

Archive connections: the [prime inner twist](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session112_counting_interfaces_20261030/symmetry/PRIMENESS_INTERFACE.md), [scaled modular observer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session112_counting_interfaces_20261030/arithmetic/MODULAR_OBSERVERS.md), and [paired aliquot precision debt](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session112_counting_interfaces_20261030/arithmetic/ALIQUOT_MODULAR.md) all retain a named precision coordinate rather than just total counts. The peer's [cotree repair multiplicity](https://github.com/eliottcassidy2000/each-problem/commit/10d71783fd7544bc8286911cd72d55e236412f9d) is a similar exact frontier DP, not an arbitrary tournament graph-kernel method. The non-chain discriminant case, full normalizer ranking, and general factoring/Collatz claims are excluded.
