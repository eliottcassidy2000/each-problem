# All-order multinacci sparse inverse powers: exact 2-adic defect and two optimal reads

Rotation 36/5413, S127. [Historical GSMA norm-collapse packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session127_gsma_norm_collapse_20261031/README.md) gives the classical cubic collapse at 3 and16 and bounded tests for degrees4/5. Here a short integral 2-adic proof classifies the cyclic inverse-power source for EVERY degree k≥3, with exact defect at every precision and minimal linear read budget. This is not a classification of all unit-norm pairs in higher degree or general Skolem decidability. See prior-art note below.

## 1. Statement

Let f_k(X)=X^k−X^(k−1)−...−1, α its positive real root, k≥3. Write

    α^(-m)=Σ_(j=0)^(k−1)c_j(m) α^j
    h_k(m)=min_(2≤j<k) v2(c_j(m)),  v2(0)=infinity.

For every integer m write m=(k+1)t+r, 0≤r≤k. Then:

* r not 0,k: h=0.
* r=k: h=1+v2(t) if t even, and 1+v2(t+1) if t odd.
* r=0, t odd: h=1.
* r=0, t even, k≥4: h=1+v2(t).
* r=0, t=2u, k=3: h=3+v2(u)+v2(u−2).

In particular **the only positive exponents with α^(-m) in Z+Zα are m=k for every k≥4; at k=3 exactly m=3,16.** For arbitrary signed m add m=0,−1. This proves the stronger joint sparse-vector gate uniformly, not merely scalar approximation.

The ring Z_2[X]/f_k is free in the indicated basis and α is a unit. To identify it with the real algebraic power basis over Q, irreducibility is elementary: (X−1)f_k=X^(k+1)−2X^k+1. On radius ρ>1 sufficiently near1, 2ρ^k>ρ^(k+1)+1, so Rouché puts k roots of this product inside the circle and at most one outside. Let ρ→1. The only possible unit-circle root satisfies |2−z|=1 and |z|=1, hence z=1; it is not a root of f_k. The root α∈(1,2) is the unique outside root. Any monic integral proper factor not containing it has every root strictly inside the circle; its nonzero integer constant coefficient would have absolute value <1, impossible. Thus basis coordinates are genuine integer coordinates, not a formal quotient ambiguity.

## 2. The generic dyadic clock

Put β=α^k, w=2−α=β^(-1). Then α^(k+1)=−(1−2β). Modulo2, α^(k+1)=1, with α^0,...,α^k represented by 1, α,...,α^(k−1), and Σ_(j=0)^(k−1)α^j for α^k. Exactly two of these lie in the span of 1,α (since k≥3). Thus sparse modulo2 requires r=0 or k. In these two classes, up to irrelevant overall sign, write U(t)=(1−2β)^(-t) and the power as U(t) or wU(t).

For odd t, U(t)≡1+2β mod4; β mod2 is Σα^j with nonzero high coordinates. Hence r=0 gives h=1.

For even nonzero t, let s=v2(t)≥1. Since (1−2β)^2=1+4(β²−β), repeatedly squaring a unit 1+4z shows

    (U(t)−1)/2^(s+1) ≡ β²−β mod2.

Indeed for U(2) inverse sign disappears modulo2; each squaring doubles the precision with unchanged leading reduction, and raising to an odd signed exponent retains that reduction. Modulo2, β²=α^(k−1), so β²−β=Σ_(j=0)^(k−2)α^j. For k≥4 its α² coefficient is odd, proving the generic r=0 even formula; t=0 gives exact scalar1.

For r=k, t even nonzero, multiply the leading reduction by w. Since wβ=1, the leading vector is β−1, with α² coefficient odd. For t odd use wU(−1)=w−2=−α, so wU(t)=−α U(t+1). Here t+1 is even, and the leading vector is −α(β²−β), which modulo2 contains every α through α^(k−1), in particular α². The zero cases t=0 and t=−1 give the explicit sparse powers 2−α and α. This proves every r=k case, including cubic.

## 3. Why cubic has the exceptional 16

Only cubic r=0 and even t needs an extra step: β²−β reduces to 1+α, invisible to the high observer. Let t=2u, V=α^(-8). Direct multiplication in f_3 gives

    V=5+12α−8α²=1+4B,  B=1+3α−2α²,
    B²=−7+2α+α².

The coefficient π of α² in V^u is therefore

    4u π(B)+16 binom(u,2) π(B²)+Σ_(j≥3) 4^j binom(u,j)π(B^j)
      = 8u(u−2) + higher terms.

Every term j≥3, divided by 8u(u−2), is an integral multiple of2: the falling-factorial numerator contains both factors u and u−2, and

    v2(4^j/(8 j!)) ≥ 2j−3−(j−1)=j−2≥1.

The resulting series in Z_2 converges for every integral u, positive or negative (coefficient valuation grows at least j−2). Thus π(V^u)=8u(u−2) times a 2-adic unit, including the exact vanishing at u=0,2 by the factored series. This proves h=3+v2(u)+v2(u−2), isolating m=16 without a Thue bound or search. Direct V²=−103+56α gives historical numerical identity, hence the known 305 continued-fraction jump mechanism in S127.

## 4. Optimal two fixed linear readings

For k≥4 the complete high defect is recovered with only

    L1=c_2,    L2=Σ_(j=2)^(k−1)c_j,
    h=min(v2(L1),v2(L2)).

Outside r=0,k, the mod2 vector is a single high monomial (detected by L2) or α^k (detected by L1). In the two admissible residue classes, every nonzero leading high reduction derived above has its α² coefficient odd, so L1 alone gives exact depth.

No single fixed integral linear functional on high coefficients works at all m. It would need odd coefficient at every α^j, j≥2, to detect the monomial residues. If k is even, the α^k reduction is their even-cardinality sum and is missed. If k≥5 is odd, the even-t r=0 leading high reduction has k−3 even-many high monomials and is missed at its true valuation. Thus exactly two suffice and are necessary, despite rank k−2 growing without bound. For k=3 exactly one suffices. The necessity concerns exact valuation on the named cyclic source, not the whole vector.

## 5. All precision residue census

For k≥4 at precision e≥2, h≥e iff m is one of 0,k,−1 mod (k+1)2^(e−1). Density exactly 3/((k+1)2^(e−1)). The least period is that modulus: a smaller period would have translation stabilizer of order dividing3, forcing these three residues to be equally spaced, impossible since −1 and0 are adjacent and modulus≥10.

At cubic e≥6, r=0 condition is m≡0 or16 mod 2^(e−1), and r=3 condition m≡3 or−1 mod2^(e+1). Thus ten residue classes modulo2^(e+1), density 5/2^e. The extra fourfold thickness is an actual valuation-branch difference, not an equality of scalar ranks. Precision from the cubic quadratic factor u(u−2) costs extra dyadic digits. The source's field degree versus binary rank distinction is now an exact local measurement.

## 6. Reproduction and prior art

56,028 exact coefficient-vector checks, every k=3..30,m=0..2000. Given vector c, multiplication by α^(-1) sends c to (c_1−c_0,c_2−c_0,...,c_(k−1)−c_0,c_0), from α^(-1)=α^(k−1)−Σ_(j=0)^(k−2)α^j. Initialize (1,0,...,0). At each m compare min high valuation to section1 and check the sparse cases explicitly. No floating approximations.

Classical prior art: [Bilu–Luca–Nieuwveld–Ouaknine–Worrell, On the p-adic zeros of the Tribonacci sequence](https://people.mpi-sws.org/~joel/publications/tribonacci22.pdf) states all integer zeros and credits earlier 2-adic valuation results. [Young, On the 2-adic valuation of generalized Fibonacci sequences, Integers 2022](https://math.colgate.edu/~integers/w68/w68.pdf) gives scalar valuation formulas with extra 2-adic roots. [García–Gómez–Luca, Solving Skolem's problem for the k-generalized Fibonacci sequence with negative indices](https://doi.org/10.1016/j.jnt.2023.10.017) (2024) classifies negative scalar zeros. We do not claim priority for those results or assert that the sparse classification could not be deduced from them. The direct simultaneous high-coordinate proof and precise two-observer compression are the present archive extension. Scope limited to powers of the specified unit, not arbitrary solutions of binary Thue–Mahler norms.

## 7. Three archive mechanisms and peer link

- [Pell–golden mixed order and ramified Frobenius](https://github.com/eliottcassidy2000/math/commit/c738562f379f6f81ae7cfa94530e7a94378064ef): keeping quadratic directions separately misses one integral tensor element. Here a single projected read can miss the true leading high direction and the other read repairs it at every valuation.
- [Berggren Fibonacci parity chart](https://github.com/eliottcassidy2000/math/commit/f852add9de253bbf71d9aa6cd2a534207f30b2e2): the third mod2 phase needs an actual chart transformation, not an ignored scalar. Here k+1 phase selection precedes dyadic lifting.
- [Negative Collatz clone-clock unit offsets](https://github.com/eliottcassidy2000/math/commit/c91e7d49aa635d6794dac1de97c54d4989f3736a): actual two-clock addresses separate mod powers even when aggregate counts coincide. Here three residue branches and the cubic double root separate cyclic unit depth from unrestricted norm units.
- Peer [S403 golden projective/Pisano/doubling clocks](https://github.com/eliottcassidy2000/each-problem/commit/2322e93b6b4662350c3e4b6a7c2e6ec831c7885f) retains distinct modular clocks and CRT phase. Our mod2 orbit of length k+1 plus dyadic valuation is a different, exact phase/precision register; no Fermat infinitude claim.
