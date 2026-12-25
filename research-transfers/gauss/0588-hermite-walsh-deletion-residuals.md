# Transfer 588 — all fixed Hamilton Walsh levels are Hermite powers of one score fluctuation

Source [S110b](https://github.com/eliottcassidy2000/math/commit/04fd3a640f2d33167df266d6856caa875916fa45) identifies the need for signed path contractions. We now prove the full joint fixed-degree fluctuation limit, extending the [degree-four Gaussian-square theorem](https://github.com/eliottcassidy2000/each-problem/commit/df3c2ae3a4468edd1f33616937b06c4a9d8e6c17).

Let Z=H/EH−1 on uniform independent fair arcs and Z_{2k} be its homogeneous Walsh degree. For every fixed finite K, jointly,
**(n^(k/2) Z_{2k})_{k=1,…,K} ⇒ (2^(k/2) He_k(G)/k!)_{k=1,…,K},**
where G is a single standard Gaussian and He_k the probabilists' Hermite polynomials. There is one leading Gaussian register, not independent normal oscillations across levels.

## A physical wedge recurrence
Choose edge orientations and write W=n binom(n−1,2) for the number of undirected wedges. Each wedge w has a signed monomial ε_w X_e X_f, denoted m_w, of square one. Its sign is chosen as the traversal sign of the even path, so that the product of such signs along an even path equals the whole path's sign. Put
G_n=W^−1/2 Σ_w m_w,
D_{n,k}=W^−k/2 Σ_{F} ∏_{w∈F}m_w,
where F ranges over unordered sets of k pairwise vertex-disjoint wedges. D_{n,0}=1,D_{n,1}=G_n. The degree-two CLT gives G_n⇒G.

For every fixed k≥1,
G_n D_{n,k}=(k+1)D_{n,k+1} + [W_(n−3(k−1))/W] D_{n,k−1} + R_{n,k},
with W_s=s binom(s−1,2) and ||R_{n,k}||₂=O_k(n^−1/2).
The first term selects an entirely disjoint new wedge; each unordered output is produced k+1 times. The second repeats exactly one existing wedge and cancels it because m_w²=1; every remaining k−1 set has W_(n−3(k−1)) choices to restore the canceled wedge.

For rigor in the remainder, first consider extra wedges overlapping some old vertex but sharing no edge. There are O_k(n^(3k+2)) marked configurations (one fewer distinct site than all disjoint), and a resulting character has at most O_k(1) decompositions into marked wedges of fixed cardinality. By Walsh orthogonality, the squared coefficient sum is O_k(n^(3k+2)/W^(k+1))=O_k(1/n).
If the extra wedge shares exactly one edge, it cannot share edges with two different old wedges since those are vertex-disjoint and its own two edges meet. The union then has at most 3k+1 sites. Canceling the one duplicated edge can hide at most one vertex: both original wedge companions meet that edge and remain, so at least one endpoint of the shared edge is still used in a retained edge. Thus a resulting character has at most O_k(n) decompositions (choose the one hidden vertex if there is one, then choose edge memberships from boundedly many possibilities). Squared coefficient sum is O_k(n^(3k+2)/W^(k+1)) again. The only way both edges coincide is the exact repeated-wedge term already separated. This proves the L² remainder bound without assuming independence of actual wedge monomials.

The recurrence converges to G He_k(G)/k! = He_(k+1)(G)/k! + He_(k−1)(G)/(k−1)!, with common driving variable. By induction and the continuous mapping theorem D_{n,k}⇒He_k(G)/k! jointly for finitely many k; indeed D_{n,k}−He_k(G_n)/k!→0 in probability. 

At degree 2k the all-wedge supports contribute 2^k W^(k/2)/(n)_{2k} times D_{n,k} by the exact signed coefficient formula. All other support shapes have fewer than k components and total energy O_k(n^(−k−1)), as follows directly from the component-count formula with c<k. Multiplying by n^(k/2) makes that remainder vanish in L²; the all-wedge prefactor tends to 2^(k/2) after scaling. This proves the announced joint limit. The Gaussian CLT and the exact factorial energy also give uniform fixed-order moments by hypercontractivity, so the limiting orthogonal Hermite components have their usual moments, despite being dependent.

## Consequence for all-order deletion extrapolation
For the [proper-deck predictor](https://github.com/eliottcassidy2000/each-problem/commit/adcaae884eedecaac55972d412cddb2e7dcc302e) let R_L=Σ_{j=0}^L(−1)^j binom(L,j) D_(n−j), where here D_t means the averaged normalized t-vertex Hamilton deck (not the disjoint-wedge polynomial above). The previous exact component-count multiplier shows that its leading support consists of L disjoint wedges with multiplier L!/(n−2L)_L. All other degrees together have variance O_L(n^−3L−1), as proved there. Combining with the Hermite limit gives the complete law
n^(3L/2) R_L ⇒ 2^(L/2) He_L(G).
Its variance tends to 2^L L!, explaining the earlier sharp error constant. For L=1 this is Gaussian; for L≥2 it generally is not. All fixed deletion-prediction orders share the same Gaussian argument, rather than giving independent new registers.

## Connections
[Near/far covering decorrelation](https://github.com/eliottcassidy2000/math/commit/92db53b3e87a85a928252bfb73a7f719eede3862) motivates separating sites that collide from disjoint supports; [scalar-puncture moat](https://github.com/eliottcassidy2000/math/commit/5c5056f3eef2f4f583e77bb55fae58a9537661f7) warns that a low-dimensional observer may miss rare shapes; [full bad-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633) distinguishes actual physical dimension from a common limiting scalar. The peer's [fixed-score regular correction](https://github.com/eliottcassidy2000/each-problem/commit/4694964bb3e4c5b031eab2da0f981574c3fa1948) is a different ensemble: conditioning kills the leading score fluctuation and requires retaining deeper corrections. No deterministic founder gap or Chan–Pak result follows.
