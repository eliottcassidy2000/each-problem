# Sharp single-blocker arc-flip growth tariff via physical path merging

Pass 289/5413, actual index 25, [Opus S5b](https://github.com/eliottcassidy2000/math/commit/46b516235bfc6b60ceed5c000c6f85144219b7f3). The source tries to group the derivative coefficient by insertion of a named vertex into a Hamilton word. Its rational gap formula divides by the old arc weight and therefore cannot simply be evaluated on zero arcs. Here a division-free merge gives a new sharp all-order inequality in the physical one-blocker chamber.

## Exact statement

Fix a physical arc i→j, flipped to j→i. One other vertex w is the only blocker: j→w→i. Every remaining site v of B sees i and j identically (either v→both or both→v). Let r=|B| and H_B=H(T[B]) (empty H=1). Then

    1 <= (H(T)-H(T'))/(2 H_B) <= M_r,

where M_0=M_1=1, and for r>=2,

    M_r=2^r-2^floor(r/2)-2^ceil(r/2)+3.

Both bounds attained. For r>=2 an upper extremizer is strong: B is transitive, w beats its first floor(r/2) sites and loses to the remaining sites; the first floor(r/2) neutral sites lose to both i,j and the others beat both. One could also use the reflected balanced cut. The reverse orientation of the single blocker gives the corresponding negative increment. This theorem is uniform over all cores, including prime/irregular ones; it is not an all-context H bound.

The exact row envelope observed in the S5b scale is 1,3,5,11,23,51,107 for r=1..7, now proved. The denominator H_B, not H(T-w) or a path-gas mean, is important.

## Reduction to named even subsets and two-port words

Let p_v=1[v→i], so 1-p_v=1[j→v] for neutral v. Let b_v=1[w→v]. The odd-cycle marginal formula for a single flipped edge is exactly weighted by H of the complement. The triangle i→j→w→i contributes 2H_B. All affected odd root cycles that do NOT have w at a core-path endpoint make zero net contribution: their endpoint directions see neutrality, so the two possible root orientations have equal weight. When w is first or last on the core part, the opposite root cycle is impossible and the contribution is positive.

Hence the ratio equals

    1 + (1/H_B) * sum_{S⊆B, |S| even >=2}
            sum_{P directed Hamilton path on S}
               [ b_first(P) p_last(P)
                 + (1-b_last(P))(1-p_first(P)) ] H(B\S).

This uses the established full weighted OCF marginal, not the old n<=7 approximation. The lower bound follows immediately; to attain it take e.g. w beating every site in B and p identically zero. No division by a single arc weight is used.

## Merge lemma with injective decoding

Given two disjoint directed paths on subsets S,B\S of a tournament, there exists a directed path on their union preserving each path as a subsequence. The constructive rule compares their last vertices: if the last of the first path beats the last of the second, recursively merge the first path and the second minus its last vertex, then append that last vertex of the second. The merged path's last vertex before appending is either the first path's last vertex or the predecessor within the second; both have the required arc. If the orientation is opposite, interchange the roles. Empty paths are trivial.

For a fixed subset S, this merging is an injection from ordered pairs of paths (one in S, one in B\S) into Hamilton paths of B: recover each original path by restriction. Fix ANY deterministic tie convention (physical tournaments have no ties). The displayed numerator, summed over pairs and even subsets, is therefore bounded by a sum over all Hamilton paths Q of B and all even nonempty subsets S; the first and last of P are the first and last sites of S along Q. Both possible endpoint terms for the same pair remain attached to the same merged word. No independence of these endpoint colors is assumed.

Thus it suffices to maximize, over two binary words b,p along a fixed length-r order, the sum

    1 + sum_{u<v} a_(v-u) [b_u p_v + (1-b_v)(1-p_u)],

where a_g counts even subsets with first and last at distance g: a_1=1 and a_g=2^(g-2) for g>=2. In particular a_g is nondecreasing and F(t)=sum_{1<=u<v<=t} a_(v-u) equals 2^(t-1)-1 for t>=1 and F(0)=0 (count all nonempty even subsets). For a transitive B there is exactly one Hamilton word and every pair of restricted paths merges into it, so the bound is sharp if the word maximum is attained.

## Two balanced cuts maximize the word

For fixed b define f_v=sum_{u<v} b_u a_(v-u), g_v=sum_{u>v}(1-b_u)a_(u-v). Optimizing each p_v independently yields 1+sum_v max(f_v,g_v). Moving any earlier zero of b to one and later one to zero weakly increases every f_v and g_v: look at sites before, between and after the exchanged positions and use monotonicity of a_g. Thus take b=1^k 0^(r-k). For this sorted b, f_v is nondecreasing, g_v nonincreasing; the best p is 0^l 1^(r-l) (ties permit either). Count pairs that cross the two prefix cuts by inclusion-exclusion:

    1+2F(r)-F(k)-F(r-k)-F(l)-F(r-l)+F(|k-l|).

To maximize minimize the four-F sum minus F(|k-l|). Assume k≤l and put a=k,b=l-k,c=r-l. The penalty is F(a)+F(c)+F(a+b)+F(b+c)-F(b). If a<=c and b>0, move one gap site to a (a,b,c)→(a+1,b-1,c). The old minus new penalty is

    -ΔF(a)+ΔF(b+c-1)-ΔF(b-1),

with ΔF(t)=F(t+1)-F(t), ΔF(0)=0 and ΔF(t)=2^(t-1) for t>=1. It is nonnegative: for b>=2 this is 2^(b-2)(2^c-1)-ΔF(a), nonnegative using a<=c (including a=c=0); for b=1 it is ΔF(c)-ΔF(a)>=0. If c<a reflect. Reduce b to zero without increasing the penalty, then choose a,c as balanced as possible by convexity of F. The maximum is therefore

    1+2F(r)-2F(floor(r/2))-2F(ceil(r/2))
     = 2^r - 2^floor(r/2) - 2^ceil(r/2) + 3.

The trivial r=0,1 cases have no even positive subset. The selected words and transitive core make every inequality attain equality. For r>=2 the two balanced shores are nonempty; root triangle {i,j,w} points to first shore, first points to second, second points to root triangle, so the upper board is strong.

## Exact checks

Computed actual full weighted port matrix W from induced-subset endpoint DP on all labelled cores of order m=r+1 through 6 and all 456/6880 nonisomorphic cores at m=7,8, each named w, choosing the best neutral endpoint word exactly per column. The ratios r=1..7 attain 1,3,5,11,23,51,107 respectively. The extracted extremizing residual cores are all transitive and the w word balanced, agreeing with the constructed family. The finite evaluations were performed with safe integer path counts. Independently exhaust all integer pairs (k,l) for 2<=r<=10 (501 exact pairs); the derived closed form agrees. The proof does not rely on these finite checks or assert uniqueness of extremizers.

## Connections

* [S5b insertion source](https://github.com/eliottcassidy2000/math/commit/46b516235bfc6b60ceed5c000c6f85144219b7f3): merging replaces the invalid division by gap weights on physical zero arcs.
* [General port response](https://github.com/eliottcassidy2000/each-problem/commit/c5b7d5a4adbb1c688451062caec1c2234bb3dd84): one named blocker makes the full kernel a single-row load/skew choice; the all-order sharp tariff comes from the actual path injection, not an arbitrary real matrix norm.
* [Grade-three tomography and full register census](https://github.com/eliottcassidy2000/each-problem/commit/0e97b73c2b5d5f1189da13e83f396eaa5f7209e8) supplies the exact finite core library used for the independent numerical audit.
* [Terminal-core endpoint digits](https://github.com/eliottcassidy2000/each-problem/commit/c2dc854c2606b460f97763cabadec1e2e70e38ba) prices native low deficits; the sharp envelope here is for a different one-blocker increment and can serve as a bound when one binary seam is added.
* [User's staircase / Zeckendorf / Pollock themes] The two balanced cuts mean the same even-subset kernel counts both left and right ribbons; the dyadic growth loses two exact half-size fibers rather than an approximate entropy penalty. This is a genuine order-dependent count, not a coincidence-based implication about Pollock, Fermat or Collatz.

The general multi-blocker case has interacting endpoint choices and does not follow by simply multiplying the single-blocker tariff. No Chan–Pak or open-problem resolution.
