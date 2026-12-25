# The singular 5-adic strong-ribbon chart splits into two simple roots

This closes the 5-adic question left by the [coupled prime clocks for the physical tribonacci ribbon](https://github.com/eliottcassidy2000/each-problem/commit/bf99ac61a03a768fa38759f9e8806e194328b510). Use h_0=h_1=h_2=1, h_(n+3)=h_(n+2)+h_(n+1)+h_n, the actual strong width-one Hamilton count.

**Result.** On the singular chart n=20+31j, h is always divisible by 25, and
```
h_(20+31j)/25 ≡ 1+2j+2j² mod 5.
```
The roots are j=1,3 mod 5. Off these two subcharts v_5(h)=2. On each physical subchart n=b+155t, b=51 or 113, h/125 is an exact isometry onto Z_5. In particular there are two distinct 5-adic roots and no finite valuation ceiling.

Let M be the companion matrix advancing (h_(n+2),h_(n+1),h_n). A direct power gives M^31≡I mod5, hence T=M^31−I is divisible by 5. Modulo 125 the scalar term from (I+T)^j has only degrees 0,1,2 in binomial coordinates. For n=20,51,82 the h-values are 25,0,75 mod125; their first and second differences after dividing by 25 are 4 and 4 mod5. Thus the normalized expression is 1+4j+4 binom(j,2), which is the polynomial above.

For each subchart put D=M^155−I, divisible by 25. Modulo 625, the h-values at 51 and 206 are 250 and 375; those at 113 and 268 are 500 and 375. Thus the linear contractions of D at the two subchart states are 125 times units of residues 1 and −1 modulo 5. These leading residues stay fixed after any number of D-steps because D² is divisible by 625. If u is a positive difference in t, the scalar difference from the linear term has valuation exactly 3+v_5(u). Every term of order k≥2 has valuation at least 2k+v_5(u)−v_5(k)≥4+v_5(u), using k binom(u,k)=u binom(u−1,k−1). This proves the asserted distance formula for all nonnegative indices. Counting finite residues at every depth or passing to the inverse limit gives surjectivity and the two roots.

## All 5-adic rows

The zeros mod5 on the period of length 31 are the rows 4,9,11,17,20,21. In that order the first slopes (h_(b+31)−h_b)/5 mod5 are 4,3,3,1,0,4. The five unit-slope rows give one simple lift each, by the same binomial estimate with M^31−I and linear valuation 1. The exact period mod 5^a is 31·5^(a−1): the nonconstant vector state mod5 has period 31; higher moduli have the upper bound by binomial lifting, and the unit-slope rows force the whole factor 5^(a−1). The natural index proportions of v_5(h)≥a are therefore
```
a=1: 6/31;
a=2: 2/31;
a≥3: 3/(31·5^(a−2)).
```
In the last line five simple base rows contribute 5/(31·5^(a−1)), and the two singular subcharts contribute 2/(31·5^(a−2)). Direct replay through precision 6 checks 121,086 states: the successive period root counts are 6,10,15,15,15,15. That replay only checks the starting cases and arithmetic, not the proof of unlimited lifting.

Three archive lenses: [round-tournament parity versus full count](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56603-L56610) keeps the physical Hamilton observable separate from a surrogate; [root-lattice ears](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L43526-L43534) suggests retaining branches when a first slope vanishes; [operation-indexed kernel pairs](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L10571-L10586) warns that agreement in one residue is not equivalence under further lifts. The [period-versus-cokernel atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/archive-notes.md) records this distinction. The result is only for width one, not for unrestricted Hamilton-value realization.
