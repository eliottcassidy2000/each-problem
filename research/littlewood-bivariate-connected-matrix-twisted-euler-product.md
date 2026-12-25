# Connected matrix enumeration needs a two-dimensional Euler product, including a twisted transpose product

Transfer 422/5413, index 158, raw 159: [Opus March 9 S50](https://github.com/eliottcassidy2000/math/commit/d5bfb4c10ef1f2da33b341f7b3294104e25ebb80). The archived derived sequences invert Euler on the *diagonal* square-matrix counts. Independently reproduce all four archived first ten terms (binary, ternary, quaternary, binary up to transpose), then distinguish the formal diagonal-Euler exponents from graph-connected bipartite supports. This is a correction to that interpretation, not a claim that the formal exponent sequence or any external OEIS definition is itself erroneous.

## Correct bivariate product

Let U_(r,s)(q) count r×s arrays over q named symbols including distinguished zero, modulo row and column permutations, and C_(r,s) count those whose bipartite nonzero-entry graph on all r+s sites is connected. Zero-size shores are allowed for the components: C_(1,0)=C_(0,1)=1 and every other axis entry is zero. Every nonempty board has a unique multiset of connected colored bipartite components, each with its own two shore sizes. Hence
`U(x,y)=Σ U_(r,s) x^r y^s = ∏_(r+s>0)(1−x^r y^s)^(-C_(r,s))`.
Burnside gives
`U_(r,s)=Σ_(λ⊢r,μ⊢s) q^(Σ_(i,j) gcd(λ_i,μ_j))/(z_λ z_μ)`.
The orbit count gcd follows by walking on a product of two permutation cycles. The integer product rule determines C uniquely by total bidegree: start product 1, and at (r,s) subtract its current coefficient from U_(r,s), then append the factor with that exponent. This is exact because every nonempty previously uninserted component of this bidegree appears linearly, and no later component has smaller total degree.

The archived one-variable inverse Euler takes U_(n,n) as though square boards were freely assembled from connected square boards, which forgets unbalanced components that can pair or aggregate to a square. Already n=1: the all-zero matrix is two isolated sites, not a connected component. At n=2 the true count is (q−1)^3 + ((q−1)^4+3(q−1)^2)/4: either three occupied cells (no residual symmetry), or four occupied cells under the Klein-four row/column flips. For q=2,3,4 this gives 2,15,54, not archived 4,21,66.

## The global shore-swap correction

Let F_n be the number of square row/column types fixed by transpose, including disconnected boards, and S_n the connected such types. These are not just literally symmetric matrices. Twisted Burnside on the square cell set gives
`F_n = Σ_(π⊢n) q^(orbits of (i,j)→(j,π(i)))/z_π`,
where π is any permutation of the indicated cycle type. Indeed averaging over the transpose coset of S_n×S_n uses a uniform product permutation, with the other permutation conjugated away by a change of row/column names.

A fixed full component multiset must contain equal multiplicities of every component type and its transpose. For r<s this pairs each type with its reverse-shore partner, contributing total balanced size r+s. For r=s=n, the S_n self-transpose types appear freely and the remaining (C_(n,n)−S_n)/2 dual pairs each contribute size 2n. Consequently the exact twisted product is
`Σ F_n t^n = ∏_(r<s)(1−t^(r+s))^(−C_(r,s)) · ∏_(n≥1)(1−t^n)^(-S_n)(1−t^(2n))^(-(C_(n,n)−S_n)/2)`.
The unequal-shore factors include the pair of isolated sites. Insert them first, then recover each S_n by the same triangular coefficient subtraction and add both square factors. This retains global transpose information, rather than falsely allowing independent shore switches of individual components. Connected square types up to global shore swap are then (C_(n,n)+S_n)/2.

## Exact integer data and independent orbit replay

The following rows through n=10 are computed by the bivariate Bernoulli-free Burnside/product recursion and twisted coset recursion. The archived diagonal inverse column reproduces the literal values of [binary](https://github.com/eliottcassidy2000/math/blob/d5bfb4c10ef1f2da33b341f7b3294104e25ebb80/04-computation/b001242_v2.txt), [ternary](https://github.com/eliottcassidy2000/math/blob/d5bfb4c10ef1f2da33b341f7b3294104e25ebb80/04-computation/b_conn_kary3.txt), and [quaternary](https://github.com/eliottcassidy2000/math/blob/d5bfb4c10ef1f2da33b341f7b3294104e25ebb80/04-computation/b_conn_kary4.txt).
```
q=2
 n | graph-connected | self-transpose connected | up to transpose | archived diagonal inverse
1 | 1 | 1 | 1 | 2
2 | 2 | 2 | 2 | 4
3 | 13 | 7 | 10 | 24
4 | 150 | 36 | 93 | 242
5 | 3529 | 265 | 1897 | 4930
6 | 194203 | 3039 | 98621 | 239391
7 | 29350896 | 56532 | 14703714 | 33119296
8 | 13668966399 | 1795771 | 6835381085 | 14617488036
9 | 20662731749804 | 100752242 | 10331416251023 | 21437566561052
10 | 103588456044907944 | 10189358360 | 51794233117133152 | 105692245508828373

q=3
 n | graph-connected | self-transpose connected | up to transpose | archived diagonal inverse
1 | 2 | 2 | 2 | 3
2 | 15 | 9 | 12 | 21
3 | 538 | 98 | 318 | 665
4 | 79514 | 2258 | 40886 | 88125
5 | 61811680 | 116556 | 30964118 | 64513728
6 | 297508475085 | 14455679 | 148761465382 | 302556673691
7 | 9547544742428924 | 4538723606 | 4773774640576265 | 9609538636639620
8 | 2125291394395052220572 | 3724875681862 | 1062645699059963951217 | 2130507748867920800610
9 | 3376733334888751808877238430 | 8145043717777722 | 1688366667448448426297508076 | 3379830094532408862497015430
10 | 39184649568593469701460730006051306 | 48085778730207321562 | 19592324784296758893619730106686434 | 39197937533061426207917392092055779

q=4
 n | graph-connected | self-transpose connected | up to transpose | archived diagonal inverse
1 | 3 | 3 | 3 | 4
2 | 54 | 24 | 39 | 66
3 | 7248 | 598 | 3923 | 7956
4 | 7597998 | 41820 | 3819909 | 7845726
5 | 79028022711 | 8850135 | 39518436423 | 79814391828
6 | 9150998470257030 | 6094185430 | 4575502282221230 | 9178003636975066
7 | 12497675427312018285537 | 14290908969531 | 6248837720801463627534 | 12508383224779338517004
8 | 209442329248867422457891180626 | 117114987760293000 | 104721164624492268722825736813 | 209493510551764169174641714040
9 | 44404072074327330696583250534279644254 | 3411430857211961526874 | 22202036037163667054007053873120585564 | 44407122015794780736820643015997967344
10 | 122039963709442648163074698608811868589744165151 | 357716161347150960947801759 | 61019981854721324081716207385079509775345983455 | 122042291672488606201622081899786287679295944946
```
For binary matrices modulo global transpose, the archived file [b_conn_bicolored_bipartite](https://github.com/eliottcassidy2000/math/blob/d5bfb4c10ef1f2da33b341f7b3294104e25ebb80/04-computation/b_conn_bicolored_bipartite.txt) has 2,3,16,140,2608,121355,16591090,7309784096,10718851373762,52846135304078680. These are reproduced exactly by one-dimensional inverse Euler applied to (U_(n,n)+F_n)/2. True connected counts up to transpose are the fourth column above. The 3×3 binary split is especially transparent: 13 oriented-shore connected types, seven self-transpose, hence ten with sides interchangeable, not sixteen.

Independent brute orbit enumeration for q∈{2,3,4}, n∈{1,2,3}: enumerate all labeled q^(n²) assignments, mark full row/col orbit, test connectedness by BFS of the nonzero support, and test transpose membership in the orbit. All nine cases agree with the formulas (including 8240 total q=4,n=3 orbits, 7248 connected, 598 fixed by transpose). All product expansions through the rectangular 10×10 coefficient box were checked exactly back against U; twisted expansions were checked against F. No higher-order asymptotic is asserted.

## Archive bridges

- [Even-graph component Euler transform](https://github.com/eliottcassidy2000/math/blob/2669666b253e32734442f528c7aedd5287b6af41/05-knowledge/results/even_graphs_20261019_sylow_refinement_components_walsh_duality.md) illustrates the correct hypothesis for an ordinary Euler transform: the grading must add independently over actual connected components. Square-side size is not such a component grading before balance.
- [Moore route-color ports](https://github.com/eliottcassidy2000/math/blob/2669666b253e32734442f528c7aedd5287b6af41/05-knowledge/results/moore_route_colors_tournament_ports_20261126/README.md) keeps cycle-type orbit data and physical port marks. Here the twist uses the actual product permutation on the two shores, not a scalar count of cells.
- [Metagraph parity color views](https://github.com/eliottcassidy2000/math/blob/2669666b253e32734442f528c7aedd5287b6af41/05-knowledge/results/metagraph_parity_views_20261203/COLOR.md) keeps the row and column ownership registers separate before matching. The bidegree and global transpose registers play exactly this role for components.

The recent [vertex-refresh overlap law](https://github.com/eliottcassidy2000/each-problem/commit/0ae300adf57cbc6e64661ecee04bba63934ac7a5) conditions on the untouched set before averaging. Similarly, a proposed refresh-chain connectivity observer should retain the two surviving shore sizes before any diagonal projection; the graph-connected count here is exact and is not a mixing-time result.
