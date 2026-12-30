# Effective Siegel: primitive-recursive S-smooth-coordinate cubic gate

Let F(X,Y,Z) be a homogeneous integer cubic defining a geometrically smooth projective plane curve over Q, and B=max(1, largest absolute coefficient of F). Fix a finite set S of rational primes and put P_S=∏_{p∈S}p (empty product 1). A nonzero integer is S-smooth when all its prime divisors lie in S (including ±1).

The input is the arithmetic [effective Siegel proposition](https://github.com/lsernau/abc-lean/blob/6b1a33c1a32933e35fb9584b09ac00f74f4eea16/Statements.lean#L1586-L1604) at lsernau/abc-lean's pinned commit, in the [MIT verification record](https://math.mit.edu/~drew/abc-lean/index.html), which reports independent comparator and kernel acceptance of 287 selected propositions. We deduce a mathematical consequence; no new Lean proof or cross-version adapter is claimed. This arithmetic Siegel statement is different from Siegel-space Zilber–Pink in constantterm/gln.

## Scoped primitive-recursive decision

Put C0=6075^(200000000), D0=6075^(1000000000000000).
Existence of a rational point whose primitive integer projective coordinates have at least one nonzero S-smooth coordinate is primitive-recursively decidable uniformly in F and S.

Proof. Let [u:v:w] be primitive with w≠0 S-smooth. The chart ratios x=u/w and y=v/w are S-integers. F(x,y,1) is a geometrically irreducible plane model of degree ≤3 with smooth proper model C of genus one. The line Z=0 intersects C over an algebraic closure, and at such a point at least one of X/Z,Y/Z has a pole. Thus 2g+n∞>2 as required, including tangencies. Over Q, degree=1 and root discriminant=1, coefficient logarithmic heights ≤log B, prime contribution ∑_{p∈S}log p=log P_S. The effective Siegel inequality with δ=3 gives
    max(h(x),h(y)) ≤ C0(log B+log P_S)+D0.
Choose the integer M=C0(B+P_S)+D0. Then every reduced coordinate numerator and positive denominator is at most exp(M)≤2^(2M). Enumerate all such pairs, verify F(x,y,1)=0 exactly and check that the two denominators are S-smooth. Repeat in all three coordinate charts. Every hit yields a primitive integer point by denominator clearing, and conversely every marked point is found. All bounds use primitive-recursive integer operations; the test can clear denominators. Hence this is a Boolean PR algorithm for the scoped question and constructs a witness when one exists.

## A necessary radical constraint on every nonzero coordinate

If [u:v:w] is primitive, w≠0, and x=a/b, y=c/d are reduced with positive denominators, then |w|=lcm(b,d). For each prime dividing w at least one of u,v is a local unit since gcd(u,v,w)=1, giving the full denominator valuation in one ratio. It follows that if both heights are ≤H0 then |w|≤exp(2H0), |u|≤exp(2H0), |v|≤exp(2H0) (use |u|=|a||w|/b and similarly for v). Therefore log||[u:v:w]||∞≤2 max(h(x),h(y)).

Apply effective Siegel to the finite set of prime divisors of w itself. For EVERY nonzero coordinate w of EVERY primitive rational point,
    log ||[u:v:w]||∞ ≤ 2C0(log B + log rad(|w|)) + 2D0.
Equivalently,
    log rad(|w|) ≥ (log ||[u:v:w]||∞ - 2D0)/(2C0) - log B.
The other coordinates are symmetric. Also a marked S-smooth point satisfies the explicit projective cutoff ||P||∞≤2^(4M). This lower bound on the prime support of a high point is a necessary condition, not an upper bound on general rational witness height.

## Boundary

A finite S must be supplied or derived by a separate theorem. On a positive-rank smooth plane cubic the rational points are infinite, while a fixed finite S yields finitely many points in the three charts. So no fixed-S chart description captures all rational points. This does NOT rule out a separate witness-selection theorem producing a bounded S that captures at least one point if one exists. That is the missing step for unrestricted smooth cubic rational solubility. Noncomputable strong resolution without an effective output or witness bound does not supply it.
