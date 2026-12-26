# Dyadic ring fiber law and general determinant-valuation stabilization

Transfer 539, source [S128c97](https://github.com/eliottcassidy2000/math/commit/995362047bdc55e1ec9ebc5d2cef162de45d340f). The source's seven-prime sampling did not prove generic degree or monodromy. The public counterexample was announced by Alpöge, crediting Akhil Mathew and Fable; see [Tao's July 21 exposition](https://terrytao.wordpress.com/2026/07/21/) and [Gao's preprint](https://arxiv.org/abs/2608.00222). The previous archive transfer 515 [already derived all finite-field histograms, odd-prime-power lifts and characteristic-two field law](https://github.com/eliottcassidy2000/each-problem/commit/82b60acaf5866b9531cafd8b3cbbc9250f5438e6); the odd-field result is also in [the public Lean development](https://github.com/alerad/alpoge-lean/blob/main/README.md). We do not claim priority for those results. This note extends the calculation to **all dyadic integer rings**, and gives a general lifting theorem and CRT fusion.

## General p-adic finite-fiber stabilization
Let F:Z_p^d→Z_p^d be a polynomial map over Z_p, with v_p(det DF(x))=a fixed finite integer at every x∈Z_p^d. Then for each e≥2a+1 and each target t modulo p^e, the number of roots modulo p^e equals the number of roots of the reduction t modulo p^(2a+1). Consequently the histogram at e is that at 2a+1 multiplied by p^{d(e−2a−1)}.

Proof: partition source into p^(a+1)-balls, represented by x0; J=DF(x0), v_p(det J)=a. Taylor expand
F(x0+p^(a+1)h)=F(x0)+p^(a+1)J h+p^(2a+2)Q(h)
=F(x0)+p^(a+1)J [h+p^(a+1)J^(-1)Q(h)].
The adjugate formula gives p^a J^(-1) integral over Z_p. Thus the bracket G(h)=h+pR(h) with integral polynomial R. It is bijective on Z_p and on every reduction mod p^k: modulo p it is the identity, and lifting each digit of h adds the same digit to G(h), since polynomial differences preserve congruences. The Smith factors of J are units times p^{a_i}, a_i≥0 and sum a_i=a. In particular JZ_p^d contains p^a Z_p^d. The ball's image is exactly the coset F(x0)+p^(a+1)JZ_p^d, whose membership is determined modulo p^(2a+1). The domain h modulo p^{e−a−1} has a kernel of size p^a under J for e−a−1≥a, and therefore each permitted target has exactly p^a preimages in that ball (also true at a=0 and e=1). Sum over balls. This proves the formula without claiming globally invertible F.

## Apply to the explicit map
For u=1+xy, the polynomial map is
F=(u³z+y²u(4+3xy), y+3xu²z+3xy²(4+3xy), 2x−3x²y−x³z).
Its determinant is −2. A concise independent chart verification on u≠0: let w=x/u and A=F1, wrangle B=F2=y+3wA and C=F3=2w−w²y−w³A. The source change (x,y,z)↦(w,y,A) has determinant u, and the latter target change determinant −2(1−wy)=−2/u, so the identity extends polynomially. Here a=1 at p=2, hence all modulus 2^e histograms stabilize at e=3 after normalization.

Exact finite base enumeration:
| modulus | N0 | N1 | N2 | N3 | N4 | N6 |
|--:|--:|--:|--:|--:|--:|--:|
|2|2|5|0|1|0|0|
|4|36|0|26|0|0|2|
|8|336|0|112|0|48|16|

For every e≥3, the distribution of the actual number K of modular preimages of a uniform target is:
Pr[K=0,2,4,6]=(21,7,3,1)/32.
Equivalently N0,N2,N4,N6=(336,112,48,16)*8^(e−3). In particular image fraction =11/32 for every e≥3. Exact finite replay through modulus128 agrees.

The **half-fiber** probability generating polynomial is (21+7T+3T²+T³)/32 = ((3+T)/4)((7+T²)/8). Thus K/2 has the distribution of U+2V, where U and V are independent Bernoulli variables with success probabilities 1/4 and 1/8. More concretely U and V can be defined as the low and high bits of K/2 on targets mod8; the factorization proves *statistical* independence, not independence of physical coordinate bits or a uniform linear decoder. The two nontrivial variance transitions are 3/4 (mod2), 7/4 (mod4), 5/2 (mod8 and later). At e≥3, E K²=7/2, E K³=29/2, E K⁴=68. Those are exact moment echoes, not implications of the 68-digit prime-H theorem.

## Contrast with field characteristic 2 and mix via CRT
Over F_q, q=2^h, the earlier field theorem gives N0=2(q−1)², N1=(q−1)(q²−q+1), N_{q−1}=2(q−1), N_{2q−1}=1, merging coincident bins at q=2. For clarity the characteristic-two formula follows from the same w-chart: C=Bw², y=B+wA, d=1+wB+Aw². At B≠0 there is unique w, and exactly (q−1)² targets have d=0. At B=0,C≠0, finite w impossible; the u=0 branch supplies q−1 preimages precisely when A=0. At B=C=0, A≠0 gives q−1 finite w, and origin gives q finite w plus q−1 boundary points. Hence field image density tends to one, ring image density is exactly 11/32. This is not a contradiction between representations: the field and ring have different local Jacobian behavior.

For odd prime p, prior formula T=(p−1)(p²+2)/6 except T=p²(p−1)/6 at p=3, N3=T,N0=2T,N1=p³−3T. At p^h every one of these counts is multiplied by p^{3(h−1)} (general theorem with a=0). For any integer modulus m, CRT factors target and source and multiplicatively factors fiber cardinality. With m=2^e∏p_i^{h_i}, use the displayed dyadic and odd histograms. Nonzero fiber counts are j*3^k for j∈{2,4,6} at e≥3, with k distributed via the product of the unnormalized odd polynomials (N1+N3 T) (and scaled prime-power counts); include j=1 for odd m, use e1/e2 table as appropriate. Missing count is m³ minus product of local nonzero target counts. All moment products follow independently, since uniform CRT targets are independent exactly.

## Exact replay
```python
from collections import Counter
from itertools import product
def F(x,y,z,m):
    u=1+x*y
    return ((u**3*z+y*y*u*(4+3*x*y))%m,
            (y+3*x*u*u*z+3*x*y*y*(4+3*x*y))%m,
            (2*x-3*x*x*y-x**3*z)%m)
for e in range(1,8):
    m=2**e
    S=Counter(F(x,y,z,m) for x,y,z in product(range(m),repeat=3))
    H=Counter(S.values()); H[0]=m**3-len(S)
    if e==1:want={0:2,1:5,3:1}
    elif e==2:want={0:36,2:26,6:2}
    else:want={j:c*8**(e-3) for j,c in ((0,336),(2,112),(4,48),(6,16))}
    assert H==want
```

## Archive and arithmetic connections
* [Field versus ring 27](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/collatz27_field_ring_folded_tournament_recursions_20261205/README.md): literal ring/field distinction rather than treating equal sizes as same structures.
* [Marked Frobenius frame](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/marked-two-adic-frobenius-exact-smith-law.md): the p-adic Jacobian's Smith valuations give a physical lift count.
* [Kaprekar staircase](https://github.com/eliottcassidy2000/math/commit/9ba59333f34bcdd3afdeb148af6455a7ba2c4902): the named residue ball becomes stationary at the 2a+1 layer, not an extrapolation from a small histogram.
* 21:7:3:1, 32=4*8, and 1/8 are exact statistical outcomes of the dyadic ring. The recent [two-apex prime-H witness](https://github.com/eliottcassidy2000/each-problem/commit/3e962dd3812b5e94690ec568748998c0ab6d6132) has 128 vertices=2^7 and 27 transfer states=3³; these are independent mechanisms. The planar characteristic-zero Jacobian conjecture is not decided by this arithmetic analysis.
