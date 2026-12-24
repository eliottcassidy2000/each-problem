# Reciprocal-pair deletion loss: sharp linear tariff, matching partition bound, and factorial clique transport

Archive rotation 156/5413, Session235. [S235 source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session235_arc_pair_models_20261109/README.md) shows arbitrary semicomplete and decoded-oriented path values, pairing ordinary H with H after all reciprocal pairs are erased. It gives the 7/21 catalogue; here we quantify the structural cost of reciprocal pairs for all counts simultaneously.

Let D be semicomplete, B its undirected reciprocal-pair graph, E obtained by erasing both directions of all B edges, and L=H(D)-H(E). Thus L counts the Hamilton paths of D using at least one B edge. Let b=|E(B)|. (E in this notation is the decoded digraph; E(B) denotes graph edges.)

## Theorem 1. Factorial consecutive-clique carrier

For any vertex-disjoint cliques C_1,...,C_j of B with sizes r_i>=2, at least product_i r_i! Hamilton paths of D visit the vertices of each clique as a contiguous block. In particular
 L >= max_(disjoint reciprocal clique bank) product_i r_i!.
For a matching of k reciprocal pairs this gives at least 2^k paths containing all the marked pairs, at arbitrary order.

**Proof.** Resolve all reciprocal pairs outside the selected cliques arbitrarily. This only throws paths away. Contract a selected clique C of size r. For each threshold t=1,...,r, orient x→C iff x beats at least t vertices of C; otherwise orient C→x. These are r semicomplete quotients, preserving the remaining selected cliques. Suppose an ordered quotient Hamilton word has its block preceded by p (or none) and followed by q (or none). Write a=number of C vertices beaten by p, b'=number of C vertices beating q; use a=r if no predecessor, b'=r if no successor. The word is legal on exactly max(0,a+b'-r) of the r threshold quotients. When both neighbors exist, valid expansions require the first clique vertex in A, last in B', these two vertices distinct. There are (ab'-|A∩B'|)(r-2)! expansions. This is at least (r-1)! max(0,a+b'-r): use |A∩B'|<=min(a,b'), and for a<=b' the difference a(b'-1)-(r-1)(a+b'-r)=(r-b')(r-1-a)>=0 (if a=r then b'=r and it is zero). If only one neighbor exists the expansion count is exactly (r-1)! times the number of valid thresholds; if neither exists it is r!. Distinct quotient words give disjoint expansions because the contiguous clique can be contracted back uniquely. Thus the number of physical paths is at least (r-1)! times the sum of the corresponding path counts over all r quotients. Induct on the number of marked cliques, using the ordinary existence of a Hamilton path in any semicomplete graph at the base. This gives the factorial product. Even if other reciprocals originally exist, the chosen resolution keeps these physical paths. Equality holds, for example, for ordinal sums of complete reciprocal cliques.

## Theorem 2. Unitary loss tariff and all-order matching moments

For every semicomplete D,
 L>=2b,                                                      (1)
and this bound is sharp at b=1,2,3 (bidirected pair, two ordinally joined pairs, one bidirected triangle). Equality can occur only when every lost path uses at most two reciprocal pairs and every partially resolved one-reciprocal carrier has exactly two paths through its marked pair.

More generally if m_k(B) is the number of k-matchings in B and d(P) the number of reciprocal pairs traversed by a Hamilton path P of D, then
 sum_(P with d>0) 2^(-d(P)) m_k(B∩edges(P)) >= m_k(B)           (2)
for every k>=1. In particular L>=M(B), where M(B)=1+sum_(k>=1)m_k(B) is the total number of matchings including empty, provided b>0.

**Proof.** Fix a k-matching F of B and independently resolve all other reciprocal pairs with equal probabilities. Theorem 1 gives at least 2^k paths containing every pair in F in each resolved digraph. A particular physical path containing F survives with probability 2^(-d(P)+k). Divide the expected bound by 2^k and sum over the possible F. This is (2). For k=1 use d2^-d<=1/2 for all positive d, proving (1). Equality requires both inequalities to be equalities: d may only be 1 or2, and every one-pair resolution has exactly two marked paths. Conversely these conditions imply equality. Summing (2) over k>=1, the matching count of a d-edge subset is at most 2^d-1 nonempty subsets, so the total left charge from each lost path is strictly less than 1. Thus L>M(B)-1 and integrality gives L>=M(B). For B a matching of size b, M(B)=2^b, matching the explicit ordinal sum example. These bounds use the deleted-path difference, not merely the total H(D).

## Theorem 3. Full weighted clique-packing lower bound

Let Z(B)=sum over vertex-disjoint unordered banks of cliques of B of size>=2, with each block of size r receiving weight r!/2^(r-1); include empty with value 1. For b>0,
 L>=floor(Z(B)).
This retains the entire clique-size refinement of the matching partition bound.

Fix a bank and resolve every reciprocal pair outside those clique interiors. By Theorem 1, at least product r! paths survive with all cliques contiguous. Such a physical path uses exactly sum(r-1) reciprocal edges within the selected blocks. Dividing its expected contribution by 2^sum(r-1) gives the charge 2^-d(P) to each contiguous compatible bank. Sum over all nonempty banks. A contiguous bank is identified by its chosen subset of reciprocal edges of the named path: each nonempty connected run of selected edges identifies one clique. Hence at most 2^d-1 different banks charge the path. Total charge across all lost paths is strictly less than L. The required right side sums to Z(B)-1, so L>Z(B)-1, giving the integer inequality. For a matching this reduces exactly to the ordinary matching partition. Complement/reverse parity from S235 additionally forces L even. Combining, the least allowed loss is the next even integer at least the maximum of the three bounds.

## Controls and scope

Exhaustive labelled semicomplete order-five enumeration (59,049 matrices) gives the minimum loss at b=0,...,10 as 0,2,4,6,12,18,24,48,72,96,120; these agree with the proved bounds but the sequence for arbitrary order is not asserted. Separate literal path enumeration tested 240 orientation banks with named cliques, including 3+3+2,4+3+1,2+2+2+2 and 5+2+1, with the factorial lower bound attained in some banks. The proofs are not limited to those checks. The result refines paired ordinary/deleted counts, not the tournament spectrum or general missing-pair spectrum.

## Fresh archive bridges
- [Oracle S18](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59576): the denominator sieve separates a finite coarse threshold from fine residue bands. Here the r integer entry thresholds exactly price the allowed local permutations; no uncontrolled fine geometry or lonely-runner conclusion is assumed.
- [Kind-pasteur S7 Ramanujan flat-extension](https://github.com/eliottcassidy2000/math/commit/2dc9898c5f0f25c71b0843356855f44b6967847f) uses a weighted moment matrix to recover hidden atoms. Our exact matching moments similarly expose more than the first defect count b, with independent resolutions deriving rather than postulating the weights.
- [Klein S381 radial detection depth](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033): first two moments need not detect all structure. In our inequality one-pair moments give 2b; the full matching/clique hierarchy captures additional unavoidable lost paths. Analogy, not a GMC deduction.
- [Shannon S176 joint hole factorial tariff](https://github.com/eliottcassidy2000/each-problem/commit/a76e66fccb1c2d73486037751ad3b1a43a5b92fb): named gaps there give a factorial integral divisor. Here r entry thresholds and disjoint contiguous reciprocal cliques force a factorial product count. Both preserve the actual named block interface before projecting to a scalar.
