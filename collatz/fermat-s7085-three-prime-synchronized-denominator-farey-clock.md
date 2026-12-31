# S7085: three-prime synchronized Collatz denominator, exact Farey height clock

Archive transfer 1150/7425, source base 2383: [width-23 primitive triple strip, README](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/23_89_3851_pythagorean_phase_20261208/README.md) and [literal replay](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/23_89_3851_pythagorean_phase_20261208/replay.cjs), both read in full. The archive gives equal relative return of 2 and 3 at 23^2, Pythagorean primitive strips with fixed gap 529 and a literal 166-step backwards fixed-a walk. We retain all three prime factors rather than extending the single-prime equality by analogy.

## 1. Exact simultaneous clock

Put P=23·89·3851=7,882,997. For positive integers K,m,
`P | 2^K−3^m iff 3850|K and 88|m.`
In particular simultaneous matching at all three primes is not merely a shared order-eleven return. Proof: at 23 the exact relation is K≡8m mod11 (3=2^8). At 89, ord(2)=11, ord(3)=88; equality requires 8|m and K≡6(m/8) mod11 since 3^8=2^6. At 3851, ord(2)=3850, ord(3)=11 and 3=2^2100, so K≡2100m mod3850. Reducing this last congruence mod11 gives K≡10m, which together with 23 forces 11|m. Thus 88|m and 3850|K. Conversely these divisibilities make both bases return to one at every prime. All stated orders are checked by modular exponentiation: each claimed order d gives 1, and d/q for each prime q|d gives a nonidentity; trial division certifies p. These are the clocks in the archived [binary-to-ternary repunit transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/decimal_2047_dual_repunit_20261208/README.md), plus the three discrete logs needed for the converse.

For any r≥1, set K=3850u,m=88v. Both B=2^3850 and C=3^88 have exact first nonzero p-adic digit at each p|P: (B−1)/p and (C−1)/p mod p are (8,22), (40,24), (3252,368) respectively for p=23,89,3851. Hence B generates the principal unit group mod p^r and C lies in it. There is a unique alpha_(p,r) modulo p^(r−1) with B^alpha=C mod p^r. CRT gives a unique A_r mod M_r=P^(r−1) with
`P^r | 2^K−3^m iff K=3850u, m=88v, u≡A_r v mod M_r.`
The lattice, not an independent pair of valuation histograms, is the exact joint condition. At r=2 alpha=(20,54,578), A=1344577; r=3 A=39377305618917.

Digit lift: start a=0, s=1. At level p^(k+1) let s=p^(k−1), Q=p^(k+1), X=B^a mod Q, Y=B^s mod Q. Write t≡((C mod Q−X)/p^k)/((Y−1)/p^k) mod p; the denominator is a unit by LTE and X≡1 mod p. Then replace a by a+st. This is an exact single-digit lift without an unbounded discrete-log search.

## 2. A physical slope wedge and minimum odd grade

Consider log2(3)<K/m<7/4. Every positive odd-accelerated Collatz cycle not containing 1 has this strict wedge: multiplying the exact m ratios gives 2^K=∏_(i=1)^m (3+1/x_i), where each x_i≥3. The RHS exceeds 3^m and is at most (10/3)^m < 2^(7m/4) by (10/3)^4<128. This is a necessary exponent condition, independent of the affine carry.

With z=(A_r v−u)/M_r the wedge becomes
`(A_r−7·88/(4·3850))/M_r < z/v < (A_r−log2(3)·88/3850)/M_r.`
This is a single marked rational/Farey interval except for the upper irrational endpoint, not a search over all (K,m). Bracket log2(3) between 1584/1000 and 1585/1000 (literal integer 2^1584<3^1000<2^1585). Find the minimum positive denominator v in both intervals with the lower rational endpoint open and the rational upper endpoint closed. When they agree, the smaller inner interval gives a witness satisfying the original strict irrational wedge, and the larger outer interval excludes every smaller v. Accepting equality at the outer/inner rational upper endpoints is harmless because both bounds for log2(3) are strict.

Exact minimum for r=1,…,8:
|r|least m|K at that minimum|Farey jumps per bounding interval|
|---|---:|---:|---:|
|1|2288|3850|3|
|2|3200296|5266800|11|
|3|15857666880|27289874150|21|
|4|7997918661568|13848797874450|24|
|5|122826288207940064|196826069498747150|36|
|6|380116380479715986920|656111534441056316700|33|
|7|1185607292601192583019392|1891827908906540885738150|44|
|8|4016431619807456266128609128|6402762333600926134245103700|58|
At the first rung, m=2200 and K=3850 is on the excluded 7/4 wall; the true first admissible m is 2288. At r=2 even 3,200,295 odd steps cannot realize the synchronized denominator in this wedge. The restriction is on exponents; it does not say all cycles must have this divisor, nor that the first admissible exponents have a physical Collatz word with zero cyclic affine carry.

### Farey certificate (exact integer implementation)

For a rational interval (L,U] subtract floor(L) so that L∈[0,1). Start neighbors a/b=0/1 and c/d=1/0. At each step test mediant (a+c)/(b+d). If in (L,U], return it (restore integer translation). Otherwise if mediant≤L=l/B, advance left by the largest integer J with (a+Jc)/(b+Jd)≤L, namely floor((lb−Ba)/(Bc−ld)). If mediant>U=w/D, advance right by floor((Dc−wd−1)/(wb−Da)), replacing (c,d) by (c+Ja,d+Jb). Every skipped mediant is outside the interval, and adjacency determinant remains 1. Any rational in the remaining open Farey bracket has denominator at least b+d, by unimodular coordinates. Thus the first included mediant has least denominator. The right-jump numerator subtracts 1 because the upper boundary is closed. This is the same adjacent-bracket mechanism as Littlewood's [Pell rational-cut escape law](https://github.com/eliottcassidy2000/proven-conjectures/commit/5cddace6ef817d86d4a19b9a76040445165d4522) and Gauss's [all-height Farey high-hole theorem](https://github.com/eliottcassidy2000/each-problem/commit/d11bd8085fd3e749b5b3026819871f941cff8001) (the latter uses physical runner Farey cells; not a Collatz implication).

At every depth there is some witness: take v=26M_r, u=M_r, which satisfies the congruence and strict wedge. Thus a fully bounded PR search is also available: v≤26M_r, choose each u in the slope wedge with the named congruence, compare 2^(3850u) and 3^(88v) exactly. This finite bound makes no assumption about approximation to a p-adic logarithm. The accelerated Farey method is a much smaller exact compiler at the displayed depths.

Replay: trial division; principal digits above; for k=1…r−1 lift each alpha by modular exponentiation and exact modular inverse; CRT; run both Farey bounds. All eight candidate denominator divisibilities checked by modular powers; each satisfies strict upper and inner lower slope. Independent direct v-loop through 36,366 excludes all r=2 outer-wedge early candidates (36,470 checks including digit/primality and candidate tests). 
CRT data:
|r|A_r|M_r|least u|least v|
|---|---:|---:|---:|---:|
|1|0|1|1|26|
|2|1344577|7882997|1368|36367|
|3|39377305618917|62141641702009|7088279|180200760|
|4|285152311312474311640|489862375112011840973|3597090357|90885439336|
|5|470019315173285777793177356|3861583633420864006354636081|51123654415259|1395753275090228|
|6|5678277708533924914021971482392049|30440852197505770699501577162614757|170418580374300342|4319504323633136215|
|7|80065991740940349214314454798738255474804|239965146550381397906858834268160641586729|491383872443257372919|13472810143195370261584|
|8|748920264052990766263351920559007825740923694270|1891644530361216908555574469959407533146259946813|1663055151584656138764962|45641268406902912115097831|

## 3. Cross-topic scope

Three pinned archive lenses, all read: [literal binary-to-ternary Collatz repunit transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/decimal_2047_dual_repunit_20261208/README.md) (physical 2047→88573 and common packet 23); [mod-nine signed orientation and digit carry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/mod9_vortex_solfeggio_marked_carry_20261208/README.md) (the cyclic nine-word clock is not independent ternary digits); [prime-23 rational cycle and Euler factors](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/prime23_cycle_stripes_euler_cost_20261203/README.md) (multiplier 35/8 has residue period 11 but different first digit; norm field vs scalar clock). Their common operation is to preserve actual marked synchronization before folding. Littlewood's exact adjacent Farey bound supplies the physical denominator minimization instead of merely fitting a logarithmic trend. 

Remaining question: in a genuine accelerated Collatz cycle with 23|D AND either partner prime dividing D, must its carry vanish at that modulus for reasons stronger than the tautological cycle equation? Here D=2^K−3^m; the above result cannot force that prime bank to occur for all cycles. No unconditional Collatz or Chan–Pak resolution. 
