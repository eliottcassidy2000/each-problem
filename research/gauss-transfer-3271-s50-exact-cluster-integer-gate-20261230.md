# S50 transfer — exact near-equal cluster integer gate
Read actual https://github.com/eliottcassidy2000/math/blob/3e02cffd49647c32b13023004b047bba1c7c290b/04-computation/lean/TournamentH7/TournamentH7/LRCScaleSeparation.lean and its source reflection. The archived Lean theorem is a valid sufficient full-period sweep. The reflection mistakenly calls its explicit witness irrational: (ceil(Na-1/14)+1/14)/N is rational, with denominator dividing 14N. A fixed bounded-denominator census can still miss it as N grows.

## Exact same-sheet criterion
Let [a,b] be a base-safe interval with 0<=a<=b. Let the fast cluster contain speeds in [N,N+D], N>0, D>=0, and target radius 0<r<1/2. Treat N,D as real positive bounds (integer speeds in applications). To put the whole continuous cluster on one common safe period k it suffices and is necessary that
    max(a,(k+r)/N) <= min(b,(k+1-r)/(N+D)).
Indeed for t>=0 the two extrema Nt and (N+D)t determine all intermediate phases. If D b<=1-2r, the two phase-endpoint inequalities are mutually compatible for every k with k+r<=Nb: multiply to see D(k+r)<=N(1-2r). Under that no-wrap spread assumption, the criterion reduces EXACTLY to
    ceil((N+D)a - 1 + r) <= floor(Nb - r).
Proof: the integer interval imposes a<=(k+1-r)/(N+D) and (k+r)/N<=b, and the preceding spread bound supplies the remaining cross inequality. Conversely any same-sheet witness implies both integer bounds.

Thus a sufficient phase sweep independent of endpoint phase is only
    N(b-a) >= 2r+D a,
instead of N(b-a)>=1. This is because the allowable interval of k has length 1-2r - D a + N(b-a). The distinction between a and b is real: one need not wait for the far cluster to accumulate the full spread at the far endpoint before using the integer gate. For D=0 this is the sharp one-interval bad arc gate already recovered in S49. The exact floor/ceiling test may succeed even below this sufficient threshold. Compute a witness using the intersection above; for rational a,b,N,D,r the endpoints and thus witness are rational. At equality the closed safe interval is retained, even if its measure vanishes.

Example at r=1/14, interval [1/10, 11/100], N=30, D=1: sweep N(b-a)=3/10, <1; D b=11/100<6/7; 2r+D a=17/70≈.243<.3. k=3 works and t=(3+1/14)/30=43/420 in the base interval. Both fast speeds 30,31 have fractional phase in [1/14,13/14]. This shows genuine improvement in the exact sufficient hypothesis, not a new full LRC family.

## Wrapped offset version
For a base window [t0-eta,t0+eta] with anchor N and actual c_i, put D0=max|c_i-N|, mark offset centers -(c_i-N)t0 mod1. Suppose one circular gap of these centers has length g>2r+2D0 eta. The closed interval J obtained by removing radius r+D0 eta from both ends of that gap has length ell=g-2r-2D0 eta. For every t in the window and every anchor phase Nt mod1 in J, all cluster runners are safe, since each center drifts by at most D0 eta from its frozen position. A closed real phase interval of length 2N eta>=1-ell meets J mod1, giving a common witness. This allows centers that wrap many times as t0 grows. Centering N near the midpoint of the speed span reduces D0; it need not itself be a runner. The condition prices the actual local center gap, not the total number of speeds or absolute offsets. It is a sufficient frozen-window test, not an equivalence for arbitrary cluster geometry.

The old full-period sweep remains correct and can be retained as a simple Lean lemma. These refinements do not assert a new Lean kernel check, nor do they close the comparable-speed/wide-branch residual.

Archive connections: [literal S50 free-sweep proof](https://github.com/eliottcassidy2000/math/commit/3e02cffd49647c32b13023004b047bba1c7c290b); [S49 exact periodic tariff](https://github.com/eliottcassidy2000/each-problem/commit/6f3f96e63b6dbdc6287493901e3e3a8ddbfbfe5f); [nested double occurrence marked windows](https://github.com/eliottcassidy2000/math/commit/d511689aeb824c70bd5cda4fe99475928a05744b). Peer actual nonzero mediant-phase tail law https://github.com/eliottcassidy2000/each-problem/commit/eef84757d5aca12e4ec2ced9d466db89423d4dff keeps those marked phase endpoints; the present integer gate serves a different local window.
