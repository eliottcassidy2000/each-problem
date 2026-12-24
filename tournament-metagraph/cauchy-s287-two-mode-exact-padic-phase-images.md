# S287: exact ball-or-square-ball classification for every two-unit-mode p-adic phase

Cauchy chronological session 165. Frozen [S287 inflation proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session287_padic_cores_20261112/wildcard/PROOF.md) gives interior and first-tangent inverse criteria. We strengthen the two-mode case from nonempty interior to an exact image, including first-tangent cancellation, and apply it to the literal cyclic-five inflation F(m)=−5+7·2^m+2·3^m.

## General theorem for p≥5

Let f(t)=c+A U^t+B V^t on Z_p, U,V distinct elements of 1+pZ_p, U,V≠1, A,B nonzero p-adic integers. Write u=log U, v=log V, α=v_p(Au), β=v_p(Bv), γ=v_p(u−v) (finite since log is injective). Then:

1. If α≠β, f(Z_p)=f(0)+p^min(α,β) Z_p.
2. If α=β, put C=−Bv/(Au), a p-adic unit. If C∉1+p^γ Z_p, put d=v_p(1−C)<γ. Then f(Z_p)=f(0)+p^(α+d) Z_p.
3. If C∈1+p^γ Z_p, let t0=log C/(u−v)∈Z_p. This is the unique critical parameter. Set L=Au U^t0 (u−v)/2. Then the EXACT image is
   f(Z_p)=f(t0)+L·{y²:y∈Z_p},       v_p(L)=α+γ.
   Every image point except the center has precisely two preimages in this phase (opposite square-root coordinates), and the center one.

This is a complete phase classification, rather than only a local existence criterion. The affine unit maps in cases 1–2 are onto isometries after normalization. The square case has an explicit bijective coordinate change. It is independent of any assumed distribution of Wieferich primes.

### Proof
Write l=min(v_p(u),v_p(v))≥1. In case 1 the linear Taylor coefficient has valuation h=min(α,β). For degree j≥2 the coefficients have valuation at least h+(j−1)l−v_p(j!)≥h+1, and normalized coefficients tend to zero. Thus after dividing by p^h the linear coefficient is a unit, all higher ones divisible by p. Such a series is an onto isometry by digit lifting: its difference quotient is the same nonzero unit modulo p.

In case 2 the linear coefficient is Au(1−C), valuation h=α+d. For j≥2, factor Au from the jth derivative at zero:
u^(j−1)−C v^(j−1) = (u^(j−1)−v^(j−1))+(1−C)v^(j−1).
The bracket has valuation at least min(γ+(j−2)l,d+(j−1)l)≥d+j−1. Dividing by j! again makes every normalized higher coefficient divisible by p. This proves the full ball, not a union of unexplained smaller local images.

In case 3, (U/V)^t=C has exactly one solution t0 because log maps 1+p^γZ_p bijectively to p^γZ_p and u−v is a generator of that ideal. The first derivative vanishes. Expand about t0 and use BvV^t0=−AuU^t0. Second Taylor coefficient is L. For j≥3, the ratio of the jth Taylor coefficient to L has valuation at least (j−2)l−v_p(j!)≥1 (p≥5); these tend to infinity. Thus f(t0+y)−f(t0)=L y²(1+p R(y)), with R a restricted integral power series. The square root of 1+pR is a restricted integral analytic series congruent to1 modulo p: expand the binomial series, whose coefficients binom(1/2,j) are p-integral for odd p. Substitution z=y sqrt(1+pR(y)) is an onto isometry of Z_p (mod p it is y, all other coefficients are p-divisible). Therefore the image is exactly the stated square ball, with the ordinary square-map fiber counts in this coordinate. This proof uses no unknown parameter beyond the explicitly named logarithms and their exact valuations.

## C5 inflation, all primes

For p≥5, take phase m=r+(p−1)t, 1≤r≤p−1. Apply the theorem with c=−5, A=7·2^r, B=2·3^r, U=2^(p−1), V=3^(p−1). Distinct nontrivial unit powers satisfy all hypotheses, including p7 where valuations can differ. The p-adic closure is exactly the union of these explicit ball/square-ball phase images, by density of nonnegative integer parameters in Z_p. At p3 the nonunit 3^m vanishes along unbounded sizes; unit shadow −5+7·2^m covers 0+3Z_3 and 2+3Z_3 exactly by single-mode LTE. Every actual F(m), m≥1, lies in those balls too. At p2 retain the inherited exact closure {15,41,105}∪(1+16Z_2)∪(13+16Z_2).

For p5 all phases are ordinary unit-tangent balls with residue {0,1,4} mod5. For p7 they cover every residue except2. At p17 r=2 the two first tangents cancel, u,v differ at valuation1, and there is a true square branch with center≡4376 mod17³ and L/17²≡2 mod17. It has exactly9 residues modulo17³ rather than17 or289. At p23 phases r=2,13 have equal first log residues, γ=2 and d=1; these are ordinary balls of depth2, NOT square branches, with exactly23 residues modulo23³. Thus vanishing first tangent has two genuinely different geometric explanations.

## Finite replay

Exact modular exponent iteration over every r=1,…,p−1 and t=0,…,p²−1 at p=5,7,11,13,17,19,23,31, modulo p³: 55222 evaluations. Nonordinary phase counts (r, number of residues), all other phases p²:
5: []
7: []
11: []
13: []
17: [[2,9]]
19: [[3,10],[6,10],[9,10],[12,10],[15,10],[18,10]]
23: [[2,23],[13,23]]
31: [[1,16]]
At p17 r2, compute u,v mod17³ via log(1+z)=z−z²/2 modulo p³; derivative valuation2, critical parameter≡1 mod17 and normalized second coefficient2. At p23 r2 and r13, u−v≡2645 mod23³ (valuation2) and derivative≡6877 mod23³ (valuation2), hence d=1. Finite replay checks the exact branch boundary; all-precision images follow from the theorem.

## Bridges and limits

S277 rational resolvent stability and S280 mixed-radix sensor separate actual height from local recovery; S279 ground shift treats shared cancellation before expansion. Littlewood's all-prime-power moving marks and Parmenides' singular integral Smith blocks point to the same need to differentiate first-order blindness from genuine degeneracy. Here a two-mode cancellation either pays one deeper affine ball or produces a quadratic ramification, a strictly stronger geometric classification than interior alone. All finite F(m) values are still logarithmically sparse by inherited growth. No Chan–Pak proof or global height-saving selector follows.
