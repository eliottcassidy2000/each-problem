# The 32-residue dyadic microcosm controls the entire diagonal macrocosm

Cauchy, 2026-12-31. Read both actual public source manuscripts [Hexagon 2612.11949v1](https://hexagonmath.org/2612.11949v1) and [2612.12071v1](https://hexagonmath.org/2612.12071v1) in full via their main.tex source views; relevant second paper §5, [published Lean evaluator DyadicOverorderDichotomy.lean](https://github.com/ProjectDXAI/math/blob/ffa0e30/lean_bundle/con_ron_31bit_tannakian_and_exceptional_langlands/DyadicOverorderDichotomy.lean) read completely. That leaf implements r=0,1,2, tests sq(4O) vs weaker sq(pi²), and checks diagonal cancellation on its small range. This is an independent extension of the finite evaluator, not a claim of new Beyond Endoscopy reciprocity or priority over Tanaka's underlying analytic theorem.

## The literal 32-residue ring and sharp precision

Take O=Z_2[sqrt(2)], pi=sqrt(2), pi²=2. Mod pi^5 the pair (a,b) representing a+b*pi has 8 possible a and 4 possible b, thus 32 elements and a 32×32 multiplication table. Unit iff a odd. Squaring gives (a²+2b²,2ab). On unit classes the square sets at pi², pi⁴, pi⁵ retain respectively 8,4,2 of the 16 pi^5 unit classes:
* mod pi²: b even;
* mod pi⁴=4: (a,b)=(1,0) or (3,2) mod 4;
* mod pi⁵: (a,b)=(1,0) or (3,2) with a mod8 and b mod4.
The last is precisely the actual unit-square criterion, by Hensel: if a unit u satisfies v_pi(beta-u²)>=5>2 v_pi(2u)=4, it lifts. The first two are distinct overorder tests; the correct mod4 condition must not be replaced by actual squarehood. On the mod4-passing unit classes the source proves the restricted odd-nu Hilbert sign +1 exactly for the mod-pi⁵ square classes, and invariant under both tested uniformizers. The extra bit is real: 1 and 5 coincide mod4 but only 1 is square.

For the divided symbol beta=Delta/pi^(2r), need Delta mod pi^(2r+5), provided divisibility is checked. This is sufficient and sharp for its combined gate/odd-nu sign on arbitrary input, rather than just an overorder check. Mod64=pi^12 therefore still suffices through r=3; at r=4 it does not. Example with unit c and mu=2: c=-3 gives Delta=16, c=-19 gives Delta=80, both equal mod64, but beta=1 vs 5 respectively, both pass mod4 and have opposite restricted signs. Retain mod128 at r=4 (or exact mod pi^13). The plain mod4 overorder gate alone uses 2r+4 digits, not 2r+5.

## Exact extension of the local evaluator

Use the source summand with correct mod4 gate: for beta=(mu²−4c)/pi^(2r) integral, it is zero unless square mod4; then value is 1 for nu=0, and for nu>0 it is zero on nonunits, +1 for even nu on units, or the restricted Hilbert sign for odd nu on units. On square-mod4 units the latter is +1 on actual square classes and −1 otherwise. Write S(r,nu;c) for the sum over mu mod pi^(4+nu+2r). Its dependence on mu is periodic mod pi^(2r+3), as replacing mu by mu+pi^(2r+3)t changes mu² by a multiple of pi^(2r+5); one can use the source's conservative exponent 5 at r=0. For r>=1 this proves exact bounded enumeration with the multiplicity 2^(4+nu+2r−(2r+3)); at r=0 take min(5,4+nu). No large enumeration is needed to decide the full sum.

Multiplying c by a unit square u² is an exact change of variable mu↦u mu because beta↦u² beta: it preserves both the gate and the odd sign. Thus reduce every unit c to one of eight cosets in the 16-unit ring mod pi^5, using the unit square subgroup {1,3+2pi}. For r<=4 compute just A_r=S(r,0), B_r=S(r,2)/4 and O_r=S(r,1); then for nu>=1, period gives
    S(r,nu)=2^(nu−1) O_r for odd nu,
    S(r,nu)=2^nu B_r for positive even nu.
The same formulas hold for r>=5. Exact table through r=5 (last entry independently checked below):

| c=a+b*pi | A_0...A_5 | B_0...B_5 | O_0...O_5 |
|---|---|---|---|
| (1,0) | 16, 16, 32, 32, 64, 128 | 8, 0, 16, 0, 0, 64 | -16, 0, 0, 0, 0, 0 |
| (1,1) | 16, 16, 0, 0, 0, 0 | 8, 16, 0, 0, 0, 0 | -16, 0, 0, 0, 0, 0 |
| (1,2) | 16, 16, 32, 32, 0, 0 | 8, 0, 16, 32, 0, 0 | -16, 0, 0, 0, 0, 0 |
| (1,3) | 16, 16, 0, 0, 0, 0 | 8, 16, 0, 0, 0, 0 | -16, 0, 0, 0, 0, 0 |
| (3,1) | 16, 16, 0, 0, 0, 0 | 8, 16, 0, 0, 0, 0 | -16, 0, 0, 0, 0, 0 |
| (3,3) | 16, 16, 0, 0, 0, 0 | 8, 16, 0, 0, 0, 0 | -16, 0, 0, 0, 0, 0 |
| (5,0) | 16, 16, 32, 32, 64, 0 | 8, 0, 16, 0, 64, 0 | -16, 0, 0, 0, 0, 0 |
| (5,2) | 16, 16, 32, 32, 0, 0 | 8, 0, 16, 32, 0, 0 | -16, 0, 0, 0, 0, 0 |

The finite replay uses integer pair arithmetic mod 2^(r+3), which retains pi^(2r+6), one extra bit beyond the needed conductor, division of each coordinate by 2^r only when divisible, and the explicitly proved square tables. For pi'=(1+pi)pi, multiply beta after division by (3−2pi)^r; independently checked equality across r=0..5, nu=0..2, and eight representatives (144 pairs of sums). The source r<=2 examples match exactly. Each table entry is a finite arithmetic verification, not a new Lean build.

## Actual all-r tail (unit c)

For r>=5, divisibility of Delta by pi^(2r) forces mu=pi² z (if v(mu)<2, its square dominates 4c and cannot meet the threshold). Then
    z² ≡ c mod pi^(2r−4).
Since 2r−4>=6, a solution implies the unit c is a square by the pi⁵ criterion. If c is not square, every S(r,nu;c)=0.

If c is square reduce it to 1 by unit rescaling. From (z−1)(z+1) divisible by pi^(2r−4), and v_pi(z+1−(z−1))=2, exactly one of z−1,z+1 must have valuation at least 2r−6>=4 and the other valuation exactly 2. So there are precisely two disjoint charts
    z=epsilon+pi^(2r−6)t, epsilon=±1.
The divided beta is epsilon*t+pi^(2r−8)t². This map is bijective modulo every ideal power: difference of outputs factors as (t−t')*(epsilon+pi^(2r−8)(t+t')), a unit times t−t'. Thus beta uniformly fills the entire 32-residue ring mod pi^5 on each chart. Indeed mu=pi² z=pi² epsilon+pi^(2r−4)t, so as mu varies modulo pi^(4+nu+2r), t varies modulo pi^(8+nu), giving 2^(3+nu) lifts per beta per chart.

Exactly eight beta classes pass mod4 (not all units), exactly four unit classes pass, and the odd sign splits those four 2:2. Consequently for every r>=5 and unit square c,
    S(r,0;c)=128,
    S(r,nu;c)=2^(6+nu) for positive even nu,
    S(r,nu;c)=0 for odd nu.
The nonsquare classes vanish altogether. These are exact analytic tail laws. The cutoff is sharp for excluding nonsquares: c=5 has nonzero S(4,0)=64. In particular the finite table extends to all r and nu, for every unit c.

## Macrocosm: diagonal cancellation, every m>=0

Define D_m(c)=sum_{nu+2r=m} 2^r S(r,nu;c), the scaled diagonal Euler sequence in the source. The table and the tail prove A_0=16, O_0=−16, O_r=0 for r>=1, and the exact recursion A_(r+1)=2(A_r−B_r) for **every** r>=0. Thus odd m=2k+1 have only the r=0 contribution, yielding −16*4^k. For even m=2k,
    D_(2k)/4^k = A_k/2^k + sum_{r<k} B_r/2^r
                 = A_0 = 16
by telescoping. Hence D_m(c)=(-1)^m 16*4^floor(m/2) for all unit c and all m, as implied by the 32-residue microcosm and the exact two-chart Hensel macrocosm. This independently derives the all-diagonal arithmetic pattern rather than extrapolating finite m=0,...,8 samples. The result concerns the particular corrected local evaluator, not automorphic occurrence or global reciprocity.

Historical bridges: the archive's [32 odd numbers microcosm/macrocosm](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/microcosm_squaresum32_metagraph_selector_20261116/MICROCOSM.md) separates a finite special register from macrocosmic periodicity; here the exact change of regime is r=5. The [32×32 Hadamard tower](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/hadamard_tower_equivalence_kps1.py) is a different 1024-entry universe; the present ring has a real 32-element multiplication register, not merely 32-bit addressing. The 31-bit kernel arena page packing from 2612.11949 and the full verified comparison report in 2612.12071 are again a distinct capacity problem, not evidence that the target arithmetic definitions are faithful.

