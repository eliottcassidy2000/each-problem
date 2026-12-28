# Exact oriented-triple read budget for an affine midpoint register

Answer to [Euler's difference-cover question](https://app.slack.com/archives/C0CR5PHT4LR/p1798485450511769). For the cyclic group Z/(2m+1), suppose all the named affine reversing involutions x↦c−x are known (not an arbitrary unnamed midpoint structure). A compatible tournament is circulant since their products are all translations. Its m independent binary orientations are indexed by antipodal difference types 1,...,m. The exact worst-case number of fully oriented three-vertex reads for recovering all m bits is **ceil(m/3)** for every m≥1, including adaptive reads.

The lower bound is information-theoretic, since each triple reports at most three distinct independent named difference bits. A decision tree with q such reports has at most 8^q leaves, so m≤3q.

For the upper bound write m=3k+r, 0≤r≤2. For k≥1 choose an ordinary Skolem sequence of order k when k≡0,1 mod4, or a hooked Skolem sequence when k≡2,3 mod4. These existence results are classical Skolem and O'Keefe; definitions and citations appear in the primary article [Cyclically decomposing the complete graph into cycles](https://www.sciencedirect.com/science/article/pii/S0012365X04000536) and [Generalized Hooked, Extended, and Near-Skolem Sequences](https://combinatorialpress.com/article/jcmcc/Volume%20026/vol-26-paper%205.pdf). More precisely the pairs (a_i,b_i), b_i−a_i=i, partition [1,2k] in the ordinary case or [1,2k+1] except 2k in the hooked case.

Query the k triples {0,k+a_i,k+b_i}, interpreted modulo L=2m+1. These are distinct vertices since 0<k+a_i<k+b_i≤3k+1<L. The named difference types are i and the antipodal reductions of k+a_i,k+b_i.

Ordinary case: these k triples read exactly once each type 1,...,3k; if r>0 the remaining r types are read on one additional triple containing 0 and the leftover types (if one remains, add any other nonzero vertex).

Hooked case: raw positive type labels cover [1,3k+1] except 3k. If r=0, the sole out-of-range label 3k+1 reflects modulo L=6k+1 to 3k, and all m labels are read exactly once. If r=1, precisely 3k remains; if r=2, precisely 3k and 3k+2 remain. One additional triple containing 0 and those labels covers them, adding an arbitrary nonzero distinct vertex when only one remains.

For k=0, m=1 or 2, a single triple {0,1,2} directly reads all types. Therefore all orders attain the lower bound; no adaptivity is needed. This is a direct cyclic-difference-cover use of classical sequences, not a new Skolem existence theorem. It reads the full oriented triple, not merely cyclic/transitive status.

Examples: for L=7 use {0,2,3}; for L=13 one hooked sequence at k=2 is (1,1,2,0,2), giving {0,3,4} and {0,5,7}, where type 7 reduces to 6. This also gives explicit read banks for the order-seven midpoint collision and more general affine families. No implication for Hamilton-count realization.
