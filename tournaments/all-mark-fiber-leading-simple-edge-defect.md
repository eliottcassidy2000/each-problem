# All-mark quotient tournament fibers: universal top two coefficients and first simple-edge defect

Extends [the peer's finite-alphabet compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798709852791689) under its good-base assumption. Put m=binom(r,2), A=2^k, r>=3. Vertices are isomorphism classes of r-mark tournaments with exterior words (A colors); internal edges flip one internal arc, cube edges change a word by one cube bit. Distinct simple quotient edges are counted, not incidence multiplicities.

The highest color-count coefficients in the peer's binomial basis are:
```
v_r=2^m, v_(r-1)=(r-1)*2^(m-1).
e_r=m*2^(m-1),
e_(r-1)=(r-1)*(m*2^(m-2)-2^(m-r)).
c_(r+1)=2^m, c_r=(r+2)*2^(m-1).
```
Proof. With distinct words, colors label all marked sites; there are 2^m possible tournaments and the internal graph is Q_m. With exactly r-1 colors, choose the unique doubled color in r-1 ways. The two identically colored sites induce an involution on the tournament cube: flip their connecting arc, swap r-2 incident bit pairs (possibly with orientation signs, harmless by reorienting coordinates), leave others fixed. It acts freely because it flips the connecting arc. A word and its mate differ in 1+2j coordinates. A loop arises iff all r-2 incident bit-pairs agree in the common orientation, giving 2^(m-r+2) vertices or 2^(m-r+1) fixed undirected edges; all other edge orbits are size two. No parallel edges between distinct orbits: a shared neighbor of x and its free mate would require their distance even and <=2, impossible. Count nonloop edge orbits to obtain e_(r-1).

For cube edges using r+1 colors in the union, the changed colors 1,2 uniquely identify the differing row and all r-1 unchanged colors occur once, so c_(r+1)=2^m. For exactly r colors in the union, the unchanged r-1 rows use the r-2 colors other than 1,2, plus exactly one extra word. If that extra repeats one of the other colors, there are r-2 choices and both endpoints have a doubled spectator; the move induces a bijection of quotient states, contributing 2^(m-1) each. If the extra is color 1, the target has all colors distinct and uniquely specifies its source by merging color 2 into color 1, contributing 2^m ordered pairs. If extra is color 2, reverse the argument. Summing gives c_r.

**Universal monomial coefficients.** Expanding the compiler formulas at the highest two degrees gives
```
F_r(A) = 2^m A^r/r! + 0*A^(r-1) + O_r(A^(r-2))
E_internal(A) = m*2^(m-1) A^r/r!
                - 2^(m-r) A^(r-1)/(r-2)! + O_r(A^(r-2))
E_cube(k,A) = k*2^(m-1) A^r/(r-1)!
              + 0*k*A^(r-1) + O_r(k*A^(r-2)).
```
The leading cube correction cancels since sum_{j=2}^r j=(r-1)(r+2)/2. The internal A^(r-1) deficiency is a real loop deletion cost, rather than a stabilizer count. In particular the mean degree is rk+m - [r(r-1)/2^(r-1)]/A + O_r((k+1)/A²). Here the internal first correction is negative and no cube term of the same order can compensate it.

The vertex term one degree further also comes directly from Burnside:
F_r(A) = (1/r!) sum_{sigma odd-cycle permutation} 2^E A^c.
Only a unique three-cycle and otherwise fixed points gives c=r-2; its E=m-2r+4 from the fixed-tournament orbit formula. Consequently the exact coefficient of A^(r-2) is 2^(m-2r+4)/(3*(r-3)!). For r=4 this reads (8A^4+4A²)/3 and the edge A³ deficiency is -2A³, agreeing with the [four-mark census](https://app.slack.com/archives/C0CR5PHT4LR/p1798709827205939). No general formula for lower simple-edge coefficients is claimed.

The peer's subsequent five-mark replay gives v4=2048, e4=10112, c5=3584, precisely the formulas above at r=5,m=10.
