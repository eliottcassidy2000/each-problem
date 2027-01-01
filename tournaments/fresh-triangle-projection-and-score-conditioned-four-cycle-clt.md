# A cyclic triangle switch hides Eulerian Walsh energy from all named scores

Take the uniform labeled tournament on $m$ vertices with skew signs $S_{ij}$. Write $\mathcal S$ for the entire **named** score vector, $D$ for its sorted version. Put $Z$ equal to the sum, over all unoriented simple 4-cycles of the complete graph, of the product of signs around the cycle. There are $N=3\binom m4$ distinct monomials, each with variance one.

**Results.** The fraction of the variance of $Z$ explained by $\mathcal S$ is $O(1/m)$. More strongly the conditional law of $Z/\sqrt N$ is asymptotically standard normal in probability over the scores, with convergence of every fixed conditional moment in $L^2$. In the [S420 skip model and notation](https://github.com/eliottcassidy2000/each-problem/commit/889542232314c7f84bba86b7b3cfda2f22e84d3d), the residual information after the full score histogram is
$$ I(M;T\mid D)\sim\frac{176}{81\ln 2}\,m^{-6}\qquad\text{(bits)}.$$
These are uniform-board and decorated-model statements, respectively. They do not assert a limit on each exceptional score class.

## 1. A projection lemma without score enumeration

Let $f$ be any linear combination of Walsh characters, each on at most $d$ incident sites and containing an edge whose endpoints both have support degree at least two. Coefficients need not be invariant. Then
$$\|\mathbb E(f\mid\mathcal S)\|_2^2 \le \frac{C_d}{m-d}\|f\|_2^2,\qquad m>d.$$

For each character $\chi$, fix one such edge $ij$ and choose any **fresh** site $u$. The event of a cyclic triangle $iju$ has indicator
$$ (1+S_{ij}S_{ju}+S_{ju}S_{ui}+S_{ui}S_{ij})/4.$$
Reversing the triangle there is a measure-preserving involution fixing every score and negating $\chi$. Hence $\chi$ has the same conditional expectation as
$$ -\chi(S_{ij}S_{ju}+S_{ju}S_{ui}+S_{ui}S_{ij}).$$
Average this replacement over all fresh $u$. Each term adds exactly one incident site: even when $ij$ cancels, neither endpoint disappears. Each output character has boundedly many preimages since its at most $d+1$ sites include the entire input and the distinguished triangle. For a given output, specifying the ordered triple $(i,j,u)$ and one of three pairs recovers the input by symmetric difference. Cauchy and Parseval thus bound the squared replacement norm by $9(d+1)^3\|f\|_2^2/(m-d)$. Now project. This applies in particular to **every nonempty Eulerian support** of bounded order.

Apply the lemma to $Z$, and also to every centered power of $Z/\sqrt N$. Products of cycles have Eulerian symmetric difference. For each fixed moment $h$, the unconditional expectation of $(Z/\sqrt N)^h$ tends to the Gaussian moment. Indeed nonzero tuples use every edge at least twice, hence at most $2h$ edges and at most $2h$ vertices by minimum degree two. Equality in the vertex count requires a 2-regular union with every edge repeated exactly twice, hence disjoint 4-cycles each used twice. These contribute $(h-1)!!+O_h(1/m)$ for even $h$, impossible for odd $h$. The rest cost $O_h(1/m)$ after normalization. In particular the $2h$-th moment stays bounded. The lemma gives $O_h(1/m)$ variance of every conditional moment. Subsequence extraction and Gaussian moment determinacy yield the claimed conditional weak limit. Conditioning on $D$ only contracts further.

## 2. The two-mark coefficient

In the cited model, skip slots $x=0,\ldots,m-1$ independently with probabilities $p_x=(1+(m-x)2^x)^{-1}$. For a fixed skip set $M$, the likelihood $f_M$ on the uniform labeled board is the average of $\prod(1\pm S_{ij})$ on a random injection of its forced slot graph. A skipped slot forces all arcs to earlier slots with a common convention. The likelihood is invariant under relabeling, so this is also the calculation on the induced unlabeled law. Work in nats until the end.

For fixed $x<y$ skipped, the components through four incident vertices are the constant, stars and the signed four-cycle. Indeed an isolated edge, triangle, odd-length path, triangle with pendant edge, diamond or complete four-graph admits an automorphism reversing the monomial sign (for the pendant case swap the two triangle vertices away from the pendant). Star sums are determined by $D$, since at each center they are elementary symmetric functions of that row of signs.

The coefficient on $Z$ is $\binom{x}{2}/N$: a forced cycle must use both centers and two leaves earlier than $x$, each contributing product $+1$. All terms on five or more sites have total squared norm $O_{x,y}(m^{-5})$ by the overlap argument below. Consequently
$$\|f_{\{x,y\}}-\mathbb E(f_{\{x,y\}}\mid D)\|_2^2
=\binom{x}{2}^2/N+o_{x,y}(m^{-4}).$$
Section 1 is crucial: orthogonality to the *linear* star span would not suffice for conditional projection onto a complete histogram.

For $f=f_{\{x,y\}}$, $q=\mathbb E(f\mid D)$, let $\Delta(f)=\mathbb E[f\log f-q\log q]$. Taylor expansion gives $\Delta(f)=\tfrac12\|f-q\|_2^2+O_{x,y}(m^{-9/2})$. Indeed the scalar remainder is globally bounded by a constant times $|t-1|^3$ for $t\ge0$. The variance is $O_{x,y}(m^{-3})$ and the fourth moment of $f-1$ is $O_{x,y}(m^{-6})$: in the expansion of four embedded centered terms every used vertex must occur twice, so at least half of the combined site count (at least 12) is lost to coincidences. Conditional Jensen handles $q$. Thus $m^4\Delta(f)\to4\binom{x}{2}^2$.

## 3. Uniform tail and mixture

For clarity, these bounds justify summation over moving slot sets. With $k\le6$ marked slots, $t=1+\max M\le 1+m^{1/10}$, two random embeddings sharing $v$ sites have at most $kv$ common forced edges. By Parseval the squared norm from supports using at least $s$ sites is at most
$$\sum_{v\ge s}2^{kv}\Pr(\text{overlap}=v)
\le \sum_{v\ge s}2^{kv}\binom tv^2/\binom mv
=O_k((t^2/m)^s)$$
for fixed $s$. The sign expansion on a fixed embedding has coefficients of magnitude at most 1. Use $s=3$ for the variance and $s=4$ for the remainder $U$ after constant and degree-two wedge $W$; every invariant term on three sites except the wedge vanishes. Then $q=1+W+\mathbb E(U\mid D)$ and $\|f-q\|_2^2\ll_k t^8/m^4$. The fourth moment of $W$ is $O_k(t^{12}/m^6)$ by the same four-copy wedge count (each coefficient $O_k(t^3/m^3)$, at most six surviving sites). Thus $\Pr(q<1/2)\ll_k t^8/m^4$. Above that threshold conditional relative entropy costs at most twice residual squared error; below, $f\le 2^{kt}$ bounds the conditional cost by $q\log(2^{kt}/q)\le kt\log2+1/e$, with zero cost when $q=0$. Therefore $\Delta(f)\ll_k t^9/m^4$.

Singleton likelihoods are exactly histogram-measurable. For fixed $k$, polynomial weights in $t$ have total marked probability $O_k(m^{-k})$ by $p_x\le 2^{1-x}/m$ for $x\le m/2$ and $p_x\le2^{-x}$ otherwise. Larger slots beyond $m^{1/10}$ cost exponentially little in that cutoff. Patterns with at least seven marks cost $O(m^{-7})$ by bounding expected forced edges by $(\sum x p_x)(\sum p_x)^6/6!$. For the retained normalized mixture, the no-mark mass exceeds $1/2$ for large $m$; Minkowski gives residual norm $O(m^{-4})$ since only $k\ge2$ contributes. Hence its loss is $O(m^{-8})$, and the omitted patterns cost $O(m^{-7})$ by joint convexity of relative entropy.

By the information chain rule, $\ln(2)I(M;T\mid D)$ is the mean of $\Delta(f_M)$ minus $\Delta(\mathbb E_M f_M)$. Only two marks remain at scale $m^{-6}$. Dominated convergence using the displayed polynomial envelope gives limiting coefficient
$$4\sum_{x<y}2^{-x-y}\binom{x}{2}^2=4\sum_{x\ge0}4^{-x}\binom{x}{2}^2=176/81.$$
For the last sum use $\sum\binom{x}{2}^2 z^x=z^2(1+4z+z^2)/(1-z)^5$.

The projection proof also shows why the edge-degree hypothesis matters: the wedge sum itself is a score function, and removing an edge incident to a leaf can erase a site, destroying the averaging gain.
