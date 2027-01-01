# June 21 S1 transfer: the complete adjacent-doublet maximum by signed residue arithmetic

Source: [actual Claude Opus June 21 S1 close-out](https://github.com/eliottcassidy2000/math/commit/80c28f040558743cda22e6ea1c0a6b44677856e2), [frozen THM-564](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-564-doublet-almost-periodic-PR-split.md), and [S8 common-carrier exact law](https://github.com/eliottcassidy2000/each-problem/commit/ff2b3c124fd33b71e9788ef58a8de297efeee34c). This proves the binding consecutive-base adjacent-doublet slice for every integer M>=15 and k=8,...,12, not all arbitrary bounded bases or unrestricted LRC.

Let B={0,...,k-3}, E_M=B union {M,M+1}. p(M) is the ordinary Lebesgue measure of times at which all seven sectors floor(7{et}) for e in E_M occur. Retain slow phase t and carrier u, and use the common-translation two-dimensional indicator. Then exactly
p(M)=Phi+A_r/M+B_r/(M+1), r=M mod D,
where D=lcm(7b:1<=b<=k-3), Phi is the slow/fast independent integral and A_r,B_r are rational. The exact signed g(M)=M(p(M)-Phi) is A_r+B_r-B_r/(M+1). In particular the source's displayed P for the sum of singles is not literally periodic: rescaling the second single by M instead of M+1 leaves the same nonperiodic denominator. The periodic center plus a signed rational tail is exact. No empirical R bound is needed.

## Exact extrema on a residue class

For M>=15, let M0 be the first integer of the residue. The supremum of g is the greater of its value at M0 and its limit A_r+B_r. To maximize p, take Phi and p(M0), as well as p(M0+jD) at the first j with S(M0+jD)>=0 if S(M0)<0 and A_r+B_r>0, where
S(M)=A_r(M+1)(M+D+1)+B_r M(M+D).
Indeed p(M+D)-p(M) has sign -S(M). Dividing S by M(M+D) gives A_r(1+1/M)(1+1/(M+D))+B_r, monotone (or constant); hence there is at most one sign change. If there is a positive-to-negative trend in p's difference, it occurs precisely in the stated case. The first j is found using exact integer binary search after clearing denominators: any positive root satisfies M<=3|A|/|A+B|<=3|A| for integer numerator coefficients A,B with A+B nonzero, since S=(A+B)M(M+D)+A(2M+D+1). Thus this is a genuine finite all-height compiler, without derivative approximations.

## Exact finite census

Recalculated caps by minimizing the simultaneous safe measure ||pt||>=1/14 for p in each (13-k)-subset of 1,...,13. All 2379 banks were evaluated; independent direct wall integration checked 30 values M=15,...,44 for each k (150 exact equalities). All candidate comparisons used integer cross products. In the table, gsup is approached on the indicated residue at infinity, not asserted attained.

|k|D|Phi|gsup|r|global maximum p(M)|M|cap|min gap|
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|8|420|1559/14700|10159/7350|6|85/588|20|2243/5880|199/840|
|9|420|92339/352800|148493/117600|259|9371/32340|21|1979/4004|21493/105105|
|10|2940|7895/19208|88427/57624|1071|1301/2940|21|55/91|6187/38220|
|11|5880|23557/48020|425777/288120|1316|5617/10780|21|66/91|28619/140140|
|12|17640|14085881/24893568|6570413/4609920|3478|14302/24255|21|6/7|6488/24255|

Each gap exceeds 4/25=.16; k10 remains binding. The largest value at k12 is .58965, not the .57415 value quoted for the older subwindow. The exact all-residue finite computation finds it at M=21.

## Replay specification

Use integers in the following prescription. The t-breakpoints are sorted distinct iD/(7b), b=1,...,k-3, i=0,...,7b. For each consecutive u,v on this grid, use midpoint t=(u+v)/(2D). Sort horizontal walls 0,1 and representatives j/7-ct mod1 (c=0,1, j=0,...,6), writing each as a/D-ct. At the horizontal midpoint of successive walls test the union of the fixed base colors and two translated colors. For each accepted strip with lower a/D-ct and upper b/D-dt, add (v-u)(2(b-a)-(d-c)(u+v)) to Phi's numerator over 2D^2. Deposit four endpoint marks (d,b,v,+1),(d,b,u,-1),(c,a,v,-1),(c,a,u,+1). Merge identical marks modulo D in the second component. Let R=((r+c)i-a) mod D; each mark (c,a,i,s) adds s R(R-D) to the numerator of A_r or B_r with denominator 2D^2, according to c. This follows by integrating the continuous periodic primitive Q(x)=({x}^2-{x})/2 of {x}-1/2; the indicator along u={Mt} is strip width plus the difference of the fractional parts at its two walls.

Numbers of accepted strips by k are 72,228,558,955,1470; surviving signed marks 136,201,244,252,252; finite p candidates 420,420,2942,5881,17640. Direct integration uses sorted literal sector-wall times i/(7s) or safe-arc boundaries i/(14s), midpoints and integer mask tests. All bounds are exact, not floating-point estimates.

Three freshly drawn archive lenses: [S60 complement overlap accounting](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L65254-L65264) warns that effective signs must be kept; [one-tightener orbit-max](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L28788-L28798) distinguishes individual from joint far-runner effects; [adaptive split](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L20534-L20544) separates a bounded finite window from the asymptotic phase threshold. Peer Hardy's no-9 full residue clock similarly sums signed Fourier factors on a complete period; the common-carrier law needs the named residue instead of only the global mean.
