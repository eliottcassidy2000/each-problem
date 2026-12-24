# S175 — exact Farey–Čech winding cover rank; 58-arc rigidity and even repair defect

Named rotation 2364. [Source creative S175 atlas](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_creative_angle_atlas_codex_s175.py) joins Čech topology, tropical clearance and CRT observations. [Other same-named S175 fiber-mixing source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_automaton_fiber_mixing_codex_s175.py) shows a residue+automaton fiber mixes boundary-only and open rows. The topology can be made much more discriminating by counting the minimum *physical* arc inventory around the circle, not the rank of a Boolean nerve alone.

For an integer N>=3 and any finite positive integer speed set V, write the closed danger arcs on R/Z as I(v,a)={t: circular distance(t,a/v)<=1/(Nv)}, a=0,...,v−1. Let c_N(V) be the least number of such actual arcs whose union is the circle, infinity if none. Finite c_N(V) means no strictly safe time at threshold1/N; it does not exclude equality witnesses. Put F={p/b mod1: (p,b)=1, 1<=b<N}; |F|=sum_{b<N}φ(b). In order around the circle these are the Farey fractions of order N−1, with 0 and1 identified.

## 1. Compulsory centers and exact repair decomposition

Every point p/b∈F can be covered ONLY by an arc centered precisely at p/b. For a distinct center a/v, circular distance is >=1/(bv)>1/(Nv), since the nonzero difference of integer cross-products on the circle has magnitude at least1. Thus v must be divisible by b. This yields the universal lower bound

    c_N(V) >= |F|.

It also shows the cover cannot exist if any denominator b<N has no speed multiple in V. When it does have a multiple, let w_b=min{v∈V:b|v}, m_b=w_b/b. For every p/b select the widest available arc I(w_b,p w_b/b), of radius 1/(N w_b). Any optimum can replace all arcs centered at p/b by this single arc without increasing size. These selected mandatory arcs do not contain any *other* Farey center by the same cross-product argument.

Every non-Farey-centered danger arc avoids all Farey centers, so its connected support lies within exactly one open gap between consecutive Farey centers. Hence all repairs are independent at the physical-arc level. For each consecutive pair (p/b,r/d), let e(p/b,r/d) be the minimum number of non-Farey-centered arcs within that gap needed to bridge the open space left between the two mandatory arcs, zero if they overlap, infinity if unbridgeable. Ordinary one-dimensional interval greedy finds e exactly: from the current covered endpoint choose an available interval starting no later and ending farthest right, repeating until the next mandatory interval. Its optimality follows by replacing the first interval of any feasible continuation, inductively.

The exact full formula is

    c_N(V)=|F|+sum_{Farey gaps} e(p/b,r/d),

including infinity. Reflection t→−t permutes the available arcs and pairs the gaps; none is fixed since it would contain one of the reflection fixed points 0 or1/2 in its interior, but both are Farey centers. Therefore finite repair cost is always even, and in particular if the bare Farey cover fails while some full cover exists its minimum size is at least |F|+2. This is a named, additive contact defect, not a bound on the total number of intervals in a row.

## 2. All-order classification of the zero-repair cover

Consecutive Farey fractions have determinant br−dp=1 and b+d>=N. Conversely any coprime b,d<N with b+d>=N occurs as adjacent denominators: choose 0<=p<b solving dp≡−1 mod b, set r=(dp+1)/b; the determinant-one pair has no intermediate fraction with denominator <b+d since any such vector is a positive integral combination of the two primitive vectors. The endpoint cases b=1 or d=1 give 0/1 or1/1. The converse standard Farey neighbor property follows by starting with 0/1,1/1 and inserting mediants at each new denominator: every determinant-one interval admits no denominator smaller than its mediant, and mediant insertion preserves determinant one.

At neighboring centers their circular gap is 1/(bd). Thus no repair is needed iff

    d/m_b + b/m_d >= N.

These inequalities have an especially simple exact simultaneous solution. For each b put d_b=min{d: N−b<=d<N, gcd(b,d)=1}, which exists since this is b consecutive integers. Then every zero-repair vector must obey

    1<=m_b<= cap_b=floor(d_b/(N−b)).

Necessity follows from the inequality at d_b with m_d>=1. The bounds are also sufficient **independently**. If cap_b>=2 then b is even: otherwise the least power of two >=N−b lies in [N−b,2(N−b)−1], is coprime to odd b, and is below N because cap_b>=2 implies 2(N−b)<=N−1. This contradicts d_b>=2(N−b). (When N−b=1 use the power1.) Thus only EVEN denominators can be raised, and no adjacent denominator pair is both even. On any consecutive pair with both m's=1 the inequality is b+d>=N. If only m_b>1, the cap gives d/m_b>=N−b for EVERY neighboring d, so the inequality holds. This proves exact independent coordinate bounds. Thus the abstract uniform-center zero-repair assignments form a direct box with size product cap_b; their actual speed inventories are obtained by taking the corresponding arcs, not by assuming that every assignment describes distinct primitive rows of a prescribed cardinality.

## 3. LRC14 consequence — AP/GW rigidity of the minimal winding inventory

For N=14 the Farey count is 58 (sum φ(1..13)). The d_b table for b=1..13 is

    d_b:   13,13,11,11,9,11,8,7,5,7,3,5,1
    cap_b:  1, 1, 1, 1,1, 1,1,1,1,1,1,2,1

So every finite V with c_14(V)=58 must contain speeds {1,2,...,11,13} and at least one of 12 or24, and this condition is sufficient. At exactly 13 distinct speeds, the only zero-repair rows are the ordinary AP and the Goddyn–Wong replacement of 12 by24. This proves a topological/physical *minimal-cover-rank* characterization, not uniqueness of all tight LRC rows: if any other 13-speed row has no strict safe time, its shortest possible covering inventory needs >=60 arcs. Scaling a row changes its absolute arc count, so work in primitive normalization when comparing this invariant up to common dilation.

The second shell 60 is attainable for a 14-speed row, so the 58-to-60 parity jump is sharp among all finite speed sets. Example V={1,...,13}\{10}∪{17,20}; w(10)=20, all other primitive denominators present. Its only failed bare seams are (2/7,3/10) and reflection (7/10,5/7). Add the speed17 arcs centered at 5/17 and12/17. Exact overlap comparisons:
    5/17−1/238 < 2/7+1/98,
    5/17+1/238 > 3/10−1/280.
Thus both seams repair with one additional arc each. Minimum is exactly60. This demonstrates how extra speed capacity can pay a genuine geometric repair, but is not a 13-speed counterexample or a proof that 13-speed repairs are impossible.

## 4. Exact topology

All arcs have length <=2/N, and for N>=7 this is <1/3. Every nonempty intersection of a collection of such arcs is contractible: choose one point common to the intersection and represent every arc containing it as a real interval within distance <1/3; any other component would require union of two arcs to span the circle, impossible at these lengths. The closed interval nerve lemma can be obtained by sufficiently small thickening of this finite family, preserving all nonempty intersections and the coverage status whenever there is an open gap. Thus H1 of the Čech nerve is Z iff the arcs cover the circle, zero otherwise. The interval gap decomposition above computes a minimum physical subfamily supporting this winding, not just a homology rank. Pairwise adjacency alone between arbitrary runners is not the right nerve unit: the arcs must retain their actual centers.

The need for at least 58 named arcs is also a simpler certificate than the earlier search: the unrestricted greedy procedure checks 726 candidate denominators, max stop25, selecting all 57 nonzero Farey fractions in order; but compulsory-center counting proves the result without any computational truncation. Exact integer checks reproduce the row classification and second shell:
```python
from math import gcd
from fractions import Fraction as Q
F=sorted(set(Q(a,b) for b in range(1,14) for a in range(b+1) if gcd(a,b)==1))
assert len(F)==59  # 0 and 1 identified
cap=[min(d for d in range(14-b,14) if gcd(b,d)==1)//(14-b)
     for b in range(1,14)]
assert cap==[1]*11+[2,1]
A=set(range(1,14));G=A-{12}|{24};W=A-{10}|{17,20}
def missed(V):
    w=lambda b:min(v for v in V if v%b==0)
    return [(x,y) for x,y in zip(F,F[1:])
            if y-x>Q(1,14*w(x.denominator))+Q(1,14*w(y.denominator))]
assert not missed(A) and not missed(G)
assert missed(W)==[(Q(2,7),Q(3,10)),(Q(7,10),Q(5,7))]
assert Q(5,17)-Q(1,238)<Q(2,7)+Q(1,98)
assert Q(5,17)+Q(1,238)>Q(3,10)-Q(1,280)
```

Connections: [S167 contact-cycle integral basis](https://github.com/eliottcassidy2000/each-problem/commit/7584471f2b28e83da02d56c0436ed6e987247807) distinguishes arc incidence from a runner overlap shadow; the present nerve counts actual physical covering arcs. [S51 all-order single-swap classifier](https://github.com/eliottcassidy2000/each-problem/commit/bbe5f6863f2ad6152b11663f0ffd9a7ee648cd3d) has a related unit-free interval criterion in the special mutation lane; here the whole uniform denominator box follows from the power-of-two-in-an-interval fact. [S175 source's HYP-3016 terminal state alias] remains an example of a numerical observer missing the actual repair. [S171 dilation terminal gate](https://github.com/eliottcassidy2000/each-problem/commit/56bf454e503d7963f7c44626b689b75d4e6b1041) similarly isolates a physical phase when the coarse cover data fail. Peer [Klein S44 shared gcd phase separator](https://github.com/eliottcassidy2000/each-problem/commit/b8c63f61cbdd66fb01692d976f8a7525a1e4f323) conditions on an actual shared interface before optimizing independently; Farey centers are the compulsory interfaces here. Next proof target: exclude any feasible extra-arc repairs with only N−1 distinct speeds and no zero-repair assignment, or find a counterexample. This does NOT prove unrestricted LRC14.
