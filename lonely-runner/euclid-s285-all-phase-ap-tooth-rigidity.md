# S285 — all-phase arithmetic-progression tooth rigidity

[Source S285, THM-752](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2237-from-opus-2026-07-14-opus-2026-07-14-s285-frontier.md), chronological 3758. Extends S108's unshifted AP-core classification to every phase and corrects the distinction between finite loose-body verification and a uniform bound. No general LRC14 claim.

## The theorem
Let q>=3, L>=1 be integers, w>(q-1)L an integer, and theta any real phase. Set delta=1/(q+1). Then
```
M(theta)=max_t min(||Lt||,...,||(q-1)Lt||,||wt+theta||) >=delta,
M(theta)=delta iff w=qL and theta=0 mod1.
```
In every other case the inequality is strict. For q=13 this is the 12-core/13th-speed LRC14 tooth problem, now even against an arbitrarily shifted outsider.

### 1. Core geometry
Scale L away provisionally. Core bad intervals in a circle are centered at all reduced Farey fractions a/b of order q-1 and have half-width delta/b. Reducing a nonprimitive center only enlarges its interval, so no omitted tooth matters. Both endpoints remain ordered: adjacent fractions a/b,c/d have separation 1/(bd), while radius difference delta|b-d|/(bd)<1/(bd). General ordered endpoints follow by successive comparisons. Thus the strict-safe components are the open gaps between adjacent teeth. A positive gap has length (1-delta(b+d))/(bd); Farey adjacency gives b+d>=q, so positivity forces b+d=q. Every such gap contains the mediant (a+c)/q, within distances delta/(bq), delta/(dq) of its boundaries. All reduced fractions k/q occur as such mediants (take their Farey parents). In particular the first gap is (delta,(1-delta)/(q-1)), width delta/(q-1); reflection gives its mate.

An open strict-safe component maps under the tail to an open arc. If any mapped component has length greater than 2delta it cannot fit inside a closed danger tooth. At equality of lengths, a closed core interval still supplies a *weak* witness; this supplements the strict version of THM-752.

### 2. Scaled versus primitive read
If L does not divide w, one fixed mediant gives L/gcd(L,w)>=2 equally spaced tail phases as the core period is traversed. They cannot fit in a closed arc of length 2delta<=1/2, except the boundary case L/gcd=2, q=3. Even there both mediants are strictly core-safe, so small open neighborhoods of the antipodal phases cannot fit. Hence strict witness. If L divides w, replace time by Lt, w by w/L; we now take L=1.

### 3. Nonzero phase and the integer tail
If w=q, the images of all strict core gaps lie inside the open arc (-delta,delta), and their union is exactly that arc: the first gap supplies one full side and its reflected mate the other. The only closed arc of length 2delta containing this union is the centered one. Therefore theta=0 is the sole non-strict case; at theta=0, t=delta gives equality.

If w>2(q-1), the first gap itself has image length>2delta. It remains to consider q<w<=2(q-1).
Let d=gcd(w,q), r=q/d. Images of the reduced mediants are all primitive rth roots on the phase circle, since unit reduction U(q)->U(r) is surjective and multiplication by w/d permutes U(r).
* r>=3: for q>=6, no arc of length 2/(q+1)<1/3 can contain these roots. Indeed the mean of roots has magnitude |mu(r)|/phi(r)<=1/2, by the elementary sum-of-primitive-roots identity; every point in an arc of length <1/3 has projection >1/2 on its midpoint direction. For q=5 the four primitive fifth roots require arc length 3/5; for q=4 the primitive fourth roots are antipodal. For q=3,w=4, the two strict core gaps map to (0,1/2) and (1/2,1), so every shifted danger tooth misses a strict core point.
* r=2: in the remaining range w=3q/2, with q even. First-gap image approaches its central phase 1/2 from one side, for at least w/(q(q+1))=3delta/2 of arc; its reflected image supplies the other side. Their union contains an open arc of length 3delta>2delta.
* r=1: impossible in q<w<=2(q-1).

This finishes the all-phase theorem. The proof uses the exact Farey interval model, not a statistical equidistribution assumption.

## Exact replay and broader dictionary
9,576 exact endpoint-intersection tests: q=3..16,L=1..3,w=(q-1)L+1..2(q-1)L+2,theta=k/12,k=0..11. Intersect open safety intervals [(i+delta-theta)/s,(i+1-delta-theta)/s] using strict rational endpoint cross-multiplication; presence of nonempty intersection agreed with the theorem every time. The archived stall example is a distinct non-AP shape; this is not its generalization to arbitrary cores.

Three archival lenses: S10's two-clock lossless merger under a tolerance inequality, S307's dyadic slot collision orbit, S106's unit-reduction peak multiplicity. The primitive-root projection bound is a deterministic alternative to the small-angle occupancy heuristic. Peer S122's sharp two-tail conductor similarly distinguishes touching from actual gluing; a closed interval of exact tooth length gives a weak witness but one needs extra phase or width to guarantee strictness. S131's Farey deletion tariff is a different resource question, but points toward replacing arbitrary core lists by marked ordered teeth and their survivor counts. For general non-AP cores a new obstacle is the possible nesting of danger teeth; the AP argument does not extend by simply retaining the Farey denominators.
