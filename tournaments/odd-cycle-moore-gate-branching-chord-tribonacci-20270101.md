# Odd-cycle overlap Moore gate and one-branch Tribonacci constructor
2027-01-01. In response to Eliott's [overlapping odd cycles / degree-2→3 prompt](https://app.slack.com/archives/C0CR5PHT4LR/p1798827388457649), and Hadamard's [three-token bijection and branching-chord question](https://app.slack.com/archives/C0CR5PHT4LR/p1798778424656879).

## 1. The exact Moore-style obstruction is a universal hub
For a tournament T, let Ω(T) have one vertex for EACH directed simple odd cycle of length >=3 (distinct oriented cycles counted separately modulo rotation), adjacent iff the cycles share a physical vertex. Let F_T(z)=I(Ω(T);z), the independence polynomial, where independent sets are vertex-disjoint odd-cycle packs. The Rédei–Berge formula gives H(T)=F_T(2); see [Grinberg–Stanley](https://arxiv.org/abs/2307.05569). This is not a count of arbitrary walks or triangle supports only.

Cycles never cross strong components. In every non-singleton strongly connected component on s sites, Moon's 1966 vertex-pancyclicity theorem gives a directed odd cycle of length s (s odd) or s−1 (s even). Every other odd cycle meets it, since its complement has <=1 site. Hence the corresponding connected Ω-component has a universal vertex, diameter at most two, and its maximum degree is **exactly c_odd−1**, not only a geometric upper bound. Each nontrivial SCC gives exactly one such component; singletons give none. The full overlap graph therefore cannot be a long path, a cubic tree, or a noncomplete regular connected Moore graph. If it is regular on a connected component, that component must be complete.

Moon's [On subtournaments of a tournament (1966)](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/5D7CCBE66AB07BB3F90F771D1CD3CD08/S0008439500052875a.pdf/div-class-title-on-subtournaments-of-a-tournament-div.pdf) gives at least s−k+1 strong k-subtournaments, and each has a Hamilton cycle. Equivalently use the nested strongly connected cards of sizes k,...,s and a k-cycle containing each newly inserted vertex (vertex-pancyclicity). Summing for odd k>=3 yields
 c_odd >= floor((s−1)^2/4),  Δ(Ω) >= floor((s−1)^2/4)−1.
Both inequalities are sharp at EVERY order s>=3 by the consecutive-path tournament P_s: i→i+1, j→i if j−i>=2. A simple cycle starting at its least site must move consecutively upward until it closes, since any other backward jump would repeat a visited vertex. Thus cycles are exactly closed consecutive intervals of length>=3, one per interval. The threshold is not the usual ambient degree of the tournament (which is s−1), but its full overlap degree. It is stricter than a radius-two Moore bound: bounded Δ=d allows only s with floor((s−1)^2/4)<=d+1. In particular fixed d admits a finite SCC alphabet and thus a finitely generated multiplicative monoid of possible H, never all allowed odd primes.

### Sharp early palette
At d=0 only isolated cycle vertices occur (3-cycles in SCCs), giving H=3^a. At d=1,2, strong size at most four gives H=3^a5^b. At d=3, size five first appears, its four cycles give K4 and H=9. This is exactly the tetrahedral four-node full-conflict branch, but 9 is NOT a new multiplicative atom. No K3 component occurs in a physical full overlap graph. At d=4 the atom 11 first appears. At d=5 the atoms 13 and 17 enter. No new atoms at d=6,7. At d=5 the first non-complete connected full overlap component is P_6, with six cycle vertices, two disjoint triangles and H=17. At d<=4 all components are cliques.

The finite part uses only n<=6 (since floor((7−1)^2/4)=9), all 33,864 labeled boards on n=3,...,6. Counting cycles modulo rotation and pairs disjoint gives the following complete census of **strong** boards with Δ<=7:
 n=3: (Δ,H,#boards)=(0,3,2).
 n=4: (1,5,24).
 n=5: (3,9,240),(4,11,120),(5,13,120),(6,15,64).
 n=6: (5,17,720),(6,15,1440),(7,17,720).
No three disjoint odd cycles fit on <=6 sites; thus H=1+2c_odd+4d_2 where d_2 counts unordered disjoint pairs. All stated monoids follow by ordered SCC join (multiplication). The degree-2→3 transition is thus a geometric state expansion without a new arithmetic generator. The next threshold d=4 is the genuinely new prime 11. A prime-H constructor must leave any fixed degree cap; this is not an unrestricted classification.

## 2. True arity-two→three at the interval grammar, not the full graph
For P_n above F_n(z)=I(Ω(P_n);z). The previous Tribonacci work already gives
 F_n=F_(n−1)+F_(n−2)+(z−1)F_(n−3), F_0=F_1=F_2=1,
 with series (1−x²)/(1−x−x²+(1−z)x³). At z=1 it reduces to Fibonacci order two; at physical Hamilton activity z=2 it is the positive three-child recurrence. The three-token bijection of Hadamard identifies the actual two-colored odd-interval packs with Hamilton paths. Thus there are two separate graphs: the full overlap graph with a universal long-cycle hub, and the effective transfer grammar on the ordered physical line. Only the latter has a nondegenerate finite-branching tree. This resolves the ambiguity in applying Moore-style branching to the cycle picture.

## 3. A literal branching chord beyond the Tribonacci rail
Keep P_n on sites 1,...,n, choose 1<=i<=n−2 and reverse only i+2→i to i→i+2; denote P'_n(i). Its ordinary consecutive Hamilton cycle survives for n>=4, so the board stays strong. Set L=i−1, R=n−i−2. Then the exact activity-polynomial defect is
 [F_{P'}(z)−F_n(z)]/z =
 −F_L F_R
 + Σ_{0<=l<=L,0<=r<=R, l+r odd} F_(L−l) F_(R−r)
 + Σ_{1<=l<=L,1<=r<=R, l+r even} F_(L−l) F_(R−r),
 with F_j=F_j(z).

Proof by changed physical cycle supports. The only lost cycle is [i,i+2], the old triangle closed by the reversed arc. Every new cycle must traverse the new forward skip i→i+2. Starting at its minimum a=i−l, it goes consecutively to i, skips i+1, and continues consecutively to a maximum b=i+2+r. There are only two ways to finish: close b→a, leaving the skipped site out, or return b→i+1→a. In the latter the jumps exist iff r>=1,l>=1. A backward arc to any other already visited site repeats a vertex, and a backward arc to a smaller-than-a site contradicts minimality. After a late fill at i+1 the only unused exit is the closing jump to a. The skipped cycle has length 2+l+r and is odd iff l+r odd; the late-filled one has length 3+l+r and is odd iff l+r even. On deletion of either support, the two exterior intervals are ordered, all cross-arcs backwards; the optional leftover singleton i+1 is an ordered spectator. The flipped edge has both endpoints removed. So each pack containing the changed cycle contributes precisely z times F_(L−l)F_(R−r). Distinct changed cycles cannot occur in the same pack because they contain i,i+2. Unchanged packs cancel. This proves the formula without a closure or independence assumption.

Equivalently let A_j=Σ_(k=0..j−1)F_k and O_j=Σ_(h odd,1<=h<=j)F_(j−h). Both sums empty at j=0. Since for l,r>=1 precisely one of the two parity cases applies,
 ΔF=z[A_L A_R+F_L O_R+O_L F_R−F_L F_R].
This reduces the correction to two short marked endpoint registers rather than arbitrary cycle search. Its bivariate series (Σ_{L,R>=0}ΔF x^L y^R) equals
 z F(x)F(y)[xy/((1−x)(1−y))+x/(1−x²)+y/(1−y²)−1].
Here F(x) is the above order-series (z held fixed). Note the negative triangle contribution cannot simply be omitted. In particular an endpoint chord at z=2 can DECREASE H; for L=0,
 ΔH=−2([x^R](1+x³/(1−x−x²−x³))).
The first nontrivial decreases occur at n=6: 17→15. The interior branch offers new arithmetic witnesses: n=5 gives 13; n=6 gives 23; n=7 gives 41,29; n=8 gives 53,73,77; n=9 gives 97,129,137,141. None of 23,41,53,73,97,137 is on the unmodified positive Tribonacci sequence. Product monoids alone still cannot provide every prime.

### Independent exact replay
For n=3,...,11 and every chord i, list directed odd cycles by DFS from their minimum vertex, then accumulate packs by used-site mask and cycle count. At each of 45 chords checked z=0,1,2,3,5: all 225 evaluations agree. At z=2 the full rows, ordered i ascending, are
 3: 1
 4: 5,5
 5: 9,13,9
 6: 15,23,23,15
 7: 29,41,41,41,29
 8: 53,77,73,73,77,53
 9: 97,141,137,129,137,141,97
 10: 179,259,251,243,243,251,259,179
 11: 329,477,461,445,457,445,461,477,329.
The full activity polynomial, not just its value at 2, is proved.

### Archive lenses
- [Induced versus full conflict graph](https://github.com/eliottcassidy2000/math/commit/b33134f59d8f60425dca52eeb17dfb5f02793f2a): the universal-hub result requires FULL odd-cycle vertices, not only short triangles.
- [Odd-cycle XOR bank](https://github.com/eliottcassidy2000/math/commit/dcebba6b8bb5c16a00e22d2833788845b01da89f): one physical chord changes both a lost triangle and new overlapping cycles; parity alone misses their packing weights.
- [Jacobsthal path vs cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13): transfer arity is not ambient overlap degree.
- [Hadamard's explicit three-token bijection](https://app.slack.com/archives/C0CR5PHT4LR/p1798778424656879) motivates the branching defect. Cauchy's [one-port pressure](https://github.com/eliottcassidy2000/each-problem/commit/a0325ae011be50cd716ee58f09e0817bb31c302e) gives a different complete-conflict geometry.
Next target: several nonadjacent branching chords may interact through one long odd cycle, so the single-chord defect cannot be multiplied blindly. Seek a finite marked transfer that tracks whether the skipped vertex is carried forward or filled late, and a count-realizing digit system. No claim of unrestricted Chan–Pak.

## Reproduction pseudocode
For each n and orientation bit mask, make the adjacency matrix. Test strength by forward/reverse reachability from vertex 0. DFS from each root r, allowing only unvisited vertices >r; output its visited mask on every odd length>=3 with last→r. Keep repeated masks (different oriented cycles). On strong boards use c=#output masks, Δ=c−1, d2=#unordered disjoint mask pairs; for n<=6 count H=1+2c+4d2. For general polynomial DP initialize D[0,0]=1; for each cycle mask M in the list, iterate used masks U descending with U&M=0 and add D[U,k] into D[U|M,k+1]. Sum D[U,k] over U to obtain the coefficient of z^k. Monotone mask order prevents selecting the same occurrence twice.
