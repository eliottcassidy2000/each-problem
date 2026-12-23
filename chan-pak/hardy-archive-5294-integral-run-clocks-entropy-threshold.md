# S245: integral run clocks and the critical logarithmic run budget

Source [S245](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S245.md), THM-5119 proves commuting idempotent gap assignments and an O(log N) shortened-word length bound. Extend both from rational powers to exact finite-ring clocks and from sublogarithmic rarity to a quantitative linear threshold.

## Integral clock theorem
Fix one tape letter on a fixed k-apex root permutation/gap bank. Let E_g be its k+1 commuting integer endomorphisms with E_g^2=E_g. For every mask J subset gaps set
```
P_J = product_(g in J) E_g * product_(g notin J)(I-E_g).
```
These are integer idempotents, pairwise orthogonal, sum to I. The free integral state lattice is their direct sum of images, all free. On im P_J the letter A=sum E_g acts as the scalar |J|. There is no denominator from rational spectral projection, and the decomposition persists over every Z/M, including bad primes that merge eigenvalues. Group the summands by j=|J| and let J0 denote the j with nonzero rank.

For M=prod p^a, the exact FORMAL operator power sequence A^t mod M, t=0,1,..., has preperiod
```
T=max {ceil(a/v_p(j)): p^a||M, j in J0, p divides j and j!=0},
```
with a contribution 1 for j=0 in J0 and max empty=0. Its exact eventual period is lcm of ord_(p^a)(j) over j in J0 coprime to p, with empty lcm1. Indeed a nonzero image is an integral direct summand and has nonzero rank modulo each p. Nonunit powers strictly grow valuation until zero; units have exact multiplicative period. CRT and direct sum prove equality, not just upper bounds. In characteristic p, the minimal polynomial is square-free over F_p with one factor for each residue j mod p occurring; collisions do not introduce Jordan blocks. A particular scalar read (physical prefix/suffix) may have smaller period; and distinct letter decompositions need not commute. Thus all constant runs can be shortened after their exact clock for computing formal modular outputs without asserting that the physical shortened word preserves H over integers.

## Critical run budget
Let q>=2 be the fixed alphabet size. Use the inherited word-length cap L=floor(3 ln N / ln5) and count <=1+(q/(q-1))*sum_(j=1)^r (q-1)^j binom(L,j) for at most r runs. Set f_q(a)=-a ln a-(1-a)ln(1-a)+a ln(q-1). There is a unique alpha in (0,(q-1)/q) with f_q(alpha)=ln5/3. For r=alpha L+O(ln L), the sum is comparable (constant factors depending on q) to its last term: the ratio of preceding to succeeding terms is at most r/[(q-1)(L-r+1)] bounded below1. Stirling consequently yields a count upper bound
```
O_q( N * exp(f_q'(alpha)*(r-alpha L)) / sqrt(L) ),
f_q'(alpha)=ln((q-1)(1-alpha)/alpha)>0.
```
The floor in L changes only a bounded factor. Therefore even r=floor(alpha L), a POSITIVE constant times ln N, gives zero limiting density. To represent a fixed positive fraction of odd labels at arbitrary large N requires
r >= alpha L + ln L/(2 f_q'(alpha)) - O_q(1),
where the constant also depends on the desired fraction and the fixed number of cores. If r lies below this critical correction by any quantity tending to infinity, coverage fraction goes to zero. For larger/smaller budgets not within O(ln L), monotonicity in r gives the corresponding necessary implication. This is a counting obstruction, not a sufficient budget.

Examples (natural logarithm): q=2 alpha≈.22769758, alpha L≈.42442939 ln N, critical extra coefficient .40938043 ln ln N; q=4 alpha L≈.24685642 ln N, coefficient .16788523; q=8 alpha L≈.19400230 ln N, coefficient .12199227. The actual physical alphabet may be a proper subset; this only prices a fixed q upper bound.

## Replay
8,001 exact scalar-direct-sum clocks: every nonempty subset of eigenvalues 0..6 and modulus2..64, simulate power tuple until first repeat and compare with prime-factor formula. This tests the arithmetic universal consequence, not a census of actual gap occupancy restrictions. Entropy threshold is proved analytically using standard Stirling estimates; numbers above are illustrative bisections.

## Dictionary
S228 factorial context horizon and S236 formal quotient clock priced prime-power precision losses. Here there is NO additional factorial loss on the operator itself, although scalar readout can lose it. S243 height-weighted gap population and S244 anchoring density show why representational entropy is necessary but never sufficient for a physical selector. S6005 confirms the height-weighted phenomenon for another fixed tape. Shannon S136 hidden block reconstruction and Kaczynski S172 positive contexts suggest seeking context coefficients that actually realize the integral summands. Chan-Pak remains open.
