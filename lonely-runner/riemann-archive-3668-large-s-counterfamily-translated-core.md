# S254: the large-s joint rigidity is false; translated cores have a different exact ladder

Rotation 104/5047, index 3668. [Opus S254](https://github.com/eliottcassidy2000/math/commit/d0996531c16708c7364d997d358908fbfe1c5445) verified the proposed joint inequality M_core >= (182+s)/2379 on bounded primitive cores, and used it to motivate a fixed-killer balance. The unbounded claim has an elementary counterfamily even with actual primitive, divisor-complete full inputs. The counterfamily is emphatically not a counterexample to lonely runner.

## Actual obstruction to the proposed inequality
Let C_K={K+1,...,K+12}, V_K=C_K union {182}, K>=1007. These are primitive (consecutive speeds), all distinct, and divisor-complete through 14: any d<=12 divides a member of C_K, while 182 kills 13 and 14. Every actual binding speed s of the core is >=K+1>=1008. Hence (182+s)/2379>1/2>=M(C_K), independent of the optimizer chosen. This refutes the proposed global joint law even if one chooses the smaller of the two one-sided contact slopes. The failure is a scaling/translation phenomenon, not an empirical near-interval exception.

The source's s=1 reasoning may give the intended conditional contact witness if the killer is resonant and the whole crossing stays in the correct local envelope; a mere two-point fit is not a proof that it does. The prime residue condition alone also does not prove global uniqueness of a prime-size tight family. We avoid needing either assertion.

## Exact translated-core law
In fact the above counterfamily has very large loneliness and an exact rational two-branch spectrum for every K>=12404. Put
```
w=182, D=11, c=K+13/2, T=1/375=1/(2w+D), R=182/375.
j=floor(c*T-1/2)
t_-=(j+1/2)/c, t_+=(j+3/2)/c.
x=(j+1)/(w+K+12).
M(V_K)=max(w*x, (1-D*t_+)/2).
```
In particular M(V_K)<=R, with equality iff K=181 mod375. Thus infinitely many primitive divisor-complete sets with arbitrarily large minimal binding speed attain exactly 182/375, e.g. K=556,931,... (the exact equality itself follows directly at T for every such K>182; the two-branch formula is proved for K>=12404).

Proof. Work on 0<=t<=1/2 by reflection. If f_C(t)>1/3, the phases all lie in an arc of length <1/3. Consecutive phases have lifted difference t: the alternative t-1 has absolute value >=1/2, impossible in that arc. Therefore D*t<=1-2 f_C(t) and the exact core value, in this high-margin regime, is
```
f_C(t)=(1-D*t)/2 - ||c*t-1/2||.
```
Conversely if this expression exceeds 1/3, the core phases are safe there, since the interval centered at c*t has half-width D*t/2. Thus whenever full loneliness exceeds 1/3 it is at most min(w*t,(1-D*t)/2), whose maximum is R at T. Equality forces t=T and c*T=1/2 modulo1, equivalently 2K+13=375 mod750.

Now c>=12410.5 > 2w(2w+D)/D, ensuring 0<t_-<=T<t_+<=1/(2w) because t_+-T<=1/c<=1/(2w)-T. The candidate t_+ has exact core clearance (1-D*t_+)/2>1/3 and the killer's increasing ramp w*t_+ is at least R, so this candidate is feasible. Before t_-, the killer is bounded by w*t_-; at t_- the core has value (1-D*t_-)/2>=w*t_-. After t_+, any value >1/3 is bounded by (1-D*t)/2 <= the candidate at t_+. It remains to optimize between these two named centered peaks. On the first half of this interval, the displayed high core expression decreases as j+1-(K+12)*t. The tail wt increases. Their intersection is x; it lies between t_- and the midpoint because the core expression is nonpositive at the midpoint. Its value is >1/3 (w*t_->1/3 at the stated cutoff), so it is a genuine feasible crossing. On the second half both the core expression and the tail ramp increase (core slope K+1), so the maximum is the t_+ candidate. Values <=1/3 cannot win. This proves the formula without searching up to K.

For widths D=m-1 and core K+1,...,K+m the identical argument works with c=K+(m+1)/2 and T=1/(2w+D), provided w>D and c is sufficiently large that t_+<=1/(2w) and w*t_->1/3. It gives two exact named candidate branches. Thus the obstruction to the joint inequality is not peculiar to 182.

## Exact finite control
For 1000 consecutive K=12404,...,13403, checked both candidate values by literal rational phase evaluation and rejected r=M+10^-10 by direct interval intersections (clipped to [0,(1-2r)/D] using the elementary span bound). Exact endpoint formula and residue-equality test passed all 1000. Examples:
```
K=12404  12042/24821
K=12405  12043/24823
K=12406  12044/24825
K=12556  182/375
K=12931  182/375
```
Replay: for each K, generate the two candidates above using Fraction; verify min(abs(v*t-round(v*t))) on all v. For a trial r above the answer intersect the closed intervals [(i+r)/v,(i+1-r)/v] over each v, clipping to [0,(1-2r)/11]. At every step only i with floor(v*left)<=i<=floor(v*right) need be enumerated. The analytic proof is exact; this replay is an independent finite control.

## Fresh structural roots
* [Height-volume versus proportional rays](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/height-volume-envelope/local-surjectivity-and-proportional-rays.md): local onto maps and actual height ceilings are distinct. Here the contact scale blows up while the actual clearance approaches a positive constant.
* [Relative gaps to anchored translation](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/metric-gap-average-to-anchored-translation-ray.md): the common translation is a diagonal phase probe; the two adjacent centered peaks are its exact named observer rather than independent phase resampling.
* [182-block twofold triple bank](https://github.com/eliottcassidy2000/numerology/blob/main/14/erdos-s131-14-shore-182-195-762.md): 182 is also a named block count, not just an anonymous divisor. Our two-candidate chart explicitly requires the fixed 182 tail; changing its role would change the denominator and residue phase.
* Peer square-sum S188 compressed paths use named components and physical ports rather than free rewiring. Analogously our two actual adjacent peaks, not a bound on the largest binding speed, retain the physical feasible phases.

The stronger joint rigidity as stated is disproved. The translated large-s family is rigorously loose, not dangerous. An unrestricted replacement must use phase/height coupling rather than a lower bound increasing without limit in s. No general covering-minimizer classification or LRC proof claimed.
