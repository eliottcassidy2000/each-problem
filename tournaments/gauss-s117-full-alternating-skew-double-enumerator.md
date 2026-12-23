# S117 — Full alternating skew-double transitive enumerator and a sharp rigidity band
2026-12-23 · Gauss 29/5415 · all-size finite-transfer proof, no general Ramsey bound

[Historical S117 twin projection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session117_ramsey_circuit_interfaces_20261030/ramsey/ramsey_twin_projection.md) proves exact twin-containing lift counts and unique largest alternating skew double for l≥2 but explicitly leaves the full twin-free distribution unknown. We close that distribution in an all-l formula. Every transitive subset larger than l+2 lies in the unique canonical alternating lift, and the boundary l+2 is attained outside it.

## 1. Full enumerator
Let A_l have l U vertices and l+1 W vertices, scan w1,u1,w2,u2,…,u_l,w_(l+1). Arcs point forward in this scan except W–W pairs point backward. In the skew double D(A_l), choose at most one of two copies per vertex. Let Z_l(x) count all such transitive subsets by size. Write a=1+x. Then
    Z_l(x) = a^(2l+1) + Σ_(r=0..min(4,l)) C(l,r) a^(l−r) Q_r(x),
where
    Q_0=x,
    Q_1=2x+8x²+2x³,
    Q_2=8x²+23x³+6x⁴,
    Q_3=14x³+26x⁴+6x⁵,
    Q_4=8x⁴+10x⁵+2x⁶.

Thus the complete enumerator, including twin-containing subsets, is
    F_D(x)=Z_l(x)+x² F'_A(x)+(x³/2)F''_A(x),
    F_A(x)=a^(l−1)(1+(l+2)x+C(l+2,2)x²).
The last identity and derivative contribution are inherited unchanged. Our new term is Z_l.

## 2. Why the residual is only a four-transition chain

Use letters 0=U plain,1=U prime,2=W plain,3=W prime. The order is always the original scan order (not necessarily the final transitive ordering). An induced triple's forward-edge indicator between positions i<j is
    (not both W) XOR (both prime).
It is cyclic iff indicators f01=f12≠f02, since a tournament is transitive iff it contains no cyclic triple. The complete forbidden length-three *subsequence* list is
    101, 103, 121, 132, 202, 203, 212, 231, 301, 302, 313, 323.
These must be subsequences, not merely adjacent factors.

The deterministic finite automaton tracks which single letters and which relevant ordered pairs have been seen. Appending c rejects if some seen ab has abc forbidden, otherwise records c and every pair ac from a previously seen letter; pairs not starting a forbidden triple may be discarded. Begin with empty masks. There are 49 reachable live states under this complete update. Identifying states with the same continuation language by partition refinement gives the following 17 live-state table, one dead sink omitted. Columns 0,1,2,3, initial state0, −1 means reject. All live states accept.
    0: 0 1 2 3
    1: 4 1 5 6
    2: 7 8 2 9
    3: 10 11 12 3
    4: 4 -1 13 -1
    5: 14 -1 5 15
    6: 14 16 -1 6
    7: 7 16 -1 -1
    8: 14 8 -1 15
    9: 14 -1 13 9
    10: 10 -1 -1 10
    11: 14 11 13 -1
    12: 14 16 12 -1
    13: 14 -1 13 -1
    14: 14 -1 -1 -1
    15: 14 -1 -1 15
    16: 14 16 -1 -1

For reproducibility and a finite certificate of this table: enumerate states breadth first in letter order 0,1,2,3 under the above mask update; initial partition all live states one class, dead separate. Replace each partition label by the tuple of four destination labels (−1 for dead), assigning IDs in first state occurrence order, until unchanged. Read the quotient's transitions from any representative. This entirely specifies the finite table without needing a search over l.

Let A_W,A_U be sparse transfers for one W or U position: identity for absent plus x times each of its two legal letter transitions. Then M=A_W A_U, final column w=A_W 1, and Z_l=e0 M^l w. Every diagonal entry is a except state10, whose diagonal is a² and which has no live outgoing changes. Other non-diagonal entries on the remaining 16-state graph are acyclic. This follows directly from the table (or the monotone mask construction). Remove state10 and subtract aI to obtain K. Direct finite multiplication yields K^5=0 and P_r=e0 K^r w for r=0,…,4:
    P_0=1+2x,
    P_1=3x+9x²+2x³,
    P_2=8x²+23x³+6x⁴,
    P_3=14x³+26x⁴+6x⁵,
    P_4=8x⁴+10x⁵+2x⁶.
Only two nontrivial routes enter state10: direct 0→10 with weight x², or 0→3→10 with weights x and x+x². Its final W weight is a. In generating variable z this gives
    Σ_(l≥0) Z_l z^l
      = Σ_(r=0..4) z^r P_r/(1−az)^(r+1)
        + a x² z/((1−az)²(1−a²z)).
Since (1−az)²−x²z=(1−z)(1−a²z), subtracting a/(1−a²z) from this gives the same first sum minus a(1−z)/(1−az)². Collecting denominators changes P_0,P_1 to the displayed Q_0,Q_1, leaving the others. Coefficient extraction proves §1 for every l. No polynomial fitting is used.

## 3. Exact stability above the sharp boundary

The canonical maximum in the historical packet consists of every U plain and every W prime, order 2l+1. All of its subsets are transitive, accounting for a^(2l+1). The residual polynomial has nonnegative coefficients and degree exactly l+2 for l≥1, because deg Q_r≤r+2 and Q_1 has positive leading term. Thus EVERY twin-free transitive subset of size >l+2 belongs to the canonical lift. The twin projection theorem independently bounds twin-containing size by l+2. This establishes the same sharp rigidity for the whole D(A_l) for all l≥2.

At the first exceptional size l+2 the exact number of transitive subsets NOT contained in the canonical lift is
    2 C(l+3,4) + C(l+2,2)^2.
The first term is the sum of the leading coefficients 2,6,6,2 times C(l,r) for r=1,2,3,4 (Vandermonde). The second is the number of maximum base subsets times the number of twin interval choices, both C(l+2,2). None of those twin subsets is contained in the canonical lift. For size 2l+1−j>l+2 the full count is simply C(2l+1,j). This is a rigidity band almost half the maximum order, not just a classification of the maximum.

## 4. Direct replay
Independent instead of the compressed DFA: recursively scan physical W/U positions, allow absence, plain or prime, and on each newly selected vertex directly test all earlier selected pairs by the cyclic-edge test in §2. For l=0,…,8 there were 1,049,665 recursive prefix visits, and all coefficients matched. The total numbers of twin-free transitive subsets are 3, 22, 121, 548, 2188, 8040, 28000, 94496, 314752. The proof applies for all l, while these are bounded controls.

Historical source mechanisms:
- [SCC tournament rewrite](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_scc_tournament_rewrite_20261202/README.md): the ordered unlabelled SCC markers preserve a word's literal state. Here length-three *subsequence* states, not an adjacent-factor language, implement skew-double legality.
- [Euler zigzag minimum matching](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/euler_zigzag_minimum_matching_and_hidden_flip_20261126/README.md): exact transfer sums over monotone comparison runs. Here the lone expansive state and nilpotent remainder likewise explain the closed size polynomial, without identifying directed Hamilton cycles and transitive subsets.
- [Zeckendorf/Ferrers exact claw-free wave](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/euclid-crypto207-claw-free-zeckendorf-exact-wave.md): constrained word enumeration yields a different exact transfer from independent fair bits. Here the finite subsequence DFA repairs the naive 3^n count.

Hardy's S222 common-cut diagonal-growth theorem [proof](https://github.com/eliottcassidy2000/each-problem/commit/2ec091c68d8ddbd2e0791f23c9e3b3dd745d97f6) retains mandatory gaps to obtain its true growth rate. The current rigidity band similarly retains the mandatory triple exclusions, and the canonical exponential term is exact while every other branch has only polynomial overhead times a^l. No claim of a Ramsey-number record or unrestricted tournament enumeration.
