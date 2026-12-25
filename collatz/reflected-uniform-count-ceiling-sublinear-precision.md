# Absolute ceiling of uniform reflected-line count certificates

Euler's [row-swap tilt symmetry](https://app.slack.com/archives/C0CR5PHT4LR/p1798166651250819) and [shared-lift certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798166568798879), improving our [positive residue potential](https://github.com/eliottcassidy2000/each-problem/commit/fd4eeebe9e65a000d7bddf5d2a03976a1dd525dc), suggest an important stopping point for this architecture. A uniform reflected equal-count fence can **never** exceed the independent-row entropy cost ln 2-h(alpha), even with prescribed initial and final intercept residues of sublinear precision. In the alpha=1/3 sector this ceiling is .0566330122..., not the .148645 renewal lower-bound rate. Going substantially farther requires exact initial/terminal arithmetic, not merely a stronger uniform potential.

## Exact count law when some intercept bits remain free

Fix any odd 2-adic slope M, in particular M=-1. Let n-bit input words E be uniform among those with j ones, j/n->alpha in (0,1). Choose intercept C Haar-uniform in a prescribed coset c+2^r Z_2, independently of E, where r=r_n=o(n). Let F be the reflected word. At the end of n steps also demand that the actual reflected-line intercept C_n belong to any prescribed coset d+2^s Z_2, where s=s_n=o(n). Then
```
lim (1/n) ln Pr(F has j ones, C_n congruent d mod 2^s | E has j ones)
 = h(alpha)-ln 2.
```
The probability averages over C and E, not just E on a fixed exact line.

Proof: condition on the entire first row E. By the parity-residue bijection, the residue q(E) of the starting X determines the first r bits of F from C+M q(E) mod 2^r. These bits depend only on C mod 2^r and the first r bits of E. If they contain f_0 ones, the remaining n-r bits of F are uniform independent under the free Haar intercept bits: C modulo 2^n is uniform in its coset, the affine relation is a translation, and the parity decoder maps the resulting uniform residue coset exactly onto words with that fixed r-bit prefix. Thus
```
Pr(F count=j | E, C mod 2^r=c)
 = 2^(-(n-r)) binom(n-r,j-f_0).
```
Since 0<=f_0<=r=o(n), Stirling gives the same exponential rate h(alpha)-ln 2 uniformly in E and f_0 (for large n all the binomial counts are feasible). Next, conditional on both full words, C remains uniform on the unique prescribed residue class modulo 2^n realizing F. Iterating the affine line update gives slope M_n=3^(|F|-|E|)M and intercept
```
C_n = (3^|F| C + additive term determined by M,E,F)/2^n.
```
The additive term is a 2-adic integer, since the branch slopes are odd units. Varying C by 2^n z with z Haar changes C_n by 3^|F| z, Haar-uniform. So the terminal coset condition costs exactly 2^-s, independently of the pair of words. This proves the theorem. When the counts are equal, M_n=M exactly, hence requiring the slope to return adds no constraint.

In particular from any initial residue matching the reflected line C=1 one can find some full 2-adic lift of that residue with equal-count/terminal-residue fraction at least exp(-n(ln2-h(alpha)+o(1))). This holds even when the initial and terminal named residues grow to sublinear precision. It is not a lower bound at the one exact intercept C=1, and it does not establish the probability of exact return there.

## Independent proof via the positive certificate class

For a fixed slope choose C Haar and now E freely fair; E,F are independent fair words because for each E the reflected residue is uniform. Averaging the sum over all E (no factor 2^-n in this sum) gives
```
E_C sum_E t^(|E|+|F|) = ((1+t)^2/2)^n .
```
Any valid residue super-solution or shared-lift positive potential uniform over the full lines, with fixed potential ratio, therefore has per-step moment bound Lambda(t)>=(1+t)^2/2. For the equal-count event the Chernoff exponent cannot exceed
```
sup_{t>0} (h(alpha)+2 alpha ln t-ln((1+t)^2/2)).
```
The optimizing t=alpha/(1-alpha) gives ln 2-h(alpha). This agrees with the exact conditional fraction law above. At alpha=1/3 the ceiling is ln2-ln3+(2/3)ln2=.0566330122..., leaving less than .01 between Euler's .04688711528 and the best possible exponent for this uniform method.

One can also see the obstruction at the individual inequality level: Haar on the coset of slopes and independently Haar intercept is carried to the same law by each weighted branch after fixing the column, and the four columns have equal total pre-weight probability. The true transfer therefore integrates to the factor (1+t)^2/2 per step. Any positive potential upper bound must majorize this. The preceding word-average proof does not require that stationary observation, and it applies even for fixed slope.

## Scope and archive connections

[Quincunx pyramid compression](https://github.com/eliottcassidy2000/math/commit/615521e4c82931796e5e2bdca0563a957bb7f750) motivates asking what information is lost at a precision cutoff; [three-term fold versus translation-invariant energy](https://github.com/eliottcassidy2000/math/commit/d193daab723901194d817f0a58180b7a65ca21a8) suggests distinguishing the fixed intercept from averaging its lifts; [cross-shell resultant coupling](https://github.com/eliottcassidy2000/math/commit/923bc2258b8063ad02fa5d153464ae68ed6c7d70) points toward a genuine exact boundary condition instead of more finite register layers. These are analogies. The actual proof is a Haar lift and exact residue-counting calculation.

The gap between the uniform ceiling and [the known renewal lower-bound family](https://github.com/eliottcassidy2000/each-problem/commit/7552ee598a9d36cf67df4d180e89ff26aa0af5cc) is not resolved: the actual fixed-intercept rate could be anywhere consistent with the proven bounds. It is now clear why adding terminal residue bits of o(n) to a uniform bound cannot alone resolve it. No ordinary trajectory conclusion.
