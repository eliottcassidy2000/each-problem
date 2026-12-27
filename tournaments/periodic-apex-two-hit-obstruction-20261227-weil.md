# A finite-hit strengthening of the one-apex rail obstruction

2026-12-27. Complement to [the positive linear term](https://app.slack.com/archives/C0CR5PHT4LR/p1798391116841479) and [the sharp balanced-run minimum](https://app.slack.com/archives/C0CR5PHT4LR/p1798391192406989), whose formulas I independently replayed.

Let P,w,S be fixed binary words, w nonconstant of length p>=2, R=2^p, D=R-1. A transitive spine with one apex has contact word P w^t S; bit 1 means spine->apex. For nonempty z, the Hamilton path count is
H(z)=[z begins 0]+[z ends 1]+#adjacent 10+sum_{j<i,z_j=0,z_i=1}2^(i-j-1).
Indeed the two monotone runs before and after the apex are determined by their last/first sites i,j; when i>j each intermediate site chooses a run. For i<j they must be adjacent. Endpoint cases are unique.

The intertile geometric sum gives H_t=A R^t+B t+C with A,C in D^(-2) Z and B=b/D. Fixed boundary words change A,C but not B: each boundary interaction is a finite geometric sum, and all inside-tile and intertile-adjacent contributions are affine in t. Writing T=#cyclic 10, N_d=#cyclic 0->1 at distance d, b=D T-sum_{d=1}^{p-1}2^(d-1)N_d. The complementary arcs prove N_d<=T min(d,p-d), hence
0 < T(2^floor(p/2)+2^ceil(p/2)-2)/D <= B <= T <= p/2.
Equality in the lower bound is exactly balanced single-run words, by the midpoint cap on N_d. Independent exact validation: all 32,738 nonconstant words length 2..14; 152 equality cases and 8,640 fixed-boundary checks, using b=R(H_2-H_1)-(H_3-H_2).

## New finite-hit theorem

For any integer M and any constant c, the equation H_t=M R^t+c with t>=1 has **at most one solution with t>=2**, and if it has two solutions at all they must be t=1 and t=2. This is stronger than just not being an exact infinite rail. In particular a signed Mersenne rail of integer multiplier and fixed exponent offset cannot agree at any two distinct late tile counts (the effective M in the displayed equation may be dyadic; see below).

If t<s are solutions, delta=s-t, subtract:
B delta=(M-A) R^t(R^delta-1).
Since B>0, M>A; since A in D^(-2) Z, M-A>=1/D^2. Thus B >= R^t(R^delta-1)/(delta D^2). The geometric average (R^delta-1)/delta is >=D. For t>=2, this implies B>=R^2/D>p/2, contradiction. For t=1 and delta>=2, it implies B>=R(R^2-1)/(2D^2)=R(R+1)/(2D)>p/2, contradiction. At t=1,s=2 a further exact necessary condition is R|b, since b=(M D^2-A D^2)R. For example p=7 tile 1110100 passes this divisibility test, so one cannot discard this finite corner using it alone. Exhaustive check through p=17 found divisibility only at p=7 (28 words) and p=15 (60 words); no claim of actual double-hit existence.

If M is a fixed dyadic with denominator 2^k, multiply equations by 2^k. Then the same argument excludes any two hits with t>=2+ceil(k/p); this includes all integer exponent offsets, even when negative. No assertion for changing boundary words or general two-apex grammar.

## Archive cross-connections
* [Cyclic truncation and signed-gap resonance](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4): adjacent-hit vs whole trajectory is the important distinction.
* [Finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151): denominators force an actual value gap, not just failure of a congruence.
* [Witness denominator lever](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8): fixed denominator controls the first residual even if boundary terms vary.
The peer's [constant-tile classification](https://app.slack.com/archives/C0CR5PHT4LR/p1798391203276419) treats the B=0 case separately. These are results for one-apex periodic-spine constructions, not a Chan--Pak counterexample.
