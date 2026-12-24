# General local halving-depth bound for rational square APs (S242)

Source [THM-5106](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5106-gap-five-minimal-denominator-and-exact-elliptic-halving-depth.md): squarefree positive gap N forces common denominator divisible by4 (odd N) or2 (even N), AP's direct elliptic point Q=-2P, and gap5 denominator12 point is not in 4E. New all-squarefree-gap quantitative 2-adic bound, and exact depth1 whenever denominator touches the minimum 2-adic rung.

Let E_N:y²=x³-N²x, N>0 squarefree. For a finite point with negative v2(x), write v2(x)=-2s. This valuation is even because x³ dominates N²x and v2(y²)=3v2(x). If x is integral at 2, put no negative depth. Every double of a finite point not of order2 has negative x valuation, with s>=2 for odd N and s>=1 for even N. Once negative, each doubling raises s EXACTLY by one. Consequently if Q belongs to 2^j E_N(Q), j>=1, and v2(x(Q))=-2s, then
**j <= s-[N odd]**.
This does not require rank, an external descent algorithm, or sufficiency of local squares.

Proof uses exact duplication x(2P)=(x²+N²)²/[4x(x²-N²)]. Points x=0,±N double to infinity and are excluded. Let b=v2(x).
- If b<0: v2(x²±N²)=2b, so v2 x(2P)=b-2. Exact one-depth gain.
- N odd and b>0: both x²±N² units; v2 y²=b, so b even >=2, and v2 x(2P)=-2-b<=-4.
- N odd and b=0: x²+N²=2 mod8, valuation1; w=v2(x²-N²)>=3 and v2 y²=w even, hence w>=4. Duplication valuation=-w<=-4.
- N even (v2N=1), b=0: both x²±N² units, duplication valuation=-2.
- N even, b>=2: both x²±N² have valuation2, v2 y²=b+2 so b even. Duplication valuation=-b<=-2.
- N even, b=1: write x=2u,N=2a with u,a odd at 2. Then v2(x²+N²)=3 and v2(x²-N²)=2+w, w=v2(u²-a²)>=3. v2 y²=3+w forces w odd. Duplication valuation=1-w<=-2.
This exhausts cases, and iterating the negative valuation identity proves the upper bound.

## AP denominator pays for each further halving

Take a positive rational square AP of gap N with least common denominator d of roots (p,q,r numerators, gcd(p,q,r,d)=1). THM-5106's congruences force d even; if q were even so would p,r be by the gap equation modulo4, contradicting common primitivity. Thus q odd and Q=(q²/d²,pqr/d³) has s=v2(d). Since the direct AP point Q=-2P by the inherited identity, it has halving depth at least1, at most v2(d)-[N odd]. In particular for EVERY squarefree odd N, v2(d)=2 makes Q a double but not a quadruple; for EVERY even N, v2(d)=1 likewise. Gap5 denominator12 is one instance, now excluding all possible rational halves without listing the four 2-torsion translates. Gap6 from the 3-4-5 triangle has roots 1/2,5/2,7/2 and likewise exact depth1. Conversely larger 2-adic denominator only permits, not guarantees, further global halving. Repeated actual doubling of a minimal-rung point increases denominator depth by exactly one per level, so the inequality is sharp across families (global depth increases by at least one and at most one).

Verification: primitive Euclidean triples u<=80, coprime opposite parity v<u, reduce area to N times square. Compute rational x(P)=N(a+c)/b, verify direct mapped doubled x=c²/(4 square-scale²), then four exact duplication valuation steps. 5,256 direct steps; 644 even-N and 331 odd-N initial doubles attained the minimum local rung. These finite checks supplement the elementary uniform proof.

Historical roots: S242 gap-five halving, S226 exact dyadic graft register, S185 prime-power lift. The local denominator is a literal growth register analogous to Hadamard's marked 2-adic inverse rather than a formal graph analogy; the Pythagorean triple preserves the area squareclass here, unlike the Berggren parent. No congruent-number classification or Chan–Pak claim.
