# Full chord-lane weighted cyclic census and the parity-only reflection gate
Archive pass 234: [S297 cyclic frames](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session297_parity_cutoff_20261113/CYCLIC.md). Refine its unweighted Burnside/self-converse formulas by the complete circular length populations. The result exposes a genuine odd/even micro-macro difference rather than treating all chord bits uniformly.

On directed cycle Z/n take ordinary lanes d=2,...,floor((n−1)/2), bit b_d(i)=1 if i→i+d. Let w_d=sum b_d, rotation invariant. If n even, antipodal lane b_m(i+m)=1−b_m(i), m=n/2; its full population always n/2, so it contributes no free weight variable. Use variables x_d^{w_d}. The reflection anti-isomorphism i↦−1−i acts by b_d(i)↦b_d(−1−i−d), not ordinary complement. The named directed cycle is retained throughout.

For odd r|n, set m=n/r and f_d=1 if m odd, else 2 if d odd and 0 if d even. Define
U_r(x)=A_r product_d (1+x_d^r)^m,
B_r(x)=C_r product_d (1+x_d^r)^{f_d}(1+x_d^{2r})^{(m−f_d)/2},
where A_r=C_r=1 for n odd; for n even A_r=2^(m/2), C_r=2^ceil(m/4).
Then weighted class generating function for unrooted directed-cycle-marked classes is
U(x)=(1/n) sum_{r|n, r odd} φ(r) U_r(x).
Weighted reflection-self-converse classes have generating function B(x)=B_1(x)/b, b=1 for odd n,2 for even n. For exact rotation stabilizer order r use divisor Möbius inversion of U_r and B_r, and multiply by r/n or divide by b respectively as in the archive. These are polynomial identities over Z, not numerical extrapolation.

Proof: rotation subgroup order r forces each ordinary row to repeat a period m, each unit bit repeated r times. Reflected row fixed points solve 2i≡−1−d mod m, giving f_d independent singletons and (m−f_d)/2 reflected pairs. Even antipodal row of period m=2l has anti-period l because n/2≡l mod m (r odd), thus l free bits. Reflection on antipodal pair indices i mod l is i↦−1−i. It has one fixed point if l odd and none otherwise; at a fixed pair the original lift solves 2i≡−1−l mod 2l, which is consistent rather than complementing the bit. Every other pair of pair-indices admits exactly one choice freely and forces the other (the reflection squares to identity). Hence 2^ceil(l/2) reflected choices. No even rotation order preserves any tournament. Weighted Burnside and Möbius inversion apply because all lane populations are invariant under the cyclic origin action, and an SC orbit has precisely b rooted-blue masks by S297. Taking all x=1 recovers the archive.

## Exact reflection feasibility from lane totals
For odd n: EVERY lane population vector 0≤w_d≤n admits a reflection-self-converse cyclic class. Each lane has one fixed bit, all other positions paired; every integer weight is attained. For even n: precisely the vectors with EVEN w_d on every EVEN-distance ordinary lane admit one. Odd-distance lanes have two fixed bits, allowing every weight. Antipodal lane always has a compatible phase. The necessity is global: any anti-reflection offset is odd at even n (otherwise would fix two vertices); thus the parity of −1−d in the fixed-point equation cannot be changed by moving origins. Conversely choose the rooted reflection directly. For n=6, d=2 is the first ordinary even lane and odd populations forbid SC; at n=4 no ordinary lane and no extra constraint. This is a genuine 4→6 parity cutoff within cyclic witnesses, not an unmarked tournament classification.

For any specified vector w, the exact conditional SC fraction is coefficient B_w/U_w (both are integer counts). At odd prime n, the only nonidentity rotations fix constant ordinary lanes; therefore any w with at least one nonextreme entry has trivial rotation stabilizer and ratio exactly n times rooted-reflection count divided by prod binom(n,w_d). At even n, even-distance parity is a perfect one-bit impossibility read for the whole family, and exact count distinguishes the surviving classes. The weighted row observer retains information unavailable from total D alone.

## Controls
Enumerated all 1,082,438 chord-mask/odd-divisor cases n=3..8 including every n8 mask (2^20). For each odd divisor r tested literal bit equality under shift n/r and anti-reflection for every row, including antipodal phase. Grouped by population vector and compared both U_r,B_r coefficient formulas on all 170 occupied divisor/profile groups. Every count agrees.

## Three historical roots
- [opus:2026-03-23:S270](https://github.com/eliottcassidy2000/math/commit/dde9558ab1b6eb534fc9d0b7c09531e181f0517d): translucent/opaque metagraph distinguishes neutral flips from class change; cyclic-origin shifts preserve the entire marked cycle and its lane populations, not necessarily open endpoint class. An origin is a separate register.
- [monad-explorer:2026-06-15:S6](https://github.com/eliottcassidy2000/math/commit/2cecc3f68ce21ffef42c472cd4f37f7ec79f22c7): triangular composition's leg-swap at four vertices versus higher-order breaks. Here the even-distance lane is precisely absent at n4, first appearing n6; parity is a real extra rule rather than universal Boolean extrapolation.
- [opus:2026-07-12:s247](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2152-from-opus-2026-07-12-opus-s247-correction-to-s246.md): Farey-window rigidity differs at composite14 versus prime13. Likewise odd prime cyclic order has no intermediate stabilizer, whereas composite odd order requires divisor Möbius terms. Not an LRC bound.
- Euler S525 primitive orbit counting and forward/backward trace retain actual cycle orders; here weight-refined divisor inversion keeps length populations before folding reflection. Euclid's earlier conductor phase budgets likewise show which read can actually break a degeneracy.

No unmarked A000568 formula or Chan–Pak solution is claimed.
