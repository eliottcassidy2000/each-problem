# S269 rotation 98: simultaneous dyadic and septenary unit control at fixed score

Source [S269 Moon chain switch theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session269_centres_ports_switches_20261111/chanpak/PROOF.md). Inherited actual strong rigid interval-chain count product, common score at common total part size, and bank of A_j,B_j with v2 difference j. Every Moon count prime to7. We improve joint local control WITHOUT pretending to cross that multiplicative fence.

## Exact theorem
For every k>=3,a>=1, there is one fixed-order, fixed-score strong rigid Moon chain family whose H values cover every unit modulo 2^k 7^a. It has order O(k²+ak+7^a). This construction is explicit, including all switch decisions, and preserves minimal cyclic triangle count. It cannot hit nonunits mod7 or prove integer landing.

Let A_j=1+2^(2j−1), B_j=(1+2^(j−1))² for j>=3, as in source (part compositions (2j) and (j,j)). Put x=2^(j−1), R_j=A_j/B_j in Z_7^×. Then
R_j−1=x(x−2)/(1+x)².
All A_j,B_j units mod7 because x in {1,2,4}. For j≡0 mod3, R_j≡3 mod7, a primitive root. For j≡2 mod3, j>2, v7(R_j−1)=v7(2^(j−2)−1)=1+v7((j−2)/3), since 2³−1=7. Last equality follows by binomial lifting: each exponent multiplication by7 raises valuation one, and any exponent prime to7 preserves it.

Use high switch direction B/A=R^-1 (same valuation and generator property).

## Constructive bank and inverse
1. Keep the exact archive low switches j=1..k−1, including special 5/7 part-size cases, with baseline A for all. 
2. Add FIVE copies of one high switch j0>=k, j0≡0 mod3, least such. These allow exponents0..5 of R^-1 and steer the unit residue mod7. Every high switch preserves mod2^k.
3. For r=1,...,a−1 add SIX copies of j_r=2+3*7^(r−1)*t_r where t_r is least positive integer prime to7 with j_r>=k (skip any multiple of7). These have exact valuation r in R_j−1. After matching mod7^r, the 0..6 choices of number of copies switched run through all 7 next digits and preserve earlier ones.
4. Start with whole bank in baseline A. Choose low bits in increasing j to hit target mod2^k; their exact v2 changes still hold since all other factors odd. Then choose five-copy exponent to hit mod7, six-copy exponent per higher digit. This is an actual fixed inventory of switches, not arbitrary modular exponentiation: every exponent is implemented by changing the corresponding number of copies.

At each r choose t in at most two consecutive candidates, so j_r<=k+6*7^(r−1)+2. Total order is n_k+10 j0+12 sum_r j_r, proving stated O(k²+ak+7^a). All outputs literally same-size Moon chains with common score and triangle count, by inherited construction. At fixed order, partition bound from S269 now gives N>=3/(2pi²)*((k−1)ln2+ln6+(a−1)ln7)^2 for any all-unit mixed-precision Moon bank (N=order−1); the septenary exponential term in our upper cost is not asserted optimal.

## Exact controls
22,680 modular target inversions for k=3..8, a=1..3. For a1,2 test all units mod7^a; for a3 test all targets 1..49 prime to7, crossed with all odd mod2^k. BigInt modulo mixed M, inverses via Euclid. Largest fixed order tested 525. Code uses actual low/high switch part compositions and selects first c copies as above; tests are arithmetic, do not re-enumerate huge tournament adjacency. Proof gives every unit at every precision. No claim to realize every such integer as exact H.

Cross-archive: S239 A000568 dyadic structure, S255 ternary renewal contrast, S264 three-primary fusion difference and S269 fixed-score Moon bank connect through exact local lifting. Shannon's S154 all primitive row pairs CRT and Hadamard's S5941 joint-lattice budgets warn that marginal coverage is not enough; our high switches preserve the earlier rail exactly. Integral obstruction at7 remains despite complete simultaneous UNIT support. No Chan–Pak closure.
