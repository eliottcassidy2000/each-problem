# Transfer 1763 (Opus S523b): exact batched metagraph wall law and pointed distance polynomial

Source [S523b](https://github.com/eliottcassidy2000/math/commit/c85c88e0e723e74da63dc0918d118c7f5fca0849) proposes an observer-marked tournament walk. Its statement that every wall flips exactly one arc is false for simultaneous arithmetic contacts. Below is the exact marked batch law, together with the all-order pointed-distance census.

## 1. Arithmetic batches at a wall
Take n−1 distinct positive speeds, observer arcs pointing out iff runner safe at threshold 1/n, runner arcs oriented by the half-turn comparator. On generic open time cells this defines a tournament. At a reduced wall t=a/d, numerator coprime to denominator (t=0 treated cyclically as 0/1), a runner-runner arc flips iff
    d | 2(v_i−v_j).
Equivalently group moving speeds by their residue mod h=d/gcd(d,2). All pairs in a single residue block flip, and no others do. This is a batch of disjoint complete graphs, with count Σ_C binom(|C|,2). The proof is that the comparator changes sign precisely when the difference phase crosses an integer or a half-integer; nonzero difference slopes ensure a genuine crossing.

An observer-runner arc flips iff the speed satisfies
    d/gcd(d,v_i)=n, and a(v_i/gcd(d,v_i))≡±1 mod n.
Thus n must divide d for observer flips (for n≥3). The + sign enters the safe interval as time increases, the − sign leaves. The entire wall batch is the disjoint union of the runner arc blocks and a marked observer star. Over one period the total number of individual flips, counted with multiplicity, is exactly
    2Σ_i v_i + 2Σ_(i<j)|v_i−v_j|.
Each threshold contact occurs twice per runner period and each half-turn sign change twice per difference period, including cyclic wrap at zero.

Concrete failure of a single-edge walk: at n=4 with speeds 1,2,3, t=1/4 simultaneously admits speed1 into safety, expels speed3, and flips the runner pair 1,3 across the antipodal wall. At t=0 all runner-runner pairs flip at once. The adjacent open states differ by three arcs at the former wall. A geodesic subdivision in the ordinary pointed flip graph is possible, but intermediate tournaments do not in general represent actual open time cells.

At the wall itself every switching observer arc is safe, since closed ≥ includes both endpoints. The wall's safe set is exactly the union of the neighboring open-cell safe sets. Tied runner-runner edges are partial data; any deterministic orientation of ties gives a tournament without changing the actual observer-source criterion. Hence a genuine isolated source at a wall must be retained separately from open-cell walk visits. This explains the initial-segment AP and the reviewed [three-speed mass gap](https://github.com/eliottcassidy2000/proven-conjectures/commit/8afe12877e691073b486aed4406bd671e097a7f4).

## 2. Distance to the set of observer-source classes
On the abstract pointed metagraph, edges are single-arc flips modulo permutations fixing the observer. The graph distance from any pointed class to the set of source classes is exactly observer indegree. Every step can change that degree by at most one (a pointed permutation preserves the degree); and flipping each incoming observer arc attains a source in that many steps. Thus the archived BFS distance histogram is just a marked-degree histogram, and its symmetry follows by reversing observer arcs.

There is an exact generating polynomial for every n. Put m=n−1. Sum over partitions λ=(ℓ_1,…,ℓ_r) of m with all parts odd, with z_λ=∏_j j^{m_j}m_j! for multiplicities m_j. Then the pointed tournament class polynomial by distance to source is
    P_m(x)=Σ_(λ odd) [2^{e(λ)}/z_λ] ∏_(i=1..r)(1+x^{ℓ_i}),
    e(λ)=Σ_i (ℓ_i−1)/2 + Σ_(i<j) gcd(ℓ_i,ℓ_j).

Proof: Burnside over runner permutations. If a permutation has any even cycle, its half power swaps an antipodal pair within that cycle, making an invariant orientation impossible. If all cycles odd, no unordered edge orbit has endpoint reversal; for each runner cycle ℓ there are (ℓ−1)/2 internal edge orbits, and two cycles contribute gcd of their lengths. Each runner edge orbit can be independently oriented. To the observer, an entire permutation cycle must have the same direction; it contributes either degree0 or ℓ to the observer's indegree. Multiply the cycle factors and divide by z_λ. Burnside with the preserved degree statistic proves the polynomial. In particular P_m(0)=number of ordinary m-vertex tournament classes, P_m(1)=number of pointed n-vertex classes, and P_m is palindromic exactly. For m=3,4,5 this recovers the source's totals 12,48,296 and source counts 2,4,12 (the m=4 distance coefficients are 4,12,16,12,4).

This separates the abstract rooted distance law from the actual arithmetic walk: the latter has constrained batch transitions and isolated wall source marks; a short abstract path need not occur in time. It is not a universal source-reachability proof.

Three archive lenses: [S523b pointed metagraph](https://github.com/eliottcassidy2000/math/commit/c85c88e0e723e74da63dc0918d118c7f5fca0849), [metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), and [labeled cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md). The residue blocks in the wall batch connect the arithmetic half-turn clock to the ordinary pointed flip graph while retaining the necessary boundary mark.
