# All-deletion polynomial of the almost-transitive Fermat core

Recovered archive session 5195 (kind-pasteur Nov4 S10), [THM-4874](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4874-uniquely-hamiltonian-deletion-law-the-core-block-decides-hc-of-every-vertex-deletion-three-two-and-two-or-three-deletions.md). The source proves the single-deletion law for all one-arc joins on the pair (AT_m,{m-1,m}). Here the FULL deletion bank of the block is evaluated, with exact first-hit behavior.

Let m>=4, W=AT_m (increasing order except m->1), A={m-1,m}. Let S be a nonempty retained subset of W; define d(S)=sum of numbers of Hamilton paths of W[S] ending in A intersect S. Write b=|S intersect {2,...,m-2}| and q=m-3. Mark the three exceptional sites (1,m-1,m).

* All three present: d(S)=1+2^b.
* Neither terminal site present: d(S)=0.
* Exactly S={1,m}: d(S)=0.
* All other nonempty S with at least one terminal site: d(S)=1.

Proof: if either extreme absent, W[S] is transitive, and its largest site is in A iff A survives. If both extremes stay and |S|>=3, the transitive path is the only path ending at m. For paths ending at m-1 (if retained), the only backward arc m->1 must occur; partition the b ordinary sites between the ascending run before m and the ascending run after 1, with m-1 placed last. These 2^b choices are independent. The two-site exception has only m->1, ending outside A. QED.

## Retained-size polynomials
For x marking the number retained and with zero assigned to the empty block solely in this bookkeeping convention, the unique-count polynomial is

    U(x)=(2x+3x^2)(1+x)^q - x^2.

The zero-count polynomial is Z(x)=(1+x)^(q+1)+x^2; the empty subset contributes the constant 1. The high-count bivariate polynomial (y marking d) is

    V(x,y)=sum_{b=0}^q binom(q,b) x^(b+3) y^(1+2^b).

The three disjoint cases sum, after y=1, to (1+x)^m. Thus for a uniform retained s-set, the number of uniquely Hamiltonian block cards equals 2 binom(q,s-1)+3 binom(q,s-2)-[s=2]. At s=m-1 this is 3, recovering the archive's single-deletion statement. At s=m-2 it is 3q+2 for m>=5, and 4 for m=4. The entire high-count distribution is a single rung 1+2^(s-3) with multiplicity binom(q,s-3). Over all nonempty retained sets, U(1)=5*2^q-1, high=2^q, zero=2^(q+1), so proportions approach 5/8,1/8,1/4 respectively.

## First-hit process
Delete the m block vertices in a uniformly random order, with all exterior names fixed. The first deletion of one of the three exceptional sites is the first time d<=1, occurring at the minimum of their three positions; mean (m+1)/4. It lands at zero instead of one exactly if all q ordinary sites were deleted first and the first of the last three to be deleted is m-1. Probability 1/(3 binom(m,3)); otherwise it lands at one. This is the literal named first-hit exception, not a probabilistic statement about arbitrary tournaments. On that exceptional branch d can resurrect from zero to one if 1 is deleted next, leaving {m}.

## Transfer to physical join
In THM-4874's one-arc prefix/core integration, retain both seam endpoints, all prefix vertices and chain vertices, and a nonempty W[S]. The unique seam product continues to hold (D' contains the tail and at least one other vertex), and the prefix start count equals 1. Provided the chain-to-block relation and the tail's in-neighbor set are retained, the Hamilton-cycle count of the actual remaining tournament is exactly d(S). For empty S or deletions of seam endpoints this polynomial alone is not a cycle count. Arbitrary prefixes having more than one rooted Hamilton path multiply the nonempty block values by the actual rooted prefix count.

## Controls
65,508 nonempty induced retained sets for m=4..15 checked by a single independent subset Hamilton endpoint DP per m:
dp[1<<i,i]=1; for each increasing mask S propagate each dp[S,i] along i->j to dp[S|1<<j,j] for j outside S. For every S compare dp[S,m-2]+dp[S,m-1] with the four-case law. All exact (total counts under 2^53 in this range). The polynomials are derived symbolically, not fitted.

Structural link: [named deletion matroid](https://github.com/eliottcassidy2000/each-problem/commit/30d85299eb395a3b45a43aa646f36749db541808) also separates distinguished sites from ordinary ones, but that result concerns H1, not Hamilton cycles. [Dyadic sole-exit jump law](https://github.com/eliottcassidy2000/each-problem/commit/425697214752ada6f30ec97aa3bfbbd9ad38c6fa) observes consecutive targets; the present polynomial gives exact survival and first-hit statistics instead. No general high-cycle deletion classification claimed.