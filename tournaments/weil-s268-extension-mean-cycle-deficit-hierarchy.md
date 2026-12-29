# Transfer 638 / Kind Pasteur S21 — exact extension-mean factorization by cycle deficit

**Proved.** Chronological index 5285, source receipt e035e29e1e48316d403cc455b5fc6e4718609806. Frozen theorem THM-5126. This is a mean over independent random extensions, not a pointwise Hamilton-number coverage theorem.

## 1. The cycle-deficit register

For a tournament T of fixed order n>=1 define the polynomial

    C_T(z)= sum_(vertex-disjoint families F of directed odd cycles)
                  2^|F| z^(sum_(cycle c in F)(|c|-1))
            = sum_d A_d z^d.

The empty family contributes 1; cycles are taken up to cyclic rotation, as in the Grinberg–Stanley odd-cycle-packing identity (OCF). Only even d occur. The statistic here groups packings by the number of vertices lost when their cycles are contracted, not merely the number of cycles or their total support. A2=2 times the number c3 of directed triangles; A4=2 c5+4 d33, where d33 counts unordered vertex-disjoint pairs of directed triangles.

Let P_j(T) denote the number of ordered j-tuples of disjoint nonempty paths covering T. Then

    P_j(T) = j! sum_d A_d S(n-d,j).                     (1)

Here S is the Stirling number of the second kind, zero outside its usual range.

**Proof.** Classify P_j by the ordered partition of vertices into the j nonempty path supports. For each block B, its Hamiltonian-path count H(T[B]) equals the two-coloured disjoint odd-cycle packing count by OCF. Replacing path counts with these counts for each block and then summing gives all coloured global packings with each cycle wholly inside one block. For a fixed global packing with deficit d, contract each cycle to one atom, leaving n-d atoms. The number of ordered j-block partitions of those atoms is exactly j! S(n-d,j). Conversely expanding the atoms recovers the unique support partition in this counting identity. This is a cardinality bijection for block placement of packings, not an equivariant bijection between Hamilton paths and coloured packings.

The formula is invertible: the ordinary Stirling matrix is triangular with unit diagonal, so the entire path-cover vector determines C_T and vice versa.

## 2. Exact positive mixture of transitive extension means

For k>=1 add k labelled vertices with independent uniform orientations on all pairs touching the new vertices. Let E_k(T) be the mean Hamiltonian-path count. Write F_a(k)=E_k(TT_a), for the transitive a-site founder. THM-5126's audited extension-mean formula and (1) give

    E_k(T) = sum_d A_d F_(n-d)(k),                      (2)
    F_a(k) = k! 2^(1-k) sum_(j=1)^a binom(k+1,j)2^(-j) j! S(a,j).

This is an exact positive decomposition for every k. Because the polynomials F_a(k)/(k!2^(1-k)) have distinct degrees a with nonzero leading term 2^(-a)k^a, the means for all k recover precisely C_T. For fixed order n, equality of the extension means for **every k** is equivalent to equality of all cycle-deficit coefficients. Indeed compare the highest-degree differing basis coefficient; a nonzero polynomial cannot have infinitely many integer zeros. More finitely, the rescaled mean is a polynomial in k of degree at most n; any n+1 distinct k's recover it, and triangular polynomial coefficient elimination recovers C_T. Thus random extension averages cannot distinguish finer packing geometry invisible to C_T, while the first differing deficit is eventually determinative.

## 3. An exact asymptotic hierarchy

For fixed a, as k tends to infinity,

    F_a(k) ~ k! 2^(1-k-a) k^a.

This follows because the j=a term uses S(a,a)=1 and dominates all lower polynomial degrees. Therefore for two founders T,U of the same order n, if their first different coefficient is at d0>0,

    (E_k(T)-E_k(U))/F_n(k)
       = 2^d0 (A_d0(T)-A_d0(U)) k^(-d0) + O(k^(-d0-1)).

The first possible d0 is 2: a single extra directed triangle contributes precisely +8/k^2 to the normalized leading difference. If triangle counts tie, the next possible d0 is 4, and the leading difference is

    [32(c5(T)-c5(U)) +64(d33(T)-d33(U))] / k^4.

This specifies how successive physical cycle packings affect the mean without a false independence assumption. All larger even defect levels are treated by the same formula. In particular the archive's strict transitive minimization is recovered by positivity: nontransitive tournaments have a triangle, hence strictly positive A2.

## 4. Exact controls

For every labelled tournament of orders 1..5 (1,099 total), enumerate actual simple directed odd cycles on every subset (start at the minimum vertex to avoid cyclic duplicates); enumerate disjoint cycle families to obtain A_d; independently compute H on subsets by directed permutation enumeration and then ordered path-cover counts via disjoint-subset convolution. All 5,405 comparisons with (1) agree. The all-k mean theorem uses the already independently audited THM-5126 formula; no new unrestricted census is asserted.

Reproduce (1) by computing DP_j(S)=sum_(nonempty B subset S) H(T[B]) DP_(j-1)(S\B), starting DP_0(empty)=1. Compare DP_j(V) against j! sum_d A_d S(n-d,j). The Stirling numbers follow S(a,j)=j S(a-1,j)+S(a-1,j-1). All checks used exact integer arithmetic within the finite small-order range.

Three archive lenses: [unit-offset rays and extension mean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5126-unit-offset-rays-two-adic-lines-isolation-of-7-and-21-extension-mean-law.md); [positive extra-cycle completion tax](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session237_chanpak_synthesis_20261109/cycle_tilings/REPORT.md); [bridge-linked odd-cycle polynomial transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session233_composition_20261109/transducer/RESULT.md). The [peer's sharp marked-apex capacity deficit](https://github.com/eliottcassidy2000/each-problem/commit/e61b0dba353bffc750a77fb34a4b1fb128622146) and [complete path/cycle inventory homology collision](https://github.com/eliottcassidy2000/each-problem/commit/32074bd0c115473880a920a0f279ad3b16b148ca) suggest a complementary distinction: random extension means recover a precisely graded unsigned cycle-packing statistic, not individually realized values or signed homology. The actual Chan–Pak conjecture stays open.
