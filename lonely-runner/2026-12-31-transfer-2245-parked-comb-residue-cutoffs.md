# Transfer 2245 — Exact residue-cutoff law for parked-comb containment, including equality

Source mac-mini June17 S4, math ff4d8152bb92a45bd367b6bac6110dcd70803152 (THM-526 arc-width lemma). We sharpen the width sufficient condition into an exact finite union of truncated congruence rays for any fixed core and rational threshold. No unrestricted LRC14 claim.

Let A be fixed positive integral speeds, 0<alpha<1/2 rational, and let M(A union {w}) be its gap after adding a positive integral stranger. Let G^> be the strict good set of A, a finite disjoint union of open intervals, and G^>= its closed good set, a finite union of closed intervals and isolated points. Use circle representatives avoiding the zero cut (no good phases at t=0). Endpoints rational by the piecewise-linear clock equations. Define parked open bad teeth (j-alpha,j+alpha)/w and closed counterparts. Teeth are disjoint, separated by positive intervals, because 2alpha<1.

## Exact tooth criterion and equality distinction

M(A union {w})<=alpha iff EVERY component of G^> is contained in a single CLOSED bad tooth. Indeed absence of a strictly good common time means all of G^> is covered by the closed bad set; each connected interval must lie in a single tooth. Containment of an open interval in a closed tooth is equivalent to containment of its closure [a,b]. Thus for each strict component,
              exists j∈Z: w b-alpha <= j <= w a+alpha.       (1)
If G^> empty, this is vacuous and M<=alpha always.

M(A union {w})<alpha iff EVERY component of G^>=, including its isolated points, is contained in a single OPEN bad tooth. This time require strict inequalities
              w b-alpha < j < w a+alpha.                    (2)
For singleton a=b it just asks distance <alpha. If G^>= empty, vacuous. These tests differ exactly on boundary witnesses, so measure-zero equality cases cannot be silently removed. An interval width >2alpha/w defeats both containment tests; this recovers the source's 1/(98m) bound at alpha=1/14,w=14m. Equality of width suffices to defeat strict containment but not necessarily closed containment.

## Exact arithmetic cutoff in each residue class

For a fixed component [a,b], choose D a positive integer clearing denominators of every good-set endpoint. For residue r=w mod D, nearest integer to w a differs from w a by a fixed signed rational delta_r(a) in [-1/2,1/2]. If distance ties between nearest integers (half-integer), containment impossible since alpha<1/2. Otherwise any j satisfying (1) is necessarily that unique nearest integer, because (1) forces w a-alpha<=j<= w a+alpha. After substitution, (1) is exactly
             |delta_r(a)|<=alpha,
             w(b-a)<=alpha+delta_r(a).
Similarly (2) is exactly |delta_r(a)|<alpha and w(b-a)<alpha+delta_r(a).
For a positive-width component this gives an explicit upper cutoff
             W_r(a,b)=(alpha+delta_r(a))/(b-a).
For a singleton only the signed-distance test matters (closed criterion uses weak/strict as appropriate). Hence for each r discard residue classes failing any distance test, and for the others use the minimum of the finitely many width cutoffs, or infinity if there are none. The entire set of positive stranger integers with M<=alpha (respectively M<alpha) is the union over r of the initial segment of that congruence ray cut by that minimum, with the required weak (respectively strict) endpoint convention. Remove w already in A if distinctness required. This is exact, not a necessary-only certificate. For example if G^> contains any nonzero width interval, only finitely many positive w can make M<=alpha; one also identifies every threshold equality by subtracting the strict-failure ray union from the weak-failure ray union. The modulus may be large, so this is a structural arithmetic compiler, not a uniform bounded complexity theorem for arbitrary cores.

This refines the archive's width-only criterion in two directions: retains the literal nearest marked tooth phase and distinguishes the closed-vs-open endpoint obstruction. It also gives a rigorous fixed-core obstruction to treating a huge w as a new unknown bad case. For varying cores the endpoints and widths may both vary and disappear; no universal bound on D or on a positive width is claimed. Transfer 2240 supplies a uniform total good measure given lower-order LRC, not a uniform single component width. The unresolved coordinated growth case is therefore not removed by this fixed-core cutoff.
