# A single change of direction in a Collatz grid code

Let $T(x)=x/2$ for even $x$, $(3x+1)/2$ for odd $x$. Work in the actual positive basin of 1, identifying the two opposite arcs of $1\leftrightarrow2$ as one undirected edge. Root at 1. The result is a tree: every other label has a unique parent and finite path to 1. Nothing here presupposes that this basin contains all positive integers.

Inject the vertices of the $r\times r$ nearest-neighbor grid, $r\ge2$, into distinct labels. Count actual shortcut steps, charging inverse steps the same price. This is an **endpoint** model: different macros may share intermediate labels and may pass through other codewords. We compare minimum possible maximum cost per grid edge.

* If each macro is wholly forward **or** wholly backward, with the choice made independently on every edge, the exact answer is $r$. This remains true for an $r\times s$ rectangle, $s\ge r$.
* If each macro may go forward and then backward, the answer on squares drops to $\Theta(\log r)$. In fact the upper construction can make **both legs of every edge have the same length and the same odd count**, using a common junction in the basin of 1.

This distinguishes reversing arbitrary edges from allowing a direction change inside an edge. It is not a deterministic machine implementation: choosing a particular inverse branch is extra information.

## A finite grid test

Use the standard [grid bramble method](https://ics-archive.science.uu.nl/research/techreps/repo/CS-2010/2010-022.pdf#page=18). Here is the full variant needed. In the top left $(r-1)\times(r-1)$ square take all crosses (one row union one column). Add the entire last row and the last column minus its bottom cell. All these sets are connected and pairwise touch (intersect or are linked by a grid edge). Any transversal has size at least $r+1$: the crosses require $r-1$ cells, since fewer miss some row and some column, and the two additional disjoint sets each cost one.

Assign each grid vertex a connected subtree of a tree so adjacent vertices get intersecting subtrees. Then some host point belongs to at least $r+1$ of the subtrees. Indeed the unions over the touching sets are pairwise intersecting subtrees and have a common point. To see the Helly step, root the host and take the deepest among their nearest points to the root. Each other subtree contains it, by following the root path to any point of intersection with the selected subtree. The subtrees containing that common point index a transversal. Subdividing edges allows half-integral centers.

## No turn: a path is already optimal

With edge budget $L$ assign to label $x$ the entire subtree of descendants at distance at most $L$, including $x$. Adjacent labels are comparable, and the lower label belongs to both assigned subtrees. Each point belongs to at most $L+1$ assignments because it has only one chain of ancestors. Thus $L\ge r$. A macro crossing the original 2-cycle still has comparable ends if both lie on the path to the cycle; traversing the redundant $1\to2$ edge at the end takes it to 2, which is itself on every nontrivial path to 1.

For the upper bound put the rectangle in column order, with labels $2^{rs-1-(rj+i)}$ for $0\le i<r,0\le j<s$. The two positive coordinate moves are literally one and $r$ halvings. Unlike an infinite injective forward ray, this requires no divergence assumption.

## One turn: a ball replaces the chain

The shortest tree path between two labels goes forward to their first common ancestor, then backward. For budget $L$ assign closed balls of radius $L/2$. Adjacent labels give overlapping balls. Hence some ball contains $r+1$ distinct labels.

In fact every radius-$R$ ball has $O(\varphi^R)$ labels, $\varphi=(1+\sqrt5)/2$. A label divisible by three has only the doubling predecessor, which remains divisible by three. A label 1 mod 3 has only the doubling predecessor of type 2. A label 2 mod 3 has one predecessor of type 1 and at most one more predecessor of arbitrary type. Hence the maximum inverse level sizes at depth $k$ are at most $F_{k+2}$, by the Fibonacci recursion starting with 1 and 2. Descendant balls obey the same exponential bound. For an undirected ball, sum those bounds over ancestors at distances $j$, with remaining radii $R-j$. This is a geometric series. Rounding the center to a vertex costs at most one extra step. Therefore
$$
 L\ge 2\log_\varphi r-O(1).
$$

## A synchronized physical upper construction

Use the [inverse words and marked counts](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/inverse_words.tex#L1-L64), not just the existence of a binary tree. Among length-$H$ parity words with $k\ge1$ odd steps, each word is realizable backwards at exactly one unit residue of the target modulo $3^k$. Indeed
$2^H y=3^k x+C$ with $C$ a unit mod 3 (the last odd contribution is a power of two). The congruence suffices: undo even letters by doubling and odd letters by $(2y-1)/3$; the congruence forces integrality at the last odd and then recursively at earlier odds. Each inverse remains positive and has the required parity. Distinct words give distinct starts by determinism.

Take $k=\lfloor(H+1)/4\rfloor$, for $H\ge3$. Some residue therefore has at least
$$
 \binom Hk/\varphi_{\rm Euler}(3^k)
 =\tfrac32\binom Hk 3^{-k}
 \gg (4/3)^H/\sqrt H
$$
starts, by Stirling or the binomial modal probability at success probability $1/4$. **The maximizing residue can be realized in the known component**: take $y=5\cdot2^j$ with $0\le j<2\cdot3^{k-1}$. The powers of two cover the units, since $v_3(4^{3^i}-1)=i+1$ by cubing, and $5\to8\to4\to2\to1$. Since $y$ is not periodic these are first landings.

Choose $H=2\log_{4/3}r+\tfrac12\log_{4/3}\log r+O(1)$ rounded up with a sufficiently large constant. Assign any $r^2$ of those starts to grid sites. Go up to $y$ and down by the selected inverse word. This costs $2H$, counting both legs even if a shorter route exists. Every leg has $k$ odd departures in its forward reading. The code does not bound the magnitude of the hub by a small polynomial: its exponent $j$ may be exponential in $H$.

For contrast, using the [source's fixed-target proposition](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/inverse_words.tex#L425-L444) at $y=5,H=2k$ instead gives $\gg (4/3)^k/\sqrt k$ and hence $2H=8\log_{4/3}r+O(\log\log r)$. The moving-hub argument does **not** extrapolate a fixed-target estimate to arbitrary targets or to a different odd density.

## Fixed small labels also suffice for logarithmic cost

An elementary alternative, following the [mod-nine branch construction](https://github.com/eliottcassidy2000/each-problem/blob/f9727775c86792f3e75636b89d5a024a2a836e26/collatz/hyperbolic-heptagrid-fibonacci-sector-physical-embedding.md), starts at 5. For every unit $y$ choose the two $1\le j\le6$ for which $2^j y\equiv4,7\bmod 9$, respectively. The distinct labels
$$
 2^{6-j}(2^j y-1)/3
$$
are again units and map to $y$ in six steps with one odd departure. There are $2^b$ distinct starts at depth $6b$, with size bounded by $5(64/3)^b$. Taking $b=\lceil\log_2(r^2)\rceil$ gives polynomial-sized labels, a fixed hub and cost $12b$. One can also encode the entire nonnegative grid in this binary subtree: use the binary expansion after the leading 1 of one plus the Cantor pairing index as the address. Distinct depths cannot collide since 5 is nonperiodic. On the first $r\times r$ square the one-turn cost is $O(\log r)$, without requiring synchronized depths in the infinite version.

No claim about Collatz convergence or general computation follows.
