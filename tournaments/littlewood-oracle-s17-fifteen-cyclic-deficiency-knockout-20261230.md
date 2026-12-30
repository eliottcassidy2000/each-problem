# Oracle S17: the literal 15-knockout — cyclic symmetry versus double regularity

Historical [Oracle S17 reflection](https://github.com/eliottcassidy2000/math/commit/84dcd39e37c2ab5d814fc3abde950bd1bfaa7bfa) asks what would change if 15 were prime. The premise is arithmetically impossible, so we instead isolate which consequences require a cyclic prime carrier and which survive without it. The classical cyclic skew-difference-set classification is known (see [Ó Catháin, classification and historical theorem](https://doi.org/10.1016/j.jcta.2012.02.011)); the new transfer is the explicit order-15 deficit spectrum and a literal noncyclic double-regular comparator.

## Structural gate, recovered directly by Fourier arithmetic

For odd n≥3, a circulant tournament on Z/n is specified by s(x)∈{±1}, x≠0, with s(−x)=−s(x), s(0)=0; the skew adjacency S_{ij}=s(j−i). It is doubly regular iff SSᵀ=nI−J, equivalently every nontrivial Fourier eigenvalue is ±i√n. This follows from the exact common-outneighbor formula (SSᵀ)_{ij}=4c_{ij}−(n−2), with the common-in count equal to c_{ij}, and row sum zero.

For every prime p|n a character of order p has eigenvalue in Q(ζ_p). Thus Q(√−n) is a quadratic subfield of Q(ζ_p); by quadratic Gauss sums this unique subfield is Q(√((-1)^((p−1)/2)p)). It follows n is a power of a single p (two distinct primes have distinct quadratic subfields), with p≡3 mod4 and n=p^a, a odd. This already rules out order 15.

We include the stronger prime-power step. For a character of exact order p^j, indexed by b∈(Z/p^j)^*, Galois equivariance forces its eigenvalue to be ε_j i√n χ_p(b), where ε_j=±1 and χ_p is the quadratic character modulo p. Fourier inversion at x≠0 splits by these orders. The inner twisted sum Σ_{b mod p^j, p∤b} χ_p(b)exp(−2πibx/p^j) vanishes unless v_p(x)=j−1: write b=b_0+ph and sum over h. In the surviving case it has magnitude p^(j−1)√p by the classical Gauss-sum evaluation. Exactly one order j contributes for x≠0, so |s(x)|=p^(j−(a+1)/2). To have |s(x)|=1 at every nonzero x requires a=1 (already take x a unit). Therefore a cyclic doubly regular tournament must have prime order p≡3 mod4 and its signs are, by Fourier inversion, the Paley signs up to global converse. This recovers the known cyclic classification by an explicit lost-character argument.

## The exact composite deficiency at 15

For all 128 antipodal connection choices on Z15 define c_r=|S∩(S+r)| for r≠0 and E=Σ_{r=1}^{14}(c_r−3)². Then the Gram defect relative to double regularity is ||SSᵀ−(15I−J)||_F²=16·15 E.

| E | labeled connection choices | multiplier orbits |
|---:|---:|---:|
| 8 | 32 | 4 |
| 12 | 16 | 2 |
| 16 | 40 | 5 |
| 24 | 8 | 1 |
| 36 | 16 | 2 |
| 48 | 8 | 1 |
| 56 | 8 | 1 |

Each row is directly checked over 2^7 choices, then grouped by multiplication by the eight units of Z15; no isomorphism classification beyond these multiplier orbits is claimed. Thus the smallest possible squared Gram defect among literal cyclic boards is exactly 1920. The four minimizing multiplier orbits have these representatives and distinct H:

| Connection steps | H |
|---|---:|
| 3,8,9,10,11,13,14 | 197127315 |
| 1,4,8,9,10,12,13 | 197347005 |
| 1,3,4,8,9,10,13 | 196922055 |
| 1,6,8,10,11,12,13 | 197068455 |

The same E therefore does not determine the Hamilton count. As a simple physical witness of the factor obstruction, the order-three Fourier character has eigenvalue ±i a√3 for odd integer a, since the residue sums of s on the two nonzero classes mod3 are opposite odd integers. It cannot supply squared magnitude 15. Similarly the order-five cyclotomic field lacks √−15. This is not a failure of the combinatorial double-regular target alone: it is a failure of the named cyclic phase register.

## Double regularity survives without that cyclic carrier

Let S7 be the Paley skew matrix on seven sites (steps {1,2,4}). Form the skew conference matrix C of order8 by adjoining a first row of ones and first column of minus ones, diagonal zero. Then C²=−7I. Double it by
`B=[[C,C+I],[C−I,−C]]`.
Direct multiplication gives Bᵀ=−B and B²=−15I; all off-diagonal entries are ±1. Multiply each row and corresponding column by the signs of row zero so the first row is all plus away from the diagonal, and delete it and its column. The remaining skew matrix has row sums zero and Gram 15I−J, giving a doubly regular tournament of order15, as in the general [Reid–Brown skew Hadamard equivalence](https://doi.org/10.1016/0097-3165(72)90098-2).

The resulting outgoing masks on 15 labels (bit j for i→j) are
5910,11820,23640,14641,29282,25925,19211,127,26774,20908,9176,18097,3554,6853,13451.
Every pair has exactly three common outneighbors, and its Hamilton count by exact subset DP is H=198335025. For contrast, the unique multiplier orbit at E=56 has H=198464295, larger than this comparator. The squared Gram deficit is not a monotone Hamilton objective. All these counts are below 15!, within exact integer range used in replay.

## Replay and scope

Generate each connection set by choosing one sign from {d,15−d}, d=1,…,7. Compute c_r by membership intersection, total E, and orbit under the eight units. For a tournament on n=15 compute each integer h(A,v) by h({v},v)=1 and h(A,v)=Σ_{u∈A\{v},u→v} h(A\{v},u), summing terminal states. This verifies the given H values for all multiplier representatives; checking the doubled matrix's row masks directly finds common count three everywhere. The scope is all finite cyclic order-15 choices plus one explicit noncyclic doubly regular example. It is not a classification of all order-15 tournaments, a Hamilton-extremal theorem, or a result about the truth of the counterfactual arithmetic.

Three structural lenses: [Paley/interval trace wrap](https://github.com/eliottcassidy2000/each-problem/commit/89e8ff7ec2f8d682cd1b261bc83a339e901fdc97), [conference-overlap square gate](https://github.com/eliottcassidy2000/each-problem/commit/b0f160df7f975fda8c1e29ee5e483845fd52518e), [nine-clock marked theta collision](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613). The source's knockout intuition becomes an actual theorem: retaining order and the desired Gram spectrum does not retain the existence of the cyclic action. The quotient characters expose the obstruction exactly.
