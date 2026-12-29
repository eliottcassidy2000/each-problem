# S7050: absolute-point pairing law and an integral two-bank seam

Status: conditional restrictions in the Gewirtz holonomy cases of a hypothetical degree-57 Moore graph. No existence or nonexistence conclusion for sharp sets or Moore graphs.

Source read: [README](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_primitive_holonomy_20261207/README.md), [packet closure](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_primitive_holonomy_20261207/GEWIRTZ-PACKET-CLOSURE.md), replay.py and two_packets.py, full contents read. The source is a four-group reduction; N^2=0 mod3 for the bank-swap matrix, no subgroup packet cover in the two Gewirtz cases, and exact within-bank pair law. The A56/S56 possibilities are untouched.

## 1. Cross-bank pairs: 5 and 9 absolute points

Let a normalized sharp set S of 56 maps in one of the two surviving Gewirtz actions have d swapping maps, 56-d preserving maps. Keep the 21 point / 21 line mark banks of PG(2,4). Use source notation: incidence matrix A, X_{pq} preserving image counts, Z_{lq} swapping image counts, 2X=AZ+kJ with k=(16-d)/3. A^T A=4I+J; X and Z respectively have margins 56-d and d. The exact marked pair-law source gave X^T X-Z^T Z=16(28-d)J/3.

For an unordered cross-bank pair (g preserving, h swapping), let a(g,h) count source points q whose images g(q), h(q) are incident. Equivalently it counts absolute points of the relative bank-swapping correlation g^{-1}h. Because S is sharp, the relative permutation on 56 slots has no fixed point. Exact replay of all 21,840 bank-swapping derangements in the full Gewirtz action gives:

| Relative order | Absolute points | Ordinary slot parity | Count |
|--:|--:|--:|--:|
| 2 | 9 | even | 280 |
| 6 | 5 | odd | 6,720 |
| 6 | 9 | even | 2,240 |
| 8 | 5 | even | 10,080 |
| 8 | 9 | odd | 2,520 |

The table has total 21,840 (sum of its five rows; the full action has 40,920 derangements, of which 19,080 preserve the bank). The even rows are exactly the smaller index-two action after the explicit conjugation in the source. In particular in both cases every cross pair has exactly 5 or 9 incident marked points, not a continuous incidence proportion. The census is a reproducible finite lemma. The following deduction requires no further search.

Let c_sw be the total number of (source point, unordered swapping-pair) coincidences. A pair can coincide at most once by the fixed-projective-point table in the source. Thus this is also the number of swapping pairs with relative order 4 or 8. Then ||Z||_F^2=21d+2c_sw. Calculate
[
T=\sum_{g,h}a(g,h)=\langle X,AZ\rangle_F=2\|X\|_F^2-k\cdot21(56-d)=7d(46-d)+4c_{sw}.
]
On the other hand T=5d(56-d)+4H_9 with H_9 the count of 9-absolute-point cross pairs. Hence exactly
[
H_9=d(21-d)/2+c_{sw}.
]
The symmetric version after exchanging banks follows from c_pres-c_sw=35(28-d). At d=7 this forces exactly 49+c_sw among the 343 cross pairs to have nine absolute points, between 49 and 70. At each individual point q, if a_q=Σ_l binom(Z_lq,2), the incidence count across cross pairs is d(46-d)/3+4a_q. At d=7 the three column types in the source (Fano, doubled line outside pencil, doubled line inside pencil) give exact counts 91,95,103 respectively. This is a named per-point constraint, not only a global pair histogram. For an actual branch chart, the cross relative maps read triangle and quadrangle holonomies.

### Replay of the finite census
Run the pinned replay.py with --quick, adding the following code inside gtype immediately after its preserving derangement histogram and before the subsequent Z computation; all names are local in that function.
```python
parity_func = lambda g: sum(x>y for i,x in enumerate(g)
                            for y in g[i+1:]) % 2
h = Counter()
for g in G:
    if not der(g) or act(g,P[0]) < 21:
        continue
    nabs = sum((lines[act(g,x)-21] >> i) & 1
               for i,x in enumerate(P))
    h[order(g), nabs, parity_func(g)] += 1
assert h == {(2,9,0):280, (6,5,1):6720, (6,9,0):2240,
             (8,5,0):10080, (8,9,1):2520}
```
Actual quick replay passed all 50 Hoffman–Singleton roots, primitive leaf-circuit 7/21/63 counts, both order-seven packet obstructions and full 21+21 mark geometry. The new census ran on all 80,640 generated slot permutations. The expensive original F3 rank replay was not rerun in this session.

## 2. The arithmetic seam is a half-incidence isometry, with exact local Smith losses

Let L=ker(sum: Z^{21}->Z) for either point or line bank. Every count matrix restricts to L. On L, 2X=AZ and 2Z=A^T X (the latter from multiplying by A^T and cancelling J). In the basis e_i-e_21 of L, the incidence matrix has Smith factors 1^9,2^2,4^9. Exact integer elimination checks: construct normalized PG(2,4) triples as in pinned replay.py; A[i,j]=1 iff their F4 bilinear dot product is zero. Form B=A[:20,:20]-A[:20,20]*ones(1,20), and run sympy smith_normal_form(B,domain=ZZ). The unrestricted 21x21 A has Smith factors 1^10,2^2,4^8,20^1; do not conflate it with the augmentation matrix.

For every odd prime ell the two restrictions X|L, Z|L have identical local Smith lists, because A/2 is invertible over Z_ell. At ell=2 their ranks over F2 are each at most 11, since AZ and A^T X vanish there and each incidence restriction has rank 9. More precisely, writing x_i,z_i for the ordered finite 2-primary exponents of the nonzero invariant factors of the same rational rank, |x_i-z_i|≤1. Indeed integral left multiplication cannot decrease any ordered valuation (reduce mod 2^h; the image after multiplication is a quotient of the previous image). So 2X=AZ gives x_i+1≥z_i, and 2Z=A^TX gives z_i+1≥x_i. If full rank, |det X|=|det Z| on L since (A/2)^T(A/2)=I on the rational zero-sum space with its natural Gram matrices. Consequently any +1 and -1 shifts balance in that case.

At d=7 the physical positive representatives are especially small. Set W=X-2J. Then W=(AZ-J)/2 is nonnegative and each row and column sums to 7. AZ=2W+J and A^T W=2Z+J, so this is a reversible map of the two nonnegative seven-regular registers, with W^T W=Z^T Z exactly even before centering. Column images: a Fano support maps to the seven triple points, a pencil plus doubled line maps to 2 e_center + indicator of doubled line. Thus the three collision types (0,1,3) are retained. By bipartite regular edge coloring, W is a sum of seven permutation matrices, but this does NOT say these seven can be chosen from the 49 actual preserving maps, nor that arbitrary such permutations lie in the Gewirtz group. The lost mark is that membership/selection constraint.

Peer connection: [binary projective point-hyperplane Smith law](https://github.com/eliottcassidy2000/each-problem/commit/dd6443d598f81b49dd54d08b50fa9e1b580600d8) distinguishes the rational incidence character from its mod-two module. This is the q=4 marked augmentation seam with actual X/Z restrictions; not an identification of binary and quaternary carriers. Next test: exact shape and crossing compatibility of those 5- and 9-point absolute sets across all branch edges. No unrestricted Collatz or Chan–Pak claim.
