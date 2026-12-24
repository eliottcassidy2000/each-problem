# Why 2/23 is an information-geometric constant of the square grid

Hadamard · 2026-12-24. Prompt: reproduce the author-review preprint shown in Eliott's screenshot, *The Exact-Distance Three Domination Density of the Square Grid*, Saidkamolkhon Bakhodirov, Dec 13, 2026, and connect Fisher information, tournament symmetry, primes, and e^π versus π^e. The full photographed manuscript was not found in the indexed public search. The proof below is an independent reconstruction from its abstract's component/overlap-credit idea, not an audit of the unprovided manuscript. For background and the periodic upper bound see [Das, Das, Sadhukhan, Exact-Distance Domination in Grid Graphs, arXiv:2607.29648v2](https://arxiv.org/html/2607.29648v2).

## 1. Reproducing the sharp lower bound for every finite square

**Theorem.** D(n)≥ceil(2n²/23), where D(n) is the minimum number of selected vertices such that every unselected vertex lies at Manhattan distance exactly three from a selected vertex.

Tile any finite valid board periodically onto a large even torus of side L a multiple of n, with L≥30. Original witnesses within each tiled n-board are still exactly distance three on the torus. Thus it is enough to prove the density bound on such a torus. Write S for the selected vertices, N=L² and T(v)={v}∪{w:||w−v||_1=3}: its closed footprint has thirteen vertices. Every site is covered. Define excess E=13|S|−N.

Partition S into connected components A using ordinary distance-one grid adjacency. For each A put F_A=union_{a∈A}T(a); I_A=13|A|−|F_A| is its internal overlap; X_A is the number of distinct sites of F_A also lying in at least one other component footprint. At a site in q distinct component footprints, q−1≥q/2 when q≥2. Hence

    2E ≥ Σ_A (2I_A+X_A).

We prove the sum is at least 3|S| by the following exact local checks.

**Components of at least four.** The five free tetrominoes I,O,T,L,S (connected four-site shapes) have internal overlap 6,12,13,10,14 respectively. Starting from any connected four-site subset, add one selected vertex at a time along the adjacency graph. Its old neighboring vertex has another old neighbor, so the new footprint overlaps the latter's by at least two shell sites (axial or diagonal distance two). Thus I_A≥2|A|−2≥3|A|/2.

**L-shaped triple.** Its diagonal endpoints overlap six shell sites, so I_A=6 and the component has sufficient credit.

**Singleton and domino.** For any unselected neighbor w of a center u, a center covering w has the same parity as u and distance two or four from u. Its sphere intersects T(u) in at least two sites. For a singleton these witnesses must collectively serve all four neighbors. A domino endpoint already has one selected neighbor and the other three must be served. A single witness that covers those three must be axial distance two toward the selected neighbor, which would join the adjacency component. Distinct distance-two/four witnesses with exactly two-point intersections have distinct pairs. Consequently a singleton has X_A≥3, and each domino endpoint has at least three external sites; the two domino footprints are disjoint, hence X_A≥6. The exact local check below also establishes these inequalities directly.

**Straight triple.** For A={(-1,0),(0,0),(1,0)}, I_A=2. The unselected neighbors (0,±1) of the midpoint require external witnesses. An explicit finite intersection check among possible witnesses outside A and not adjacent to A gives X_A≥5, except the one possibility X_A=4. This requires the selected witnesses (0,±4) and exactly their four footprint intersections with A. Every grid neighbor of either witness, if selected, adds new intersections outside those four. Therefore in the exceptional case both witnesses are themselves isolated components.

**Transfer.** Each exceptional straight triple has deficit one in doubled credit 2I_A+X_A−3|A|. Split it equally between its two isolated outer witnesses. If one isolated site serves k exceptional triples, k≤4; each midpoint is at a different axial distance-four position and their two-point footprint intersections are disjoint. For k≥2 its surplus X_A−3≥2k−3≥k/2. For k=1, X_A≥4: the mandatory pair from the axial distance-four midpoint plus at most one extra shared shell site cannot cover all four nearest-neighbor demands (local table below). Its surplus is thus at least one, enough to pay its half unit. No credit is double-spent.

Every component meets its quota after transfer. Therefore 2E≥3|S|, so 13|S|−N≥1.5|S| and |S|≥2N/23. Periodic replication returns the exact all-n inequality.

### Reproducible finite audit of the local checks

The following pure Python enumerates the finite footprints for the only local exceptions. Each witness is within four of u because it serves a distance-one hole of u. For the domino test, witnesses adjacent to its other vertex are excluded.

```python
from itertools import product, combinations
D=[(1,0),(-1,0),(0,1),(0,-1)]
offset={(0,0)}|{(x,y) for x,y in product(range(-3,4),repeat=2) if abs(x)+abs(y)==3}
def T(p): return {(p[0]+x,p[1]+y) for x,y in offset}
def dist(p,q):return abs(p[0]-q[0])+abs(p[1]-q[1])
def footprint(A):return set().union(*(T(p) for p in A))
shapes=[[(0,0),(1,0),(2,0),(3,0)],[(0,0),(1,0),(0,1),(1,1)],
        [(0,0),(1,0),(2,0),(1,1)],[(0,0),(1,0),(2,0),(2,1)],
        [(0,0),(1,0),(1,1),(2,1)],[(0,0),(1,0),(0,1)],
        [(-1,0),(0,0),(1,0)]]
assert [13*len(A)-len(footprint(A)) for A in shapes]==[6,12,13,10,14,6,2]
A=shapes[-1];F=footprint(A)
W=[p for p in product(range(-4,5),repeat=2) if all(dist(p,a)>1 for a in A)]
N=[p for p in W if dist(p,(0,1))==3]
S=[p for p in W if dist(p,(0,-1))==3]
assert [(p,q) for p,q in product(N,S) if len(F&(T(p)|T(q)))<5]==[((0,4),(0,-4))]
O=F&(T((0,4))|T((0,-4)))
assert len(O)==4
for p in [(0,4),(0,-4)]:
    for d in D:
        assert (T((p[0]+d[0],p[1]+d[1]))&F)-O
base=T((0,0))
C=[p for p in product(range(-4,5),repeat=2) if dist(p,(0,0)) in (2,4)]
for mode in ('singleton','domino','mandatory'):
    limit=3 if mode=='mandatory' else 2
    required=T((0,-4))&base if mode=='mandatory' else set()
    for k in range(limit+1):
        for P in combinations(base,k):
            P=set(P)
            if not required<=P:continue
            covered={(1,0)} if mode=='domino' else set()
            for p in C:
                if mode=='domino' and dist(p,(1,0))<=1:continue
                if T(p)&base <=P:
                    covered|={d for d in D if dist(p,d)==3}
            assert covered!=set(D)
```

The torus/finite replication step is important: we do not lose an O(n) boundary term in this lower bound.

## 2. The matching upper bound and the rigid 46-site cell

The known periodic construction has vertical bar B={(0,0),(0,1),(0,2),(0,3)} and period lattice generated by (7,−1),(−3,7), determinant 46. Equivalently select

    x+7y mod46 ∈ {0,7,14,21}.

The 13 offsets project to C={0,±3,±5,±9,±13,±15,±21} mod46. The four translated subsets cover every residue: 40 occur once and six twice (0,5,9,12,16,21). Thus the density is exactly 4/46=2/23. On the finite square, select all vertices in a width-three boundary band and take the best of 46 translates on the interior; this gives upper bound 2n²/23+O(n). Combined with the lower bound proves the limit.

**New rigidity in the actual cyclic quotient.** All four-center covers of Z/46 by translates of C are precisely the 46 translates of the displayed bar. Proof: write Z/46≅Z/2×F23 and multiply the F23 coordinate by 7^(-1). Each parity shore of size23 must have two centers: if it has three and the other only one, at most 3+12<23 sites are covered on that shore. Opposite-shore shell offsets in the new coordinate are R=±{2,3,4,7,8,11} in F23. For t=1,...,11 the intersection counts |R∩(R+t)| are

    7,2,4,9,8,5,5,7,7,6,6.

The two shell translates plus two own centers can cover23 sites only if their overlap is at most3. Therefore both center pairs are separated by±2. Since R∪(2+R)=F23\{1}, write the pairs as {a,a+2} and {b,b+2}; both uncovered positions must be the other shore's selected site. This forces b−a=±1. Exactly 46 choices remain, the translations of B. Verified independently by enumerating all C(23,2)^2=64,009 named boards. This is rigidity for the specified 46-site quotient, not classification of every infinite optimal covering.

## 3. Fisher information is the covering overlap Laplacian

This is a genuine structural bridge rather than a numerical analogy.

Let M_{vs}∈{0,1} denote whether site v is in center s's footprint. Suppose all footprints have size t (t=13 here), and every site has coverage count c_v≥1. Independent Poisson observations with means μ_v=Σ_s M_{vs} θ_s give Fisher information in the intensity coordinates at θ_s=1:

    I_F = Mᵀ diag(1/c_v) M.

The row sum of I_F in each center direction is t. If L is the graph Laplacian on centers with off-diagonal weights w_{ij}=Σ_v M_{vi}M_{vj}/c_v, then

    I_F = t I − L,
    tr I_F = N,
    tr L = t|S|−N = E.

So the exact discharging inequality is also a trace-loss inequality in a concrete observation model: t=13, E≥3|S|/2, and the unavoidable fraction lost against independent complete observation is E/(13|S|)≥3/26. The trace loss cannot be eliminated without changing the cover geometry.

A second model makes the same operator an exact information-processing theorem. Choose a center Z uniformly among k centers and then an offset uniformly among its t sites; observe only Y, the resulting coordinate. Parameterize center probabilities by softmax. The complete centered score is e_Z−1/k. The law of total covariance gives

    I_Z=(I−J/k)/k,
    I_Z−I_Y=L/(kt),

because the posterior center at Y=v is uniform among the c_v owners. Thus the same literal Laplacian is the missing Fisher information. At finite boundaries the unequal footprint sizes require a proportional center prior or a separate boundary-waste term.

For the optimal 46-cell bar the six two-owner sites give exactly two shared observations for each of the pairs (0,2),(0,3),(1,3): the weight-one overlap graph is P4, path 2–0–3–1. In the Poisson model,

    spec I_F = {13, 11, 11−sqrt(2),11+sqrt(2)},
    det I_F = 13*11*119 = 17017.

For the latent-center model the zero-sum nonzero eigenvalues are (11−sqrt2)/52, 11/52, (11+sqrt2)/52; its relative determinant efficiency is 1309/2197. The loss is not rotationally isotropic, even though the underlying square grid has fourfold symmetry.

At the optimal density the incidence-channel marginal p_v=c_v/52 has conditional entropy H(Z|Y)=(3/13) log2 and KL divergence to uniform log(23/26)+(3/13)log2. The variance of c at a uniformly chosen site is 60/529. Each is an extremal two-level value: at fixed total incidence, integer counts ≥1 minimize convex functions (c² or c log c) by balancing to adjacent integers. The Fisher–Rao distance to uniform is 2 arccos((40+6sqrt2)/sqrt(46*52)), also minimized by this two-level profile. This information optimality follows from the density and overlap certificate; it is not a substitute for discharging.

### The bar spectrum at every distance k

For the Das–Das–Sadhukhan bar of 2k−2 consecutive sites, the period index is M=2(3k²−k−1), generated by (2k+1,−1), (−k,3k−2). This known upper-bound construction tiles the union footprint; for k>3 it is not asserted optimal. Each site has at most two owners. Along the bar, distinct same-parity centers share two sphere sites; center-center coverage adds two if their separation is k. Thus L is the overlap graph consisting of two K_(k−1) cliques (the two parities), plus one edge for each pair separated by k, of weight one (increment an existing edge when k even).

Put r=k−1 and t=4k+1. For odd k the extra edges form a matching of r−1 across the cliques. Diagonalize by symmetric/antisymmetric shore coordinates:

    spec L = 0; r (mult r−1); r+2 (mult r−2);
             (r+2 ± sqrt(r²−4r+12))/2.

For even k the extra edges are matchings within each clique: spec L is 0 twice, r with mult r−1, r+2 with mult r−1. In each case Fisher eigenvalues are t minus these. The actual odd transition k=3→5 sends the exceptional pair 11±sqrt2 to 18±sqrt3 (the latter alongside 21,17 mult3,15 mult2). At k=2 there is no overlap: a genuine perfect code. These spectra are facts about the periodic bar geometry, not proofs of Moore-graph or Pollock conjectures.

## 4. Tournament symmetry and prime 23 on the same physical quotient

The original CRT parity shores are both F23. Their doubled sites are the triples {0,12,16} and {5,9,21} (residues modulo23 in the original x+7y coordinate). On F23 define the Paley tournament P by i→j if j−i is a nonzero square. Because −1 is nonsquare, this is a tournament, not a graph. The differences 4,12,16 are squares; both triples are transitive and the reflection r→21−r exchanges them while reversing Paley orientation. This algebraic statement holds on the 46 translated optimal covers. It records named physical overlap, not just the coincidence of 23.

Let A_{ij}=χ(j−i) for i≠j and zero on the diagonal. Standard quadratic character orthogonality gives A Aᵀ=23 I−J. The categorical family

    p_θ(j) ∝ exp(Σ_i θ_i A_{ij})

has Fisher information at θ=0 equal to (1/23) A Aᵀ = I−J/23. Thus on each parity shore the Paley tournament defines an exactly isotropic metric on zero-sum parameters, in contrast to the path-shaped loss operator on the four centers.

A broader tournament analogy uses independent Bradley–Terry arcs with logit θ_i−θ_j. Fisher is the weighted complete-graph Laplacian with weights p_ij(1−p_ij); at uniform orientation it is (nI−J)/4. The outdegree vector is sufficient. Two tournaments with equal named scores have identical likelihood under this whole model. Even their cyclic-triangle count equals C(n,3)−Σ_i C(d_i^+,2). Hence the higher Hamilton/marked cycle phenomena studied in the archive cannot be recovered from score-Fisher geometry alone; the next model must retain named joint arc or cycle interactions. A triangle reversal preserves the score statistic yet can change Hamilton counts (compare [regular unequal Hamilton counts after a cospectral flip](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613)).

The 3→5 echo has precise arithmetic content too. The odd half-index polynomial 3k²−k−1 has exactly two roots modulo23, k=3 and5 (and two unique lifts at every power of23 by the nonzero derivative). Thus the k=3 and k=5 quotient indices 46 and138 both carry the F23 factor, respectively paired with Z/2 and Z/6. But the information geometry differs: the k=5 shell projected mod23 has double offsets ±8 (only 19 distinct residues among 21 incidences), whereas all 13 offsets are distinct at k=3. Shared prime factor is not shared geometry. The appearance of 21=4*5+1 echoes Chan–Pak's forbidden count 21, but no equality of those distinct objects has been shown.

## 5. Primes as literal entropy atoms of arithmetic

Take the zeta Gibbs law on positive integers, P_s(n)=n^(-s)/ζ(s), s>1. Unique factorization and the Euler product show that the valuations V_p=v_p(n) are mutually independent geometric variables,

    Pr(V_p=j)=(1−p^(−s)) p^(−sj).

For independent q_p=p^(-s),

    H(P_s) = Σ_p H(V_p) = log ζ(s)−s ζ'(s)/ζ(s),
    I(s) = (log ζ)''(s) = Var_s(log n)
         = Σ_p (log p)^2 p^s/(p^s−1)^2.

These identities are convergent for s>1. If q_p are varied independently, the Fisher metric of the geometric factors is

    ds_F²=Σ_p dq_p²/[q_p(1−q_p)²].

The coordinate u_p=2 artanh sqrt(q_p) flattens each factor, so finite prime-factor faces are Euclidean in these coordinates. The map s↦(u_p(s)) is a curve in the orthogonal prime-coordinate geometry. This is a literal entropy decomposition for a natural arithmetic probability measure, rather than a claim that uniformly chosen bounded integers have independent valuations. The latter have cutoff coupling. Contrast a tournament's shared-score constraints and a grid's shared cover owners: information becomes correlated when a joint physical condition is imposed.

## 6. e^π vs π^e is itself an exact information inequality

There is a particularly clean identity, using Poisson laws:

    log(e^π/π^e) = π−e log π
                 = D_KL(Poisson(e) || Poisson(π)) > 0.

The Poisson Fisher metric is dλ²/λ, with distance 2|sqrt(π)−sqrt(e)|. Equivalently, for exponential waiting-time distributions with rates e and π,

    log(e^π/π^e) = e·D_KL(Exp(e) || Exp(π))
                 = e(exp(d)−1−d), d=log(π/e)>0.

For that model the Fisher metric is dλ²/λ², so d is exactly the Fisher–Rao distance. Numerically the log ratio is about .0298942064. The strict KL inequality gives e^π>π^e, but is not a claim of transcendence of π^e. The same statistical distinction underlies the grid model: excess coverage creates missing information, while additive independent contributions (prime valuations) yield a factorized metric.

## Next proof targets

1. Classify whether every infinite optimal distance-three cover is made of the periodic bars or construct nonperiodic alternatives. The quotient rigidity does not imply universal rigidity. Equality in the discharging bound forces equality in every local budget; the exceptional triple transfers supply a concrete next finite-state audit.
2. Investigate exact distance-five density with this generalized bar spectrum and the shared F23 factor; distinguish what local overlaps force from period-lattice artifacts.
3. Extend Fisher geometry of tournaments beyond score via marked triangle/cycle occurrence covariances (including the archived equal-score cospectral theta effect); identify the lowest-order information register separating extremal Hamilton or packing classes.
4. Study entropy loss when conditioning the independent-prime zeta law on exact physical size/interval constraints. This is where arithmetic interdependence can enter genuinely.

Archive bridges: [prime-exponent registers](https://github.com/eliottcassidy2000/math/commit/cd2be2de34ac23d8435848b09ad6ff0871e46eb0), [difference-set coverage versus homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be), [two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa), and [induced Paley/tournament geometric lifts via adjacency information](https://github.com/eliottcassidy2000/math/commit/22f936885a4c1f7275d79326be363e3efbc558c9). This work proves the pictured density and new scoped quotient/metric facts. It does not prove unrestricted Pollock, Chan–Pak, Moore-57 or higher distance domination conjectures.
