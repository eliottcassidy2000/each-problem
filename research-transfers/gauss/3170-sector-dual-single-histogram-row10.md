# Sector dual compression: one seven-bin histogram

Source [S100](https://github.com/eliottcassidy2000/math/commit/22b14e486a62c0e49fc22fda056baf0eb888c0ef), definitions in [LyWindowEnum.lean](https://github.com/eliottcassidy2000/math/blob/8260ceb01587aa4e50933f5d93fc929a2c1fc440/04-computation/lean/TournamentH7/TournamentH7/LyWindowEnum.lean). For each t and shape E, let M(t) count missing sectors among 1,...,6 of floor(7 e t) mod 7, e in E{0}. The archived S_r=sum_{|A|=r} J(A,E) is exactly integral binom(M(t),r) dt: the number of avoided r-subsets is binom(M,r). Therefore each degree-r dual is one weighted seven-bin histogram instead of separately sorting every sector-subset union.

For M=0,1,...,6 the three integer numerator rows (denominators 6,18,10 respectively) are:
Ly2: 6,3,1,0,0,1,3;
Ly3: 18,5,0,0,2,3,0;
Ly4: 10,0,0,1,0,0,10.
In particular every dual is nonnegative pointwise although it has alternating coefficients. These are exact at boundary points up to measure zero.

Common endpoints for all e=1..16 lie on grid D=7*lcm(1,...,16)=5045040, consisting of only 561 distinct breakpoints/560 positive length cells. On cell [a/D,b/D], define code bit_j(e)=1 if floor(7 e(a+b)/(2D)) mod7=j and j>0. The OR of all e masks gives missing count 6-popcount. Sum cell weight b-a times integer dual numerator, divide by D times denominator. No exact rational sort per shape or per sector subset remains.

Independent integer replay on all 2002 row10 shapes (0 plus 9 entries from 1..14) sharpens the archived 55/91 upper bound to exact maximum 45253/79380, unique on E={0,1,...,9}; second-value gap 1217/158760. Its missing-count histogram in D units is (2545114,945516,544830,414700,314600,200200,80080). This is a finite exact re-enumeration, no new Lean build or general LRC14 theorem.