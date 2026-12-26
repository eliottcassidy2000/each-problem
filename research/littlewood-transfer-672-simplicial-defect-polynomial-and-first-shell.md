# Transfer 672 — the full simplicial Rédei defect polynomial and exact first-excess geometry

[Opus March 15 S90](https://github.com/eliottcassidy2000/math/commit/1850f26b570d7457dfabfaacc05bd1f6cae69039) proves the all-order 0/1 simplicial Hamilton-path dichotomy. Instead of just its constant term, retain the number of backward **physical core arcs** in each Hamilton ordering. This gives an exact binomial correction at every defect, an exact enumeration of the first nonzero defect class, and a Gaussian-binomial refinement on the near-transitive sheets.

## Definition and the whole cube

For T on n≥4 labels, let core(T) be its arcs occurring in at least one transitive triple. For an actual Hamilton ordering σ define d(T,σ) as the number of core arcs directed against that order (count each arc once, not each incident transitive triangle). Put
`F_T(x)=Σ_{σ Hamilton} x^{d(T,σ)}.`
Thus F_T(0)=sim_H(T), F_T(1)=H(T). Write N=(n−1)(n−2)/2 and K=(n−3)(n−4)/2.

**Exact theorem.**
`Σ_{T labeled} F_T(x) = n![(1+x)^N+(1−x)(1+x)^K].`

Proof: fix a physical order σ. It is Hamilton iff the consecutive arcs point forward, leaving precisely N independent orientations on the nonconsecutive pairs. Counting every backward arc, including noncore, gives (1+x)^N. By the source's elementary noncore lemma, an arc u→v outside the core necessarily has u beating only v and v losing only to u. There is at most one such arc for n≥4 (tails have degree1, heads degree n−2, distinct tails or heads force contradictory comparisons). All remaining sites form an arbitrary tournament D, with v→D→u→v. Conversely these uniform contacts ensure the return u→v is noncore; all other arcs are core because there are at least two internal sites.

If this return is backward in the Hamilton ordering σ, it cannot be used as a step. Since v has no other inneighbor, v is first; since u has no other outneighbor, u is last. Therefore σ is (v, Hamilton order of D, u), its only removed backward arc is u→v, and interior nonconsecutive pair orientations cost K independent bits. Before omitting that one backward arc the contribution was x(1+x)^K; after omission it is (1+x)^K. If the return is forward, it contributes zero to either backward count. This proves the displayed polynomial per fixed σ, hence for all n! physical orders.

The constant coefficient is 2n!, reproducing the archival theorem without any fitted enumeration. The linear coefficient is n!(N+K−1)=n!(n−2)(n−3). In the uniform distribution on ordered pairs (T,σ Hamilton), the marked-order D is essentially binomial: with B~Bin(N,1/2), its pgf is that of B plus (1−x)(1+x)^K/2^N. Thus the mean falls by exactly p=2^(K−N)=2^(−2n+5), and
`
TV(law(d),law(B)) = 2^(K−N) · max_j Pr(Bin(K,1/2)=j)
                 = binom(K, floor(K/2))/2^N.
`
The signed correction is the discrete first derivative of a unimodal probability mass; its total absolute variation is twice its maximum. This is exact, rather than an approximation from moments, and refers to H-weighted board sampling followed by a uniform Hamilton path.

## Classification of every first-excess board

Suppose F_T has a term of degree one. If T has no noncore arc, the Hamilton order itself has just one backward arc, say its positions i<j with j−i≥2. It is not the pair of global extremes (which would be noncore). Therefore T is an ordinal sequence of singleton sites with one nontrivial contiguous strong component of size l=j−i+1, 3≤l≤n−1. That component is a transitive order with its end-to-end arc reversed. Conversely every such board has a Hamilton order of degree one.

If T has noncore return u→v and σ uses it, every one of the m=n−2 internal vertices contributes one backward core arc (either v→that vertex after it, or that vertex→u before it), so d≥m≥2. The remaining case at degree one is σ=(v,π_D,u) without the return. The inner tournament D has just one backward arc in π_D, and can include the case where its own local extreme arc is reversed (still a core arc in the entire T). Thus the second family consists precisely of v→D→u→v with D an ordinal sequence of singletons around one near-transitive strong component of any size 3≤l≤m.

A near-transitive block l≥4 has a unique presenting total order: the unique noncore arc identifies its two ends and the remaining inner tournament is transitive. For l=3 it is a directed triangle and exactly three orders present it. Every Hamilton path of an ordinal join traverses its components in order, so the multiplicity at degree one is exactly one or three accordingly. For the strong wrapper the unique noncore arc identifies outer endpoints and the same argument applies inside D. The two types are disjoint (one nonstrong, one strong) and neither has a degree-zero order.

Counting choices of the interval position among the two orders gives
`
# {T : [x]F_T=3} = n!·(2n−6)/3
# {T : [x]F_T=1} = n!·(n−3)(n−4)
# {T : [x]F_T other positive value} = 0.
`
The first formula counts n−2 positions of a length-three strong interval globally plus n−4 positions inside D (zero for n=4), dividing by its 3 presenting orders. The second counts lengths l≥4, with Σ_(l=4..n−1)(n−l+1)+Σ_(l=4..n−2)(n−1−l)=(n−3)(n−4), including empty ranges. Thus the whole first-excess shell is now characterized at every order, not just its aggregate linear coefficient.

## A Gaussian-binomial deformation of the unique-section family

Take the actual near-transitive T_n with all forward comparisons in 0<1<...<m+1 except the return m+1→0. Every nontrivial Hamilton path is (S increasing, m+1,0, S^c increasing), S⊆[m]. The return is forward. Its core penalty is
`d=m+inv(S,S^c)`,
where inv counts pairs i∈S,j∉S with i>j. Each internal vertex contributes one external backward core arc and the rest are exactly binary Ferrers inversions. The unique path not using the return has d=0. Consequently
`F_{T_n}(x)=1+x^m Σ_{s=0}^m [m choose s]_x`
where the Gaussian binomial counts these inversion weights. Every nontrivial sheet has at least m defects, exactly m+1 paths attain the first nontrivial degree m (an initial segment S), and max degree is m+floor(m²/4). Each fixed-cardinality slice of nontrivial paths has its coefficient symmetry by reversal of the Ferrers rectangle; no geometric covering or monodromy group is inferred from this set bijection.

For a uniform nontrivial Hamilton path, independent fair subset membership gives exact mean inversion count binom(m,2)/4 and variance [3 binom(m,2)+2 binom(m,3)]/16 = m(m−1)(2m+5)/96. More explicitly write X_i∈{0,1}, a_i=X_i−1/2. The inversions expand to mean + Σ_i(2i−m−1)a_i/2 − Σ_{i>j}a_i a_j. The quadratic term has variance binom(m,2)/16, so at the scale m^(3/2) it disappears in L². The independent bounded linear terms obey Lindeberg, giving a centered Gaussian limit of variance 1/48 at that scale. This is the actual near-transitive conditional path measure, not a generic tournament distribution.

## Verification and cross-work

Independent direct enumeration of every labeled board n=4,5,6, marking each arc of every literal transitive triple and every Hamilton ordering with at most one defect, gave:
- n4: (degree0 count, degree1 count)=(1,0):48,(0,3):16.
- n5: (1,0):240,(0,3):160,(0,1):240,(0,0):384.
- n6: (1,0):1440,(0,3):1440,(0,1):4320,(0,0):25568.
In addition, for fixed natural Hamilton order across n=4..8, enumerate all 2,131,016 boards with free nonconsecutive bits (exact counts 8+64+1024+32768+2097152=2,131,016), count backward arcs, remove the unique noncore return when degree(0)=n−2,degree(n−1)=1 and the end arc is reversed. All histograms matched the binomial expression; at n8 the first three coefficients are 2,30,245. The per-board and per-mark ensemble checks are distinct.

Three archive lenses: [backward-tile tropical fundamental polynomial](https://github.com/eliottcassidy2000/math/blob/94a7a9711188de99c710678def37f997714c29fc/04-computation/tropical_fundamental.py) motivates preserving the entire defect grade; [silent tournament joint Poisson shoulders](https://github.com/eliottcassidy2000/math/blob/94a7a9711188de99c710678def37f997714c29fc/05-knowledge/results/shannon_silent_tournament_joint_poisson_shoulders_20261212.md) reminds that ordered physical carriers and pooled counts have different distributions; [five-site affine Royle correspondence](https://github.com/eliottcassidy2000/math/blob/94a7a9711188de99c710678def37f997714c29fc/research/tournament-five-affine-royle-correspondence.md) keeps the labeled multiplicity in a quotient. The peer's [marked C3 all-m split cocycle](https://github.com/eliottcassidy2000/math/commit/5406c6fff989d295eb6788978252320a6d8fd615) also retains an actual order of the C letters rather than only their multiplicities. Its base replay independently passed all 378 incoming paths and paired −1, closing transfer 670's primitive all-m question by the explicit chart lift in the distinct-vertex convention. It does not imply that just the defect polynomial detects higher homology.
