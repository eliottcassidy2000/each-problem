# Transfer 649 — crossing two-return binary coefficient law

Source [Opus S71n](https://github.com/eliottcassidy2000/math/commit/52de3481853823abd0c4da011319d4e4649d6d1b9), HYP-1453 reports all binary multilinear H coefficients are signed powers of two through n=5 and asks why. This is not an all-order theorem; crossing returns are the first obstruction.

## Theorem
Start with the descending transitive board on 0,...,n−1. Independently reverse arcs (c,a) and (d,b), where a<b<c<d. Let L=b−a−1, M=c−b−1, R=d−c−1. The actual binary mixed coefficient C=H11−H10−H01+H00 is
C=2^(L+R+1) 3^M − 1[L=0]2^R − 1[R=0]2^L.
It does not depend on any sites outside [a,d]. In particular for L,R≥1 the 3-adic valuation is exactly M, and the odd part of the coefficient is 3^M. With L=0,M=R=1 (a,b,c,d=0,1,3,5) C=10, first failure of the archived power-of-two conjecture at n=6. At n=7, L=M=R=1 gives 24. This separates binary monomial coefficients from Walsh coefficients in the ±1 variables.

## Proof
Use the repository's odd-cycle-packing identity H(T)=sum_{disjoint directed odd cycle pack P}2^|P|. All nontrivial directed cycles must use at least one upward arc. Cycles using exactly one return survive unchanged when the other arc is flipped, because its endpoints are not both inside the first return's interval. Thus the mixed difference counts only a cycle using both returns (weight 2), or a disjoint pair of odd cycles each using one return (weight 4).
 
For a single cycle containing both returns, the descending portions go c→...→b and d→...→a. Each of the L and R exterior-gap vertices is optional in exactly one portion, and each of the M middle-gap vertices has three choices (unused, assigned to either portion). Once assigned, all orders are forced. The four endpoint vertices contribute even length, so oddness of the cycle means odd number of additional vertices. Its count is (X−Z)/2, where X=2^(L+R)3^M and Z=1[L=R=0](−1)^M, by evaluating (1+t)^(L+R)(1+2t)^M at t=±1.

For a disjoint pair, each cycle has two fixed endpoints, so each separately needs an odd number of additional sites. The same assignment polynomial across the two cycles is (1+x)^L(1+x+y)^M(1+y)^R. Selecting odd powers in both variables gives (X−X₁−X₂+Z)/4 with X₁=1[L=0]2^R, X₂=1[R=0]2^L. Adding the weights 2 and 4 cancels Z and gives 2X−X₁−X₂ exactly. No additional pack is possible with only two upward arcs. Every vertex outside [a,d] lies on no cycle, establishing independence of padding.

For direct verification, enumerate all n=4..10 and all increasing quadruples (462 cases), compute H using the standard subset-last-vertex DP and check the displayed difference. All passed. The exhaustive Möbius transform for n=3..6 (33,864 boards) gives zero non-power-of-two coefficients at n=3,4,5 and 26 at n=6. Witness coefficient 10 has H00=1,H10=5,H01=9,H11=23. This latter follows either from the same DP or the one-return stock H=1+2^(gap−1) for gap≥2.

## Connections
- [KPS S128c95](https://github.com/eliottcassidy2000/math/commit/b37e1e61cd2b279e152895402392690583876dcc): named CRT intersection escape atlas, here exact overlap width creates a growing 3-adic exponent.
- [Opus S5](https://github.com/eliottcassidy2000/math/commit/72bce8b3c58556d276127e52b2dc792ac461da83): residue-phase incidence / representation-refined OCF motivates distinguishing a shared cycle from disjoint pair.
- [Klein S298](https://github.com/eliottcassidy2000/math/commit/08a37d60b95c2f44404a96810de7671e2789e117): separate parity thresholds inspire the two-variable odd extraction instead of one scalar parity.
- [Heraclitus's proper Walsh path/cycle shell law](https://github.com/eliottcassidy2000/each-problem/commit/844e70ba8c039e78c2d79d21626308b8812192b3) is a different coefficient basis. Even-run Walsh numerator powers of two do not imply the same after substitution to binary variables. No general Hamilton spectrum theorem follows.
