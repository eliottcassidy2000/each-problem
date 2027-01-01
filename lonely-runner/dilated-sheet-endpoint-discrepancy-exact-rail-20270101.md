# Exact endpoint discrepancy for a dilated sheet plus one outsider (S91)

Source: [actual Codex S91 script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_pure_dilation_sheet_count_codex_s91.py), [session entry](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49820-L49839). The script's equal-spacing estimate is sound; the following exact endpoint formula combines the sheet and comb estimates instead of selecting between them.

Let G be a union of R disjoint interval interiors [l_j,r_j] modulo one, with mass μ. For a fixed finite base E this may be its set of phases satisfying ||e u|| >= 1/14. Dilate E by b and add a positive integral outsider V. Let g=gcd(b,V), D=b/g, M=V/g. For each phase u, the b lifts (u+j)/b induce D equally spaced outsider phases, each occurring g times, because multiplication by M permutes residues mod D.

Set k=floor(D/7), rho=D/7-k, and x(u)={-M u-D/14}. The number of bad *distinct* sheets (strict norm <1/14) is the number of integers in (-M u-D/14,-M u+D/14). The interval length D/7<D ensures each integer gives a different residue. Away from the finitely many endpoints it is exactly k+1_{x>1-rho}. At endpoints use the open interval formula ceil(D/14-Mu)-floor(-D/14-Mu)-1, not the indicator approximation. Consequently at every u the safe fraction is at least 1-ceil(D/7)/D.

Define the periodic continuous primitive
F_rho(x)=max(0,{x}-(1-rho))-rho{x}.
Its derivative away from the breaks is 1_{{x}>1-rho}-rho and its range is [-rho(1-rho),0]. By integrating the exact conditional fraction,
   
    L(bE ∪ {V}) = 6 μ/7 + (1/(D M)) Σ_j [ F_rho(-M r_j-D/14) - F_rho(-M l_j-D/14) ].

In particular

    |L-6 μ/7| <= R rho(1-rho)/(D M)
        <= 12 R g²/(49 b V).

For coprime V,b this has *inverse* b dependence, versus the source comb bound bR/(7V). It also vanishes identically when 7 divides D (then rho=0). Both this bound and the exact uniform sheet floor μ(1-ceil(D/7)/D) hold simultaneously. For an arbitrary target alpha in (0,1/2) substitute 2 alpha D for D/7, alpha D for D/14, and 1-2 alpha for 6/7; the universal constant rho(1-rho) <=1/4 follows.

If all endpoints are rational with common denominator Q, fix D and let M run along a residue class modulo lcm(Q,D) coprime to D. Every endpoint primitive is constant along that rail. Therefore D M(L-(6/7)μ) is an exact constant rational number, determined by one member. This is an affine count in M after clearing the physical measure denominator, not an asymptotic equidistribution assumption. Closed boundary times of zero length do not change the integral; the open interval count above retains them for explicit clock counting.

## Independent exact replay

Using rational arithmetic, enumerate all threshold endpoints of the twelve-speed AP core; get 12 intervals, mass 6617/194040, and widest [1/14,13/168]. For b=1..20, V=1..45 (900 pairs, including noncoprime pairs), independently split each base interval at all distinct-sheet outsider boundaries and integrate direct safe-sheet counts. All 11,556 open cells agree with the endpoint primitive formula. Selected rows:
   
| b | V | L | minimum safe physical sheets (a.e.) | maximum safe physical sheets (a.e.) |
|--:|--:|--:|--:|--:|
|3|14|5627/194040|2|3|
|5|14|28421/970200|4|5|
|13|14|971/32760|11|12|
|13|28|971/32760|11|12|

This proof addresses exactly one outsider; overlapping multiple outsider constraints require retaining the common sheet register. It does not prove unrestricted Lonely Runner.
