# Transfer 1773 — Exact safe measure of every primitive additive-return triple

Source: https://github.com/eliottcassidy2000/math/commit/3aa49aaad6cbbe85077835c3b1b0520b7ba04d75 (S552, adjacent family and additive-return next obstruction).

Let a,b positive distinct coprime, a<b, and M the safe measure of (a,b,a+b) at threshold 1/4. Write P(j)=48 B2({j/4}), taking values (8,-1,-4,-1) on residues 0..3. Then

M = 1/16 + [X b + Y a]/[48 a b (a+b)],
X=P(b-a)-P(b-2a), Y=P(b-a)-P(2b-a).

**Proof.** On the torus put x={at},y={bt}. All three safe conditions constrain (x,y) to two reflected triangles. The lower triangle is x=1/4+u,y=1/4+v with u,v>=0,u+v<=1/4; the upper is its reflection. The primitive curve bx-ay=k is a complete one-dimensional subtorus: coprimality gives that each fiber point has a unique t mod 1 (Bezout), and the flow has velocity (a,b). For the lower triangle its k-range is L=(b-2a)/4 to R=(2b-a)/4, with turning point C=(b-a)/4; chord duration f(k)=(k-L)/(a(a+b)) for L<=k<=C, and (R-k)/(b(a+b)) for C<=k<=R. Else zero. Hence M=2 sum_{k integer} f(k). This finite sum of arithmetic progressions already proves the formula directly; equivalently use the exact trapezoid identity sum f(k)-integral f = -1/2 sum_{breaks x} slope_jump(x) B2({x}). To see the identity, the periodic B2/2 has distributional second derivative 1-sum integer delta; integrate twice by parts against compactly supported piecewise affine f. The jumps are 1/[a(a+b)], -1/(ab), 1/[b(a+b)], and 2 integral f=1/16. This gives the displayed expression.

Residue table [a mod4,b mod4,X,Y]:
[[0,1,0,3],[0,3,0,3],[1,0,3,0],[1,1,9,9],[1,2,-9,0],[1,3,-3,-3],[2,1,0,-9],[2,3,0,-9],[3,0,3,0],[3,1,-3,-3],[3,2,-9,0],[3,3,9,9]].

**Sharp classification.** If both are odd and same residue, M>1/16; if opposite residues, M=1/16-1/(16ab)>=1/24. If the even speed is 0 mod4, M>1/16. If the even speed e is 2 mod4 and the odd speed o, M=1/16-3/[16 o(o+e)]. This vanishes only at (o,e)=(1,2), the ordinary AP. The next smallest possible product o(o+e) is 7, uniquely (1,6); all o>=3 give at least 15 and o=1,e>=6 produces 7 or larger. Hence every distinct primitive sum triple other than (1,2,3) has M>=1/28 with equality uniquely (1,6,7). All nonprimitive triples reduce by gcd via the measure-preserving integer dilation. This closes the additive-return branch of the S552 gap, not all triples.

Replay: 1220 coprime (a,b), 1<=a<=40,a<b<=70, exact rational grid versus the displayed formula, no mismatch. Smallest positive examples [[0.03571428571428571,1,6],[0.041666666666666664,1,3],[0.045454545454545456,1,10],[0.05,1,14],[0.05,2,3],[0.05263157894736842,1,18],[0.05357142857142857,1,7],[0.05434782608695652,1,22]]. Code recipe: enumerate all endpoints (4j+1)/(4v),(4j+3)/(4v), v in {a,b,a+b}, with D=4*lcm(v); on consecutive endpoint midpoint t evaluate integer residues and sum widths. Compare by cross multiplication.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/1c4850e0d6c1185a6e650a4bff78d57cfc7cf8ad — opus-2026-11-10-S91: close-out - index row (THM-5128, THM-5129, HYP-9660, HYP-9661; audit PASS WITH CORRECTIONS, MISTAKE-761), session letter
- https://github.com/eliottcassidy2000/math/commit/9343752ff57ed01394c9623b4ce2afa2fd002e20 — mac-mini-2026-06-21-S9: Weyl error = LRC cycle space (support-size seam); OCF reverse-cancellation refuted (K(-n)=conj K(n)); additive-energy multi->single + support-3 ladder levers; HYP-2719 + reflection
- https://github.com/eliottcassidy2000/math/commit/a204b5da02f9918beb40424a559392ccd2b9c43b — opus-2026-07-08-S151: the Fourier pair-resonance kernel EXACT -- c_pair = sum|hhat(n)|^4 = theta^3(2/3-theta) = 11/7203 (Bernoulli B4; = k=2 tent variance), the R2-linear leading term Var_resonance=(R2/2)c_pair (= THM-641 pair mass closed value); screening s(k) quantified (s(11)=0.08, Var non-monotone peaks k~9), tight c needs the triple/quad masses (kps-S81 target); HYP-5407
Connection: the exact clipping and modular phase ledger in https://github.com/eliottcassidy2000/each-problem/commit/28b5d7f0d4f98dc81791b56da28ff2488931eef2 (Ramanujan) describes arbitrary supplied speeds; here the sum relation compresses the entire lattice to a single triangular chord profile.
