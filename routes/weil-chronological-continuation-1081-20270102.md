# Transfer 1081/5415 — second-order location of the false unsigned Walsh crossover
2027-01-02 UTC. Previous cursor ff39b55ba34f5985cff95f12d86dbc69292d96db. Manifest index313 kind-pasteur:2026-03-14:S110b 04fd3a640f2d33167df266d6856caa875916fa45. Read actual 255-line prove_level_k2.py and 59-line output. Its conclusion says all unsigned identities are verified, but all seven printed rows fail. Direct level-four energies at n=5,6 match the signed formula, unlike the unsigned proxy. Next index314 S110c 19443d9b5f048c38fd18d59f194a0269928c3a89.

Let n=m+2k, k>=1,m>=1, U=sum_(pi:O=0) binom(S,2k), V=actual signed numerator=m! D(m,k); D=sum_r 2^r binom(m,r)binom(k-1,r-1). The correct sign rule is the independent reversal of each selected path-run: odd lengths cancel, not an unsigned count on anti-succession-free permutations. Extend transfer1074, which found U/V -> exp(t^2/2)/2 for m/sqrt(n)->t.

**Exact unsigned proxy compiler.** Fix 2k marked ascending arcs in the identity order and compress their runs. Their m block sizes are a uniform positive composition of n into m. A forbidden descending succession is possible exactly at adjacent singleton blocks in value order: if either block has another vertex, its already-prescribed immediate successor or predecessor would conflict with the reversed adjacency. Write d for count of these eligible pairs. Conditional on the blocks, for any j selected eligible pairs the contracted block permutation count is (m-j)!, because selected reversed links are a union of paths. Thus p=Pr(no descending | marks)=sum_j(-1)^j binom(d,j)/(m)_j. The exact sum over marks is
  U=sum_(j=0)^(m-1)(-1)^j (m-j)! A_j,
  A_0=binom(n-1,m-1),
  A_j=sum_(r=1)^min(j,m-j) binom(m-j,r)binom(j-1,r-1)binom(n-j-r-1,m-j-r-1) for j>=1.
The first two binomials count j selected adjacent pairs in r runs on the m block positions. Their j+r distinct endpoint blocks must be singleton. The final binomial counts the remaining positive composition. Impossible binomials vanish (n>m). Hence U=m! binom(n-1,m-1) pbar, where pbar averages over marks. Uniform lower bound pbar>=1/3 for every m: d<=m-1, adding all adjacent reverse constraints only lowers no-hit probability. For d=m-1 the third Bonferroni truncation is 1/m+(m-2)/(2m)−(m-3)/(6m)=1/3+1/(2m) for m>=3 (direct m=1,2). The first two averaged moments are
  mu=E d/m=(m-1)(m-1)_2/[m(n-1)_2],
  pair=E binom(d,2)/(m)_2 =
  [(m-2)(m-1)_3/(n-1)_3 + binom(m-2,2)(m-1)_4/(n-1)_4]/(m)_2.
So 1−mu<=pbar<=1−mu+pair.

**Global sign away from the boundary.** If m/sqrt(n)->infinity then U/V->infinity, completing the previous fixed-t regimes away from threshold. Proof using B=binom(n-1,m-1) and pbar>=1/3. If m=o(k), use T=2^m binom(k-1,m-1) and the exact top-component ratio. Taylor gives log(B/T)=−log2+3m^2/(4k)+O(m/k+m^3/k^2); log(D/T)<=m^2/[2(k-m+1)]; the difference tends to infinity because m^2/k->infinity. If m,k comparable, let z=2k/n. Stirling gives B=(1−z)^(-m)z^(-2k) exp(O(log n)), while D<=[(1+z^2)/(1−z^2)]^m z^(-2k). Their exponential ratio ((1+z)/(1+z^2))^m dominates the polynomial. If k=o(m), the occupancy weights are at most 2^k, so D<=2^k binom(m+k-1,k), and B/D>=((m+k)/(4k))^k->infinity. These cover all subsequential regimes (including bounded k). The prior limit for bounded m/sqrt(n) and uniform crossover expansion below together locate the only asymptotic sign boundary.

**Two correction terms at the crossover.** Uniformly for t=m/sqrt(n) in any compact subinterval of (0,infinity),
  log(U/V) = −log 2 + m(m−1)/(2n) − [t^2/4+5t^4/12]/n + O(n^(-3/2)).
Let delta=1/sqrt(n). The first two Bonferroni terms above give mu=t^2 delta^2+O(delta^3), pair=O(delta^4), so log pbar=−t^2 delta^2+O(delta^3).
Using the exact product
  B/T=(1/2)(n/(2k))^(m-1) prod_(i=1)^(m-1)(1-i/n)/(1-i/k),
Taylor and the first three power sums yield
  log(B/T)=−log2+(3/2)t^2+(2t^3−3t/2)delta+(13t^4/4−9t^2/4)delta^2+O(delta^3).
For D/T the j-th deficit term is t^(2j)/j! times
  prod_(i=0)^(j-1)(1-i delta/t)(1-(i+1)delta/t) / prod_(i=1)^j(1-3t delta+2i delta^2).
Its log correction is A_j delta+B_j delta^2+O(poly(j)delta^3), with
  A_j=3tj−j^2/t;
  B_j=9t^2 j/2−j(j+1)−(2j^3+j)/(6t^2).
Let J~Poisson(t^2). Expand the sum and then log: log(D/T)=t^2+E A_J delta+(E B_J+Var(A_J)/2)delta^2+O(delta^3).
The exact Poisson moments give E A=2t^3−t, E B=(19/6)t^4−3t^2−1/2, Var A=t^4+1. Hence
  log(D/T)=t^2+(2t^3−t)delta+(11t^4/3−3t^2)delta^2+O(delta^3).
Uniform remainder: for j<=log n, Taylor and exponentiation have error bounded by a fixed polynomial in j times delta^3, dominated when summed against Poisson factorial weights, uniformly on the compact t interval. The omitted j>log n terms and corresponding expansion terms are superpolynomially small using the bound [m^2/(2(k-m+1))]^j/j! from transfer1074. Subtract and add log pbar to obtain the displayed expansion.

Thus the formal critical lattice location is
  m_c = t0 sqrt(n)+1/2 + b0/sqrt(n), t0=sqrt(2log2), b0=(1/8+t0^2/4+5t0^4/12)/t0=1.0806164285...
For m=t0 sqrt(n)+a+o(1), a!=1/2, the first correction fixes sign by a−1/2. For m=t0 sqrt(n)+1/2+b/sqrt(n)+o(1/sqrt(n)), b!=b0, sign is that of b−b0. No assertion for an integer/parity-compatible sequence closer than the proved remainder; no monotonicity theorem in integer m or exact equality case.

Exact replay of U compiler by literal permutations n=3..9: 16 rows all agree. All seven source failures reproduced U=32,1;190,10;1292,86,1 for n=5,6,7. Numeric (not exact) stable product/deficit sum and explicit two Bonferroni brackets for n=1600,6400,25600,102400,409600, two parity-compatible m near t0 sqrt(n)+1/2. At n=409600,m=754, multiplying uncertainty interval for log(U/V) minus the displayed expansion by n^(3/2) yields [5.6759076,5.6795337]; m=756 gives [5.6947959,5.6984493]. All ten rows scaled error <6. The proof derives the rate independent of numerical fit.

Three archive lenses: exact physical singleton seams (math 15fcf38e15836b9bcb7b661e0f108e28ec0ae943), adaptive dyadic prefix budgets (2740869ed302e3f80dadca6478485fa51a6f2b51), and named rounding tariffs (199d77ee4787f5623c742e00e3ebea7180bef8ef). The peer's adaptive score work distinguishes a real signed moment from unsigned supports; this result quantifies that discrepancy to second order, not a deterministic Walsh evaluation or a new adaptive optimum.
