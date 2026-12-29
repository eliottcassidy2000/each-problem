# C020: composite Ferrers correction is a sharp primality detector

Full transcript segment 20, lines 7108–7658, discusses A,C,B cubic floor sums, a four-frame Burnside correction, F=U+S divisor patterns and the Fano/Petersen incidence geometries. Extend the prime identity to every integer n≥2, retaining the exact nonunit defect rather than assuming multiplication permutes residues.

Define A=Σ_{k=1}^{n−1} floor(k³/n), C=Σ_{i,j=1}^{n−1} floor(ij/n), Y=(n−1)(n−2), B=Σ_{y=1}^Y floor((ny)^(1/3)). Let Z=#{1≤k<n:n|k³}, W=#{1≤i,j<n:n|ij}. Pairing opposite remainders (also allowing the fixed n/2 when n is even) gives
A=n(n−1)²/4−(n−1−Z)/2,
C=(n−2)(n−1)²/4+W/2.
For B, transpose the integer Ferrers rectangle k³≤ny. Since nY<(n−1)³ but ((n−1)³)/n lies in (Y,Y+1), count eligible y at k=1,...,n−1 by Y−floor(k³/n)+1[n|k³]. The formula includes a zero count at k=n−1. Therefore
B=(n−1)Y−A+Z.
Consequently
4C−A−B=2W−Z,
A−C=binom(n−1,2)+(Z−W)/2,
3C−B=(A−C)+(2W−Z).
The transcript's equality A−C=3C−B is exactly the prime case, not a general divisor symmetry.

**Proof of primality detection and sharp defect.** For each cube-zero k, gcd(k,n)≥p, the smallest prime divisor of n. Its row of the divisor board has precisely gcd(k,n)−1 nonzero labels annihilated by k. Thus W≥(p−1)Z, and W>0 for composite n: choose factors a,b>1 with ab=n. Therefore D=2W−Z≥(2−1/(p−1))W>0 for every composite, while prime n has W=Z=0. Equality in the quantitative bound for a composite requires every nonunit proper k to be cube-zero with gcd(k,n)=p. Taking k equal to each proper composite divisor shows n must be p²: if n has another prime divisor, the gcd row contributes without being such a row; if n has exponent≥3, k=p² contributes more. For n=p² all p−1 nonunit values have gcd p, cube zero, W=(p−1)² and Z=p−1, attaining equality. This includes p=2. The normalized fixed-point defect is therefore rigid precisely at a prime square.

**Factorization formula.** For n=∏p^e,
Z=∏p^(e−ceil(e/3))−1,
W=∏[p^(e−1)((e+1)p−e)]−2n+1.
The second follows from summing the zero-product pairs including zeros at each prime-power slot: for exactly t<e valuation of i there are (p−1)p^(e−t−1) choices of i and p^t annihilators, while i=0 gives p^e. CRT multiplies; subtract the two zero rows/columns with their intersection once. So the full defect really couples the same exponent profiles that distinguish the F=U+S families, even when the squarefree support is fixed.

Independent integer enumeration, n=2,...,200 (199 moduli), confirmed the three equations with exact integer cubic-root comparisons. Examples n=9: (A,B,C,Z,W,D)=(141,309,114,2,4,6); n=27: (4554,12354,4239,8,28,48); n=60: (52186,149713,50595,1,241,481). At 60 the cube-zero count is one, but the zero-product count is 241: identical squarefree support does not determine these masses. This floor identity is an exact primality criterion but not an efficient new test or a bound on prime runs.

Three archive lenses: [divisor balance](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/collatz_mod6_20260917_divisor_balance_family.md), [marked divisor layers](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/divisor_layers_pair_geometry_20261004.md), [Fano renewal cubic](https://github.com/eliottcassidy2000/math/blob/main/04-ongoing-research/fano-renewal-cubic-global-line-optimizer-2026-12-23.md). Compare the peer [golden split-prime normalized products](https://github.com/eliottcassidy2000/each-problem/commit/b786ad91105eacdbf902e55f01fc85d3a1bca337): normalizing valuation information before multiplying is essential. The numerical 60 echo has no direct icosahedral group-action interpretation.
