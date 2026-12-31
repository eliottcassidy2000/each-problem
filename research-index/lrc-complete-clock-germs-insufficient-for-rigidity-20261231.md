# Complete unit-clock germ deck does not certify global rigidity
Transfer 1987 actual1723 [opus S584](https://github.com/eliottcassidy2000/math/commit/bbc1370d1d649dbb04877a187e8e446b96258f55). The archive's AP unit-clock witness theorem is correct, but congruence symmetry does not imply global real-time scaling invariance. In fact even the *entire piecewise-linear germ at every clock point*, with the same modular symmetry, can miss true global clearance.

Assume N>=3 and V consists of one positive representative v_a of each residue a=1,...,N−1 modulo N. Write f_V(t)=min_{v∈V}||vt||. At each unit u/N, binder residues a=u^−1 and −a. All other phase distances are at least 2/N. Hence for sufficiently small real h:
    f_V(u/N+h)=1/N−v_{−a}h for h>=0,
    f_V(u/N+h)=1/N+v_a h for h<=0.
For N=3 the possible turnaround of the growing binder does not affect the germ; N=2 is a separate single-speed case. At each nonunit j/N with reduced denominator q=N/gcd(j,N)<N (including j=0, q=1),
    f_V(j/N+h)=|h| min_{q|v} v
for sufficiently small h: precisely the divisible speeds vanish there and others have positive distance. All formulas are exact local linear germs, stronger than values at the finite clock.

**Characterization of the AP germ fiber.** A residue transversal V has identical germs to [1,N−1] at EVERY j/N iff v_a=a for every unit a and every proper positive divisor a of N. Necessity: all unit binders give each unit rep; nonunit denominator q has slope min divisible speed=q in AP, hence requires v_q=q. Sufficiency immediate from the formulas. The number of free residue representatives is
    N+1−φ(N)−τ(N),
where τ counts positive divisors including N. Remaining reps may be arbitrary positive lifts a+kN, k>=0. Prime N and N=4 have no invisible residues; every composite N>4 has at least one. For p least prime divisor, r=N−p is a nonunit and not a divisor because N>2p; r>N/2.

## A uniform infinite family of hostile global examples
For each composite N>4, keep [1,N−1] except replace r=N−p by w=r+kN. All full clock germs and the residue symmetry remain identical for every k>=0. But at t=1/r, every retained base speed is nonzero mod r: since r>N/2, no other multiple of r appears. Base clearance is exactly 1/r>1/N. Choose t' nearest such that wt'≡1/2 mod1, so |t'−1/r|<=1/(2w). The base clearance is Lipschitz with constant N−1, hence
    f_V(t') >= min(1/2,1/r−(N−1)/(2w)).
In particular if w>(N−1)rN/[2(N−r)] then M(V)>1/N, despite identical full clock germs. More generally, write W=[1,N−1] minus r. At any maximizing t of W use the same nearest halfway grid point for w; we obtain
    M(W)−(N−1)/(2w) <= M(W∪{w}) <= M(W).
Consequently the global optimum of the invisible lift family tends to the strictly larger deletion optimum M(W). This is a deterministic height-to-error estimate, no independence assumption.

Small explicit example N=6: AP [1,2,3,4,5] has M=1/6; V=[1,2,3,5,10] has precisely the same germs at all j/6 and full modular unit symmetry. Its M=1/4 at t=1/4 (all distances at least1/4, upper bound from subset [1,2,3]). For every k odd, V=[1,2,3,5,4+6k] also attains1/4, and its limit is1/4 along all k→∞. No universal implication of clock rigid unit-invariance toward global tightness survives the marked example.

## Correcting 'scaling invariance'
Modular congruence uV≡V (mod N) permutes phase values only at clock times j/N, not arbitrary real t. E.g. AP N=5, unit u=2, f(1/10)=1/10 while f(2/10)=1/5. For any nonempty positive integer speed set, continuous f cannot satisfy f(ut)=f(t) for every real t and an integer u>=2: on dense u-adic rational times iteration maps to zero, forcing f identically zero. Thus the symbol group and physical time action differ even in the AP. Local maxima at weak unit-clock witnesses remain valid; their height and slopes must not be confused with a global maximum.

Three archive lenses: [S584 clock rigidity](https://github.com/eliottcassidy2000/math/commit/bbc1370d1d649dbb04877a187e8e446b96258f55), [S581 augmentation index](https://github.com/eliottcassidy2000/math/commit/af92d8da76af6b1787f8d8f6ec50f43d8ebbb4e3), [S580 translated AP](https://github.com/eliottcassidy2000/math/commit/3171a2f1e1b6621576e07b032f5067fa39ea2f50). Recent [two-deletion Farey law](https://github.com/eliottcassidy2000/each-problem/commit/2b26c4ce7b84977916993378cf345e11195ecae5) retains smallest surviving multiples; the same literal multiples determine all local nonunit clock germs. The full germ deck still cannot determine actual global covering. No general LRC claim.

## Every nonzero lift of the chosen invisible residue is loose
The lower bound can be sharpened from “all sufficiently large” to ALL k>=1 for r=N−p. If r does not divide w=r+kN, at t=1/r the new speed also has distance at least 1/r, so M>=1/r. If r|w, then k is a positive multiple of r/p (since gcd(N,r)=p), and w/r>=1+N/p. Take t=1/r+h, h=1/[r(w+N−1)], so ||wt||=wh<=1/r<=1/2. Base clearance is >=1/r−(N−1)h=wh. Thus M>=w/[r(w+N−1)]>1/N precisely when p w>r(N−1), which holds by the minimum ratio just proved. So the whole infinite nontrivial lift sequence has fixed full clock germs and strictly larger global maximum. This derives strictness directly without invoking a general single-swap classification.
