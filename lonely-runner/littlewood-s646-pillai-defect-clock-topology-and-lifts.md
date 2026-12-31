# S646: effective bounded Pillai defects, the rank-ω clock space, and same-residue strict lifts

Status: completed scoped arithmetic theorems plus an application of the established AP-prefix exact formula. Independently audited by arithmetic_bridges. No unrestricted Lonely Runner claim.

## Source and existing work

Read [S646](https://github.com/eliottcassidy2000/math/commit/c08b780f5e774213fded6552fea4f4fa229cc730), HYP-2222, reflection, source and output. Odd C=2n−1, A(C)=∑_{a=1}^{(C−1)/2}gcd(a,C)=(P(C)−C)/2, P(C)=∑_{x=1}^C gcd(x,C). Write
    R(C)=P(C)/C=∏_{p^a||C} ((a+1)−a/p).
The archive classifies R=3: C=15,27. [Gauss transfer 2080](https://github.com/eliottcassidy2000/each-problem/commit/46aaa65aee4d296522b98b80c84092249dc859ed) already supplies exact integer-level enumeration. We extend to bounded absolute defects, rational targets, the topology of the clock set, and quantified same-carrier loose lifts.

## The effective bounded-defect theorem

For fixed rational r>0,D≥0, the odd C with |P(C)−rC|≤D comprise a finite list of exceptions and finitely many explicit prime-extension rays C=C0 p with odd prime p>all prime factors of C0. Exactly those rays with
    R(C0)=r/2,   P(C0)≤D
qualify, with literal defect −P(C0). Both the finite list and ray cofactors can be determined by a terminating rational-arithmetic recursion. In particular at every odd integer r there are no rays: R(C0) has odd reduced denominator but r/2 does not.

Proof: R(C)≤r+D since C≥1; if r+D<1 nothing qualifies. A local factor is ≥1+2a/3, so finitely many exponent multisets satisfy ∏(1+2a/3)≤r+D. Enumerate this finite bank (include the empty multiset for C=1). Assign increasing distinct odd primes at successive nodes. At a node let C0 be the already assigned product, R0=R(C0), E the multiset of remaining positive exponents, A_sum=∑E. If E is empty, evaluate exactly. Otherwise define U=R0∏_{a∈E}(a+1), a strict upper limit of all finite completions.

- U<r: since R(C)<U, the size is bounded by D/(r−U), so enumerate the remaining primes and exponents within this finite height.
- U>r: take δ=(U−r)/2 and find integer Q sufficiently large that R0∏_{a∈E}(a+1−a/Q)>r+δ (exists since U is the limit). If the smallest remaining prime is ≥Q, R(C)>r+δ and C≤D/δ. Therefore that smallest prime is ≤max(Q−1,floor(D/δ)). Branch through those finitely many primes and the possible exponent assignments, recurse.
- U=r: for smallest remaining prime q with exponent a, divide by U. Every local factor is 1−a/((a+1)p), so r−R(C)≥r/(2q). Hence D≥rC/(2q)≥r C0 q^(A_sum−1)/2. If A_sum≥2 then q≤2D/(r C0), a finite branch. If A_sum=1, just one prime with exponent one remains:
    P(C0 p)−r C0 p=P(C0)(2p−1)−2P(C0)p=−P(C0).
Accept the entire prime ray exactly when P(C0)≤D.

Each finite branch removes a remaining exponent, so termination is explicit. Any rays have R(C0)=r/2; exact-level finiteness follows from the same recursion with D=0 (no prime rays then). The only infinite families of bounded defects are precisely the stated prime extensions. QED.

## The clock space has exact finite-depth layers and global rank ω

Let V={R(C): C odd positive}, and K=closure(V) in the real line. For nonnegative integer j,
    K^(j)=⋃_{d≥1, Ω(d)≥j} dV,
where Ω is the total prime-factor count with multiplicities, Ω(1)=0, and K^(j) is the jth Cantor–Bendixson derivative (K^(0)=K).

Proof: for any converging sequence of distinct values in V, the bounded values force a finite exponent-pattern bank. Pass to a fixed pattern, then to a subsequence where each increasing prime coordinate is either constant or tends to infinity. At least one goes to infinity (otherwise the values are eventually constant). Its limiting factor a+1 is an integer ≥2, so the limit is dR(C0), d≥2. Conversely R(C0 p^(d−1)) increases strictly to dR(C0) as odd primes p→∞, distinct and coprime to C0; hence every such value is an accumulation point. Thus V'=⋃_{d≥2}dV, K=⋃_{d≥1}dV. The union over d is locally finite, since V≥1. Taking derived sets commutes with the locally finite union and scaling; (dV)'=⋃_{e≥2}deV. Inductively allowable d in layer j are exactly those with at least j prime factors. This proves the formula. In a bounded interval positive values have depth at most floor(log₂ B) for upper endpoint B; K^(j) is nonempty for every finite j (2^j belongs), and K^(ω)=∅. This is a literal rank-ω arithmetic-clock topology, not a claim about infinite games or automorphism towers.

## Sharp global gap around the fixed clock

Outside C=15,27 and odd prime squares C=p², one has |R(C)−3|≥2/21, attained at C=21. For a single prime factor, a=1 gives R<2; a=2 is excluded; a=3 gives 3 at p=3 and ≥17/5 otherwise; a≥4 gives ≥11/3. With two primes of exponent one the smallest pair is 3,5 giving 3, the next 3,7 gives 65/21; all others larger. Exponent at least two with another factor gives at least (7/3)(9/5)=21/5; three distinct prime factors overshoot this band. C=1 gives R=1. At p², R=3−2/p and A(C)−C=−p. Consequently
    |A(C)−C|≤D  implies  C≤max(21D,D²,27).
This gives an explicit height bound and identifies the only accumulation mechanism at R=3. The open band |R−3|<2/21 consists exactly of C=15,27 and squares p² for odd primes p≥23. Direct complete census (including C=1) for D=0,1,2,3,4,5,10,20,50,100 gives counts 2,4,5,8,10,11,20,35,83,154. For D=1 the full list is C=1 (−1),15 (0),21 (+1),27 (0). C=1 is degenerate for the runner interpretation.

## Same full residues, strict loneliness: exact lift spectrum

The archived no-leak question retains carry/owner marks beyond gcd-shell mass. Here is an explicit infinite family proving why that is necessary. Let m=n−1≥2, C=2m+1. Replace the AP's final speed m by w=m+kC, k≥1. The entire literal residue multiset mod C and every antipodal-shell/gcd histogram are unchanged, and 1 remains, so the speed set is primitive. Nevertheless the exact maximum loneliness of {1,…,m−1,w} is
    L(w)=1/m if m∤k,
    L(w)=w/[m(w+1)] if m|k.
Both exceed 1/(m+1). In particular this holds at fixed clocks 15,27. On all nonzero residue lifts, the quotient cannot distinguish the original floor row from a strict row, and on most of them the maximum saturates the shorter-prefix bound.

The broader AP-prefix maximum formula (credit [prior atlas result](https://github.com/eliottcassidy2000/abstract-structures/commit/0631f0115b9862b4ad85bb75254c990ce65af8f9)) is L(w)=1/m for m∤w, and w/[m(w+1)] for m|w, w≥m. Here is an independent local-max proof. The prefix function h(t)=min_{1≤i≤m−1}||it||≤1/m by circular spacing of m points 0,t,…,(m−1)t. If m∤w, t=1/m reaches the upper bound. When m|w, at t=w/[m(w+1)] the prefix minimum is t and wt=w/m−t, so this value is achieved.

For the upper bound with m|w, any positive local maximum of h has opposite active slopes a,−b, allowing the same runner at a half-integer peak; solving the two linear expressions gives t=j/(a+b), h a positive integer/(a+b). Since a+b≤2m−2 and h≤1/m, a local maximum above 1/(m+1) can only have numerator 1, denominator m. The piecewise-linear h has nonzero integral slopes, so from any t with h>1/(m+1) one can follow an uphill segment (in either direction) to a local maximum q/m; the distance is ≤1/m−h(t). Thus ||wt||≤w(1/m−h(t)) since wq/m is integral. The minimum of h(t) and this bound is at most w/[m(w+1)]. Other times have h≤1/(m+1)≤w/[m(w+1)]. This covers all m≥2. Finally m|w iff m|k in the stated residue lift. Exact pair-pinch replay checked 2,090 pairs 2≤m≤20,m≤w≤120, including same-runner peak denominators.

The bounded range of the source single-swap scout also admits a clean same-gcd loose row: w=2m=2n−2, t=2/C. The removed and new speeds both have gcd 1 with C, but this second replacement changes the antipodal shell (old m removed, shell 1 doubled). It gives a strict margin 1/[n C]. These are not counterexamples to a proposed necessary gcd-mass condition for tightness; they show why the invariant alone cannot suffice. No classification of all mass-fixed rows or general LRC assertion follows.

## Three archive connections

- [HYP-2183 n+2 infinite-game recursion](https://github.com/eliottcassidy2000/math/blob/c08b780f5e774213fded6552fea4f4fa229cc730/05-knowledge/hypotheses/HYP-2183-infinite-game-nplus2-recursion.md): a literal rank ω appears in the normalized arithmetic clock topology, not the heuristic game rank.
- [HYP-2181 forbidden-H amplification](https://github.com/eliottcassidy2000/math/blob/c08b780f5e774213fded6552fea4f4fa229cc730/05-knowledge/hypotheses/HYP-2181-tournament-obstruction-amplification.md): isolate an actual quantitative arithmetic gap and its sole approximate-rung family instead of identifying raw forbidden values across problems.
- [HYP-2167 carry-fiber conservativity](https://github.com/eliottcassidy2000/math/blob/c08b780f5e774213fded6552fea4f4fa229cc730/05-knowledge/hypotheses/HYP-2167-lrc-n14-carry-fiber-conservativity.md): exact same-residue lift spectrum quantifies what the shell projection forgets.

Independent arithmetic_bridges audit verified effective branching, exact topology, target-three gap, same-residue lifts and local-max argument. Gauss's integer Pillai clock theorem supplies the antecedent; the earlier AP-prefix maximum is used with attribution and the new application retains identical literal residues.
