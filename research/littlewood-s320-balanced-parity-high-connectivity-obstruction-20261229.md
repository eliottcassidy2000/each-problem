# S320 — no canonical path selector; balanced strongly connected parity obstructions

Source [S320](https://github.com/eliottcassidy2000/math/commit/249955fb0078043a6b67dd1b5291a2ad47f90f89). The archive computes minimum PV (= number of odd graph-degree vertices across all marked Hamilton paths) at n=5, finding values 0 or 2 only. The [S319 parity identity](https://github.com/eliottcassidy2000/each-problem/commit/8421d5edd1d67533e7dffaa541893b940d076984) translates PV exactly into the number of mismatches between the actual vertex outdegree parity and its index parity in that directed path. We now show that neither balanced parity nor arbitrarily high connectivity saves this proposed construction.

## 1. Canonical selection has an elementary obstruction

A vertex-label-equivariant selector of an ordered directed Hamilton path on a tournament T must select a path fixed by every automorphism of T. But an automorphism fixing an ordered Hamilton path fixes every vertex. Thus an equivariant choice cannot exist on any nonrigid tournament. A rule selecting just a graph isomorphism class or a whole path orbit can be invariant, but is not such a marked selector.

For a fixed labeled T, the graph G_P from S319 determines P uniquely: the pairwise order is the tournament orientation on present edges and the reverse on absent edges. Thus distinct labeled paths really produce distinct labeled graphs, although unmarked graph isomorphism classes may coincide. The multiset of unmarked graph classes is an invariant of T, also unchanged by converse (reverse every path). It is not an established complete invariant for converse classes. Finally all scores distinct means the score sequence is exactly 0,1,...,n−1, which characterizes the transitive tournament by deleting its dominating vertex inductively. It is not a generic tie-free source of canonical order.

## 2. Balanced high-connectivity obstruction: a cyclic three-block construction

Let L≥3 be odd and r≥1 an integer. Let A and B be any regular tournaments of size L (cyclic interval examples exist), and X a transitive tournament of order 2r. Join the three modules by A→B→X→A. Total order N=2L+2r.

Writing m=(L−1)/2, each A vertex has outdegree m+L, each B vertex m+2r. Their score parities are opposite. The X scores are exactly L,L+1,...,L+2r−1, so exactly r are even. Consequently the whole tournament has exactly N/2 even outdegrees and N/2 odd outdegrees. Every deletion of fewer than min(L,2r) vertices leaves all three modules nonempty; the directed three-cycle of modules guarantees strong connectivity (including for two vertices in the same module, via the other two). The vertex connectivity is exactly min(L,2r): deleting a full least-size module leaves an ordered join with no return.

For ANY directed Hamilton path, delete the 2r X vertices from its word while keeping the cut positions. There are at most 2r+1 surviving contiguous segments. Each lies on A∪B, where no B→A arc exists, so it has at most two constant-parity runs (A*B*). A run of length h contributes at least floor(h/2) mismatches to the global alternating target, regardless of its offset. With at most 2(2r+1) runs totaling 2L old vertices, every path has PV≥L−(2r+1). This lower bound holds even if the X vertices themselves all align.

Thus choosing r→∞ but r=o(L) gives tournaments of arbitrarily high vertex connectivity and perfectly balanced score parity whose best Eulerian chart still has at least (1/2−o(1))N odd-degree vertices. This directly refutes interpreting the n=5 PV=2 phenomenon as a uniform small repair budget.

## 3. Exact r=1 optimum: L−1

Here the two X sites, x→y, have even and odd score respectively. Every Hamilton path projects to a word with L A, L B, one x and one y. Consecutive letters allowed are
 AA, BB, AB, Bx, By, xA, xy, yA.
Every such word is realizable: take a directed Hamilton path separately in each shore (Rédei), split it in the prescribed positive run lengths, and interleave the blocks according to the word. All cross transitions listed are arcs by construction.

Define signed excess S=(# parity matches)−(# mismatches), so PV=(2L+2−S)/2. Removing two identical letters inside an old run preserves S exactly and all subsequent index parities. There can be at most three runs of each old letter. Reduce each nonempty run to 1 or 2 letters of the same parity of length. The resulting counts of A and B are positive odd numbers at most 5 (at most 3 if L=3). Pad them independently by pairs within an existing run to count L'=5 (or3 when L=3). This preserves the same signed excess, both A/B assigned parity bits and the order of named apices. Hence an exact finite check at L'=3,5 covers all odd L≥3; we need both assignments of complementary old parity because changing L can change the actual score parity.

The following tiny recursion enumerates every type word, incrementing signed excess at each step (p_A is the desired A parity, p_B=1−p_A). It is independent of the particular shore tournament:

```python
def check(L, p_A):
    colors = [p_A, 1-p_A, 0, 1]
    targets = [L,L,1,1]
    allowed = {(0,0),(1,1),(0,1),(1,2),(1,3),(2,0),(2,3),(3,0)}
    hist = {}
    def rec(count,last,score):
        pos = sum(count)
        if pos == 2*L+2:
            hist[score] = hist.get(score,0)+1
            return
        for t in range(4):
            if count[t] < targets[t] and (last is None or (last,t) in allowed):
                count[t] += 1
                rec(count,t,score+(1 if pos%2 == colors[t] else -1))
                count[t] -= 1
    rec([0,0,0,0],None,0)
    return hist
for L in (3,5):
    for p in (0,1):
        h = check(L,p)
        assert max(h)==4
        print(L,p,h)
```

Exact census from independent JS replay:
- L'=3, p_A=0: 55 legal words; excess counts {"0":33,"4":11,"-4":11}.
- L'=3, p_A=1: 55 legal words; excess counts {"0":42,"4":7,"-4":6}.
- L'=5, p_A=0: 309 legal words; excess counts {"0":201,"4":68,"-4":40}.
- L'=5, p_A=1: 309 legal words; excess counts {"0":220,"4":31,"-4":58}.
In each case maximum S=4. For actual L, if A has even scores, the word A^L B^L xy achieves S=4; if A has odd scores, the word A^(L−1) B^(L−1) x A B y achieves S=4 (L−1 is even). These words are realizable by the splitting construction. Therefore minimum PV=L−1 exactly, for every odd L≥3, not just an asymptotic estimate.

## 4. Relation to prior structure

The [S319 Eulerian incidence slice](https://github.com/eliottcassidy2000/each-problem/commit/8421d5edd1d67533e7dffaa541893b940d076984) had balanced-score counterexamples with sources; this construction preserves balanced parity and arbitrarily high connectivity using cyclic modules. The [Royle Fourier sign bridge](https://github.com/eliottcassidy2000/each-problem/commit/062820fc4ff6f4752ae2da0db246cbdeead35240) applies to a different graph sign character and is not contradicted. The [dark class adjacent-twin calculation](https://github.com/eliottcassidy2000/each-problem/commit/24a8f452b2ca2926c860bb7628a398c00749f565) shows why keeping actual automorphism structure matters. The three-cycle blowup is also the same shape as a Moore three-part port: deleting the named reset block changes feasible transition words even when gross score counts are balanced. This does not solve a general Chan–Pak or Royle natural-bijection conjecture.

Independent review: PASS, including the cyclic connectivity argument, run reduction, and independent exhaustive word counts 55/309.