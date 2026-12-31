# Exact nonunit shell-clock blockers and doubling-cycle refinement (opus S700)

[Actual archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc-kclock-shell-partner-refinement-s700.md). This closes the *discrete* nonunit extension proposed there. It does not assert the continuous Lonely Runner conjecture.

Let C≥5 be odd, V a nonempty bank of positive integer speeds. Assume no entry is zero modulo C (otherwise every C-grid time is blocked). A grid tick t/C is safe at threshold q/C exactly when the least absolute residue of vt modulo C is at least q for every v.

## 1. All nonunit strata at threshold 2/C
For a unit speed v, the only forbidden nonzero ticks are the unit pair ±v^{-1}. For a nonunit speed, nonzero products cannot be ±1, and so the only forbidden nonzero ticks have C|vt. Conversely nonunit ticks cannot have a product ±1 with any speed. Write a for the number of distinct folded unit classes {v,−v} among the speeds. Then the exact number of safe ticks is
`φ(C)−2a + Σ_{D|C,1<D<C} φ(D) 1[no v is divisible by D]`.
Indeed nonzero tick of reduced denominator D occurs φ(D) times and is zero-product forbidden iff some speed is divisible by D. No sign or independence assumption is needed.

For composite C the proper-denominator terms all vanish iff for each prime p|C some speed has gcd(v,C)=C/p. Necessity use tick t=p, which is nonzero and nonunit; a speed killing it must be divisible by C/p, and nonzero modulo C forces that exact gcd. Sufficiency any nonunit tick is divisible by some p, hence is killed by the corresponding speed. For prime C there are no proper-denominator terms.

Therefore COMPLETE grid blockage is equivalent to both conditions:
* every unit antipodal class occurs among the speeds;
* for composite C, each critical gcd bucket C/p occurs at least once.
The minimum number of distinct nonzero speed residues blocking the entire grid is H+ω(C) for composite C, H for prime C, H=φ(C)/2. The unit and critical gcd buckets are distinct. These conditions generalize the archived all-unit shell partner lemma exactly; merely having a nonunit shell partner is not sufficient for a good tick.

At C=27 the tight bank {1,…,11,13,24} meets all nine unit antipodal classes, and v=9 kills the nonunit ticks. Its shell partner (3,24) is nonunit and does not free any grid tick. The cutoff 2/27 is strictly larger than 1/14, so this is compatible with its exact continuous tightness.

## 2. Exact subset census
Now let V be a subset of {1,…,C−1}. Keep z marking its size. For threshold 2/C, full-blocker generating polynomial is
`(2z+z²)^H × N_C(z)`,
where for composite C
`N_C(z)=∏_{p|C}[(1+z)^{p−1}−1] · (1+z)^{C−1−φ(C)−Σ_{p|C}(p−1)}`,
and N_C=1 for prime C. Each unit antipodal bucket must be nonempty (two singleton choices and one double choice); each critical gcd bucket has p−1 speed residues and must be nonempty; every remaining nonunit residue is optional. At C=2n−1, coefficient z^{n−1} counts all distinct-residue banks not solved by this one threshold. Exact values at C=5,7,9,11,13,15,17,19 are 4,8,16,32,64,512,256,512; C=27 gives 181,760 and C=33 gives 8,583,936. All 349,520 distinct subsets of odd C=5..19 verified by enumerating physical forbidden ticks.

## 3. Stronger threshold 3/C: a literal doubling-cycle cover
At threshold 3/C the forbidden residues are 0,±1,±2. Because C is odd, nonunit products cannot be ±1 or ±2. Thus the nonunit blocker factor N_C is unchanged. Unit ticks are read on the folded group U(C)/± of order H. A unit speed v hits the two folded classes a=v^{-1},2a. Multiplication by two permutes this group in H/L cycles each of length L=min{j≥1:2^j≡±1 mod C}. The selected folded speed slots are edges a→2a; full coverage of the folded tick classes is equivalent to no two consecutive slots being inactive. This includes L=1 (loop) and L=2 (parallel edge slots).

Set x=2z+z². The exact full-blocker subset generating function becomes
`[tr([[0,x],[1,x]]^L)]^(H/L) N_C(z)`.
The two-state transfer marks the previous slot as inactive/active and forbids consecutive inactive slots, with weight x if the next is active. The cyclic trace preserves the boundary condition. Minimum blocker size is
`(H/L) ceil(L/2) + ω(C)`
for composite C, with ω omitted for prime C. Minimum edge covers have exactly two slot patterns for even L and L patterns for odd L (L=1 one); choose one of two physical speed signs for each selected slot, and one of p−1 residues per critical nonunit bucket. Thus the exact minimum-size coefficient follows. For C=27, H=L=9, the minimum blocker size drops from 10 (threshold 2/C) to 6 (threshold 3/C). All 349,520 subsets through C19 reproduce this minimum and its multiplicity; (C,L,min,count) are (5,2,1,4),(7,3,2,12),(9,3,3,24),(11,5,3,40),(13,6,3,16),(15,4,4,64),(17,4,4,64),(19,9,5,288).

## 4. Exact stratum for arbitrary threshold numerator
For each nonzero tick t write t=d u where d=gcd(t,C), M=C/d and u∈U(M). Then at integer numerator q the bad read is precisely |v u|_M≤floor((q−1)/d), where |·|_M is centered circular distance on the integer residue ring. At a noninteger numerator replace the cutoff by ceil(q/d)−1. This gives the exact finite union on each divisor stratum. At q=2,3, the simple direct factors above exploit the fact that every nonunit product misses the small nonzero residues. Larger q need joint translates, not independent counts.

Finally, for a bank of at least two distinct speeds an actual maximal clearance has a pair-sum witness: the minimum of the piecewise linear triangle waves is piecewise linear, with positive-to-negative slope switches at a maximum; the two active lines meet at t=(a+b)/(v_i+v_j). The possible same-speed cusp is at value 1/2, in which case all runners hit half-phase and any distinct pair gives such a witness. This is completeness of a candidate search, not a lower bound on its value. The archive's residual equivalence would need an actual lower bound and must account for tight (not loose) cases; the discrete blocker count solves neither by itself.

Connections: [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [Jacobsthal path versus cycle](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13). Compare [Cauchy's exact helly lcm-state compiler](https://github.com/eliottcassidy2000/each-problem/commit/1107837ec90a2adf2e7d3b478671f90872722c52): here the maximal proper-divisor buckets give an exact finite grid register before the multiplicative direction cycle cover is imposed.
