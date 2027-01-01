# Fixed chord budget: the optimal endpoint sets and leading Hamilton constant

Start on $1,\ldots,n$ with consecutive arcs up and all longer arcs down. Flip exactly $k\ge1$ distinct long arcs, so the new arcs are $i\to j$, $j\ge i+2$. Let $M_k(n)$ be the largest number of directed Hamilton paths in this family. All assertions are for **fixed** $k$ as $n\to\infty$.

**Theorem.** Write $r=k+1$, let $\rho$ be the positive solution of $r\rho+\rho^2+r\rho^3=1$, and put
$$
 C_r=\frac{1-\rho^2}{r\rho+2\rho^2+3r\rho^3}.
$$
Then
$$
 M_k(n)\sim k!\,C_r\,\frac{\rho^{2k}}{(1+\rho)^2}\,\rho^{-n}.
$$
Every sufficiently large exact maximizer is a matching from the first $k$ labels onto the last $k$. Every such matching attains the displayed leading term. This identifies the two endpoint sets, **not** which bijections win lower-order ties. It concerns this long-chord family, not all tournaments.

The starting points are the colored segment grammar, the collar reduction, the singleton-anchor lower construction and the single-chord optimization. The new step is a uniform comparison for **each successive gap before a pin**, with a strict loss for every gap above one. The run conventions agree with the [single-chord carrier](https://github.com/eliottcassidy2000/each-problem/commit/10b80bead7cfa289d80b228973566a55fc176235) and [singleton transfer](https://github.com/eliottcassidy2000/each-problem/commit/4e0ce57f12bd0c656763266be796707dd6a5084e).

## Run and boundary series

Cut a path at its used new arcs, in traversal order. Each remaining segment is a base path; color each vertex by its segment. Its maximal ascending runs are consecutive intervals, visited in descending physical order: disjoint intervals are ordered and a descent moves to a lower one. In a given color, two physically adjacent singleton runs are forbidden (their descending connector would be a reversed consecutive arc). That is the only obstruction in the base board. Conversely the physical list of colored run tiles, with cuts retained even between adjoining tiles of the same color, specifies all segments.

On a free interval with $j$ available colors, let $A_j$ count all such tilings, including the empty one. A singleton of one specified color immediately to the left changes the series to $B_j$: subtract the words starting with that singleton. Hence
$$B_j=A_j-zB_j,\qquad
 A_j=1+jzB_j+j\frac{z^2}{1-z}A_j,
 \qquad A_j=\frac{1-z^2}{1-jz-z^2-jz^3}.$$
A singleton at both ends of colors $c,d$ gives
$$\frac{A_j}{(1+z)^2}-\frac{\mathbf1_{c=d}}{1+z}.$$
Indeed exclude a final singleton of color $d$ using the same recurrence, with the empty middle forbidden when $c=d$. This last correction is analytic at $\rho$. Thus the coefficient of length $m$ for $r$ colors with $s=0,1,2$ singleton boundaries is asymptotic to $C_r\rho^{-m}(1+\rho)^{-s}$. The root is simple and alone on its circle by positivity and the distinct powers one and two.

## Why only bounded collars can compete

Paths missing a new arc use at most $k$ colors. Ignoring deleted connectors and endpoint conditions gives $O_k(\lambda_k^n)$ by the free series, with $\lambda_j$ the reciprocal positive pole of $A_j$. This includes all choices and orders of the used subset. A path using all $k$ needs distinct low endpoints and distinct high endpoints; a shared tail or shared head prevents it.

For any used new arc $i\to j$, the preceding segment ends at the top of its lowest run, say $[a,i]$. No label below $a$ has that color. The portion below $a$ therefore uses at most $r-1$ colors, and the portion after $i$ at most $r$. The cut is at tile boundaries. Summing over $a$ gives an upper bound
$$O_k\left(\sum_{a=1}^i\lambda_{r-1}^{a-1}\lambda_r^{n-i}\right)
 =O_k\left(\lambda_{r-1}^i\lambda_r^{n-i}\right).$$
By reversal the same bound holds with $i$ replaced by $n+1-j$. The singleton construction below has leading coefficient bounded away from zero for fixed $k$. Since $\lambda_{r-1}<\lambda_r$, all maximizers therefore have bounded low endpoints and bounded reflected high endpoints. In particular the two endpoint sets are eventually disjoint. The bounds apply even if there is a shared head-tail label before localization.

## The successive-gap inequality

Fix a traversal order using all $k$ new arcs. There are $k$ distinct colors with a low pin, and one color with no low pin. In ascending physical order let the low pins be $i_1<\cdots<i_k$, $i_0=0$. The $j$th pin must end a lowest run of its specified color. The gap $g=i_j-i_{j-1}$ comprises:

1. A free tiling of length $t=0,\ldots,g-1$ with only $j$ colors (the unpinned one and the $j-1$ previously introduced ones).
2. A single run of the new color of length $g-t$.

The new color cannot clash with its left neighbor. Keep as state only whether the previous pin run was a singleton. Its presence can only reduce the first count from $a_j(t)=[z^t]A_j$. The new state is singleton exactly for $t=g-1$. The same construction, reflected, handles the high end. For upper bounds these collars may be counted independently, ignoring any additional compatibility requirements. The free middle has the two limiting boundary factors just proved.

Discount each consumed site by $\rho$ to compare leading coefficients relative to $C_r\rho^{-n}$. At the end of either collar the continuation values for nonsingleton and singleton are $1$ and $b=1/(1+\rho)$. For an all-unit suffix of positive length the incoming state does not matter: a unit gap forces the next new singleton, costing a factor $\rho$. Thus with an optimal all-unit suffix the ratio of the continuation values (nonsingleton over singleton) is either $1$ or $1+\rho$.

Replacing a gap one by $g=h+1$ against this suffix has ratio at most
$$
 \rho^h D_j(h),\qquad
 D_j(h)=a_j(h)+(1+\rho)\sum_{t<h}a_j(t).
$$
For **all** $1\le j\le r-1$ and $h>0$, this ratio is strictly below one. Indeed
$$\sum_{h\ge0}D_j(h)z^h
 =\frac{(1+z)(1+\rho z)}{1-jz-z^2-jz^3}.$$
Write $\lambda=1/\rho=r+\rho+r\rho^2$. Then $D_j(0)=1$, $D_j(1)=j+1+\rho<\lambda$, and $D_j(2)=jD_j(1)+1+\rho<\lambda^2$ since $(\lambda-j)\lambda>1+\rho$. The recurrence for $h\ge3$ proves the rest, as $\lambda^3>j\lambda^2+\lambda+j$.

Now work backwards, replacing the suffix by the all-unit upper bound in **both** incoming states. All transition weights are nonnegative. The strict comparison above at the first nonunit gap gives a strict loss, whatever the preceding state. The optimal factor per collar is $\rho^k/(1+\rho)$.

## Attainment

Place the tails at $1,\ldots,k$ and heads at $n-k+1,\ldots,n$ in any bijection. Every one of the $k!$ arc orders forces singleton pins on both sides. Every segment has at least one pin. The free middle can have any valid colored tiling subject to the two boundary singleton tests. No deleted connector can occur within a segment: for every used arc its endpoints belong to two different consecutive segments. Hence the construction is exact for all-arcs-used paths. Each order has leading coefficient $C_r \rho^{2k}/(1+\rho)^2$; orders do not double count. For a bounded nonunit collar the preceding argument gives a strictly smaller coefficient for each order. There are only finitely many bounded charts up to the reflected high labels, so the comparison proves the stated eventual localization.
