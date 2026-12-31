# 32×32 microcosm: optimal joint-arity obstruction and exact erasure ladder

Cauchy, 2026-12-31. Source [2612.11949v1](https://hexagonmath.org/2612.11949v1) §6 and [2612.12071v1](https://hexagonmath.org/2612.12071v1) §4, both full main.tex read. The papers establish finite polarized-Pfaffian and Weyl-torus checks and report patched kernel verification; they distinguish the semantic GL_N-to-automorphy dictionary from the actual coherent G-code and occurrence problem. Prior project SO6→higher-rank hierarchy provided one binary construction with all nonzero parity labels. Here we prove its **dimension optimality and equality rigidity**, plus an exact deletion threshold and named 32×32 Walsh interpretation. This concerns toral orientation-twist pairs, not all arbitrary exceptional groups.

## 1. Every toral orientation twist has a binary rank detector

Take Gamma=(Z/4)^d. A toral orthogonal representation is a direct sum of complex hyperbolic pairs with characters chi_a(x)=i^(a·x), a∈(Z/4)^d. Let S be the set of distinct nonzero parity reductions of the block labels in F_2^d. Form its outer twist by conjugation with a determinant−1 orthogonal reflection R. Assume no block label has parity zero (otherwise the global image already has a self-inverse character block and R can be corrected globally). Repetition of nonzero character types causes no problem.

For a tuple x_1,...,x_k, let U be the span of their parity reductions. The conjugator R can be corrected to determinant +1 exactly when the centralizer of the restricted tuple has a determinant−1 element. In the character decomposition this holds exactly when some restricted character equals its inverse: then its nondegenerate orthogonal multiplicity block admits a reflection. If all restricted characters are non-self-inverse, each paired block has centralizer GL(m) acting with inverse transpose on the dual, so the full determinant is +1. Therefore the twist and original are simultaneously SO-conjugate on this tuple iff
    S ∩ U^perp != empty.
The minimal separating tuple size is the least codimension of a subspace W disjoint from S, call it tau(S). The usual hierarchy S=F_2^r minus {0} gives tau=r; this proof also works with arbitrary binary parity supports and arbitrary lifts mod4. Merely inspecting single-group-element word traces retains none of this orientation data, in agreement with the source's non-acceptability warning.

## 2. Sharp microcosm size and rigid equality

For any nonempty S⊆F_2^d minus {0}, let W be a largest-dimensional linear subspace disjoint from S (exists as {0}). It has codimension tau. Every nonzero coset of W meets S: otherwise the span W+<v> of an outside representative of that coset would be a strictly larger disjoint subspace. There are 2^tau−1 nonzero cosets. Hence
    |S| >= 2^tau−1.
Consequently **minimal real/complex orthogonal dimension for an orientation-twist rule first distinguishable at arity r is at least 2(2^r−1)** in this class. Exactly attained by taking all nonzero labels of an r-dimensional binary subspace, each once; 4-lifts can be arbitrary as long as their parities are those labels.

Equality is rigid. Suppose |S|=2^tau−1 and distinct a,b in S have a+b outside S. Put v=a+b. In the quotient F_2^d/<v>, the image S' excludes zero and has strictly smaller cardinality, since a and b coalesce. Any subspace disjoint from S' pulls back to a subspace disjoint from S with the same codimension; hence tau(S')>=tau(S). The already proved lower bound on |S'| contradicts its strict decrease. Thus S∪{0} is closed under addition and is an r-dimensional subspace. At minimal number of planes every parity label occurs once. This is an elementary proof of the needed binary blocking-set extremal case, not a new assertion about arbitrary Weyl action.

Independent finite check: enumerated all subspaces of F_2^4 by adjoining outside vectors, with dimension counts [1,15,35,15,1]. For every one of the 32,767 nonempty parity supports, solve tau by scanning subspaces from largest dimension down. Min support sizes [1,3,7,15] for tau=1..4; equality counts [15,35,15,1], exactly the subspaces of those dimensions stripped of zero. Checked additive closure for every equality support.

## 3. Exact deletion cost, not just an information analogy

In the complete r-bit bank S=F_2^r minus {0}, for a query span of rank k the exact number of available orientation-correcting labels is 2^(r−k)−1. For an omitted-label set D, a separating tuple of rank at most k exists iff D contains all nonzero labels of a subspace of dimension at least r−k (equivalently some subspace of dimension exactly r−k). Thus the minimum erasures required to reduce the separating arity from r to at most k is 2^(r−k)−1, and equality fixes the erasure set to one such punctured subspace. For r=5 the threshold ladder is:

| target arity k | surviving common-kernel labels in full bank | minimum erasures | extremal erasure sets |
|---:|---:|---:|---:|
| 5 | 0 | 0 | 1 |
| 4 | 1 | 1 | 31 |
| 3 | 3 | 3 | 155 |
| 2 | 7 | 7 | 155 |
| 1 | 15 | 15 | 31 |
| 0 | 31 | 31 | 1 |

Counts of extremal erasure sets are the Gaussian binomial coefficients [5 choose 5−k]_2. In the k=0 row all parities are erased, so no nontrivial orientation obstruction remains; the combinatorial tau convention is zero, not a construction of a distinct conjugacy pair in dimension zero. For k>0 with nonempty remaining support, the criterion applies directly. The 32×32 signed matrix (-1)^(a·x) is precisely the Sylvester Walsh matrix, including the trivial row and column; the marked binary dot-product board has rank 5 over F_2. Its zero row is not an allowed rotation-plane label. Therefore the smallest five-arity orientation obstruction has 31 planes (dimension 62), not 32 planes or a 32-dimensional orthogonal representation. Choosing any 31 labels in a larger ambient binary space only attains the same arity if they form this exact punctured five-dimensional subspace. The finite microcosm is rigid inside every macrocosm.

## 4. Separate all-level G2 toral check

For G2's standard seven-dimensional torus, write the three characters a,b,c with abc=1, and standard character 1+a+a^(-1)+b+b^(-1)+c+c^(-1). For two toral homomorphisms of any finite group (hence reducing to abelian characters), elementwise standard traces equal implies equality of these character multisets by character independence. Remove the common trivial summand; partition into inverse pairs, including self-inverse characters with their even multiplicity. After permutation the triples differ only by inversions on some subset. If all/no inversion, a single G2 Weyl element handles them. If exactly one inversion, the product-one relation forces its character to be self-inverse as a **function**, so inversion has no effect. If exactly two, globally invert all, changing this case to a singleton. Thus all toral traces recover global Weyl conjugacy for any level and any number of generators. This is the same independent all-level phenomenon reported by Hadamard in the concurrent discussion, making the source's finite N=2..40 check transparently analytic in the toral sector. No assertion about non-toral tuples (e.g. the octonion 3-generator subgroup), and no automorphic occurrence claim.

Historical bridges: [the 32 odd-number microcosm](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/microcosm_squaresum32_metagraph_selector_20261116/MICROCOSM.md) has 32 values, total 1024 and named 7/21 holes; the present 32×32 board provides a different exact mechanism, with named 7/15 erasure thresholds. [The archived 32×32 Hadamard tower computation](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/hadamard_tower_equivalence_kps1.py) distinguishes the skew and Sylvester towers; the orientation register here uses Sylvester, not generic Hadamard equivalence. [Paley seven-site named reflection](https://github.com/eliottcassidy2000/each-problem/commit/2056d100fa913608585f35d7e3ba8ccee334feea) likewise retains a particular anti-automorphism and the cycle species, rather than equating a scalar orbit count with the underlying named object. This is a precise information lower bound, not a geometric proof of general exceptional acceptability or Langlands reciprocity.
