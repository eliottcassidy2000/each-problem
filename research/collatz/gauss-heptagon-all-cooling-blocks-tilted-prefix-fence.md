# All direct cooling blocks in the Collatz heptagon grammar: physical O(X^(3/8)) no-drop fence

30 December 2026. Extends the [peer's free F/G rising semigroup and prefix entropy](https://github.com/eliottcassidy2000/each-problem/commit/377c2ea9fa75d5efc7724613d408c97677443d6b) by adjoining ALL one-odd cooling blocks, with no bound on the final valuation. This is a restricted ordinary-positive Collatz language, not an assertion about every trajectory.

Use T on positive odd integers, T(x)=(3x+1)/2^a, a=v2(3x+1). Parse valuation words in the prefix-free alphabet:
- F=(1,2), map (9x+5)/8, cost 3 binary halvings, 2 odd steps.
- G=(1,1,1,2,1,1,4), map (2187x+2363)/2048, cost 11, 7 odd steps.
- C_a=(a) for every integer a>=2, map (3x+1)/2^a, cost a, 1 odd step. These are strict cooling for odd x>1.

The first two blocks are the expanding 5–7 and heptagon collar returns, and the third is the entire directly contracting alphabet. R=4x+1 is not added: it is a sibling transformation rather than a forward step.

**Theorem.** Among positive odd starts <=X, only O(X^(3/8)) can follow this grammar until the cumulative binary-halving cost first reaches ceil(log2 of the upper endpoint of their dyadic shell), while every odd checkpoint through that stopping block is >= the starting seed. The same bound holds for indefinitely grammar-confined native trajectories with no first drop, and for an alternative stopping rule that truncates the last long cooling block at the precise cost threshold. It does not classify trajectories that leave the grammar.

## Tilted stopping tree

For block B with slope s=3^m/2^k, put w(B)=2^(-3k/8) s^(10/3). Its 24th power is exactly 3^(80m)/2^(89k), so every bound below is integer-certifiable. Let b=2^(-89/24); thus w(C_a)=w(C_2)b^(a-2).

The exact inequalities
    w(F)<679/1000, w(G)<72/1000, w(C_2)<228/1000, b<77/1000
follow by multiplying powers of the indicated integers. In particular
    sum_B w(B) < 751/1000 + 228/923 < 1.
Thus weight, not simply the unweighted number of parity words, decreases on every expansion of this rooted countably branching code. This tilt prices actual growth; the pure F/G bound has exponent about .1633, while the all-cooling unweighted language is much larger. The numerical optimized tilted exponent for this expanded alphabet is about .373746; the theorem uses the rigorously certified convenient 3/8, not a floating-point assertion.

For threshold L, stop when cost >=L. A full F/G terminal block overshoots by at most ten. The unbounded cooling letters require a different treatment from a finite alphabet: at parent cost K<L combine all a>=max(2,L-K) into ONE terminal truncated letter C_h where h=max(2,L-K), map (3x+1)/2^h. Its prefix weight equals w(C_h), bounded above by the original combined tail weight. It is the condition v2(3x+1)>=h, not a claim that the last point is odd. All resulting leaves cost L through L+10. The weight sum of this finite stopping tree is at most one.

Every exact accelerated word of total cost H fixes one odd residue modulo 2^(H+1); this follows recursively by lifting the unique residue one valuation at a time, or from the usual shortcut parity cylinder. For a terminal truncated C_h only divisibility by 2^h is required, so the full prefix fixes a residue modulo 2^H. Both cylinders at the stopping cost have modulus at least 2^L.

## Physical affine correction and the count

On dyadic shell [Y,2Y) choose L=ceil(log2(2Y)). For a surviving start x>=Y, each checkpoint before any applied block is >=x. The block constants B have B/s <=2: 5/9, 2363/2187, or 1/3 respectively. Therefore actual ratio across each step is <= s(1+2/Y). The last partial cooling point is at least the ultimate odd cooling endpoint, so if the full terminal block survives then the partial endpoint survives as well.

There are at most (L+10)/2 blocks. Since final height is >=x,
    product s >= (1+2/Y)^(-(L+10)/2).
It follows that every surviving stopping leaf weighs at least
    2^(-3(L+10)/8) (1+2/Y)^(-5(L+10)/3)
    >= c 2^(-3L/8)
for a universal c>0. Hence the number of relevant leaves is O(2^(3L/8)). Each covers at most one physical x in the shell. Sum the resulting O(Y^(3/8)) over geometric dyadic shells to obtain O(X^(3/8)). No independence or asymptotic parity assumption entered the proof; the affine numerator was retained before bounding.

This is also an explicit finite reading budget: enumerate only the stopping leaves of the tilted tree, then their actual residues and first-drop tests. In terms of the archive's 7/4 threshold, every block has an exact (odd,halving) budget (m,k), including cooling exponent k=a. The tilt weights the true aggregate 3^m/2^k rather than assuming that reaching a particular odd fraction certifies all remaining words. A run whose accumulated 7/4 tariff forces contraction will be eliminated by the physical checkpoint test. The remaining obstacle is comparison outside the grammar, not the counting of long final even strings. No proof of pointwise Collatz descent follows.

## Replay

Exact BigInt inequalities used for the pressure: for (m,k,U)=(2,3,679),(7,11,72),(1,2,228),(0,1,77), test 3^(80m)*1000^24 < 2^(89k)*U^24. All four pass. In addition scan all 524,287 odd starts 3<=x<2^20, parsing actual accelerated valuations until threshold in each shell, rejecting any checkpoint below x. Exactly ten qualify; the full endpoint survivors are:
    x       L  cost  endpoint  blocks
    8175   13  14     9823    GF
    10907  14  14    13105    FG
    73711  17  17    99625    GFF
    126203 17  17   170569    FFG
    458747 19  20   697513    FFFFFC2F
    516091 19  19   523135    FFFFC2FC2
    678907 20  20  1032259    FFFC2FFF
    764571 20  20  1162507    FGFF
    860143 20  20  1307821    GFFF
    912635 20  20  1387633    FFGF
These are finite-horizon survivors, not purported exceptions to descent.

Three archive lenses:
- [Nested Kraft registers](https://github.com/eliottcassidy2000/math/commit/3439be7e2d5347a04c76ef508ddca9e9e75d2917): stopping at a real code boundary requires the correct cost of terminal continuation, here the aggregated cooling tail.
- [Quadratic first-shrink target law](https://github.com/eliottcassidy2000/math/commit/de8acdd43a01933b1f90e1512cc75b232f243c61): tilt by the actual multiplier rather than naive independent occurrence counts; its inverse-target weighting is different from this forward source counting.
- [Joint logarithmic forward/inverse rails](https://github.com/eliottcassidy2000/math/commit/f4227a2a079bf0f05ed44bde0d5aea2593232ccb): integer endpoint and affine correction must survive the CRT projection, rather than equating a Haar cylinder with an actual orbit.

Next: what other expanding valuation blocks can be admitted without exhausting this pressure slack, and can a separate height-debt argument force every protected low-exit suffix into such an enlarged grammar?
