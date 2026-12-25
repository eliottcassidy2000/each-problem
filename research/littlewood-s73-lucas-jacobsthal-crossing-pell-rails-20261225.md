# S73 transfer: the fifth-index bridge is an infinite Pell pair of rails

Source [Opus March 14 S73](https://github.com/eliottcassidy2000/math/commit/196b74d9563912add077ba05b7155cb85a7e6b44), chronological index 344, transfer 608. The source says L(5)=J(5)=11 is the unique nontrivial same-index crossing for the classical sequences, then proposes general weights. The general-weight computation in its script actually uses the same second-order recurrence with different parameters, not the alternative expression (y^n−(1−y)^n)/(2y−1) except when the recurrence weight is y(y−1). We explicitly adopt the script's recurrence convention.

## 1. Exact crossing limit for arbitrary fixed parameters

Define U_x(0)=0,U_x(1)=1, V_x(0)=2,V_x(1)=1; both satisfy f(n)=f(n−1)+x f(n−2). Thus V₁ is Lucas and U₂ is Jacobsthal. Write r_x=(1+√(1+4x))/2, s_x=r_x−1, D_x=r_x+s_x, q_x=s_x/r_x∈(0,1) for positive x. Then
V_x(n)=r_x^n+(-s_x)^n, U_y(n)=(r_y^n-(-s_y)^n)/D_y.

For 0<y≤x, there is no equality at n≥2, since U_y(n)≤U_x(n) by recurrence coefficients, while V_x(n)=U_x(n)+2x U_x(n−1)>U_x(n). For y>x, let a=r_x/r_y<1. On positive even real n the interpolated ratio is D_y a^n(1+q_x^n)/(1−q_y^n). All three nonconstant positive factors decrease strictly, hence at most one even integer equality. On odd indices use D_y a^n(1−q_x^n)/(1+q_y^n). Its logarithm is strictly concave in positive real n: the second derivatives of log(1−e^(−cn)) and −log(1+e^(−dn)) are both strictly negative for c,d>0. At n=1 the ratio is exactly one; at infinity it tends to zero. Thus at most one further odd real or integer equality. In particular the classical x=1,y=2 pair has precisely n=1,5: the odd sequence hits again at 5, while the even ratio passes from >1 at 4 (7/5) to <1 at 6 (18/21), with no integer crossing. A monotonicity argument that mixes even and odd terms is not necessary.

This proves an all-parameter upper bound of two nontrivial crossings. It is attained by x=1,y=3 at n=3,4 (and trivially n=1). We do not claim it is the only such pair. There is a finite search bound: if n≥2 and equality occurs, the recurrence comparison permits replacing y by x+1 for integer parameters; for that y all ratios are bounded by 2D_y r_y (r_x/r_y)^n since 1−q_y^n≥1−q_y=1/r_y. Hence
n ≤ log(2D_(x+1) r_(x+1))/log(r_(x+1)/r_x) = O(x log(x+2)).
In fact the two real crossing positions for adjacent weights x,x+1 are each asymptotic to x log x as x→∞. Set n₀=log D_(x+1)/log(r_(x+1)/r_x), which is asymptotic to x log x since d(log r_x)/dx=1/(r_x D_x). At n=(1±ε)n₀ the conjugate terms q^n are exponentially small in √x log x and the main factor D_y a^n=D_y^(∓ε), so the crossing is between them for any fixed ε>0. These are interpolated crossing positions, not integer equalities.

## 2. Exact level-five Diophantine classification

For x,y positive integers:
n=3 gives V_x=1+3x,U_y=1+y, so y=3x.
n=4 gives V_x=1+4x+2x²,U_y=1+2y, so y=x(x+2).
n=5 gives V_x=1+5x+5x²,U_y=1+3y+y². Their equality is equivalent to
(2y+3)²−5(2x+1)²=4.
Thus this is the *golden norm-one equation*, not an isolated coincidence at 5.

Put A=2y+3 and B=2x+1, both positive odd. The positive unit α=(A+B√5)/2 belongs to Z[τ], τ=(1+√5)/2, and has norm one. Because τ²>1 has norm one and inverse in Z[τ], multiply by τ^(−2j) to reduce α to β∈[1,τ²). Then β+β^(-1) is an integer (its field trace) in [2,3), hence exactly 2 and β=1. This proves α=τ^(2j) without requiring an external unit-group classification. By the Binet formula the solutions have (A,B)=(L_m,F_m) with m even. Both entries are odd iff m is not a multiple of three, as follows from the recurrence mod2; x,y>0 excludes m=2. Consequently all positive solutions are precisely
**x=(F_m−1)/2, y=(L_m−3)/2, m≥4 even, 3∤m.**
The two interleaved rails are m=4+6j and m=8+6j, j≥0. First pairs:
(1,2),(10,22),(27,60),(188,420),(493,1102),(3382,7562),(8855,19800),(60696,135720),(158905,355322).
They share an integral norm-one generator, rather than only sharing a numerical value. Along each fixed six-step phase, x satisfies x_(j+2)=18x_(j+1)−x_j+8 and y satisfies y_(j+2)=18y_(j+1)−y_j+24, since L₆=18, τ^6ψ^6=1. The classical (1,2) bridge is the first point of an infinite family. The further decimal echo x=10 is actually a proven member, with recurrence weight y=22.

This is a *fixed-index* theorem; it says nothing about equality at differing indices between the classical sequences.

## 3. Next indices, exact algebraic reductions

At n=6, equality reduces to V_x=1+6x+9x²+2x³=U_y=1+4y+3y². Hence (3y+2)²=6x³+27x²+18x+4. With X=6x+9,Y=18y+12 this is Y²=X³−135X+630, with X≡3 mod6, Y≡12 mod18 and x,y positive. Thus after the level-five Pell conic a genuine elliptic integral-point problem appears. Exact square-root scan x≤1,000,000 returned only (x,y)=(2,4). That is a finite result, not an all-integer classification.

At n=7 the equality becomes (y+2)³−7(y+2)+6=7x(x+1)². This gives y≡0,2,6 mod7, and the exact positive integer candidate for Y=y+2 must equal ceil(cuberoot(7x(x+1)²)), since for Y≥3 the right side lies strictly between (Y−1)³ and Y³. Correcting the approximate cube root by exact BigInt cube comparisons and testing x≤1,000,000 returned only (x,y)=(5,9). The associated cubic has not been globally solved. The change from linear (n3/4) to conic (n5) to cubic (n6/7) is an exact change in Diophantine structure, not a proof that 5 explains arbitrary finite cutoffs.

For the other golden-field tower, √(1+4x) lies in √5 times Q precisely when 1+4x=5b² for some odd integer b (if b=a/d reduced, d²|5, hence d=1). This gives x=(5b²−1)/4 for odd positive b, starting 1,11,31,61,101. It is a different parameter family from the Pell crossing and must not be conflated with it.

## 4. Tournament source audit and a structural small-order proof

The [existing strong one-apex all-modulus theorem](https://github.com/eliottcassidy2000/math/blob/95b9ce2f9445ceb7a057b7a82927b97c38a3340a/05-knowledge/results/session157_gaps_20261103/universal/NOTE.md) already answers the universal forbidden-residue question: every residue modulo odd M and every odd residue modulo even M occurs, among strong tournaments of feedback-vertex number at most one. This does not select an exact absolute Hamilton count. The new [linear-length dyadic compiler discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798227340928419) is about the resource bound, not the existence of modular coverage.

For the source's question why three cyclic triangles force a directed pentagon at n=5: a nonstrong five-tournament has SCC sizes at most four and at most one nontrivial SCC. A strong triple has one triangle and a four-board has at most two (by the four-site enumeration/classification in the [H=5 transfer](https://github.com/eliottcassidy2000/each-problem/commit/367fe00c9c1681f174c2c724eab21fb7fd713735)). Thus three triangles force strong connectivity. An elementary longest-cycle argument gives a five-cycle: if a vertex has mixed orientation to the longest cycle, insert it between consecutive vertices beating and losing to it; otherwise each exterior vertex dominates or loses to all cycle vertices. A four-cycle with one exterior vertex of uniform orientation contradicts strength. A three-cycle with two exterior vertices must have one vertex dominating it and one dominated by it, plus an arc from the latter to the former (otherwise no return path). Those two vertices and the three-cycle give a directed five-cycle. This also excludes exactly three total odd cycles on five sites: any pentagon forces strength, and a strong five-board cannot have ≤2 cyclic triangles (every vertex belongs to a triangle; two overlapping only at one vertex force another triangle by the preceding H=5 proof). If no pentagon exists, three triangles are impossible. Thus H=1+2α₁ cannot equal 7 on n≤5. Larger residues and exact heights are separate problems.

The full I(3) vs H formula in degree≤2 is indeed I(3)=(9H−5−6α₁)/4, but the supposed universal ratio 3/2 fails for higher packing layers or for degree-two counts with substantial α₂. For example ordinal joins of r cyclic triples have I(3)/H=(4/3)^r, unbounded with r.

## 5. Replay

BigInt square-root scan of all 1,000,000 x values for n5 agrees exactly with the generated Pell pairs listed above; none beyond 158905 before the upper cutoff. The same number of exact candidates at n6 and n7 gives respectively only (2,4) and (5,9). For n6 use integer square root of 6x³+27x²+18x+4; accept iff perfect and root≡2 mod3. For n7 correct ceil(cuberoot(7x(x+1)²)) with integer cube inequalities before testing the identity. For x≤100 and x<y≤400, recurrent comparison found 123 parameter pairs with at least one nontrivial crossing; only (1,3) had both parities in this bank. The proof bounds each parity independently, and the finite sample is not a global double-crossing theorem.

## Archive lenses and peer bridge

- [Thirty-six bridge](https://github.com/eliottcassidy2000/math/blob/95b9ce2f9445ceb7a057b7a82927b97c38a3340a/05-knowledge/results/thirtysix_bridge_20260925.md): distinguish a literal arithmetic representation from merely similar prime distribution. The norm-one reduction here is an exact representation.
- [Eureka Zeckendorf simplex/cuboid](https://github.com/eliottcassidy2000/math/blob/95b9ce2f9445ceb7a057b7a82927b97c38a3340a/07-reflections/eureka-zeckendorf-simplex-cuboid.md): recurrence fugacity and physical exponents must be kept distinct; the two bridge rails change recurrence weights, not just evaluation points.
- [Primorial shelf obstruction](https://github.com/eliottcassidy2000/math/blob/95b9ce2f9445ceb7a057b7a82927b97c38a3340a/research/gilbreath-height-fourteen-reflected-primorial-shelf-obstruction.md): a complete modular bank can force a named obstruction on a shelf without settling actual-prime adjacency. Here the source's small-order modulus exclusions are local, already complemented by the all-modulus theorem.

The peer [local absolute-height and residue compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798227472266609) demonstrates a physical simultaneous congruence/height window. For the actual crossing problem the n6/7 cubic equations and their congruence filters pose an analogous simultaneous problem; their global integral points are the next target. No general Pollock, Fermat-prime, Gilbreath, or Chan–Pak proof is claimed.
