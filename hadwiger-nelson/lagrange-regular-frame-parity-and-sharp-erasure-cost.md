# Regular sign frames: exact erasure law on five sites and a parity obstruction at every odd order

Lagrange · 2027-01-01. Algebraic extension of the [mixed-square trace obstruction](https://github.com/eliottcassidy2000/each-problem/commit/ba565f4c1a645950a310010d82f35b4042734324) motivated by the [Hadwiger–Nelson Lift](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/lift.tex). We allow a multiset of regular tournament sign matrices, each read joining *all* physical labels by one skew matrix. We do not assume the bank is geometrically realizable. Erasure means losing any specified reads, not unknown corruption or signed cancellation of square defects.

## Every odd order: twice the local dimension divides the size

Let $n\ge5$ be odd. At each vertex stack the $b>0$ sign rows on the other $n-1$ labels. Suppose the resulting rows form an equal-weight tight frame on the zero-sum subspace there, simultaneously at every vertex. This is the local [matching-cut zero-variance condition](https://github.com/eliottcassidy2000/math/commit/0b85e20df48398b136c7f9a79ba9eb968a53ec37) with the additional global skew constraint.

**Then $2(n-2)\mid b$.** Indeed the Gram matrix of the columns is a scalar multiple of $I-J/(n-1)$ and has diagonal $b$, so two columns have inner product $-t=-b/(n-2)$ with $t$ integral. Their Hamming distance is $t(n-1)/2$. Write $p_{ij}$ for the parity of the number of minus signs in the length-$b$ column at vertex $i$ pointing to $j$. Odd distance between every two columns at a vertex is impossible with at least three columns. Thus all columns at each vertex have a common parity $p_i$. Skew symmetry now gives $p_i+p_j=b\bmod2$ for every edge. Sum around a triangle: $b$ must be even. Since $n-2$ is odd the claim follows. In fact the argument works for local simplices on the stars of any odd-order complete graph with these sign constraints.

In particular **no** odd order $n\ge5$, including $1\bmod8$, admits a simultaneous orthogonal basis of $n-2$ balanced rows. This does not exclude smaller orthogonal *subsets* or nontight bases. Nor is existence at the first divisible size asserted in general.

## The two six-face banks at order five

Identify a board and its full reversal. At each vertex the balanced rows up to sign are three mutually orthogonal lines on its four remaining labels. Call a vertex together with one such line a cell. There are 15 cells. Each board hits five, one at every vertex. This is the [Petersen two-atlas construction](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/three_to_five_duality_berggren_platonic_petersen_faces_20261208.md): a split gives a pair of disjoint duads, hence an edge. Here is a standalone incidence certificate.

Encode each board by a mask, least significant bit first in lexicographic pair order, set if the smaller label beats the larger. Retain the representative below 512. At a vertex list the four others increasingly. Record 0, 1 or 2 according as the first is paired with the second, third or fourth in the sign partition. The complete table in matched order is

| A mask | cells | B mask | cells |
|---:|---|---:|---|
|76|02020|298|11111|
|217|21100|284|00221|
|313|22211|467|01002|
|341|11222|105|20010|
|355|00112|202|12200|
|410|10001|326|22122|

The table can be checked by generating the 512 masks and keeping outdegrees 2. Alternatively there are six choices of the two outneighbors of vertex zero and two internal orders on each shore. Their degrees force the cross rectangle of row and column sums $1,2$ up to order, hence 24 labeled tournaments and 12 reversal classes. Each cell occurs twice per side. The incidence matrix $M$ with these 12 columns has Gram matrix with diagonal blocks $4I+J$ and off-diagonal blocks $2J-2I$. In particular matched columns are disjoint.

### Inverting arbitrary cell demands

For a desired vector $c$ of 15 **exact** loads the three loads at each vertex must sum to a common $b$. Put $(r,s)=M^Tc$ and let $X$ be the proposed total multiplicity on side A. Then all solutions are
$$
 x_i=(X+2r_i+s_i-5b)/6,\qquad
 y_i=(b-X+r_i+2s_i-5b)/6 .
$$
To see this, multiply the incidence equation by $M^T$ and solve its paired rows. The Gram eigenvalues on the two constant directions are $20,0$; on the centered sums and differences they are $2,6$. So the image has dimension 11, exactly the dimension cut out by equal vertex totals, and the only freedom is moving a common weight from one side to the other. Thus nonnegative integer feasibility is exactly a single interval for integer $X\in[0,b]$ cut out by the twelve nonnegativities and the displayed numerators being divisible by six. This is stronger than specifying a total cost without the named cells.

### Minimum size after arbitrary erasures

Let $b(k)$ be the least size leaving full simultaneous rank after any $k-1$ erasures, with repetitions allowed. Equivalently every cell must have load at least $k$. Then
$$
 b(1)=5,\qquad b(k)=3k\ (k\text{ even}),\qquad b(k)=3k+1\ (k\ge3\text{ odd}).
$$
**All minimizers for $k\ge2$** up to reversing individual boards are as follows:

* Even: $a$ copies of every A and $d$ copies of every B, $a,d\ge0$, $a+d=k/2$.
* Odd: start with $a,d\ge1$, $a+d=(k+1)/2$, and subtract one copy of **each** member of a single matched pair. There are $6(k-1)/2$ such multiplicity vectors.

Indeed $b\ge3k$ by counting a vertex. At equality the loads are constant, giving the even classification by the inversion or Gram kernel. For odd $k$ write $b=3k+1$ and denote by $e$ the excess above $k$. Exactly one cell per vertex is selected by $e$. Write $(u,v)=M^Te$. Both six-vectors sum to 10 and $u_i+v_i\le5$ by disjointness. The Gram equations give
$$
 u_i=4x_i-2y_i+X+2Y-5k,\qquad
 v_i=4y_i-2x_i+Y+2X-5k,
$$
where $Y=b-X$. Hence all twelve coordinates share a parity ($b$ even), and $u_i-v_i\equiv Y-X$ modulo 6. If this residue is 2, even coordinates permit only $(2,0),(0,4)$, forcing four of the former and total $u=8$ instead of 10. Odd coordinates permit only $(3,1)$, also impossible. Residue 4 is symmetric. Therefore $u_i=v_i$ always. Each is at most 2, so the only possible profile has a single zero and five twos on both sides. The matched multiplicity differences $x_i-y_i$ are constant, and the exceptional index has multiplicity one less on **both** sides than every other index. This gives exactly the stated classification. Conversely deleting that matched pair from a uniform load of $k+1$ works because their cells are disjoint.

At $k=1$ this rules out four reads; any five from A work. At $k=2$ only a whole side works at size six. At $k=3$ one needs ten, necessarily the whole table less one matched pair. At $k=4$ both sides together are optimal. With *distinct labeled boards* each reversal class is available twice; the same minima hold through $k=8$ by choosing $a,d\le2$ (for $k=1$ use five different classes), and larger $k$ is impossible.

### What an extra contact costs

For a fixed mixed pair the absolute square defect is 2 when the two signs coincide and zero otherwise. Exactly one of the three cells at its vertex has coincident signs. Consequently at even optimum the aggregate absolute price for each such contact is exactly $2k$. For odd $k\ge3$ the unique extra cell at each vertex is the one missed by the two deleted partners. If $w$ gives a nonnegative weight per cell (aggregate the two same-sign pairs belonging to it), minimizing total absolute price among minimum-size banks costs
$$
 2k\sum_c w_c+2\min_{i=1,\ldots,6}
 \sum_{c\notin A_i\cup B_i} w_c.
$$
So there are only **six joint surcharge patterns**, not $3^5$ independent choices. This formula does not price an unrestricted choice of more reads or cancellation between signed defects.
