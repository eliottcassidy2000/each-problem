# Plasma automatic comparisons: finite horizon creates arbitrarily high short cycles

25 Dec 2026. Source: [automatic_relations.tex L1980–end, pinned 356812b](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p06_certificates/automatic_relations.tex#L2010-L2194). Actual new contiguous reading L2051–EOF: proof of the run-pair cycle theorem, long zero string construction, equal-prefix-state transfer, pumping the padding, admissible domains, and corollary for transitive relations. The new result quantifies how much *bounded* orbit information is sufficient to rule out an automatic acyclic comparison. It does not prove Collatz.

## Finite horizon theorem
Use exactly the source's shortcut T, run map T-hat, U3 and admissible domain D, synchronous low-digit-first binary numeral encodings, and complete deterministic N-state comparison automaton. Suppose the relation R contains every actual run pair of length at most H, with H≥1. No transitivity is assumed. Put
b=min(N−1, floor((H−1)/2)).
Then for every y in D, there is a simple directed R-cycle in the halted basin of y, above y, of length at most
    2 + ceil(2(N−1−b)/H).
In particular H=1 recovers the source bound 2N, H=2 gives N+1, H=3 gives 2+ceil(2(N−2)/3) for N≥2, and **H≥2N−1 already forces a two-cycle**, without assuming R contains arbitrarily long actual run pairs. In the last case the two vertices can be actual consecutive run sites, reversing an actual edge. No finite set of exceptions can remove all cycles, even within the halted basin of a fixed target.

## Proof
Use the source chain y_0<...<y_N of odd admissible sites above or equal to y, with
    T-hat(y_(a+1))=2^(j_a)y_a,   j_a≥ell_2(y_(a+1))+N.
For clarity, this source construction uses primitive-root congruence 2^j z≡−1 mod3^(k+1) followed by x=2^k(2^j z+1)/3^k−1; taking k sufficiently large gives the required long zero padding. All the displayed sites have halted paths to y. The low-digit prefix-state pigeonhole in the source gives i<r with the same state after the words [0^ell(z)/z] for z=y_i and y_r. Therefore for every s≥0 and u in D, acceptance of R(2^(ell(y_i)+s)u,y_i) is equivalent to acceptance of R(2^(ell(y_r)+s)u,y_r).

Set d=r−i, j=min(d−1,floor((H−1)/2)), k=i+j. The actual run pair from any 2^c y_k to y_i, c≥1, has length exactly 2j+1≤H. The actual run step y_(k+1)→2^(j_k)y_k is accepted, and its padding interval has length at least N. Pump the repeated padded-zero state as in the source, producing acceptance of
    y_(k+1) R 2^J y_k,  J≥ell(y_r)
for a pump multiple J≥j_k. Take u=y_k, s=J−ell(y_r). The left side of the prefix-state transfer is now an actual run pair of length 2j+1 and hence accepted. The right side produces 2^J y_k R y_r. The actual downward run path from y_r to y_(k+1) takes 2(d−1−j) steps. Subdivide that path into chunks of length at most H; each is accepted. This closes a cycle of length at most 2+ceil(2(d−1−j)/H). Distinct odd parts y_k,...,y_r and the strict chain show that its physical vertices are distinct (the pumped vertex has odd part y_k, absent elsewhere on the closed route). The bound follows by d≤N.

Every vertex has halted path to y, since the pumped even vertex is just another doubling of y_k. All exceed y. To find the next cycle above any previous finite set, start at a sufficiently large power-of-two multiple of y (admissibility keeps it in D); its halted path to y remains valid. Iterate. If H≥2N−1, use k=r−1 and choose J=j_(r−1) directly; no pumping is needed because j_(r−1)≥ell(y_r). The first comparison is the actual run step, and the second reverses it. This proves the infinite disjoint-cycle assertion and the stronger actual-edge reversal at the highest horizon.

The quantitative comparison cycle bound is monotone in H; above the 2N−1 threshold it is exactly 2. The lower bound 2 here is on this construction, not a universal optimality assertion over all automata (some have self-comparisons). The relation may accept pairs outside actual orbits; that is precisely why it cannot serve as a strict well-founded ranking. A finite state machine with a larger alphabet, different encodings, auxiliary certificate, or nonlinear arithmetic potential is not ruled out by this proof.

## Connections
The archived [shared-endpoint piece distinction](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) is literal here: the original named odd parts are retained while the left and right endpoints are swapped by an accepted-prefix collision. [Path reversal's degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203) is an analogy, not the same algebraic cancellation: the new reversal is of a single run edge at a finite horizon. [Lucas versus Mersenne return clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) suggest keeping true path duration distinct from accepted diagram position. Lagrange's recent uniform bounded-odd coefficient handoff tracks actual numerical predecessors rather than such spurious comparator returns; this result separates those two kinds of information.

Finite scalar bounds can be replayed by the following elementary check, independent of the source existence proof:
```js
for(let N=1;N<=100;N++)for(let H=1;H<=2*N+2;H++){
 let b=Math.min(N-1,Math.floor((H-1)/2)), cap=2+Math.ceil(2*(N-1-b)/H);
 for(let d=1;d<=N;d++){
  let j=Math.min(d-1,Math.floor((H-1)/2));
  if(2*j+1>H||2+Math.ceil(2*(d-1-j)/H)>cap)throw Error("quotient bound");
 }
 if(H===1&&cap!==2*N||H===2&&cap!==N+1||H>=2*N-1&&cap!==2)throw Error("edge");
}
```
