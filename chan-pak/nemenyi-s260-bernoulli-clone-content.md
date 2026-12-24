# Universal clone content is the Bernoulli denominator

Source: [S260 prime/Carmichael clone criterion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session260_quasiperfect_chanpak_20261111/bridges/RESEARCH.md). It treats modulus equal to clone size. Separate those parameters and obtain an exact content, linking the tournament carrier to the historical Bernoulli/-1/12 theme.

For fixed m>=2, define G(m) as the gcd of H(T[v<-TT_m])-H(T) over all finite rooted tournaments. Then
```
G(m)= product_{p prime, p-1 divides m-1} p.
```
The same gcd is obtained on strong tournaments only, and even on the m-1 explicit alternating-apex tournaments T_2,...,T_m of orders 3,...,2m-1 from S260.

Proof: source gives h_v(m)=sum a_r F_r(m) with F_r(m)=r!S(m,r), F_1=1 and F_r=0 for r>m. If p-1 divides m-1, Frobenius j^m=j mod p gives F_r=0 mod p for r>=2. Therefore the displayed squarefree product divides every difference.

For the converse work prime-by-prime. Suppose p^e divides every difference in the finite test bank. Its triangular top coefficient a_r(T_r)=(r-1)! is a unit for r<=p. Thus F_r(m)=0 mod p^e for 2<=r<=min(p,m). If p>m, this already annihilates every F_r with r>=2, and Newton inversion j^m=sum binom(j,r)F_r(m) forces j^m=j for every j modulo p. A primitive root forces p-1|m-1, impossible for p>m. If p<=m, Newton inversion for j=1,...,p-1 gives the same divisibility p-1|m-1. At j=p, the entire sum beyond F_1 also vanishes modulo p^e, so p^m-p is divisible by p^e. Since m>=2, its exact p-valuation is 1. Thus e<=1. This yields the desired gcd on the finite bank and hence all strong/all rooted tournaments.

Consequences: for an arbitrary modulus d>=2 and independent clone size m>=2, universal h_v(m)=H(T) mod d iff d|G(m), i.e. d is squarefree and p-1|m-1 for each p|d. Taking d=m recovers the source theorem. For even m the gcd is precisely 2. For odd m>=3, classical von Staudt–Clausen identifies G(m) with the reduced denominator of B_(m-1) ([formal theorem and proof](https://devel.isa-afp.org/browser_info/current/AFP/Dedekind_Sums/Bernoulli.Bernoulli_FPS.html)). E.g. m=3,5,7,9,11,13 give G=6,30,42,30,66,2730. In particular the 6 of the three-clone seam is the denominator of B2, and zeta(-1)=-B2/2=-1/12 introduces one further factor of 2; not a summation of tournament counts.

Exact finite replay: use recurrence F_r(m)=r(F_r(m-1)+F_(r-1)(m-1)) from F_1(1)=1. Compare gcd over r>=2 to the prime formula for m=2,...,200 (19,900 coefficients). Independently enumerate outside permutations of the alternating apex T_2,...,T_5: reverse outside adjacency requires an intervening apex and is possible only for in-to-out pair; forward such pair allows optional insertion, as do the legal end slots. Binomially expand optional slots, with required slots fixed. Nonzero-root skeleton vectors are (3,1),(9,10,2),(31,83,50,6),(117,684,908,336,24). Finite bank gcds for m=2,3,4,5 are 2,6,2,30. General proof does not rely on finite range.

Three archive roots: S260 alternating-root physical staircase, S249 factorial tilt of odd-path forests, and S253 ramified Hasse Smith depth. The content is exactly squarefree despite factorial run weights; this contrasts with a named coefficient's p-adic depth. Applications remain modular tests for substitution, not coverage of odd Hamilton totals or quasiperfect existence.
