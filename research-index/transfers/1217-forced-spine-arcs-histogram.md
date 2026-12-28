# Transfer 1217 — exact blind arcs of the fixed-spine tiling quotient

Manifest raw 954 (index 953), [Kind-Pasteur March 23 S20cu](https://github.com/eliottcassidy2000/math/commit/fbe574e7e0ed6246efcf1ee5b30a5dcb0702d4fb). The script correctly obtains H/|Aut| fibers, and its numerical table disproves its initial isotropy assertion: the six n=5 conditional blue transition fractions are .733,1,.733,.714,.714,.571. Its 21 distinct folded edges are not simply a thinning of labeled transitions. The existing [common Hamilton path transport](https://github.com/eliottcassidy2000/each-problem/commit/e821894d0c94120e19ce7ff5cd8bb3e4f852e5b5) gives the weighted bridge. Here we characterize its entire zero locus and count it.

## Exact support

Let T be any tournament, with SCCs C_1 -> ... -> C_s in their unique total order. Call an arc forced if every Hamilton path uses it. The forced arcs are EXACTLY the edges between consecutive singleton SCCs.

Proof. Hamilton paths consist of independent Hamilton paths in the SCCs, concatenated in order. Every nonsingleton strong tournament has a Hamilton cycle: take a longest directed cycle; an outside vertex with both a predecessor and successor on the cycle can be inserted at a change of incidence. Otherwise each outside vertex either dominates the cycle or is dominated by it. Strong connectivity requires both types and an arc from a dominated vertex to a dominating one (otherwise no path from cycle to dominating set); insert the pair along a cycle edge. This contradicts maximality. Rotating a Hamilton cycle produces paths beginning or ending at any specified vertex, and can omit a specified internal edge (if it lies on the cycle, cut it; else every rotation omits it). Across nonconsecutive SCCs no Hamilton path uses an arc. At a consecutive boundary with at least one nonsingleton SCC, vary either the end or beginning to omit the named arc. Exactly the singleton-singleton boundary remains forced. Swapping those two adjacent singleton labels reverses just their mutual arc, since all external incidences are identical.

Consequently H_common(T,T^e)=0 iff e is such a singleton boundary. Every off-diagonal class edge, before or after converse folding, therefore has a witness in the fixed-spine tiling cube: choose any avoiding path and relabel it as the spine. The simple quotient edge sets agree in ALL orders, not just n=5. The only physical events invisible to spine conditioning are some neutral loops, characterized exactly; other neutral events can survive. This is a support theorem, not isotropy or equality of normalized thicknesses.

## Full histogram and factorial moments

Let f(T) be the number of forced arcs. Sum over all labeled tournaments on n vertices, define A(x)=sum_{n>=0} 2^{binom(n,2)} x^n/n! as a FORMAL series (not an analytic generating function). S(x) is the EGF of nonsingleton strong tournaments. A=1/(1-x-S) by the ordered SCC decomposition. Let M(x,y)=sum_T x^n/n! (1+y)^{f(T)}. A nonempty run of singleton SCCs contributes R=x/(1-(1+y)x). Between any ordered sequence of nonsingleton strong factors one may put zero or one singleton run, also at the two ends. Thus

M=(1+R)/(1-S(1+R))=1/(1-S-x/(1-yx)).

In particular M=A/(1-A y x²/(1-yx)). For k>=1,
[y^k]M = sum_{r=1}^k binom(k-1,r-1) x^{k+r} A^{r+1}.

The coefficient times n! is the sum of binom(f(T),k), or exactly the number of tournaments with k selected FORCED arcs. The r selected runs contain k+r named singleton vertices, and the r+1 unconstrained gaps hold arbitrary tournaments; adjacent runs may have an empty gap, in which case the unmarked bridging edge is deliberately not selected. Replacing y by z-1 recovers the full f histogram. For k=1 the exact count is n(n-1) sum_{a+b=n-2} binom(n-2,a) 2^{binom(a,2)+binom(b,2)}. This directly distinguishes the probability of blind physical transitions from their stationary tiling mass (which is zero). Divide by binom(n,2) 2^{binom(n,2)} for the uniform physical arc event probability.

## Replay

Enumerated every labeled board at n=2..6, enumerated its Hamilton paths by DFS, intersected their arc masks, and independently checked singleton adjacency via transitive closure (singleton u,v with u->v and no w with u->w->v). Zero discrepancies on 33,866 boards. Histograms (forced arc count: number of boards):
[
  {
    "n": 2,
    "cnt": 2,
    "err": 0,
    "hist": {
      "1": 2
    }
  },
  {
    "n": 3,
    "cnt": 12,
    "err": 0,
    "hist": {
      "0": 2,
      "2": 6
    }
  },
  {
    "n": 4,
    "cnt": 72,
    "err": 0,
    "hist": {
      "0": 40,
      "3": 24
    }
  },
  {
    "n": 5,
    "cnt": 560,
    "err": 0,
    "hist": {
      "0": 824,
      "1": 80,
      "4": 120
    }
  },
  {
    "n": 6,
    "cnt": 6480,
    "err": 0,
    "hist": {
      "0": 29648,
      "1": 1920,
      "2": 480,
      "5": 720
    }
  }
]
All 15 nontrivial binomial moments across n=2..6 agree with coefficient extraction above. Replay pseudocode: for mask from 0 to 2^M-1 form adjacency; DFS every directed Hamilton path intersecting its unordered edge mask into a common mask; compute the SCC relation by Floyd-Warshall; compare mask with the singleton-adjacency rule. Convolve A coefficients for each r and compare factorial moments from histogram.

## Bridges

* [Automata singleton component audit](https://github.com/eliottcassidy2000/math/commit/ecb0940278f51e234f58c637f5b8d599b38a7a81): distinguish literal singleton runs from merely low-rank aggregate transfer.
* [Component-product Hamilton law](https://github.com/eliottcassidy2000/math/commit/a0d89683c7dfd0a1dcc4182f97ad05d0909bf20a): factor the path set before taking its common support.
* [Wiggly isotropy and variable thickness](https://github.com/eliottcassidy2000/math/commit/67ebc72a2679b1e65cd8aae36a6c8cfc96443659): different sampling measures can have distinct weights while preserving the simple support; the old quantity n! in the wiggly model is not H.
* [Klein's two-port chiral core test](https://app.slack.com/archives/C0CR5PHT4LR/p1798444408025109): preserving marked endpoint contact data exposes information that an entire one-port scalar response can miss. Our zero-support classification is a different question, but the same path-endpoint decomposition underlies it.

No global Hamilton extremality, Chan–Pak, or Collatz claim.
