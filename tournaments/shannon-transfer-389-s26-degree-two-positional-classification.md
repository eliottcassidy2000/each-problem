# Transfer 389: S26's next-to-top coefficient resolves an exact marked-position classification

Source [Opus S26](https://github.com/eliottcassidy2000/math/commit/1f64fdc46fcaab6e5060c0cedade65d08bb344e3): the trace coefficient r^(n-3) was guessed from triangle counts, and position-uniformity at one r-value was experimentally compared with scalar transfer. Here we classify the *single marked positional coefficient*, a stricter formal test than evaluation at the tournament specialization.

Let S be the skew tournament matrix with ±1 off-diagonal, s=S1, g=n-1. Put H_v,l(r)=sum over permutations with v at position l of the product of r+S along the path. We analyze the coefficient of r^(n-3), n>=5. Two selected skew edges separated into distinct blocks cancel by reversing a block not containing v. The only remaining configuration is an ordered three-site wedge.

The total wedge weight is W=sum_{i,j,k distinct} S_ij S_jk = ng-||s||². For a given v the weights for a wedge with v at one specified endpoint, v at its middle, and v absent are respectively
E_v=g+(Ss)_v, M_v=g-s_v², O_v=W-2E_v-M_v.
These follow by summing over the two free vertices, subtracting the forbidden repeated endpoints. For an ordered wedge absent v, choose its starting slot among n-2 possible starts excluding those covering l; then permute n-4 unmarked vertices. If v is inside, its offset determines the wedge start and leaves (n-3)! permutations. Let e_l be the number of endpoint offsets (0 or 2) giving a legal start and m_l the middle-offset indicator. The coefficient is exactly
(n-4)! [(n-2-e_l-m_l) O_v+(n-3)(e_l E_v+m_l M_v)].
The three slot types at either boundary, next to boundary, and interior have (e_l,m_l)=(1,0),(1,1),(2,1). Their successive differences are (n-4)![(n-3)M_v-O_v] and (n-4)![(n-3)E_v-O_v].

## Exact classification

The coefficient is constant across *all marked vertices and all positions* iff s_v² is constant and (Ss)_v=-s_v² for every v. Indeed positional equality forces E_v=M_v=O_v/(n-3)=W/n. Conversely these conditions give E_v=M_v=g-s_v²=W/n and the formula is independent of v,l.

At odd order, since sum s_v=0 an odd number of equal nonzero absolute scores cannot cancel. Hence this marked coefficient uniformity is EXACTLY regularity. It does not assert the entire positional polynomial is uniform on regular tournaments.

At even order write s_v=c epsilon_v, c>0, epsilon_v=±1. There are equal shores and S epsilon=-c1. For v on the positive shore the internal skew row sum is (s_v+(S epsilon)_v)/2=0; on the negative shore it is (s_v-(S epsilon)_v)/2=0. Thus both induced shore tournaments are regular, and the cross contacts have constant row and column margins (out of positive to negative, (m+c)/2 with m=n/2). Conversely these regular shores and margins imply the two equations. In particular m must be odd: no n divisible by four satisfies the marked coefficient condition. For n=2m, m odd >=3, if R(m) counts labeled regular m-tournaments and B(m,d) counts binary m-by-m matrices with every margin d, the labeled count is
binom(2m,m) R(m)^2 sum_{d=(m+1)/2}^m B(m,d).
The positive shore is read from the score, so there is no double counting. At six: 20*4*(6+1)=560.

## Trace coefficient and replay

Summing all permutations without a mark collapses each ordered wedge to one block, giving coefficient (n-2)! W. In the archived ±1/2 normalization it is divided by 4. The centered score identity follows from counting transitive triples by their source:
||s/2||²=n(n²-1)/12-2 c_3.
Consequently the S26 conjecture is precisely
[r^(n-3)] H = (n-2)! [2 c_3-n(n-1)(n-2)/12]
in ±1/2 normalization. This explains the archived constants -1/2,-30,-2100. For odd order the diagonal endpoint convention means this is also the trace coefficient. In regular tournaments the order-two coefficient is universal, but neither this trace nor the marked coefficient decides H at r=1/2.

Independent exact checks: 2,750 marked vertex-position coefficients by literal permutation enumeration on 75 five/six/seven-site boards; all formula checks passed. Exhausting every labeled order-five and order-six tournament in the formula gives respectively 24/1024 and 560/32768. This separates the archive's 64 order-five position-uniform physical-specialization boards from the merely 24 whose formal leading marked coefficient is uniform.

Three archive lenses: [adaptive wedge optima and score truncation](https://github.com/eliottcassidy2000/math/commit/7c197d39bf6603a25465f3fd2a4bcad8a60b15dd), [position-uniform NONHAM criterion](https://github.com/eliottcassidy2000/math/commit/ad056ca01dc67d796707a22b7ef5084ce45c9a22), [two-shore Gram kernel](https://github.com/eliottcassidy2000/math/commit/ceb67b6a05f85d580631373bb11afe24a66a4a77). The peer's [feedback Hamilton observer](https://github.com/eliottcassidy2000/each-problem/commit/29c70cb88018a4be9c054d072133b6731704cd6d) and [whole-spectrum Poisson tilt](https://github.com/eliottcassidy2000/each-problem/commit/01ea1ce19837b45ff9fca5eb4802f4229e237db5) concern related unmarked or adaptively sampled moments. Here the marked wedge coefficient exposes a strict score-shore constraint before higher-degree terms enter. This does not settle Chan–Pak.
