# Joint local density for equal-norm loops

This extends Heraclitus's marked norm-factor chart (Slack 1798818321.900779), rather than an independent-primality model. For odd A, the chart is
N=UV, U=A²+2B², V=g²+2h²,
(a,b,p,q)=(2Bh+Ag,2Bh−Ag,Ah−Bg,Ah+Bg).
We count residues modulo an odd prime ℓ with (A,B)≠(0,0), p,q units, optionally a,b units. Write χ for the quadratic character, κ=χ(−2), η=χ(2). Denote these two counts at target N≡n by C(n), C4(n).

## Exact formulas
For n≠0,
C(n)=(ℓ−1)[(ℓ−κ)²−2(ℓ−1−κ)(1+χ(n))].
Set X=(ℓ−1)(ℓ−κ), D=(ℓ−1)(3+η). Then
C4(n)=X(ℓ−κ)−(2X−D)(2+χ(n)+χ(2n)).
For n=0 both counts equal (ℓ−1)²(1+κ)(2ℓ−κ−1). This is 4(ℓ−1)³ in the split case, zero in the inert case. No restrictions on A,B beyond primitive pair at ℓ; odd-A parity belongs to the separate modulus-2 chart.

Proof: for n≠0 exactly X coefficient pairs have U≠0; every such pair gives ℓ−κ points of the conic V=n/U. There are 2(ℓ−1) coefficient pairs with AB=0. The two excluded owner lines p=0,q=0 coincide for those pairs; otherwise they are distinct. On either excluded line the norm equals a square, so it cuts the nonzero conic in 1+χ(n) points. This holds even if A=0 or B=0 because the transformation (g,h)↦(a,p) is invertible (determinant U). Thus the total subtraction is [2X−2(ℓ−1)](1+χ(n)), giving C.

For a,b unit as well, the four excluded lines have two coincidences exactly when AB=0 or A²=2B², with U≠0; all other cases have four distinct lines. The degenerate coefficient count is D. Cross coincidences A²=2B² require η=1, so the two merged line counts have the same twist. Each owner zero line costs 1+χ(n), each root zero line 1+χ(2n). In the degenerate case precisely one of each count is retained (cross-merging does not change this equality). Distinct lines only meet at origin, excluded at n≠0. This gives C4.

For n=0 and U≠0, nonzero V-zero solutions number (ℓ−1)(1+κ); on these p,q,a,b are all units by invertibility and a²+2p²=0. For U=0, possible only in the split case, there are (ℓ−1)(1+κ) coefficient pairs, all with AB≠0. The lines p=0 and q=0 are distinct, and a,b vanish on the corresponding lines. Thus (ℓ−1)² pairs g,h survive. Combining gives the stated formula.

## Uniform prime-power lifts and global restriction
On any admitted residue tuple at n=0, U and V cannot vanish simultaneously: if U=V=0 then pq=A²h²−B²g²=−B²V=0 mod ℓ. For n≠0 neither vanishes. Therefore the gradient of UV in four variables is nonzero in every admitted residue: one norm nonzero multiplies the gradient of the other, which cannot vanish if its pair is nonzero. The only possible exception g=h=0 is excluded by p,q units. Every such solution lifts exactly ℓ³ ways at each additional power, for **any fixed target lift** n mod ℓ^k, by solving one nonzero partial derivative for its next digit. Consequently the exact counts modulo ℓ^k are ℓ^{3(k−1)} C(n mod ℓ), and similarly C4. There is no missing singular fiber among these unit solutions.

Over the integers with gcd(A,B)=1 and distinct prime p,q, no odd inert prime ℓ (χ_ℓ(−2)=−1) divides N: the norm congruence forces either A,B both divisible by ℓ, impossible, or g,h both divisible by ℓ, making both p and q divisible by ℓ, impossible. Every odd prime factor of such a target is split in Q(√−2), i.e. ≡1 or3 mod8. This is a necessary condition for the nontrivial equal-loop chart, not for a single Euler prime representation and not sufficient for multiple owners. It also excludes any common odd factor of U,V except possibly p or q. The exact Hensel counts retain the joint register, not merely a square/nonsquare heuristic.

## Exhaustive finite replay
Enumerated all A,B,g,h modulo ℓ, A,B not simultaneously zero, for ℓ=3,5,7,11,13,17,19,23,29,31; checked formulas at every target residue. Below each cell is [C,C4].
- ℓ=3: zero [32,32], square [0,0], nonsquare [8,0]
- ℓ=5: zero [0,0], square [64,64], nonsquare [144,64]
- ℓ=7: zero [0,0], square [216,96], nonsquare [384,384]
- ℓ=11: zero [4000,4000], square [640,640], nonsquare [1000,640]
- ℓ=13: zero [0,0], square [1728,1728], nonsquare [2352,1728]
- ℓ=17: zero [16384,16384], square [3136,2304], nonsquare [4096,4096]
- ℓ=19: zero [23328,23328], square [4608,4608], nonsquare [5832,4608]
- ℓ=23: zero [0,0], square [10648,8800], nonsquare [12672,12672]
- ℓ=29: zero [0,0], square [21952,21952], nonsquare [25200,21952]
- ℓ=31: zero [0,0], square [27000,23520], nonsquare [30720,30720]

Archive connections: [shared-witness rung lock](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L5897-L5906), [marked CRT masks](https://github.com/eliottcassidy2000/math/commit/2304e93ba5c855c90909514783450a1ae24f28d0), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). No prime-exit theorem asserted.
