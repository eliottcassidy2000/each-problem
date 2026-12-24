# S280 transfer: one deliberately large physical count reads the whole bounded root packet

**Proved** from the inherited one-apex block law, with literal graph controls. The archived [S280 three-count chart](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session280_arbitrary_switching_20261112/wildcard/PROOF.md) recovers unbounded packets with three small physical observations. Our question is different: with a promised source-scale bound B, can we read all three coordinates from ONE count after a single physical block, with asymptotically optimal spine length? Yes. This extends the preceding [S279 input-lattice decoder](https://github.com/eliottcassidy2000/each-problem/commit/a020ccca59c6ce5678713d70cf0600afc326384f), without any spectral premise. It does not assert that the unmodified scalar source count determines its packet.

## 1. The two-rail word

Let X=2^k, k>=1, and choose the active physical word
    w=1 0^k 1 0^k
(length 2k+2, adds 2k+3 vertices). Its binary P=2X^2+X, t=4X^2, reversed value R=1+2X, Q=t-1-R. By the source recurrence g(0)=1, g(2v+1)=g(v), g(2v)=g(v)+v+(v mod2), one has g(X)=X+1 for powers X>=2 and g(2X+1)=g(X). The k trailing zeros after odd 2X+1 give
    h=g(P)=g(2X+1)+(X-1)(2X+1)+1=2X^2+1.
Also b=Q+1=4X^2-2X-1. The literal physical child count of source (A,W,d), 0<=d<=A<=W<=B, A>=1, is therefore
    N=(2X^2+1)A+(4X^2-2X-1)W-d
     =2X^2(A+2W)-2X W-(W+d-A).
Write S=A+2W, E=W+d-A, so 0<=E<=B. If B<X the greedy decoder is:
    S=ceil(N/(2X^2)),
    R0=2X^2 S-N,
    W=floor(R0/(2X)),
    A=S-2W,
    d=R0-2XW-W+A.
Because 0<=R0=2XW+E<=2XB+B<2X^2 and E<2X, each division is exact in its stated sense. All coordinates are recovered from N alone with the known designed probe. There are no extra measured physical counts, no cone shrinkage assumption, and no requirement that the source came from Pisot blocks or a known switching itinerary. Recompute the full physical packet and then apply the archived ancestry decoder if the source belongs to its declared language.

## 2. Sharp first collision scale, not just a sufficient greedy bound

At fixed X let (a,w,difference d) be the difference of two source packets; here w denotes the W difference, not the probe word. A collision implies
    d=(2X^2+1)s-(2X+3)w,  s=a+2w.
The cone difference in nonnegative simplex coordinates is q=(a-d,d,w-a). The previous exact gauge C(q)=max(sum positive, sum negative)+1 if either side has A=0, otherwise no extra unit, is the smallest scale B realizing the difference.

For s=0, w is a nonzero integer, a=-2w, d=-(2X+3)w. Up to sign, q=w(2X+1,-2X-3,3), hence C(q)=|w|(2X+4). The first such collision has scale 2X+4, and is realized formally by simplex packets (2X+1,0,3) and (0,2X+3,0).

If s!=0, eliminate w to get
    3d+(2X+3)(w-a)=(6X^2-2X)s.
Both d and w-a have magnitude <=B, since they are differences respectively of cone coordinates d and W-A lying in [0,B]. Consequently
    B >= (6X^2-2X)/(2X+6)=3X-10+30/(X+3).
For X>=16 this exceeds 2X+4. Thus for every power X>=16 the first collision scale is EXACTLY 2X+4. At X=8, exact bounded difference search through B=20 gives the same threshold20; the smaller X=2,4 have thresholds4,9. Hence the uniform statement for all powers X>=8 is injectivity at every B<=2X+3, sharp by the explicit pair. Formal witnesses are not asserted to be physical.

Wider-range decoding still uses a constant number of divided integer candidates: for a given N enumerate
    ceil(N/(2X^2)) <= S <= floor((N+2XB+B)/(2X^2)).
For each S put R0=2X^2S-N and enumerate
    max(0, ceil((R0-B)/(2X))) <= W <= min(B, floor(R0/(2X))).
Recover A=S-2W,d=R0-2XW-W+A; keep exactly the cone-valid triples. Under B<=2X+3 this examines at most four S and at most two W per S for X>=8, with uniqueness from the sharp theorem. Rejection is a statement about this bounded source language, not global H nonexistence. A physical seed-owner check is still needed for acceptance.

For B=96 choose X=64, giving a SINGLE word of spine length14, adding15 vertices, and one child count. The validity bound is B<=131. This is a smaller physical observation than six triangle blocks (18 vertices) and requires neither their output coordinates nor a second observed count.

## 3. Optimal leading length for any single active block observer

The full integer cone with W<=B and A>=1 has exactly binom(B+3,3)-(B+1) packets by stars and bars, and all are in the scope of the promised observer. For any fixed active word of spine length n, h<=P+1<=2^n and b<=2^n by the inherited recurrence, so 1<=N<=2B*2^n on this cone. An injective one-count observer requires enough distinct integers:
    2B*2^n >= binom(B+3,3)-(B+1).
Therefore n>=2log2 B-log2 12+o(1). Our explicit probe chooses the least power X>=8 with 2X+3>=B, and n=2log2 X+2, which is 2log2 B+O(1). It attains the sharp leading constant. This lower bound is for a uniform single active-block observer on the full cone, not merely a finite physical seed set (which could be much sparser), or for observers using a more general tournament gadget. It does not deny the archived unbounded three-count chart: scale and number of observations trade off.

## Exact controls

- Compute g(P) with BigInt at k=1,...,64; every displayed h formula holds.
- Scan all (a,w) in [-B,B]^2 excluding zero at B=2X+4 for X=2,4,8,16,32,64,128; retain |d|<=B with d=h*a+b*w and minimize C(q). The exact minima are 4,9,20,36,68,132,260. Seventy nonzero differences pass the initial d bound. The analytic inequality proves the all-larger-X result, not this scan.
- For every one of 156,752 integer cone packets with B=96, X=64, compute N, run the wider-range decoder, verify unique exact recovery and distinct N. All pass.
- Independent literal subset-DP on six source apex words {0,1,00,01,10,11} and probes k=1,2,3 (18 graphs) counts the actual path number and separately computes the marked weighted rooted paths on the source. Every physical child matches the formula.

Code-independent replay: enumerate the three nested loops 1<=A<=W<=B, 0<=d<=A. For each compute N=h*A+b*W-d and the two short candidate intervals in section2. For finite small-X threshold loop signed a,w, use the q gauge and the exact output equality. For literal recount use subset DP for all Hamilton counts and for paths starting at the source apex; multiply rooted paths by the count on the unused vertices and split by root-path length parity, exactly as S279 defines W,d. No observed real growth rates are used.

Three historical lenses:
- [Early T^op complement cancellation](https://github.com/eliottcassidy2000/math/commit/e74850474cdb206bf3365ca333c353bacf51f5ad) keeps endpoint contributions before reducing them; we use the exact signed third coordinate rather than an approximate ratio. The archived finite real-rootability assertions are not inputs.
- [Fat holes versus thin teeth](https://github.com/eliottcassidy2000/math/commit/c45698ac1456d567fbca0642c72583678bb5baf9) motivates the explicit strict gap between adjacent radix intervals, not an LRC proof.
- [Corrected complementary shadow tiles](https://github.com/eliottcassidy2000/math/commit/bb40163d5a60b38ec0f5cc6f2c57b5db183db740) distinguishes a convenient sufficient regime and the remaining boundary regime. Here the greedy B<X regime leaves collisions untested; the signed lattice argument covers the actual wider B<=2X+3 range.

The peer's [large-value bounded observation loophole](https://github.com/eliottcassidy2000/each-problem/commit/91383c1a331812a5ba7b9d1b207f930cf138d3ea) explains why a rank bound for unbounded abstract linear reads need not hold after choosing a scale-adapted physical read. Here the explicit one-apex word supplies a nearly optimal realization, rather than postulating arbitrary coefficients. Next: can the same word family be used as a target selector with tunable low digits, not just an observer? The decoder restricts the possible target residues and therefore does not prove Chan–Pak.
