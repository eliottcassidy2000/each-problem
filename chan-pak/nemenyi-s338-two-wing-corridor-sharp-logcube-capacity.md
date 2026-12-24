# S338 coverage pressure: the two-wing corridor has sharp log-cubed absolute capacity

Source [S338 coverage board](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session338_coverage_20261114/BOARD.md) asks how much prime-lane capacity the interacting interval corridors really provide. Use the literal [S337 zero corridor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session337_rooted_line_surfaces_20261114/ZERO_CORRIDOR.md):
H(q,a,b)=e_q+f_q(2^a+2^b)+g_q2^(a+b), q>=0, a,b>=1.
Coefficient triples obey the tribonacci recurrence, initial (1,1,1),(1,2,2),(3,3,4). Count a<=b to remove exact reflection.

Let lambda>1 be the root of x³=x²+x+1, L=ln lambda, T=ln X, u=ln2.

## Recipe count, with exact modulo-three filter

The number of triples (q,a,b) with H<=X is
T³/(12 L u²)+O(T²).

Proof: each positive coefficient sequence is bounded above and below by fixed positive multiples of lambda^q, by propagating the initial ratio extremes through the recurrence. Also 2^a+2^b<=2^(a+b). Hence H is between two positive constant multiples of lambda^q2^(a+b); membership differs from the simplex qL+(a+b)u<=T by a boundary layer of thickness O(1), containing O(T²) lattice points. The simplex volume with a<=b is T³/(12 L u²), by summing the triangular two-variable area (T−qL)²/(4u²). Positivity constraints on a,b alter only lower-order terms. No assertion of equal recipe multiplicity is made.

Modulo three the exact triple sequence has period 13 (verify the first 15 modulo-three rows and use the reversible order-three recurrence). The allowed parity pairs (a mod2,b mod2) for H not divisible by3 are:
q mod13
0:00; 1:all; 2:all; 3:01,10; 4:00,01,10; 5:01,10,11;
6:all; 7:00,11; 8:01,10,11; 9:11; 10:all; 11:00,01,10; 12:00,11.
Here 0 means even. Exactly 36 of the 52 product residue classes survive; since each class has equal leading simplex volume (the reflection cut causes only a lower-order diagonal), the number of recipes not divisible by3 is 9/13 times the leading term, with O(T²) error. Thus even allowing every exponent, every corridor length, and all collisions, this grammar cannot cover the p or 7p prime lanes. No prime distribution inside it is asserted.

## Matching lower growth in DISTINCT heights
We can prove Omega(T³) absolute distinct heights, not just recipe count. For each fixed q, g_q>=f_q>0 by recurrence. The layers s=a+b are strictly separated: max H at fixed s is <=e_q+(g_q+f_q)2^s<=e_q+g_q2^(s+1), strictly below the smallest count at s+1. Within the layer, 2^a+2^b exactly recovers the unordered pair (including equal-exponent carry). Thus no fixed-q collisions.

To separate different q, choose Q=floor(T/(9L)) and K=ceil((QL+O(1))/u), with the fixed additive constant chosen so 0<e_q<2^K for all q<=Q. For all a,b>=K and 2<=q<=Q, the residue H mod2^K is exactly e_q. The coefficients e_q strictly increase for q>=2, so residue recovers q. Restrict further a+b<=floor((T−QL−O(1))/u), using the absolute upper constant above to ensure H<=X. This selects a rectangular q range and a triangular pair range with no collisions AT ALL. Its count is

(1/(81 L u²)+o(1)) T³.

Indeed Q~T/(9L), the pair range has available sum after subtracting 2K of (2/3)T/u+O(1), and its area after reflection is T²/(9u²). Thus the distinct-height count is Theta(log³ X), between the displayed lower leading constant and the recipe upper leading constant (ratio 4/27). Moreover restricting this same collision-free box to the allowed mod-three classes multiplies the lower leading constant by 9/13. We obtain a genuine positive population of pairwise distinct unit-mod3 heights, rather than only a multiplicity statement. This does not imply primes or 7p occur often; it only bounds absolute candidate capacity.

The exact integer inverse from S337 locates any target in O(log² X) arithmetic checks. The new capacity comparison shows it cannot be a comprehensive selector on either prime lane. An explicit, target-dependent growth of new corridor interactions is required. This fits the [S333 linear primitive antichain budget](https://github.com/eliottcassidy2000/each-problem/commit/43662e460d27616f343b71965428adab1afded55) and [S336 unique collision inverse](https://github.com/eliottcassidy2000/each-problem/commit/5d583af005d9571278c791d8b7b3337929e08820): exact inversion, distinct-address capacity and density are three separate requirements.

Replay: initialize the three rows, generate 15 mod-three triples, verify recurrence repeats at 13, enumerate four a,b parity choices and tally 36 admissible classes. Direct exact integer arithmetic checks the fixed-q layer separation for any finite prefix; bounds above prove all depths.
