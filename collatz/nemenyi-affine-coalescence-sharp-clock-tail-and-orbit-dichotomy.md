# Affine Collatz synchronous and asynchronous coalescence: sharp clock tail

**Scope and credit.** The pinned historical [THM-4581/4569 archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/oai3_two_orbits_twos_and_threes_20261007.md) already proves Haar coalescence for its affine class via a different drift, with the upper clock rate at sketch level there. The [aligned debt clock](https://github.com/eliottcassidy2000/each-problem/commit/d08c4d14bdd89a004a6a229c0b906d16f4353458) identifies the recurrent embedded slope and waiting law. Here is a self-contained stopped-immigration/Foster proof, an elementary no-log Green-function clock estimate, and the full affine necessity boundary including nonunit slopes. We prove a measure and fixed-affine-family result, **not** convergence of every positive Collatz orbit.

Let F(x)=x/2 for even x and (3x+1)/2 for odd x on Z_2. For y Haar and x=y+d where d is a nonzero fixed integer, the synchronization clock L=inf{n:F^n(x)=F^n(y)} satisfies
```
P(L>t) = Theta_d(t^(-1/2)).
```
In particular L is finite almost surely (but has infinite expected value), and the exceptional fraction among positive y<=X for equality by some finite time is O_d((log X)^(-1/2)), with no uniformity in d claimed.

More generally, for fixed nonzero a in Z_2 and b in Z_2, the probability that the two orbits of ay+b and y ever intersect, at possibly different clocks, is either zero or one. It is one exactly when
```
a=2^v 3^s,   v>=0 integer, s integer,   b in Z[1/3].
```
For a unit a, these coalescences can be taken synchronous. For a=0 the probability is zero, because the countable orbit of the fixed start has countably many finite preimages. The theorem for positive integer affine pairs with integral coefficients is a density-one consequence, not an all-start conclusion.

## 1. Exact fresh-prefix filtration
Each t-bit shortcut parity word fixes precisely one residue modulo 2^t: on that prefix F^t has affine form (3^q y+C)/2^t with q the number of odd letters. The correspondence is bijective by successive parity lifting. If the initial relation is x=3^s y+b, the two streams' joint t-bit histories are functions of y mod 2^t, and the y-history determines that residue. Thus their joint history is exactly the dyadic-prefix filtration. Conditional on a prefix, the remaining y_t is Haar (an affine odd-unit bijection of the residual coordinate); x_t is also Haar under its odd-unit relation. Stopping at a finite prefix retains this property, by partitioning by the stopped cylinder. In particular both streams' next parity, separately conditional on the *joint* past, is fair. They need not be independent of one another.

At equal clock the relation remains x_t=3^{s_t}y_t+b_t. Matched parities leave s_t unchanged; unmatched ones increment/decrement it according to the bits. On a mismatch, condition on the past immediately before the next parity revelation. The difference is odd and the y-bit is fair, so the jump is +/-1 with equal probability. The embedded jump chain is therefore simple symmetric random walk. If s!=0, let c(s)=v_2(3^s-1); conditional on the present relation and fresh y, the number R of matched steps before the next mismatch equals v_2((3^s-1)y+b) (each matched step divides the difference by 2 times an odd unit). Its tail is bounded by 2^{-max(0,m-c(s))} at R>=m. The exceptional case of exact equality here is a single Haar-null point. Hence expected wait including the jump is <=c(s)+3 uniformly in b. At s=0 with integer d!=0, the matched wait is exactly v_2(d).

## 2. A no-log physical clock estimate
Start an unequal-slope excursion at |s|=1. Stop the embedded walk when |s| first reaches 0 or an integer h>=2. Its chance of hitting h is 1/h. For every 1<=j<h, expected visits to j before this stopping are <=2. In fact the chance from 1 of hitting j before 0 is 1/j, and from j each departure terminates future visits before 0 with probability 1/(2j): first step to j-1 and then hit 0 before j. The latter hitting probability is 1/j; departure to j+1 returns to j almost surely. Thus the unrestricted mean visits are 2j after reaching j, and stopping at h only lowers the count.

At each such visit the conditional mean physical wait plus next mismatch is at most c(j)+3. By ordinary LTE for odd 3,
```
c(j)=1 (j odd), c(j)=2+v_2(j) (j even).
```
The same holds for -j, since 3 is a 2-adic unit. Therefore sum_{j<h}(c(j)+3)=O(h), using sum_{j<h}v_2(j)<=h. Conditional expectation of the physical time up to hitting 0 or h is at most twice this sum, O(h), regardless of the other affine coordinate. If W is the physical clock until the return to slope zero, then
```
P(W>t) <= 1/h + O(h/t) = O(t^(-1/2)), h approximately sqrt(t).
```
This is uniform in the offset. The same proof from fixed nonzero s gives O(|s|/sqrt(t)). The lower bound from s=1 is the standard simple symmetric walk survival probability of order t^-1/2 by the reflection/central-binomial law, since every jump needs at least one shortcut. This avoids treating waits as independent of the walk.

## 3. Stopped immigration and the integer-offset Lyapunov chain
Starting at equal slope with d!=0 integral, let tau be the next visit to equal slope after the first mismatch. Its deterministic initial wait R=v_2(d) is followed by one mismatch and the unequal-slope excursion W above. Given the parity streams, apply their affine compositions to real formal seeds d and 0:
```
X_t=A_t d+B_t;   Y_t=C_t,
A_t=3^{q_x(t)}/2^t.
```
Here B,C are nonnegative real immigration sums from zero; at equal slope the resulting offset is d'=A_tau d+B_tau-C_tau. Each individual parity bit is conditionally fair, so for 0<alpha<1 and rho_alpha=(1+3^alpha)/2^{1+alpha}<1, subadditivity of the alpha-power gives uniformly bounded E(B_t^alpha+C_t^alpha) at every deterministic t, independently of d. The inequality rho_alpha<1 follows from strict concavity on the two multipliers 1/2,3/2 whose mean is 1.

Put alpha=1/2. Union bound over the deterministic times R+1,...,R+1+n gives
```
P(B_tau+C_tau>u) <= O(n^-1/2)+(n+1)O(u^-alpha).
```
With n approximately u^{1/3}, this is O(u^-1/6). Therefore for beta=1/10 the stopped beta-moment is uniformly bounded. In fact any beta<1/3 works by taking alpha close enough to 1.

A_t^beta is a nonnegative supermartingale in the joint filtration, with E A_1^beta=rho_beta. Since tau>=1 and is finite almost surely, optional stopping at tau∧N after time 1 and Fatou show E A_tau^beta<=rho_beta. No optional-stopping uniform integrability assumption is required. At the returned equal slope d' is a dyadic rational in Z_2, hence an integer. Subadditivity gives the exact useful Lyapunov inequality
```
E V(d') <= rho_beta V(d)+C,  V(d)=|d|^beta,
```
uniform in the integer offset. Upon absorption (d=0) stay there. The fresh-prefix rule above makes this returned-offset process Markov.

Choose a finite set F0 of offsets outside which the expected drift is <=-1. Summing the drift for the chain stopped upon hitting F0 proves expected entrance time <=V(d), so every excursion chain reaches the finite set almost surely. To absorb, each positive integer d admits a finite literal contraction word:
- for even d use one matched even step, giving d/2;
- for odd d>1 congruent 1 mod4 choose the y bits 10, yielding (3d+1)/4;
- for odd d congruent 3 mod4 choose y bits 01, yielding (3d-1)/4;
- for d=1 choose y bits 001 (y=4 mod8), giving both streams (3y+4)/8 at the third shortcut.
Negative d follows by interchanging streams, whose fresh coordinates are both Haar. These steps strictly decrease the absolute nonzero integer offset until merge. Each finite word has a positive literal cylinder probability. Thus from the finite set there is one uniform positive success probability within a bounded number M of excursions. The expected V after M excursions is uniformly bounded on F0 by the drift, so the expected wait for the next visit to F0 on failure is uniformly bounded in the unconditional cost of an attempt. By repeated attempts and the strong Markov property, the expected total number J of excursions before absorption is finite. Explicitly, sum the bounded conditional expected costs of attempts against the geometric upper bound (1-p)^i on survival to attempt i; include the first entrance cost.

## 4. Exact clock tail via stopped truncated occupation
Summing the Lyapunov inequality stopped at J∧N gives
```
(1-rho_beta) E sum_{j<J∧N} V(d_j) <= V(d_0)+C E(J∧N).
```
Monotone convergence and E J finite show the total stopped occupation has finite expectation. In particular E sum_{j<J}(1+v_2(d_j))<infinity. This handles the deterministic matched waits and initial mismatch cost.

For the remaining physical excursion times W_j, the uniform bound in section 2 gives
```
E[min(W_j,t) | present start] <= C sqrt(t).
```
The event j<J is known at the start of excursion j. Therefore E sum_{j<J}min(W_j,t)<=C E J sqrt(t). If sum W_j>t, the truncated sum is at least t; Markov gives O_d(t^-1/2). Combining with the matched-wait sum (which gives O_d(t^-1)) yields the claimed upper tail. The first nontrivial excursion dominates the embedded SRW return time, so it gives the matching Omega(t^-1/2) lower bound for d!=0, modulo the Haar-null accidental earlier meetings where slopes differ. The exact leading constant remains open here. The proof requires only finite mean excursion count, not its exponential tail.

On the integer interval, a coefficient-identical merger by time t is a union of residue classes modulo 2^t. Counting all positive y<=X gives exception fraction at most the Haar tail plus 2^t/X and the finite initial positivity correction. Take t=floor(log_2 X/2). This proves the stated O_d(1/sqrt(log X)) genuine integer exceptional-density bound. The lower bound also transfers for the finite t-clock event: each joint cylinder modulo 2^t on which the two affine maps are not identically equal has at most one accidentally coinciding integer y. In total at most 2^t such accidents can be lost from the Haar nonmerge count; residue rounding costs another 2^t. Thus at t=floor(log_2 X/2) the number of nonmerged adjacent starts for d=1 is Theta(X/sqrt(log X)). This is a finite-time statement, not an integer eventual-nonmerge lower bound.

### Deterministic image compression
Write G(n)=F^t(n) for 1<=n<=X. Adjacent unequal values occur at only O(X/sqrt(log X)) boundaries, indeed Theta of that order by the preceding lower argument. Each constant run contributes at most one image value, so |G([1,X])|=O(X/sqrt(log X)). For uniform n the entropy of G(n) is at most log_2 X - (1/2)log_2 log X + O(1). A window of length w fails to coalesce at time t only if it contains one of the bad boundaries; each boundary lies in at most w such windows. Consequently for any w=o(sqrt(log X)), all but o(X) starting windows have a single common physical integer endpoint by t. Distinct runs may share an endpoint, so the boundary lower bound does not imply a matching lower on image size. The endpoints may also remain large.

## 5. Full affine dichotomy, including asynchronous intersection
For fixed nonzero a,b as in the statement, restrict to any two finite parity words of lengths n,m. An equality of endpoints is the affine equation
```
(3^q a y + 3^q b+C_x)/2^n = (3^k y+C_y)/2^m.
```
Unless the y-coefficients cancel it has at most one solution in Q_2, a Haar-null set. If they cancel, equality requires a=2^{n-m}3^{k-q}. Since a is 2-adically integral and nonzero, v=n-m>=0; the constant equation then gives b=(2^v C_y-C_x)/3^q in Z[1/3]. Countably many choices of words and lengths prove the zero-probability side. If a is a unit then n=m on every positive-measure equality.

For sufficiency, first suppose a=3^s and b in Z[1/3]. The recurrent slope walk returns to zero repeatedly unless already absorbed (all waits finite almost surely). The q_x count tends to infinity by individual fair parity, and the equal-slope offset (3^{q_x}b+C_x-C_y)/2^n has only a power-of-three denominator before division by 2^n. Eventually a visit has q_x sufficiently large to clear that denominator, and 2-adic integrality cancels the dyadic denominator. Thus the offset is then an integer, with conditional fresh-Haar source, and the earlier proof applies.

If a=2^v3^s with v>0, the first v parity bits of x are fixed by b modulo 2^v. Advancing x exactly v shortcuts yields a relation of unit slope 3^{s+q} and offset (3^q b+C)/2^v in Z[1/3] (integrality in Z_2 cancels the power of two). Apply the unit case; in particular this gives times differing by v. All quantifiers here are for fixed coefficients. For rational coefficients in the sufficient class, restrict positive integers to those where the affine result is integral; if nonempty, this is a progression of odd modulus, and the dyadic cylinder densities remain exact by CRT. Haar-zero necessity for the other coefficient pairs is NOT a density-zero theorem for eventual integer coalescence: countable unions of null sets can contain every integer.

### Finite affine-family corollary
For a finite family a_i y+b_i with fixed nonzero a_i in Z_2 and b_i in Z_2, choose i0 with minimal v_2(a_i). On its residue coset the variable z=a_i0 y+b_i0 is conditional Haar, absolutely continuous relative to Haar on Z_2. Write a_i y+b_i=A_i z+B_i with A_i=a_i/a_i0 in Z_2, and (if B_i not integral) note that A_i z+B_i is integral on that coset and z,A_i integral, hence B_i is integral. All orbits meet a common orbit almost surely iff every A_i is 2^v3^s and every B_i belongs to Z[1/3]. The pairwise theorem applies also on this positive-Haar coset, and deterministic orbit intersection is transitive. No independence of distinct affine comparisons is needed. This is a literal higher-order gluing of marked affine trajectories, not just a collection of pairwise probabilities.

## Archive links and open boundary
[Clopen endpoint addresses](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [ternary atom tariff](https://github.com/eliottcassidy2000/math/commit/6e0192a28ca49dc8edb115268e454c5746ad5f9e), and the [inverse slope antichain](https://github.com/eliottcassidy2000/each-problem/commit/5726bdb8954c3d7109c14f0a49ae87dde055b822) all distinguish marks and stopping clocks. An affine family with almost-sure joining says nothing by itself about where the common orbit terminates. All-integer Collatz, and uniform physical merge bounds over growing offsets, remain open.

## 6. Uniform growing-shift bound and high-mass image compression

The [concave tariff](https://github.com/eliottcassidy2000/each-problem/commit/d1253e7c46f003d8a7b452fb320302999ea45df9) sharpens the dependence on d. Here is the independent derivation from section 3. Write V=|d|^beta and W(v)=log(e+v). Jensen gives E W(V')<=W(rho v+C), whose difference from W(v) is bounded above by a negative absolute constant outside a fixed finite set. The same finite-set attempt argument proves E_d J=O(log(e+|d|)) uniformly over initial offsets. Next f(v)=[log(e+v)]^2 is concave on v>=0 (second derivative <=0), and f(rho v+C)-f(v)<=-c W(v) outside a finite set. Enlarge the bounded error inside that set to obtain E f(V')-f(V)<=-c W(V)+C. Summing stopped drift gives E_d sum_{j<J}W(V(d_j))=O(log(e+|d|)^2). Since 1+v_2(d) <= C'W(V(d)) for nonzero integers, this bounds total matched/mismatch cost.

Then the section 4 estimate with uniform conditional truncated return means gives
```
P_d(L>t) <= C[log(e+|d|)/sqrt(t)+log(e+|d|)^2/t]
          <= C' min(1,log(e+|d|)/sqrt(t)).
```
This improves the fixed-shift estimate uniformly per shift (not simultaneously), e.g. |d|<=exp((log X)^(1/2-epsilon)) with t=floor(log_2 X/2).

For a stronger physical compression in *mass*, fix 0<epsilon<1/2, N large, t=floor(log_2 N/2), and D=floor(exp(c epsilon sqrt(log N))) with sufficiently small absolute c. For uniform n in [1,N-D], average the preceding finite-cylinder bound over d=1,...,D. The expected fraction of failed neighboring merges is at most epsilon/2 for large N. By Markov, except for at most epsilon of these starts, at least D/2 of the neighbors share the same actual F^t endpoint. Thus the outputs of these good starts all have fibers of size >=D/2, so at most 2N/D distinct output values carry >=1-epsilon-o(1) of the uniform full-interval input mass. The identity for a deterministic map from uniform input,
```
log_2 N - H(F^t(U_[1,N])) = E log_2 |(F^t)^(-1)(F^t(U)) intersect [1,N]|,
```
shows entropy loss at least (1-epsilon-o(1))log_2(D/2)=Omega(sqrt(log N)) for fixed epsilon. This is a stretched-exponential compression of high-mass image support, not the entire image set or any bound on endpoint heights. The sharp adjacent-run count remains a separate assertion.
