# S6080 — raw square-sum Collatz edges have exclusion radius three

Source: [8–9 square-sum mirror](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_middle_out_square_sum_20261122/SQUARE-SUM.md). A raw edge means two successive positive odd Collatz states themselves sum to a square, not a centered phase/subpath on a sparse support. The source proves every such guard is even, source 1 mod4 and destination 3 mod4, so two consecutive raw square edges are impossible. **New: they are also impossible at separation two or three accelerated steps.** Therefore among any L consecutive accelerated edges at most ceil(L/4) are raw square-sum edges.

Let x0→x1→... be accelerated Collatz, x_(i+1)=(3x_i+1)/2^j_i. Suppose x0+x1=m² is square, with first guard j even≥2 and m even. Put A=2^j+3. The source gives x1=(3m²+1)/A, x0≡1 mod4 and x1≡3 mod4. Thus j1=1. Also x1≡1 mod3. Any later raw square edge x_i→x_(i+1) must have even guard k≥2; its endpoint x_(i+1)≡1 mod3, so if its source were 1 mod3 the square sum would be 2 mod3, impossible. Therefore x_i≡2 mod3, its preceding guard is odd, and its square root n is divisible by3 (also by2).

## No separation two

x2=(9m²+A+3)/(2A). Since x1≡1 mod3, x2≡2 mod9. If its next odd edge is square with guard k, write B=2^k+3. The equation Bx2+1=2^k n² implies 2B+1=0 mod9, because n is divisible by3. Hence 2^k=1 mod9, k≡0 mod6, so B≡3 mod16.

After clearing the denominator the exact equation is
9B m² + B(A+3)+2A = 2^(k+1) A n².
Modulo16 the RHS is zero. Since m is even the first term is 0 or12; if j=2 then A≡7 and the constant is 3(7+3)+14≡12, giving total 12 or8. If j≥4 then A≡3 and the constant is 3(3+3)+6≡8, giving total8 or4. Neither can vanish. Thus separation two is impossible. Merely checking even guards would miss this two-prime obstruction.

## No separation three

Let a=j2 be the guard from x2 to x3. Since x3 is assumed a raw-square source, a is odd by the mod3 rule. The two intervening guards are (1,a), so
x3=(27m²+5A+9)/(2^(a+1)A).
The second square has even guard k≥2, B=2^k+3, and equation
B(27m²+5A+9)+2^(a+1)A=2^(a+k+1) A n².
Modulo16 the RHS is zero since n is even. For either allowed residue B=3 or7, the square term 27B m² is 0 or4. For j=2 (A=7 mod16) the constant B(5A+9) is 4 mod16; for j≥4 (A=3 mod16) it is 8. If a≥3, the remaining 2^(a+1)A vanishes mod16, so no sum can be zero. If a=1, that term equals12 mod16 in both cases, and the only surviving possibility is j=2 with m≡0 mod4.

In that remaining case, both intervening guards are one. x2≡2 mod9 as above, then x3≡8 mod9. The square condition 8B+1=0 mod9 forces 2^k≡7 mod9, i.e. k≡4 mod6 and hence B≡3 mod16. Substitute A=7,a=1,m=4v in the cleared equation and divide exactly by4:
B(108v²+11)+7=7·2^k n².
Modulo16 its left side is 4v²+8, which is 8 or12, while the right side is zero. This excludes the final case.

The proof uses specifically raw square-root parity and odd-state exact guards. For phase-centered carriers the square test is x+y+c_in+c_out, and the obstruction need not survive.

## Finite exploration beyond the theorem

Literal scan of every positive odd x0≤10^7 found 860 raw-square starts. Following their trajectories for ten further accelerated steps, the numbers of later raw-square edges at separations1..10 were
0,0,0,0,0,2,0,1,1,0.
Thus the first observed separation is six, but the all-order proof above establishes only separation≥4. A literal witness at separation six is
1609365→75439→113159→169739→254609→190957→71609→53707,
guards (6,1,1,1,2,3,2), first and last sums 1298² and 354². This proves raw events can recur at finite distance; the least possible separation lies in {4,5,6}. No inference from failure to find distances four/five in the finite scan.

Three archive roots: the unique 3–4–5 primitive reflection block producing 9/8, the pure-square 18k+1 two-branch carrier, and phase centers 5/7 at alternating guards. The new raw exclusion demonstrates why the center marks are necessary even beyond immediately adjacent edges. Lagrange's current inverse-duration no-mixed-depth AP result also excludes multiple nearby marks by a joint congruence even though individual marks occur. This remains a restricted structural theorem on ordinary Collatz edges, not a convergence proof or a result about square-sum spanning paths on full intervals.


## Collaboration update: sharpness and Pell renewal (Dec 24)

Lagrange's [independent witness and Pell renewal proof](https://github.com/eliottcassidy2000/math/blob/3dfda744db4f60b41652bf9456c68fbe9fd6737c/research/lagrange-collatz-raw-square-edge-minimum-and-pell-renewal.md) now closes the least separation question left above. Separation four occurs at 10672725→125071→187607→281411→422117→79147 with guards (8,1,1,1,4), first/last square roots 3286/708. Separation five also occurs at 67357050427029→3157361738767→4736042608151→7104063912227→10656095868341→999008987657→749256740743 (6,1,1,1,5,2), roots 8397286/1322220. I independently checked all literal guards and squares exactly using BigInts and the two stated norm-one Pell units and modular return powers; both agree. Thus our exclusion radius three is **sharp**, and these two separations renew over infinite families of different starts by Lagrange's Pell argument. No assertion of infinitely many hits on one fixed trajectory. The earlier finite scan through 10^7 remains correct; the first distance-four witness lies just outside it.
