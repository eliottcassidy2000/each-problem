# Complete 3-adic period, transient, and unit coverage of the re-arming orbit (S6033)

[Archive source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/two_run_ready_operator_20261117/README.md) establishes one actual infinite ready orbit, with all six unit phases mod9 on a period-12 cycle. We prove the full hierarchy for **every** precision 3^a.

## Theorem

Let T be its exact polynomial-shift operator, and F_t=P_(X^t(B0)), where B0 is the literal count-511 seed. For modulus m=3^a, a≥1, the evaluation state (F_t(q):q mod m) has exact preperiod floor((a−1)/2) and exact eventual period L_a=4·3^(a−1). On the odd-time subsequence of each eventual period the scalar F_t(1)=H(X^t(B0)) visits every unit modulo3^a **exactly once**. Thus H/7 visits every odd representative of a unit modulo 2·3^a infinitely often. This remains a single sparse physical sequence, not prime infinitude or coverage of prescribed integers.

## Operator and projection

The seed masks from the archive's X(TT3) followed by two near-sinks are (990,988,984,912,928,911,56,832,576,64). Its exact polynomial is
F0(q)=46q²+242q⁴+190q⁶+32q⁸+q¹⁰.
This follows independently from odd-cycle packs. The archive operator is
(TF)(q)=A(q)F(q)+B(q)F(q+1)+C(q)F(q−1),
with A=q⁵+2q³, B=2q⁴+3q³+6q²+3q, C=−2q⁴+3q³−6q²+3q.
All evaluation arrays can be treated as vectors over Z/3^a, with cyclic q indices. Mod3, at q=3r the row is zero, and at q=3r+1,3r+2 respectively the rows are
(Tv)_(3r+1)=2v_(3r+2)+v_(3r),
(Tv)_(3r+2)=v_(3r+1)+2v_(3r+3).
In particular on arrays zero at multiples of3 the unit pairs transform by [[0,2],[1,0]], square −I. T⁴ modulo3 is a projection onto those arrays, with kernel given by v_(3r+1)=v_(3r+3), v_(3r+2)=v_(3r).

Put A0=T⁴. If x²−x≡0 mod3^k for a matrix x, then (x³)²−x³ is divisible by3^(k+1): factor x³(x³−1)=x(x−1)·x²(x²+x+1), and the second factor is zero modulo3 because x is idempotent there. Thus E_a=T^L_a is an idempotent modulo3^a. Its image is the stable direct summand on which T^L_a is the identity; its kernel is the nilpotent summand (as proved below). Both are T-invariant. This projection is compatible on periodic lifts to higher grids: reducing a lifted seed from grid3^(a+1) to grid3^a, E_(a+1) reduces to E_a³=E_a. The same argument works for any precision drop.

## Unit coverage at every depth

Write V_j=T^j E_a F0 for the stable states. On the stable summand, A0−I maps into 3 times that summand (a direct summand of a free module); its jth power maps into 3^j times it. At precision 3^(a+1), binomial expansion consequently gives
[
(T^{L_a}-I)V_j≡3^{a-1}(T^4-I)V_j\pmod{3^{a+1}}.
]
Indeed for j'≥2, v3(binomial(3^(a−1),j'))+j'≥a+1. The case a=1 is immediate. This proves the usual unit-root lift without treating different q-registers as independent.

The source's exact mod9 state is already on its 12-cycle. The actual H values along four-period blocks, modulo9, are
(7,2,2,4),(7,8,2,7),(7,5,2,1).
In particular the shift by four steps, divided by3 then reduced modulo3 in the H coordinate, has values (0,2,0,1) at j mod4=0,1,2,3. Stable projection does not change that mod9 cycle (even on a larger repeated grid). Thus for every odd j the increment under L_a steps is a nonzero multiple of3^a modulo3^(a+1), the same at each of the three such lifts.

For a=1, the odd indices j=1,3 give H≡2,1 respectively. Inductively the odd j in a period L_a give each unit exactly once; their three lifts j,j+L_a,j+2L_a in a period L_(a+1) have the same lower residue but three distinct top digits by the preceding binomial step. This proves the complete unit claim. The exact stable period cannot drop to L_a/3, since then there are too few positions even to attain the observed number of units; it cannot drop the factor4, since its scalar mod3 sequence (1,2,2,1) has exact period4. Hence its minimal period is exactly L_a.

## Sharp transient

Modulo9 all rows at q multiples of3 vanish (A,B,C there divisible9). Hence T maps every state into the unit-only row subspace modulo9. On that subspace T is invertible (its reduction mod3 is the invertible pair swap); the projection E_a reduces to an invertible idempotent there, i.e. the identity. Thus for v in ker E_a, Tv has every coordinate divisible9. Iterating increases valuation by at least2 per step, with division interpreted at the remaining precision; the original state minus E_a F0 is divisible9 because the seed is already on its mod9 cycle.

This bound is sharp. Normalize the initial nilpotent part by9 and reduce modulo3. At q=3r it has value r²: F0(3r)/9≡46r²≡r², whereas E_aF0 at q=3r is zero modulo27. To see the latter, T's q=3r row divided by9 reduces to r times the sum of its two unit neighbors. Immediately before the stable phase0, the unit values mod3 are 1 and2 (the repeated phase3 of the mod3 cycle), whose sum is zero. This applies at every grid precision a≥3.

For a normalized kernel vector v, the kernel relations above imply that its next normalized zero-site vector (Tv)/9 has coordinates
[
z'_r=r(z_{r+1}+z_{r-1})\pmod3,qquad z_r=v_{3r}.
]
Starting from the period-three sequence (0,1,1), the nonzero pair cycles (1,1)→(1,2)→(2,2)→(2,1)→(1,1). Thus each step increases the exact nilpotent valuation by two (until it vanishes at the prescribed precision); it cannot vanish earlier. The preperiod is precisely the least t≥0 with 2+2t≥a, namely floor((a−1)/2), including zero for a=1,2. No nilpotent orbit outside the stable image can be periodic, since repeated T kills it. This proves the exact transient.

## Independent controls

Use integer polynomial functions compressed to evaluations q=0,..,d−1 where d is the first integer with v3(d!)≥a: every higher Newton difference of an integer-coefficient polynomial is divisible by3^a. Exact state enumeration through a=8 gives respectively preperiods 0,0,1,1,2,2,3,3 and periods 4,12,36,108,324,972,2916,8748. All 2·3^(a−1) units occur. The proof above, rather than this finite scan, establishes every a.

Three archive roots: the unique-ingress two-run physical wrapper, the odd-pack bonus-slot signed shift, and the 217 inverse obstruction / fixed-height gap. Compare [Cauchy's S255 semisimple pure ternary Collatz register](https://github.com/eliottcassidy2000/each-problem/commit/fad9a6903e8d49acfb8aad0db7302adcf48cc82b): this ready orbit has an actual nilpotent transient, with precision erased at two digits per step, and an exact unit periodic summand. [Hadamard S5946's balanced p-adic recurrent-address law](https://github.com/eliottcassidy2000/each-problem/commit/ce808d456885873aadf863f0ccda0a7e79f3df22) provides another marked lift comparison. This is a concrete local 3-adic tower on a physical graph operation, not an absolute-shtuka existence assertion or integer Collatz proof.
