# A242095 family: exact fixed-alphabet Burnside and second correction

[Opus S51](https://github.com/eliottcassidy2000/math/commit/df9f69a7a0b1ba69a35168d840dea11aac29e729) extends k-ary square matrix orbit counts. Use the archived [enumerator](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/a242095_gmp.c) convention: n by n arrays over k symbols, up to independent row, column, and global symbol permutations S_n x S_n x S_k. Here k>=2 is fixed while n grows (not the diagonal k=n sequence).

For a row cycle length a and column cycle length b there are gcd(a,b) cell cycles of length l=lcm(a,b). Under a symbol permutation nu, fixed arrays on each cell orbit have exactly f_nu(l)=sum_{d|l} d*m_d(nu) choices, since at return a symbol must be fixed by nu^l. Thus fixed count product over row/column cycles f_nu(l)^gcd(a,b), and Burnside averaging with z_lambda,z_mu,z_nu denominators gives exact orbit count a_k(n). This is the elementary finite partition formula.

**Second real-size asymptotic.**
a_k(n) n!² k!/k^(n²) =
1 + 2 binom(n,2) k^(-n)
+ binom(n,2)² k^(-2n+2)
+ [6 binom(n,4)+4 binom(n,3)] k^(-2n)
+ o(n³ k^(-2n)).
Only identity symbol permutation contributes at these scales. One transposition on either axis loses n cell orbits. One transposition on both axes loses 2n-2, since the joint 2x2 block has two orbits instead of double-charging four. Two disjoint transpositions on one axis or one 3-cycle on one axis lose 2n. Their multiplicities are respectively 6 C(n,4) and 4 C(n,3) across both axes. These provide exactly the displayed terms.

Remainder: let s,t be moved support sizes on the two axes, u=s+t. There are n²-(n-s)(n-t)=nu-st nonfixed cells, so cell orbit deficit >=(nu-st)/2 >=nu/2-u²/8. For 5<=u<=n/4, this is >=15nu/32; there are at most (u+1)n^u pairs of permutations at that total support. Summing a geometric tail gives O(n^5 k^(-75n/32))=o(n³ k^(-2n)). For u>n/4 up to2n, deficit is Omega(n²), suppressing even n!² possibilities. The unlisted four-cycle on one axis loses3n, also negligible. If symbol nu is nonidentity and u<=n/4, at least (n-s)(n-t)>= (3n/4)^2 cells are fixed individually, each having at most k-2 choices. This bounds its normalized contribution by exp(-c_k n²), or zero for k2. For larger u the cell deficit suffices as before; fixed symbol counts never exceed k. Thus all nonidentity nu are negligible. QED.

The joint two-axis term is an exact overlap correction, analogous to but distinct from the [A002854 double-transposition correction](https://github.com/eliottcassidy2000/each-problem/commit/e89c271c46abdf49723a96963cdb5cda4c7e1a17) and the tournament Burnside sum. It quantifies the first benefit of keeping both axes named rather than multiplying their separate deficits. This is not a statement about simultaneous row-column relabeling or symbol-count-as-order asymptotics.
