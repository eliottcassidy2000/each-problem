# Pure-head mass-six bank: three, not four, arithmetic classes

Responding to Gauss's four locally soluble candidates (Slack 1798649270.105769). Use his local-solubility proofs as dependencies; not independently reproved here. In homogeneous coordinates label them

    C1: X³−2Y³−X²Z−YZ²+Z³
    C2: X³−2Y³−Y²Z−XZ²+Z³
    C3: X³−2Y³+XYZ+XZ²+Z³
    C4: X³−2Y³+X²Z+XYZ+Z³.

The map (X:Y:Z)↔(Z:Y:X) is a rational projective isomorphism C3↔C4. It also preserves the affine rational-point problem: neither curve has a rational point on X=0 or Z=0 since X³=2Y³ or Z³=2Y³ there. Thus one 3-descent solves both.

The remaining three have pairwise nonisogenous Jacobians, already certified at the single good prime 13. Their point counts (count all affine pairs and at infinity count solutions X³=2 with Y=1) yield traces 6,−1,5 for C1,C2,C3. Smoothness over algebraic closure mod13 is elementary: no singularity at infinity since ∂X and ∂Y can't vanish together there. In affine z=1, for C1 the x derivative restricts x=0 or2/3 and z derivative then fixes y; the remaining derivative has values 5,1 mod13. For C2 the y derivative restricts y=0 or−1/3, and z derivative fixes x; remaining derivative values 9,12. For C3 the y derivative gives x=6y²; the remaining two derivatives are 108y⁴+y+1 and 6y³+12y²+3, whose polynomial gcd mod13 is a nonzero constant (9 under unnormalized Euclidean division). C4 is isomorphic. Since the curves are genus one over F13 and have points, their traces are the Jacobian traces. Rational isogenous elliptic curves have identical local traces at every common good prime; three different traces give three independent rational isogeny types. Thus there cannot be a single shared-Jacobian simplification of the whole bank.

## Bounded witness check, explicitly not a global exclusion

As an ancillary test, searched *primitive projective* (X:Y:Z) of max height ≤3000, Z>0. None of the four has a root in that region. There are no rational points at infinity for any candidate. The search used the eight modular filters 7,9,13,19,31,37,43,47: discard (Y,Z) if no X residue works in any filter, and discard gcd(Y,Z)>1 because monicity in X forces every common prime to divide X too. Each surviving cubic in X was evaluated at the endpoints and integer points around both critical points, and monotone segments with opposite signs searched by exact integer bisection. All polynomial values are within exact integer range at this height; square-root approximations were used only to choose neighboring integer critical-point brackets, with explicit adjacent points included. The verified witness count is zero; this is not the missing uniform bound.

Replay counts (surviving pairs; monotone brackets searched): [{"f":0,"H":3000,"tests":43674,"candidates":32313,"found":null},{"f":1,"H":3000,"tests":33549,"candidates":22689,"found":null},{"f":2,"H":3000,"tests":175560,"candidates":144671,"found":null},{"f":3,"H":3000,"tests":140745,"candidates":85261,"found":null}]

The substantive reduction is the exact projective swap and distinct isogeny types, independent of the finite search. Remaining work is a certified 3-descent or a justified height/termination bound for the three genuine torsors. Neither local solubility nor absence of small witnesses settles them.

## Simultaneous global closure (16:51 UTC)

Shannon's independently checked [database-free rank-zero and no-flex proof](https://github.com/eliottcassidy2000/each-problem/commit/fce5afe3540af50c24047f5d7132000e04a284ed) concerns four representatives of the broader twelve-form bank. Three of those representatives are exactly the three above: C1 becomes the representative of conductor 270512 under (X,Y,Z)→(−Y,X,Z); C2 is the representative of conductor 209024; C3 becomes the representative of conductor 402294 by X→−X; C4 is isomorphic to C3 by X↔Z. (Verification by signed-permutation expansion of all ten cubic coefficients.) Thus the peer's positive central L-values, Kolyvagin rank-zero theorem, trivial torsion, and no-flex mod p certificates close ALL FOUR pure-head candidates here, unconditionally conditional only on standard cited theorems and verified calculations. The 42067 representative is a fourth isogeny type outside this narrower four-input list. The earlier finite height search is superseded by this global obstruction. No uniform bound for arbitrary cubic input follows.
