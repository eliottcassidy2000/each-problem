# Stable cap-two dirty segment reverse decoder and equal-weight exchange law

Follow [the exact coast grammar, traffic ledger and symbolic entropy](https://github.com/eliottcassidy2000/each-problem/commit/46741d0e7b4fe6abbf50c4d584c3573bdce55ccb), [inverse stable bank](https://github.com/eliottcassidy2000/each-problem/commit/409c38f8c11f751bb4451c54f274379addc52492). A stable entry means 27|y where y=x+10. Use the following affine token maps:

|token|parity|map in y|
|---|---|---|
|A|001|3(y+18)/8|
|D|00011|9(y+30)/32|
|U|01|3(y+4)/4|
|B|011|9y/8|
|V|0011|9(y+10)/16|
|chain|0|(y+10)/2|

A nonchain starts A or D and is followed by arbitrary U,B,V. A chain is a separate reset. We prove exact parsing under the single assumption of stable entry, not stability of every internal token.

## 1. Full dirty segment decoder

For an odd prime 3, call the first nonzero base-three digit the unit. Starting at stable y, A resets (valuation,unit) to (3,1), D to (3,−1). Each subsequent internal token starts with y divisible by3; U resets to (1,1), V to (2,1). Trailing B^k adds 2k to the valuation and multiplies unit by (−1)^k.

At the endpoint:
- even positive valuation 2+2k reads V B^k, invert and continue;
- valuation1 reads U without trailing B, invert and continue;
- odd a=3+2k with unit (−1)^k reads A B^k, invert and stop at the initial stable boundary;
- with the opposite unit, the only possibilities are D B^k and U B^(k+1).

Resolve the latter ambiguity by setting q=y'/3^a. The two candidate predecessors are

    y_D = 3·32·8^k q−30,
    y_U = 32·8^k q−4,
    y_D = 3 y_U−18.

If D is the initial reset its predecessor is stable, which is equivalent to y_U≡6 mod9. But that would make the U predecessor an internal token output of valuation1 and unit−1. Only U could produce an internal output of valuation1 and its unit is always +1. So U is impossible. Conversely, if U is the last reset, its predecessor is an internal output of valuation≥1, with unit+1 whenever valuation1; this forces v3(y_D)=2, hence D cannot be the initial stable reset. The test is exact. Strip the suffix, continue for U/V, stop for A/D. This is a terminating decoder on every word coming from a stable entry.

For a segment containing H odd steps its image of 27 Z_3 is a residue cylinder modulo 3^(H+3), because the multiplier has exact 3-adic valuation H and denominators are powers of 2. The decoder needs only that residue: an inverse suffix division removes precisely its odd-step count from the available precision; the valuation and unit test uses at most h+3 digits for suffix odd count h, and the D/U test uses a+2 digits with h_D=a−1 or h_U=a. Thus distinct segment words, even with different H, have **disjoint** cylinders (if two intersected, a common point would be decoded as both words). A sequence of stable-entry nonchains with fixed total H is likewise determined from endpoint mod 3^(H+3) by reverse parsing, provided all segment boundaries crossed backward are stable entries. The final endpoint itself need not be stable.

Finite exact modular replay: generate all 50,896 nonchain words of length<=30, compose the affine integer numerator a y+b over 2^l, and pass endpoint b/2^l mod 3^(H+3) to this decoder. Every word is recovered. Testing all cylinder prefixes sorted by H yields zero overlaps. Of these words 16,170 finish stable, 34,726 leave stability. The counts by H=1..19 are 1,2,4,8,16,32,64,128,256,512,1024,2048,4096,8192,15397,14728,4141,246,1.

## 2. Exact price of transient states

Put debt D(y)=max(0,3−v3(y)), with D(0)=0. A nonchain ending B is stable regardless of input; the lone starts A,D reduce positive debt by at least one. A segment ending U resets debt to2 (because the prior internal output is divisible by3), one ending V resets it to1, and a chain sets debt at most3. Pointwise, 1_{D(y)>0} is at most D(y)−D(y') plus tariff 2 for U-ending, 1 for V-ending, 3 for chains, zero otherwise. Therefore

    #unstable-entry segments <= initial debt+2#U-ending+#V-ending+3 C
                             <= 3+2E+3 C.

For lag<=30 and a hypothetical divergent trajectory the earlier exact traffic ledger gives 2E+3C<=(.014421479+o(1))N. This bounds all exceptional entries, not just contiguous stretches. A high 30-cell always restores stability, so the number of its unstable entries is at most one plus the number of resetting endings. This does not decode a chain erasure itself or guarantee stability of every boundary.

Stable-ending nonchains are precisely sole starts A/D or words whose final token is B. The unrestricted odd-count generating function of all nonchains is (z+z²)/(1−z−2z²)=z/(1−2z); stable-ending subfamily has z+z²+z³/(1−2z). The latter at z=1/3 gives 5/9, hence relative reverse Haar measure of q consecutive stable rungs is (5/9)^q by disjoint inverse cylinders and multiplicative affine scaling. The paired, independent-shore same-word measure (forward weight 2^(-l), reverse 3^(-H)) is 1703/37152 per stable rung: starts 13/288, all token weights sum5/48, B alone1/72. These are local counting measures, not a statement that a positive integer evolves randomly.

## 3. Equal-weight rewrites and cycle divisor

In the y-register use common dyadic denominators for each replacement:

|equal weight rewrite|(l,O)|integer numerator constants|difference|
|---|---|---|---:|
|D versus AU|(5,2)|270,258|12|
|BU versus UB|(5,3)|96,108|12|
|V versus UU|(4,2)|90,84|6|

Each rewrite preserves the affine multiplier. An unchanged exterior scales the numerator difference by powers of 2 and 3 only. For an integral periodic orbit with total length L and odd count H the positive cycle divisor is Δ=2^L−3^H, coprime to6. If both words with fixed exterior give integral cycles, Δ must divide the difference. Therefore none of these adjacent rewrite pairs can both be valid unless Δ=1.

Every nonchain word of a fixed (l,O) reduces by D→AU, V→UU, and commuting B,U to A B^b U^u where b=2O−l+1 and u=2l−3O−3. Thus the rewrite graph on each cell is connected using prime-stripped unit differences. The valid block set is independent in this graph; connectivity alone does not imply uniqueness.

For u=1, the entire cell is a path of b+2 alternatives:
D B^b, and A B^i U B^(b−i) for i=0..b. Their numerator constants at denominator 4·8^(b+1) are

    C_D = 30·9^(b+1),
    C_i = 18·9^(b+1) + 12·8^(i+1)·9^(b−i).

The difference between any two path positions j>i, indexing D as i=−1, after canceling powers of 2 and 3 is governed exactly by 9^(j−i)−8^(j−i). Thus for fixed exterior and Δ>1, valid alternatives must have indices in one congruence class modulo ord_Δ(9·8^(-1)), since Δ is coprime to6. At most ceil((b+2)/ord_Δ) survive the divisibility test, and at most one if Δ>9^(b+1)−8^(b+1).

At the dominant dirty cell (l,O)=(29,18), b=8, there are ten options. Any Δ>1 permits at most five; Δ>253202761 permits at most one. This holds without a stable-entry condition and without large-height estimates. The arithmetic congruence is necessary for an actual cycle, not sufficient for positivity or parity. No conclusion about unrestricted cycles or divergent trajectories is claimed.
