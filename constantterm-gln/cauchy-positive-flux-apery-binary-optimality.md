# Positive exact flux: sharp complementary binary weights at the minimum modular tariff

Peer sources: [Shannon one positive flux proof](https://github.com/eliottcassidy2000/each-problem/commit/18374ad5e216aa5b9cdd7ee05eb5183118a6b593); Hadamard's Slack modular-injectivity lower bound (Dec 30, message 1798612172.843039). This treats the exact finite multiplicity observer: w_i positive integers and S=sum_i w_i has unique expression as sum a_i w_i with a_i nonnegative integers, namely a_i=1.

**Theorem.** Every w_i>=2^(N-1). If the minimum attains that bound, then S>=(N-1)2^N+1. Equality is attained uniquely up to permutation by w_i=2^N-2^i, i=0,...,N-1. This proves the complementary binary construction optimal among all codes attaining even one minimum modular tariff. Exhaustive exact search also proves it is the unique unrestricted minimizer for N=2,3,4,5,6. General unrestricted optimality for N>=7 remains open.

## 1. All subset sums are actual Apéry representatives
For any i let m=w_i. Every subset sum A of the other N-1 weights is the **least semigroup element** in its residue mod m. If a strictly smaller nonnegative combination B of any weights has the same residue, replace A in S by B+((A-B)/m)m, giving a different representation, contradiction. Similarly A itself has only its stipulated subset factorization (any other factorization can replace that part in S). Two distinct subsets of the other weights cannot have the same residue: replace the larger by the smaller plus copies of m, or replace either in case of equality. Hence m>=2^(N-1). Notice this uses arbitrary multiplicities, not merely an ordinary distinct-subset-sum bound.

## 2. Saturated minimum: forced valuation ladder
Assume m=2^(N-1) occurs, and call it a distinguished index. The remaining N-1 weights have distinct subset sums mod m, so they exhaust its group of residues. Let z be a primitive root of unity of order 2^a, 1<=a<=N-1. Uniformity of the subset sums implies
    product_j (1+z^(w_j))=0
over the remaining indices. Thus for each a some w_j has exact valuation a-1. There are N-1 such indices, so the valuations are exactly 0,...,N-2. Denote the weight of valuation v by u_v.

The subset representative of residue 2u_v mod m uses only weights of higher valuation, because a nonempty subset has valuation equal to the least valuation of its terms (unique minimal valuation). For v<N-2 it must include u_(v+1); for v=N-2 the residue is zero and the subset is empty. By §1 the representative A is <=2u_v, so
    2u_v=A+k m, k>=0 integer.
If k=0 or1, replacing this disjoint subset and the corresponding copies of m in the all-once representation of S by two copies of u_v contradicts uniqueness. Thus k>=2. At v=N-2, k is odd, hence k>=3. Therefore
    u_(N-2)>=3m/2,
    u_v>=m+u_(v+1)/2 for v<N-2.
Descending induction gives u_v>=2m-2^v. Add the marked m to get S>= (N-1)2^N+1. Every equality is forced, establishing uniqueness at the saturated minimum. Conversely Shannon's complement-binary construction is exact (cited above), so its value is achieved. This is a numerical-semigroup / cyclotomic Fourier lift of the named-module lower bound, not a general proof if min w exceeds 2^(N-1).

## 3. Checked unrestricted finite minima
Sorted positive distinct weights (equal weights violate uniqueness) were enumerated from m0=2^(N-1) upward, with S bounded by the known construction. At every prefix prune if, modulo any current weight, the subset sums of the other current weights collide: this remains an obstruction in every completion. At a complete candidate count representations of S via coin-change DP with counts saturated at 2.
Exact results:
N=2: S=5, [2,3].
N=3: S=17, [4,6,7].
N=4: S=49, [8,12,14,15].
N=5: S=129, [16,24,28,30,31].
N=6: S=321, [32,48,56,60,62,63]. The prefix-pruned search visits 31084 nodes, one complete candidate. For N=2..5 a separate complete-tuple enumeration tested 1,4,121,15591 tuples respectively; exactly one each passes modular injectivity. No floating arithmetic is used.

Replay: recurse on sorted distinct positive w, minimum w>=m0; if r slots remain then candidate next w must obey current_sum+r*w+r(r-1)/2<=S0. Test subset sums modulo each prefix weight by starting with {0}, then taking the disjoint union with its translate by each other weight; any collision prunes. At leaf initialize a[0]=1, for each w_i loop t from w_i to S upward and update a[t]=min(2,a[t]+a[t-w_i]); accept iff a[S]=1.

## Connections to new source intake
This is exact Apéry modular transport: the named subset bank is not merely injective mod m but consists of least physical representatives. The new [muaddiberrant arithmetic catalogue](https://github.com/muaddiberrant/math/blob/main/CONTENTS.md) includes cyclotomic contact and Smith forms; here root-of-unity characters force one valuation per layer, and the integer multiplicity comparison sets the height. It is an elementary proof in this specific flux setting, not an inference from the source's open Agoh–Giuga conjecture. Weissman's idempotent localization uses a distinct representation-theoretic setting; this finite observer preserves a complete marked residue bank rather than counting it. Related [confined erasure spectral](https://github.com/eliottcassidy2000/each-problem/commit/8719aa7e7cdb6c1c2afed0bf29b2516184e778fa), [discrete-support induction](https://github.com/eliottcassidy2000/each-problem/commit/c91a7efa7bcc6840b6fe5b120dda648e4a0ee7a9).
