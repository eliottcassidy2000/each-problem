# Measure-zero runner witnesses: exact signed endpoint enumeration (S551o)

Transfer 1850, [Oracle S551o](https://github.com/eliottcassidy2000/math/commit/b72cb107f42104be8d4efd04a0ff2f12f48b1b2a). The archive correctly distinguishes measure from nonemptiness, but the finite closed safe sets are not Vitali-pathological. Here we isolate and enumerate every singleton witness using marked endpoint pairs, not a dense wall scan.

Fix integer n≥3 and finite positive integer speed bank V. Write C={t mod1:||v t||≥1/n for all v∈V}. This is a finite union of closed intervals and isolated points, since each constraint has finitely many boundary times. At a safe time t let P(t)={v:v t≡+1/n mod1} and N(t)={v:v t≡−1/n mod1}. They are disjoint because n≥3. Active constraints in P increase to the right, those in N decrease to the right in a sufficiently small neighborhood. Inactive constraints have positive slack. Therefore t is isolated in C if and only if both P(t) and N(t) are nonempty. If only one is nonempty, a one-sided interval survives; if both empty, an open neighborhood survives.

**Pair compiler.** For speeds u,v with u=dA,v=dB, gcd(A,B)=1, the system
ut≡+1/n, vt≡−1/n (mod1)
is solvable iff n divides A+B. Necessity follows by multiplying the two equations by B,A and comparing. For sufficiency choose Bezout integers r,s with rA+sB=1, then define z=(r−s)/n mod1. A z−1/n=−s(A+B)/n and B z+1/n=r(A+B)/n are integers under the divisibility. Thus d t=z mod1 gives exactly d distinct solutions. Reversing signs gives another disjoint d solutions. Every such t is rational, with reduced denominator n d' for some d'|d because t is a solution of d t≡ integer/n and at least one endpoint has exact denominator n.

Consequently if
B(V,n)=2Σ_{u<v in V: n | (u+v)/gcd(u,v)} gcd(u,v),
then the number I(V,n) of isolated safe times satisfies I≤B. An exact counting formula needs the marked pairs:
I(V,n)=Σ_{u≠v in V} Σ_{t: ut≡+1/n,vt≡−1/n, t∈C} 1/(|P(t)|·|N(t)|).
Indeed any isolated point is counted exactly |P||N| times by the oriented endpoint pairs. Equality I=B holds precisely when every enumerated opposite pair solution clears and no point has more than one oriented opposite pair (with the vacuous B=0 case included). This is an exact certificate based on pair gcds: first enumerate O(|V|²) eligible pairs, and test only B actual pair solutions, O(B|V|) simple modular clearance checks after pair construction, not a wall grid whose size depends on the largest speed. Bit complexity additionally depends on integer sizes; B itself may be large.

**AP and non-AP equality.** For V={1,...,n−1}, qualifying pairs necessarily have d=1 and u+v=n: d≥2 gives A+B≤n−1, and the d=1 sum is positive and<2n. There are φ(n)/2 such unordered pairs. Every reduced a/n with gcd(a,n)=1 is safe at the threshold, and each has precisely one positive and one negative endpoint speed. The bound is therefore attained exactly, I=φ(n). Nor are there interval components: the n points 0,t,...,(n−1)t contain all differences from the observer's bank, and the n cyclic gaps then all must be ≥1/n; equality forces a regular n-gon. Thus the closed set is exactly the reduced rational unit grid, not all n vertices of the circle for composite n.

For non-AP V={1,3,4,7}, n=5 the only qualifying pairs are (1,4) and (3,7), each gcd1. Their four distinct solutions are t=1/5,4/5,2/5,3/5, all safe by direct residue check. The general upper bound is attained here, too. As the prior exact 420-grid replay established, there is no interval component, so the example has measure zero but four explicit witnesses.

This gives an exact first-hit and endpoint ledger for the measure-zero core. It joins the previous critical free-energy pivotal game (which forgets singleton labels), the odd modular multiplication-table residue guards, and the Gilbreath first-hit distinction. It is constructive without choice. It does not guarantee that B>0, that any candidate clears, or that C is nonempty in general; neither unrestricted LRC nor a classification of tight speed sets follows.
