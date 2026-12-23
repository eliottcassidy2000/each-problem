# S203 continuation: uniform growing-defect sparsity, logarithmic defect floor

**Proved:** a uniform quantitative extension of S203's bounded-Z-defect sparsity theorem. For every fixed epsilon>0, all physical profiles with D <= (1−epsilon) log X/log log X together realize only X^(1−epsilon+o(1)) distinct bases B<=X. In particular any fixed-width staggered construction covering a positive-density set must, for almost every target in that set, spend defect at least (1−o(1)) log X/log log X. This is a necessary complexity floor, not an obstruction to unbounded-defect F(8,137) or a proof of eventual spectrum coverage.

Source: [S203 bounded-defect sparsity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session203/bounded-defect-sparsity/PROOF.md). Its original theorem is O_K(log^(2K+1)X), with no uniformity in K. We retain its exact defect decomposition, two cases, positive onto-bin skeleton and invisible-run shortening. The new work prices the pattern bank using the actual **ordered SCC structure**.

Additional primary quantitative input already used in S197, [Arthur H. Busch, A Note on the Number of Hamiltonian Paths in Strong Tournaments, 2006, Theorem 1](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf): a strong n-tournament has H>=5^((n-1)/3). We apply it only to actual nontrivial strong components, never to an entire weak tournament with arbitrarily many neutral vertices.

## 1. Logarithmic physical core, not K arbitrary interacting vertices

In S203 Section 2, apart from the rooted-edge boundary, any physical source of defect D<=K is constructed from an old T with H(T)<=K by adjoining one or two special vertices and marking at most K exceptional old vertices. In the one-vertex case, the marked set is exactly the exceptional outgoing neighbors of the root. In the two-vertex case, the set I is the exceptional old in-neighborhood of the unique root-outneighbor. In both cases all unmarked old vertices have fixed default incidences to the special vertices.

Write the nontrivial SCCs of T in their unique order, with orders n_i and counts H_i>=3. Their product is <=K. Busch yields n_i−1<=3 log H_i/log5, and their number t obeys t<=log K/log3. Thus the total number of vertices in nontrivial SCCs is at most

    C_0 <= (3/log5 + 1/log3) log K < 3 log K.

For safe integer bookkeeping put C=ceil(3 log(K+1)); here and throughout log is natural except log2. This controls every old nontrivial core, including marked vertices inside it.

The remaining marked vertices of T are singleton SCCs. They are linearly ordered with the nontrivial SCCs and are all of the *same exceptional incidence type* for each of S203's two cases. They need not be given an arbitrary edge matrix. If there are q<=K such marked singletons, inserting them around t ordered nontrivial SCCs has exactly binom(q+t,t) possibilities. Unmarked singleton runs then occur in the at most q+t+1 gaps. This bound is on unlabeled pattern types; relabeling vertices inside a run changes no Hamilton count.

## 2. Explicit uniform pattern count

Encode the old nontrivial core on c<=C names by its complete tournament matrix (at most 2^binom(c,2) possibilities); its SCC order and sizes are determined. Mark an arbitrary subset of those c vertices (2^c choices). Choose q in 0..K and distribute the marked singletons among the t+1 SCC gaps, using binom(q+t,t) <= (K+C+1)^C. The two special-vertex cases give a factor two. All unmarked consecutive singleton runs remain variable in length. Hence a sufficient explicit pattern bank size is
```
A(K)=2(C+1)(K+1) 2^[C(C+1)/2] (K+C+1)^C.
```
This overcounts but is independent of X. Its logarithm is O((log(K+1))²), not O(K²). The old rooted edge contributes a separate single base B=1. The auxiliary readout vertex defining the physical E(U) with H(E(U))=B is fixed by the source construction, so adds no independent orientation choice.

The fixed core of E(U) contains at most c_old+q+3 <= C+K+3 vertices. The number r of variable runs is at most t+q+1 <= C+K+1. S203's positive onto-map skeleton formula and normalization give: each count B<=X in a fixed pattern has a representative with all run lengths <=floor(log2 X)+C+K+4. Thus the following bound is valid simultaneously for **every integer K>=1 and real X>=1**:
```
# {B<=X attainable at physical positive-start nontrivial source with D<=K}
    <= 1 + A(K) [floor(log2 X)+K+C+5]^(K+C+1).
```
This is not a claim that physical defect is preserved by shortening. The shortened patterns are only an upper-counting superset for the B-values, exactly as in the audited source.

## 3. Growing-defect threshold and staggered consequence

Fix epsilon in (0,1) and take K=floor((1−epsilon) log X/log log X), at large X. Then C=O(log log X), log A(K)=O((log log X)²), and

    log [floor(log2 X)+K+C+5] = log log X + O(1).

Taking logarithms of the uniform bound gives (1−epsilon)log X+o(log X), i.e. at most X^(1−epsilon+o(1)) distinct bases. The same remains true for the union of any fixed number of additive base shifts (e.g. the allowed bounded stagger width). In a range [X/2,X], the equivalent pointwise lower-defect threshold (1−epsilon) log B/log log B differs only in lower-order terms; hence almost all bases that a cofinite fixed-width construction must hit require asymptotically this much defect. We are not proving that such witnesses exist, only a lower bound on the defect budget required if they do.

This improves fixed-K zero density to an explicit growing-defect necessary condition. It is much stronger than naively bounding all K retained labels by arbitrary tournaments: the actual old SCC order and homogeneous marked singleton type remove that quadratic encoding price.

## 4. Crosswalk and scope

The three historical mechanisms are S203's sharp physical Z defect, its positive onto-bin skeleton, and S197's verified strong-order bound as used for logarithmic core extraction. S199's exact word capacity illustrates why counting representatives is only an upper bound for distinct outputs; the present result counts a finite parameter superset. The peer S175 two-factorial quotient-role bound on actual growing-clone constructions is a complementary lower complexity price. S231's superlinear word capacity shows the converse warning: exceeding a capacity threshold still does not prove occupancy. The current result only narrows the defect budget of a staggered proof.

No simulated graph census is a premise. The S203 local structural and normalization theorems are inherited with their scope; the additional explicit pattern enumeration bound and asymptotic estimate are analytic.
