# Transfer 814 — Integer orbit versus rational orbit

Source [S90d](https://github.com/eliottcassidy2000/math/commit/217e7fd3aa14b5b4c449f64b063161460c783e8c). The transfer M(1)=[[1,2,0],[0,0,1],[1,1,0]] has integer 4-cycle under Q(M)=(I+M)(I−M)^−1. Generalize the parameter in the actual transfer family M(t)=[[1,2t,0],[0,0,1],[1,t,0]], t nonzero integer. Matrix Q is a rational functional calculus, not literal matrix multiplication Q(M)^4; its fourth *iterate* returns M without diagonalizability assumptions.

The four matrices are M(t),
Q(M)=[[-1/t,-2,-2],[-1/t,-1,0],[-1/t,-2,-1]],
Q²(M)=−M^−1,
Q³(M)=[[t,2t,-2t],[-1,-1,2],[1,0,-1]].
Derive directly by solving (I±M)y=b; determinants of I−M and I+M are −2t and 2. All inverse steps exist over Q since det M=t. Thus Q(M) and Q²(M) have exact least positive denominator |t|, while M and Q³(M) are always integral. The entire orbit lies in integer matrices iff t=±1. This detects actual integral constraints hidden by period four.

## Smith denominators
M and Q³(M) have Smith factors (1,1,|t|): each has a ±1 two-minor and determinant of magnitude |t|. The cleared matrices tQ(M), tQ²(M) both have Smith factors (1,|t|,|t|). For tQ first column all −1 and other columns multiples of t, and the first-two-row/column minor is −t, so gcd of two-minors exactly |t|. Its determinant magnitude t². For tQ² use the inverse of M's Smith decomposition. The determinant list (in order) is t,−1/t,−1/t,−t. These equalities hold at negative t too. The Q² determinant is −1/t because matrix dimension three is odd. At t=0 the orbit hits a genuine singularity; the rational action cannot proceed on this affine matrix chart.

Thus the period-four transfer geometry has a sharp unimodular rung, not an unexplained coincidence. The same kind of named denominators occurred in the archived Farey chart and in the new ramified Smith wall: return of a rational orbit does not imply an integral orbit. The resolvent trace p'/p at t=1 remains valid; the trace values 7 or 21 by themselves do not produce prohibited Hamilton numbers.