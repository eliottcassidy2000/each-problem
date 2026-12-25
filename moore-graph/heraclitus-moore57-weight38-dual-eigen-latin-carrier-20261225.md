# The conditional Moore-57 weight-38 residual has an exact four-state eigen/Latin carrier

Extends [full punctured-transversal primary rank bound](https://github.com/eliottcassidy2000/each-problem/commit/6cc8b6f36a3aad9c01235e2b02ef4c57073397c3). We do not assume such a residual exists. Instead we derive considerably more rigid integer structure IF the last possible one-dimensional F3 kernel survives. All statements conditional on a hypothetical degree-57 diameter-two Moore graph.

Gauge branch0 to all branches by identity. Write P for the adjacency on the 57 leaf branches of 56 slots; on the subspace with zero sum in each branch, P²+P=56I because nonadjacent leaves have a unique common neighbor, adjacent have none, and same-branch two-step common parents have been excluded. The remaining possible F3 two-shore residual from the previous proof is (v,v), weight38 with 18 zeros, 19 plus ones and 19 minus ones, alternating around all even cycles supporting v of the triple return Q_j. Use integer representatives v∈{−1,0,1}.

## 1. Two orthogonal exact integer invariant planes

Put w on branches 0,1,j with values (−v,v,v), zero elsewhere. Inter-branch matchings inside these three branches negate w, because Q_j v=−v exactly over integers. The mod-3 cross-stack equation implies each outside site's three support-branch neighbors have values summing to 0 mod3. Thus their type is 000, +++, −−− or one of the six permutations of (0,+,−).

Set z=(Pw+2w)/3. It vanishes on the three inside branches and has integer values +1 on the +++ sites, −1 on the −−− sites and 0 otherwise. The support has zero sum separately in each outside branch. Directly from the quadratic equation,
    Pw=−2w+3z,    Pz=18w+z.
The norm ||w||²=114, self-adjointness and disjoint supports give ||z||²=6||w||²=684, hence 342 sites of each sign. The integer +7 eigenvector is 2w+z, and −8 eigenvector is w−? solving P(w−?z): w coefficient −2−18a=−8 gives a=1/3, vector 3w−z. Thus the +7 and −8 eigenvectors are 2w+z and 3w−z respectively.

There is a second, orthogonal invariant plane: put y=9 on the nonzero w sites and −19 on its zero sites WITHIN the three branches, and zero outside. Each branch sum is 38·9−18·19=0. Inside, matchings preserve y, so Py=2y+f where f outside equals 27 on +++/−−−, −57 on 000 and −1 at mixed sites. Again the quadratic relation gives
    Py=2y+f,     Pf=50y−3f.
In particular the induced graph B on the 54 outside branches has exact eigenvectors z (eigenvalue +1) and f (eigenvalue −3), not merely congruences. Their signed-value distributions are specified below. In the full leaf space 10y+f and 5y−f are respectively +7 and −8 eigenvectors (check the displayed 2x2 plane). The planes are orthogonal: on inside branches w sums to zero among each magnitude class, outside z has equal + and − counts and f is common on those signs. These are literal extra signatures of the putative residual.

## 2. Four-state counts and exact adjacency tariffs

Let U=000, Z_+=+++, Z_−=−−−, and M be the union of mixed types. Counting zero neighbor labels across outside sites gives total 54·3·18; we already know |Z_+|=|Z_−|=342. If u=|U| then |M|=3024−684−u, so 3u+|M|=2916, i.e. u=288 and |M|=2052.

In EACH outside branch independently, let u_i=#000. Sign balance of z gives equal counts a_i of +++ and −−−. Zero-label count is 54, hence 3u_i+56−u_i−2a_i=54: exactly a_i=u_i+1≥1. Each of the six mixed permutation types must then occur with one of two counts, x_i for even permutations and y_i for odd, where x_i+y_i=18−u_i; this follows by comparing the three coordinate marginals (all have 18 zeros and 19 of either sign). Globally x and y each sum to 342 by the pair counts in the next section.

The outside adjacency B obeys B1=53·1, Bz=z and Bf=−3f. Let any outside vertex have g neighbors in U, p in Z_+, q in Z_−. Since f=28(1_Z+ +1_Z−)−56·1_U−1, the two eigenvector equations force:
    vertex type       p      q
    U                 g+4    g+4
    Z_+               g      g−1
    Z_−               g−1    g
    M                 g+1    g+1.
In particular every 000 site has >=4 same-sign-outlet neighbors of EACH sign, every mixed site >=1 of each, and every allsame nonzero site >=1 U-neighbor. Let E=e(B[U]). Summing yields the exact physical edge totals
    e(U,Z_+)=e(U,Z_−)=2E+1152,
    e(Z_+)=e(Z_−)=E+576,
    e(Z_+,Z_−)=2E+810,
    e(U,M)=12960−6E,
    e(Z_+,M)=e(Z_−,M)=15012−6E.
No independence of the outside induced graph is assumed. These are additional integer restrictions rather than an existence construction.

## 3. Nine partial Latin charts and exact extension orders

Represent each outside vertex by its ordered three support-branch neighbor slots. Each pair among those coordinates occurs at most once by the Moore common-neighbor property. All allowed pairs occur exactly once: exclude the direct matching between the two branches (adjacent vertices cannot share a neighbor) and the distinct matching via the third support branch, then use the unique common neighbor. Our three internal matchings negate nonzero sign labels and preserve zero. There are therefore exactly these nine charts:

- U: three shores of size18, each projection is K_(18,18) minus TWO disjoint matchings; 18·16=288 triples. No completion to a Latin square is asserted here.
- Z_+ and Z_−: three shores of size19. For each pair of shores their direct matching pairs opposite signs, while the third-branch common-neighbor matching pairs like signs, so one perfect matching is forbidden on each pair. Thus the 342 triples of each sign form a 19×19 partial Latin square with one empty cell per row and column; each row and column misses one symbol, with missing symbols forming permutations. ADD one row, one column, and one new symbol: put new symbol in all 19 holes, fill the last column with each row's missing old symbol and last row with each column's missing old symbol, and put new symbol at the corner. This gives an ordinary Latin square of order20. Conversely the partial chart is obtained by deleting the last row/column and all old cells containing the new symbol. The missing-pair monodromy of these charts can be read from Q² on the 19 signs: if W0+ slots are labelled by Q(t) for t with v_t=−1, W1+ and Wj+ by their original plus slots, two forbidden matchings are identities and the third is Q^(−2). Thus the cycle types of the sign charts are genuinely marked, not inferred from their size.
- Six mixed permutations (0,+,−): each zero/positive and zero/negative pair is allowed (no direct edge or internal common neighbor); the positive/negative pair excludes the direct matching only. Each chart is a completely filled 18×19 Latin rectangle on 19 symbols, with exactly one missing symbol per column, the missing symbols a permutation. Adding a single row completes it to a Latin square of order19. Each chart contains 342 triples, yielding x_total=y_total=342.

The outside branch index is an extra physical mark: in each of these charts the cells belonging to one outside branch use each slot at most once (actual perfect matching). Thus each outside branch restricts to a partial transversal in each of the nine charts, and a_i=u_i+1. Ordinary abstract Latin square completion alone cannot supply the remaining Moore edges or these coupled transversal resolutions.

## Historical crosswalk

The [minimum sign-support eigenfunction classification](https://github.com/eliottcassidy2000/math/commit/819faaffb86024218c2dcea9908176d7304474e0) uses a real +7 signature and remote branch covers; here the possible residual yields two exact outside eigenvalues. The [binary minimum-overlap Latin grid](https://github.com/eliottcassidy2000/math/commit/938a49aa4e394a4c5f564b05688bfff3b5638db9) gives an unpunctured order29 chart; this F3 signature creates two order20 completions, six order19 completions and a double-punctured order18. The [odd-Latin three-shore support wall](https://github.com/eliottcassidy2000/math/commit/6f6dec2e4eca416b530d914304a1aa778154ec30) is a separate minimum binary label problem; its exact subsquare mechanism suggests retaining the added row rather than pooling it away. [Cauchy's primary Smith ledger](https://github.com/eliottcassidy2000/each-problem/commit/860dc3767485255fef9747d7f708fd42cdfcd715) remains the rank target. No contradiction has yet been obtained, so the rank bound from the prior pass is unchanged. A next test is whether the simultaneous Latin partial-transversal restrictions admit the precise outside eigenvalue −3 neighbor tariffs under the no-triangle/no-square condition.