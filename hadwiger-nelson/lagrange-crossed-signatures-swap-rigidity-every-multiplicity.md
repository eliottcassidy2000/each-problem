# Crossed signatures: a census-free proof of the 18 banks, and rigidity at every multiplicity

The [six-color crossed-crown calculation](https://github.com/eliottcassidy2000/each-problem/commit/18df89dc6fc8a8e389925f91a82640aa1c20c7f3) counted the maximum banks by exact cover. Here is a structural replacement. It also explains why a real linear argument alone can leave extra modes in the smallest case.

## Model and result

Use $q\ge3$ labels and $q(q-1)r$ named sites, $r\ge1$. A vertex x is a word with each label appearing $(q-1)r$ times. Two words cross if each **ordered** off-diagonal label pair appears r times and no diagonal pair occurs. A bank contains no crossing pair.

**Theorem.** For $q=3$ and every r, or more generally whenever $(q-2)!\mid r$, the largest bank has size $|V|/q$, and every largest bank is
$$\{x:x_i=a\}.$$
Thus the six-site graph has exactly 18 maximum banks of size 30. For 12 sites and three parts the answer is 36 banks of size 11,550. The generalization fixes the off-diagonal multiplicities, not just nonemptiness. This is a statement about the abstract relation; it does not assert simultaneous geometric realization.

Take a matrix with q rows whose columns list all label permutations equally often. The rows form a clique. Random site permutation makes each row uniform, proving the bound, attained by the displayed families. At equality the indicator f sums to one on every such clique, since every image under a site permutation has positive probability. The same reasoning works on any q-clique.

## The common swap

For two named sites i,j with ordered labels a,b distinct, define the change
$$D(x)=f(x)-f(x^{ij}),$$
where the superscript swaps those sites. For any crossed y with reversed labels b,a at i,j, one has
$$D(x)=-D(y).$$
Indeed complete x,y to a uniform permutation matrix as above. For each ordered first-two label pair, distribute the remaining labels in all orders equally often, prescribing **identical** lower entries in columns i,j. Now exchanging these two columns changes just x,y, so subtract the two clique equations.

In particular $D(x)=D(x')$ whenever a common such y exists (with b,a at i,j for both comparisons). If $x'$ exchanges two other, differently labeled sites of x, it suffices to put the **same** third label c there in y. Fill all other positions by the remaining row quotas. This is possible if neither required cell was exhausted by i,j.

### All cases except (3,1)

When $r\ge2$ there is room even in the two cells already used once. Indeed $r=1$ is excluded in this section by the theorem's divisibility condition when $q\ge4$. So in all cases of this section every such exchange is possible, and D depends only on i,j,a,b by connectivity under swaps.

Call a site pair active if at least one such change is nonzero. Two disjoint active pairs are impossible: assign their respective labels simultaneously (the multiplicities allow this), then swap either or both. The four values are $u,u+d,u+e,u+d+e$ with $d,e=\pm1$, not all Boolean. On the other hand the inactive transpositions generate equivalence classes of interchangeable sites, since $(ij)(jk)(ij)=(ik)$. Thus the active graph is complete multipartite. It has an edge since f is not constant. With at least four sites, a nonempty complete multipartite graph with no two disjoint edges is a star: two parts of size at least two are impossible, and two singleton parts together with two other sites also give a matching. All but one site are interchangeable. The density $1/q$ selects exactly one label at the exceptional site.

## The exceptional six sites: cancel first, then use Booleanity

Now $(q,r)=(3,1)$. Fix a label a and let $\tau$ exchange the other labels b,c globally. Put $g_a(x)=f(x)+f(\tau x)$. This depends only on the pair A of sites carrying a.

To prove this, swap a b-site i and a c-site j. For words with b,c fixed in that order on i,j, D is unchanged by exchanging b,c on the two remaining non-a sites: a common y puts a at both those sites, and b,c on the old a-sites. Apply this to x and $\tau(x^{ij})$. Their D values agree, exactly saying that $g_a$ is invariant under the swap. Such swaps generate all arrangements with A fixed. Write the resulting pair function as $g_a(A)\in\{0,1,2\}$.

For every perfect matching of the six sites, $g_a$ sums to 2 on its three pairs. Indeed those pairs can be the three a-blocks of a crossing triangle: on each pair use the two permutations placing a in the appropriate row. Add the original and globally relabeled triangle equations. For one fixed matching the sum also counts **all selected labelings of that matching**, by grouping the six labelings according to the pair assigned a. Exactly two are selected. Hence for any given pair A, summing over a gives $\sum_a g_a(A)=2$.

A pair function with constant perfect-matching sum is of the form
$$g_a(\{i,j\})=w^a_i+w^a_j,\qquad\sum_i w^a_i=2.$$
Indeed the three pairings of any four sites have equal sums by completing with the remaining pair. Thus $g(ik)-g(jk)$ is independent of k outside i,j. Equivalently $w_i=(g(ij)+g(ik)-g(jk))/2$ is independent of the auxiliary pair (change one auxiliary index at a time). All weights in a row are integers or all are strict half-integers. Also $\sum_a w_i^a=1$ by the pair sums over labels.

The possibilities for one row, up to permuting sites, are
* $(2,0,0,0,0,0)$,
* $(1,1,0,0,0,0)$,
* $(-1/2,1/2,1/2,1/2,1/2,1/2)$.

For integer weights a negative would force the other five to be at least its absolute value, too much. For half-integers all positive is too much, so one is negative and the other five must be at least its absolute value, forcing the list.

The first row type gives a dictator immediately: precisely the pairs through its marked site have value 2. Otherwise the number of half-integral rows is even.

* With none, the three two-site supports partition the six sites. Take exactly that matching. Both selected labelings are forced to give each of the three pairs its prescribed label, impossible for two distinct labelings.
* With two, their negative sites i,j must be distinct: otherwise the integer row would need weight 2 there. Call these labels a,b respectively. The c-row has ones exactly at i,j. When i,j are in different pairs, the pair at i can have b or c, the pair at j can have a or c, and the remaining pair can have a or b. The two selected labelings are therefore exactly those with $(x_i,x_j)=(b,c)$ or $(c,a)$. But one can put $(x_i,y_i)=(b,c)$ and $(x_j,y_j)=(c,a)$ and fill the other four sites by the four remaining off-diagonal pairs. Then both x and y are selected and cross, a contradiction.

This eliminates the extra antisymmetric freedom without a rank calculation, a propagation search or a Boolean enumeration. The distinction is essential: invariance of the **two-term sum** does not initially imply invariance of the original derivative.

Finally, maximum banks for distinct marked site-label pairs are distinct by direct filling. There are $q^2(q-1)r$ choices.