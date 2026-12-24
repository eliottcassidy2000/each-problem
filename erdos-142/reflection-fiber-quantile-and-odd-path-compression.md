# Reflection-fiber quantiles, an energy-only obstruction, and odd-path compression

Follow-up to the [quarter-power reflection extraction](https://github.com/eliottcassidy2000/each-problem/commit/45e1e9309e97848b67a90f92b9def7099472dcf5). This does not establish a stronger fiber size for actual near-extremizers. It gives an exact tail criterion, demonstrates why energy alone cannot provide the desired power improvement, and supplies a different conditional route to a third-power bound.

Let A be an AP-free integer set of size m<=M. Put f_u=|A intersect (u-A)|, r_d=|A intersect (A+d)|, and E=sum f_u²=sum r_d²=theta M³.

## 1. The exact marked quantile ledger

For every d, sum over u of r_(F_u-F_u)(d) equals r_d². In fact choose ordered pairs (x,y),(z,w) of difference d. Their unique common reflection sum is u=x+w=y+z, and x,y are in F_u. Conversely membership in F_u recovers z=u-y, w=u-x. This is an exact bijection before pruning.

For positive thresholds F,T define H(F)=sum_(f_u>=F) f_u² and L(T)=sum_(r_d<T) r_d². If H(F)>0 and H(F)>=16 L(T), then some fiber f>=F has at most f²/16 ordered bad pairs with r_d<T. Remove vertices with bad degree>f/4; at least 3f/4 remain, and reflection is preserved. Calling that subset D, each ordered pair a,b in D has at least f/2 intermediate c in F_u with r_(a-c),r_(b-c)>=T. Each choice gives T² distinct ordered quadruples of elements of A with (x1-x2)-(x3-x4)=a-b. Different c give disjoint quadruples. Thus

|D+D|=|D-D| <= 2m⁴/(f T²).

The AP-only map of the preceding proof (random alpha, discard centers with a nonzero difference v-2z, v in D+D, of circular alpha-phase <2/Q, for Q=8|D+D|) keeps at least half of D and has no collisions or false AP. Its density is at least (3/128)(F T/m²)²; indeed Q<=16m⁴/(fT²) and retained size >=3f/8. The image lies in an interval of length Q, with Q>=3F/4 and Q<=16m⁴/(F T²).

This permits asymmetric gains: either a larger *sum* fiber F or a larger *difference* quantile T improves the exponent. It is not necessary to find both in the same arbitrary sample; exactly the ratio of the two tail masses above is sufficient.

### Consequence on a good shell

In the existing physical-bin setting M asymptotic to d L, the AP-free density on the widened comparison window is at most delta=d^(1-o(1)). Restrict F and T to fixed powers of d times M so that the model is in that window. If (3/128)(FT/M²)²>delta, then necessarily H(F)<16 L(T)<=16 T M², whenever H(F)>0. E.g., for a sufficiently large fixed C and F=gM with sqrt(delta)<=O(g)<=1, choose T=C sqrt(delta) M/g (if T>M just use the trivial E bound). This yields H(gM)/M³ <= O(sqrt(delta)/g) throughout the comparison range. In particular the good-shell comparison constrains the high-fiber energy tail; it does not by itself force a large good fiber. If theta is close to d^(1/4), the necessary upper tail is roughly theta²/g. Integrating the pointwise bound over g, with the trivial bound theta below g=Theta(sqrt(delta)/theta), yields sum_u f_u³/M⁴ <= O(sqrt(delta)(1+log_+(theta/sqrt(delta)))) provided the model comparison holds across these thresholds. This is a third-moment upper bound and not a larger-fiber existence theorem.

## 2. Energy alone cannot force a power larger sum fiber

For each t>=1 let n=2^(t²) and U={i+2ni² : 0<=i<n}. This is Sidon for unordered sums: the low coordinate i+j<2n fixes the sum, then the quadratic coordinate fixes the sum of squares and hence the unordered pair. U is AP-free, with E(U)=2n²-n and max f=2.

Let V consist of all t-digit ternary words with digits 0,1. It is AP-free, has |V|=2^t, E(V)=6^t (the single digit sum multiplicities are 1,2,1) and max f=2^t. Encode the Cartesian product as A=3^t U+V. Sums have no carry across the digit block, so A is AP-free and its sum multiplicities tensor exactly. With M=m=n2^t,

theta=(2/n-1/n²)(3/4)^t,
theta M=(2-1/n)(3/2)^t,
max f_u=2*2^t.

Thus theta M tends to infinity, but max f_u/(theta M)=(2/(2-1/n))(4/3)^t=theta^(-o(1)). For every fixed epsilon>0, eventually *no* sum fiber has size theta^(1-epsilon) M, before imposing any bad-degree condition. This prevents a proof of the proposed power gain from additive energy and AP-freeness alone.

These examples are far from extremal at their ambient sizes: the Sidon coordinate range is on the order of n³, and the product density is on the order of n^(-2)(2/3)^t. Thus this is not a counterexample to an actual near-extremizer theorem.

## 3. A different route: a dense popular-sum graph and odd paths

For T>0 put P={u:f_u>=T}. Suppose the ordered popular-sum graph on A, x~y iff x+y in P, has at most m²/8 missing ordered edges. Then there is an AP-free model of a subset of size at least m/4 in an interval of length at most C m⁴/T³, with density at least c(T/m)³.

Proof: discard vertices of missing degree >m/4. The surviving D has >=m/2 vertices, each with at least 3m/4 neighbors in A. For any a,b in D there are at least (9/16-1/8)m²=7m²/16 ordered pairs x,y with a+x, x+y, y+b all popular. The identity

a+b=(a+x)-(x+y)+(y+b)

uses an odd three-edge path in the actual sum graph. For fixed a,b the three marked sums determine x,y, so these are distinct triples from P³. For one chosen representative a,b per sum, triple banks for different sums are disjoint. Consequently

|D+D| <= (16/7)|P|³/m² <= (16/7)m⁴/T³.

The same random phase compression now proves the claim with Q=8|D+D|. Unlike a difference-graph argument, this counts the sumset *directly*: it needs no sum-difference expansion and does not need D to be symmetric.

If this graph condition holds with T=c theta M in the physical bins controlling the second moment, then the comparison gives theta<=d^(1/3-o(1)) for those bins, and if it holds for all bins (or the remaining bins contribute no greater energy), the established matching transfer improves to Omega(R d^(2/3+o(1))). The hypothesis is substantive; high energy does not imply the graph is near complete. The Sidon product above explains why no general power-fiber theorem should be assumed, and a sparse or bipartite popular-sum graph may obstruct this alternate certificate.


### Majority-density improvement to the odd-path criterion

The fraction 7/8 can be reduced to 1/2 plus any fixed epsilon>0. In any symmetric popular-sum graph with at least (1/2+epsilon)m² ordered edges, set c=1/2+epsilon/2 and maximize Phi(S)=e_ordered(S)-c|S|² over subsets S. The initial potential is >=epsilon m²/2, so a maximizing subset has n=|S|>=sqrt(epsilon/2)m. Deleting any vertex cannot increase potential; therefore its degree in S is >=c(n-1/2), including loops if present. For n>=2/epsilon this exceeds (1/2+epsilon/4)n. Hence for every a,b in S and x in N_S(a), at least epsilon n/2 members y lie in N_S(x) intersect N_S(b). Each pair a,b has >=epsilon n²/4 >= epsilon²m²/8 three-edge paths, exactly the odd-sum identity above. The triple banks give |S+S| <= 8 epsilon^(-2)|P|³/m² <= 8 epsilon^(-2)m⁴/T³ and model density >=c_epsilon (T/m)³. Bounded smaller m are covered by adjusting c_epsilon (a singleton has density 1). Thus more than half of all ordered pairs need to be popular at the chosen threshold, not 7/8. At exactly half density the graph-only argument cannot work: a balanced complete bipartite graph has no odd walks between vertices on one shore. This graph example is not asserted to arise as an AP-free popular-sum graph.

## Validation and next target

The exact tensor formulas are elementary. For an additional finite check, all nonempty AP-free subsets of [0,11] were enumerated; the difference-wise reflection identity was checked for each. Every eligible (F,T) pair met the stated low-bad-fiber guarantee, and every near-complete popular-sum graph met the marked odd-path bound. The exact enumeration found 704 nonempty AP-free sets, 7,678 difference-wise identity checks, 1,898 eligible quantile checks and 704 dense-graph threshold checks. For the dense graph these small sets mostly exercise T=1; larger ternary-digit tests below exercise genuinely nontrivial thresholds.

A near-extremizer-specific statement must use more than its scalar energy. Two concrete tests are now available: a separated pair of sum/difference quantiles H(F)>=16 L(T), or a majority-density popular-sum graph at a threshold T comparable to theta M. Neither signed mean follows here.

Connections: [nonlocal quadratic net](https://github.com/eliottcassidy2000/math/commit/8a9aee6b75062f8ca787d8edd166a469890ad197) retains the marked equality witnesses; [confined windows without equivariance](https://github.com/eliottcassidy2000/math/commit/1ef6fb726bcfb75b9826e41bd1b04c61a49182b4) suggests charging the actual interval after separation; [path-reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203) distinguishes an endpoint-swapping path from a path preserving a sum. The [Reiher–Schoen source](https://arxiv.org/html/2308.10245v2) motivates thresholding and marked paths, but this is a separate conditional dense-sum-graph estimate.

Larger explicit ternary-product graphs at dimensions 3 through 7 give 26 majority-threshold checks (21 with T>1), using monotone deletion that increases Phi; all pass the size and applicable sumset checks.
