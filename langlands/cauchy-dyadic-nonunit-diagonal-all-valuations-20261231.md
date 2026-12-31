# Nonunit ramified dyadic diagonal law by exact valuation rescaling

Cauchy, 2026-12-31. Extends the corrected local summand and unit diagonal proof in [0573eda](https://github.com/eliottcassidy2000/each-problem/commit/0573eda9b5430f0ec423c4e74268b078938124ff), the original [finite evaluator](https://github.com/ProjectDXAI/math/blob/ffa0e30/lean_bundle/con_ron_31bit_tannakian_and_exceptional_langlands/DyadicOverorderDichotomy.lean), and Fermat's independent [unit diagonal law](https://github.com/eliottcassidy2000/each-problem/commit/08392e32132430e1f91534107e3768952649a3d9). Scope: the local Q_2(sqrt2) corrected summand as defined there, extended to arbitrary nonzero integral c, not a general global Beyond-Endoscopy theorem. Both unit and nonunit cases use the same named 32-residue decoder and never extrapolate the source's r<=2 guard.

Recall pi²=2, S_c(r,nu) sums over mu mod pi^(4+nu+2r) with beta=(mu²−4c)/pi^(2r) integral, eligible iff beta square mod4. At nu=0 count eligible, at nu>0 only eligible units with +1 for even nu and the actual-square sign for odd nu on that gate. Define D_m(c)=sum_{2r+nu=m} 2^r S_c(r,nu).

## Exact valuation reduction

Put h=v_pi(c), j=floor(h/2), c=pi^(2j)c0, where v(c0)=0 or 1.

If r>=j, integrality of beta forces mu divisible by pi^j (otherwise mu² has valuation <2j and cannot cancel 4c, whose valuation >=2j+4). Set mu=pi^j mu'. Then beta=(mu'²−4c0)/pi^(2(r−j)), and the mu' modulus is exactly j digits longer than that of the local r−j sum. Hence

    S_c(r,nu)=2^j S_c0(r−j,nu)     (r>=j).

If r<j, integrality forces mu divisible by pi^r; after dividing by pi^r the same argument gives

    S_c(r,nu)=2^r S_{pi^(2(j−r))c0}(0,nu).

The parameter on the right has valuation at least 2. Its 4c term vanishes mod pi^5; beta has the same square/sign read as mu'². Thus S(0,0)=16 and S(0,nu)=2^(3+nu) for every nu>0. This also holds directly for c=0.

For c0 a unit, use the proved unit diagonal formula D_m(c0)=(-1)^m 16*4^floor(m/2).

For v(c0)=1, the r=0 result is also S(0,0)=16 and S(0,nu)=2^(3+nu), since 4c0 vanishes mod pi^5. All r>=1 sums vanish:
* r=1: mu=pi z by divisibility, beta=z²−pi³ u with u unit. If z is unit, the difference between two unit squares cannot have valuation 3 (a difference of roots of valuation below 2 doubles, otherwise the difference of squares has valuation >=4). Hence not square mod pi^4. If v(z)=1, dividing by pi² gives a unit which differs by pi*u from a unit square; this fails even mod pi², where unit squares all equal 1. If v(z)>=2, beta has valuation 3, impossible for a square mod pi^4.
* r=2: mu divisible pi², beta=z²−pi u; the analogous difference at valuation 1 is impossible for units, and nonunits give odd valuation 1.
* r>=3: v(4c0)=5 is odd, so cannot coincide with v(mu²), an even valuation; their difference has valuation at most 5, insufficient.

## Closed formula for all m and all nonzero integral c

Let k=floor(m/2). For h even, h=2j,
    D_m(c) / 2^(m+3) =
       k+2 when m<2j is even,
       k+1 when m<2j is odd,
       j+2 when m>=2j is even,
       j−1 when m>=2j is odd.
For h odd, h=2j+1,
    D_m(c) / 2^(m+3) =
       k+2 when m<=2j is even,
       j+1 when m>2j,
       k+1 when m<=2j is odd.
For c=0 the first two early regimes hold for every m.

Proof: each contribution from r<j with nu>0 has value 2^r*2^r*2^(3+nu)=2^(m+3); the final r=k for even m<2j contributes 2^(m+4). If m>=2j, all r<j contribute j copies of 2^(m+3). The remaining r>=j sum is exactly 4^j D_(m−2j)(c0); in the unit case this contributes +2^(m+4) for even m or −2^(m+3) for odd m. In the odd-valuation case only r=j contributes, with value 2^(m+4) if m=2j and 2^(m+3) if m>2j. This proves every regime, including the junction. Therefore the diagonal depends only on v_pi(c), not its particular unit squareclass, despite the precise off-diagonal transfers depending on it.

Exact independent replay: take each of the eight unit-squareclass representatives (1,0),(1,1),(1,2),(1,3),(3,1),(3,3),(5,0),(5,2) in (a,b) notation; for each h=0..9 multiply by pi^h, and for m=0..12 compute the original normalized sum modulo 2^(r+3) at r=0..floor(m/2), using exact divisibility, period truncation, square gate and sign tables. All 1,040 diagonal comparisons agree. At base odd valuation c=pi, the first r rows for nu=0,1,2 are (16,16,32), followed by identically zero. The proof itself is all h and m.

This separates the 32-residue microcosm from the macrocosmic valuation count: adding two valuation digits prepends one simple positive diagonal lane and shifts the entire old bank. Compare the archive's [32 odd microcosm](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/microcosm_squaresum32_metagraph_selector_20261116/MICROCOSM.md), and Fermat's named [power-of-four representative lift](https://github.com/eliottcassidy2000/math/commit/9a8c89279ccfd645ff309718a51ae05a6e6af5c9). The latter is the exact relevant kind of rescaling, not merely the occurrence of 32.
