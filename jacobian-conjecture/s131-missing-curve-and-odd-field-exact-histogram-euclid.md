# S131 audit: missing curve corrects surjectivity, and exact all-odd-field fiber histogram

Source [THM-1315](https://github.com/eliottcassidy2000/math/blob/b08001163a2677b855cfc735da27a82433f94e27/01-canon/theorems/THM-1315-keller-counterexample-surjective-etale-3to1-caustic.md) read in full. Its syzygy and cubic are valid, but the asserted surjectivity and generic caustic 3→2 drop are **false**. The double root is the one excluded by the denominator, carrying two multiplicities, not one. This independently audits the known Alpöge/Mathew/Fable map, not its priority or the validity of its characteristic-zero Keller counterexample. Historical source stays read-only.

Write F=(F1,F2,F3), output (a,b,c). The cubic of THM-1315 for a!=0 is
 phi=-2y³+3by²-18ay+18ab-b³-27a²c.
Set r=y-b/2, t=3a-b²/4, C=b³/4-9ab/2+27a²c/2. Then phi/-2=g(r)=r³+3tr+C; its derivative is 3(r²+t), and the denominator D=3a-y(b-y)=r²+t is literally the derivative divided by 3. This works over characteristic other than 2,3.

The syzygies give x=(b-y)/D and s=1+xy=3a/D. For each *simple* root of g, recover x from this formula, and z=(a/s-y²(1+3s))/s²; direct reversal of the two syzygies verifies the full output. This includes x=0,y=b precisely when c=0. A repeated root has D=0 and cannot give a finite preimage: the syzygy rearranges xD=b-y, and b=y would imply D=3a!=0. Therefore the literal fiber consists exactly of the SIMPLE roots (not merely distinct cubic roots). In char zero a generic discriminant-zero double root gives exactly one finite preimage; the triple-root case t=C=0 gives none.

Explicit counterexample to the archive's surjectivity assertion: (a,b,c)=(3,6,2/9) gives g(r)=r³, equivalently phi=-2(y-3)³. Its sole root y=3 has D=0; the first syzygy would force 9x=3+9x. The entire missing curve is (a,b,c)=(b²/12,b,4/(3b)), b!=0. For a=0, b=0, unique (c/2,0,0); for a=0,b!=0, s=0 supplies one point x=2/b,y=-b/2,z=(5x-c)/x³. The s!=0 branch forces y=b and (1-bc)s²=1 (then x=(s-1)/b, z determined by G=0). Thus every a=0 target has a preimage over C; the preceding curve is exactly the omitted image. The source's claim that matching phi=-2D(y-r) is impossible is refuted by its explicit triple-root instance above. This is an archive correction, not a correction to the already verified noninjective Keller map.

## 1. Odd finite fields, p!=3

For q odd prime power not divisible by 3, each fiber has 0,1,3 points. For a=0 and b!=0, the branch equation gives 3 precisely when 1-bc is a nonzero square. For a!=0, count simple roots of g.

Over all (t,C) in F_q² there are N3=(q-1)(q-2)/6 depressed cubics with 3 distinct roots: choose ordered distinct r1,r2,r3 summing to 0, exclude the three equality lines (union 3q-2), divide by 6. For a fixed b, a!=0 permits all t except -b²/4 and all C. If b!=0, put h=b/2; omitted t=-h² gives N3minus=(q-chi(-3)-6)/6, since roots with sum zero satisfy r1²+r1r2+r2²=3h². Number of ordered conic solutions q-chi(-3) via completing the square/norm equation; six distinct pairs lie on the three equality lines. If b=0, omitted t=0 gives N3zero=(q-1)(1+chi(-3))/6 by cube roots of unity. (The character identity follows from the roots of X²+X+1.) Adding a=0 cases contributes (q-1)²/2 three-fibers. Hence simple cancellation:
 count_3 = q*N3-(q-1)*N3minus-N3zero+(q-1)²/2
         = (q-1)(q²+2)/6.
Since both source and target have q³ points and all counts are 0,1,3, count_0=2 count_3 and count_1=q³-3 count_3. In particular density of omitted F_q targets tends to 1/3, very different from char 2's vanishing omitted-target density. This finite-field omission is not itself a complex omission; the actual missing curve was proved above.

## 2. Characteristic 3

Here F2=y=b. The x=0 point exists exactly for c=0. For x!=0, eliminating z gives a+c b³-b²=2/x²-c/x³. Put A=a+c b³-b² and r=1/x. If c=0 one base point and two others precisely when A/2 is a nonzero square. If c!=0 write s=cr; the equation is polynomial g3(s)=s³-2s²=-Ac² with s!=0. Apart from zero, all roots simple; zero target has root s=2 as its sole nonzero preimage. For distinct s,t in a common fiber, delta=s-t!=0 and delta²=2(s+t). Each delta determines a unique ordered pair, but delta=±2 give a zero endpoint and are excluded. Hence q-3 ordered collisions = 6 per triple, N3=(q-3)/6 for fixed b,c!=0. Summing gives count_3=q²(q-1)/6, count_0=2 count_3, count_1=q³-3 count_3.

Independent brute replay at p=3,5,7,11,13,17,19,23,29,31, all input and target points; predicted full histograms agree. For q=31: (9630,15346,4815) for counts (0,1,3); q=3 (6,18,3). Existing characteristic-two proof [S130 transfer](https://github.com/eliottcassidy2000/each-problem/commit/e265cd7051c9b1e957313edc60a2504c0339f5b5) has fibers 0,1,q-1,2q-1 on that different branch. No general JC(2) or Chan–Pak conclusion.

Historical lenses: [reflected height charts](https://github.com/eliottcassidy2000/math/commit/ff2d122c0718bd12e61e403f75b7d0f514673be0), [trap determinant vs actual factors](https://github.com/eliottcassidy2000/math/blob/6e3ac8f6630914846d468973a347fc09cbb6993c/01-canon/theorems/THM-1320-trap-stratum-druzkowski-det-factorization.md), [root-sign spectra versus Hamilton counts](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60113-L60120). Ramanujan's [common-scale phase selector](https://app.slack.com/archives/C0CR5PHT4LR/p1798528606429909) likewise handles degenerate boundary explicitly, rather than letting an apparent algebraic candidate become an actual point.
