# When a gap forest is exact and when merging to runner labels loses quadratically

This answers two different questions suggested by the [circle cut bound](https://github.com/eliottcassidy2000/each-problem/commit/cd668c65acf2b6e6a36b2cea930f0b17318c7f21) and [residue spans](https://github.com/eliottcassidy2000/each-problem/commit/be7ec0ed4f026b7bb07a897ac0b81fa7158a272f). There are two spaces: **starts** at a fixed time and **times** at a fixed origin.

## I. A single tree for all widths on the start circle

For integer labels $E$, time $t$ and $0<x<1$, let $a_x$ be the length of starting points of clockwise open arcs of length $x$ missing $\{et:e\in E\}$ modulo one. Put a weight $\|(e-f)t\|$ on each pair, where the bars denote circular distance to zero. Let $T$ be any minimum spanning tree. Then

$$a_x=\left(1-x-\sum_{d\in T}\min(x,w_d)\right)_+.$$

Indeed, start with $x$ at the root. On adding a child to any rooted tree, the new forbidden starts cost at most $\min(x,w_d)$ by translating its parent's forbidden arc along the shorter direction. A minimum spanning tree minimizes this cost simultaneously for all $x$ by the cut algorithm (or Kruskal: the number of tree edges up to any threshold is vertices minus components of the threshold graph). Conversely order the phases around the circle and omit a largest circular gap $G$. The resulting path uses distances at most the remaining gaps $g$, so its capped cost including the root is at most $x+\sum_{g\ne G}\min(x,g)$, removing just one copy of $G$. If $G\ge x$ this is the actual forbidden length $\sum_g\min(x,g)$. If $G<x$ the circle is covered anyway. This includes coincident phases and a one-label bank. In particular one set of $|E|-1$ edge weights determines the entire gap multiset: append $1-\sum_{d\in T}w_d$ (take $x=G$ and use the omitted-gap path, or the same upper and lower bounds at $G$; the singleton is immediate). To see the multiset assertion directly, every non-omitted gap is at most $1/2$, and the omitted-gap path achieves total length $1-G$, the minimum by the arc bound at $G$. All minimum spanning trees have the same weight histogram.

**An uncapped-radius, clipped-cost certificate.** At $t=a/b+h$, take the increasing paths inside each residue class of labels modulo $b$. Let $D_b$ list their consecutive **within-class** differences with multiplicity, $r_b$ the number of occupied classes. Either attach the paths by arbitrary edges or account for one root per class. Then for every $h$, with **no** $1/(bW)$ restriction,

$$
 a_x\ge\left(1-r_bx-\sum_{d\in D_b}\min(x,\|dh\|)\right)_+
 \ge\left(1-r_bx-\sum_{d\in D_b}\min(x,d|h|)\right)_+.
$$

In particular with $S_b=\sum D_b$, $r_bx<1$, the full open radius $(1-r_bx)/S_b$ is certified (infinite if the denominator vanishes). The exact separated-cluster identity need not hold that far. Collars may overlap: merge them, do not just add their lengths. Clipping gives more: for $E=\{0,2,4,6,W\}$ with odd $W>6$, $b=1,x=1/4$, pay at most $1/4$ for the last edge. The radius is at least $1/12$ at every height instead of $3/(4W)$ by the raw span.

For sorted $e_1<\cdots<e_n$, let $L_i,R_i$ be the residue sets to the left and right of the cut after $i$. Then
$$S_b=\sum_{i=1}^{n-1}(e_{i+1}-e_i)|L_i\cap R_i|.$$
Each class pays exactly between its first and last label. Thus only the number straddling each cut is needed, or upper bound it by $\min(i,n-i,r_b,n-r_b)$ since each straddler costs a repeated label. The incidence is real. The supports
$$
 (0,1,5,7,8,10,13),\quad(0,1,3,6,8,9,13)
$$
share the entire multiset of positive pair distances
$(1,1,2,2,3,3,3,4,5,5,5,6,6,7,7,8,8,9,10,12,13)$, adjacent gap multiset $(1,1,2,2,3,4)$ and named mod-2 counts $(3,4)$. But $S_2$ is 22 versus 20, and at $25/48$ the actual largest gaps are $15/48$ versus $17/48$, on opposite sides of $1/3$.

**Check.** For all 255 subsets of integer intervals $[0,W]$ with both endpoints and $1\le W\le8$, all reduced times in $[0,1)$ through denominator 18 and $x=1/q$, $2\le q\le7$, Kruskal's capped cost clipped at one matched direct sums of clipped circular gaps in 156,060 integer-scaled tests.

## II. No bounded cycle loss on the time circle, even at near-linear height

Now the event at runner $v$ is the **comb** $A_v=\{t:\|vt\|<1/(2n)\}$, with one label for the whole comb. For $n$ distinct speeds put $U=|\bigcup A_v|$, $M=\max_{v\ne w}|A_v\cap A_w|$, and $H=1-\max_T\sum_{vw\in T}|A_v\cap A_w|$ (Hunter's tree upper bound).

For arbitrarily large $n$ there are primitive banks with speeds $O(n\log n)$, positive uncovered measure and
$$
 H-U\ge \tfrac14-o(1),\qquad M\le 2/n^2.
$$
Consequently even to account numerically for the missing overlap credit one needs $\Omega(n^2)$ more pair terms. A tree plus boundedly many extra edges cannot do it. This does **not** license subtracting arbitrary cyclic overlap terms as a valid upper bound.

Choose a pool of $2n$ different primes larger than $n$ and $O(n\log n)$ by the prime number theorem. Conditional on $\{vt\}$, the phase $\{wt\}$ for a distinct pool member is uniform over a translated $v$-grid, so the pair mass is at most $(1/n)(1/n+1/v)\le2/n^2$. Thus every $n$-subset has $H\ge1-2(n-1)/n^2$.

At a given time let $J$ be the number of pool hits. Its integral is 2. A uniform $n$-subset misses every hit with probability
$$\binom{2n-J}{n}/\binom{2n}{n}.$$
This function is discretely convex in $J$ by Pascal's identity twice, with zero continuation when the upper index is too small. Its time average is at least its value at 2, i.e. $(n-1)/(2(2n-1))$. Hence some subset has at least that much uncovered length. Its individual interval components have exact Hunter cost by cutting at an uncovered point, in sharp contrast with the runner labels.

More generally use $mn$ primes $\ge mn$, $m\ge2$ integral. The same proof gives missing length at least $\binom{mn-m}n/\binom{mn}n=\prod_{i<m}(1-n/(mn-i))$, and $M\le(1+1/m)/n^2$. Taking $m=\lceil\log n\rceil$ makes the length bound $e^{-1}-o(1)$ at height $O(n\log^2 n)$. The quadratic order is optimal since the first two inclusion-exclusion levels always give $H-U\le(\binom n2-n+1)M$.

For an explicit high-speed version take $v=(2n)^j$, $0\le j<n$. The events read independent first/last digit tests on separate base-$2n$ digits, so $M=1/n^2$ and $H-U=(1-1/n)^n-(n-1)/n^2$ exactly. No assertion that this is maximal at that duty or a general lonely-runner bound.
