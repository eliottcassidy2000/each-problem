# The doubled-residue survival law is periodic-affine, not monotone
Transfer 2400. Historical mac-mini June 21 S18 https://github.com/eliottcassidy2000/math/commit/4a2608bb6d505098e9726cc39945dbe448c86837. HYP-2753 separates six resonance widths and proposed monotonicity in the second clock on the doubled residue. The minimal-leg bank admits an exact all-height answer; monotonicity itself fails infinitely often.

Let B={0,1,2,3,4,5,6}, E=B union {f}, f>=7. For each a=0,...,7 define W_a(E) as full-cover mass in the clipped cell [(2a-1)/14,(2a+1)/14]. Every endpoint of the base sector chart and every resonance cell endpoint lies on the 420-grid. Take D=420. On a base interval [l/D,r/D], if all seven sectors are present, contribution is (r-l)/D; if precisely one sector j is missing, full cover means {fx} lies in [j/7,(j+1)/7); if two or more are missing, contribution is zero. Define the integer centered primitive
G_j(t)=7 clamp(t-jD/7,0,D/7)-t, 0<=t<=D.
For the single-hole case the integral is ((r-l)f+G_j(fr mod D)-G_j(fl mod D))/(7Df). Consequently
W_a(E)=(P_a f+ Z_a(f mod 420))/(2940f),
where P_a adds seven times the full intervals' lengths in grid units, plus the single-hole lengths; Z_a adds the corresponding signed primitive endpoint differences. This gives exact widths for ALL f, not a nearest-resonance approximation. The plateau numerators are (0,94,92,94,92,88,118,0); the total plateau is 289/1470. At f=7, exact widths equal the archive's reported six interior values 13/294,13/294,89/1470,17/294,13/294,8/105, total 481/1470.

## All-height sharp maxima and infinite counterexamples to monotonicity
For each fixed f residue mod 420 the numerator correction Z=sum_a Z_a is fixed. If Z>0 the sequence decreases strictly to the plateau along that progression; if Z<0 it increases to the plateau; if Z=0 constant. Thus every residue class mod7 has supremum found by the first 60 representatives f>=7, or the plateau itself. The following unique maxima all exceed the plateau:
| f mod7 | f attaining maximum | exact probability |
|--:|--:|--:|
|0|7|481/1470|
|1|8|5/24|
|2|79|1101/5530|
|3|17|1483/7140|
|4|39|79/390|
|5|26|281/1365|
|6|41|1811/8610|

The direct replay exhausts f=7..426, 420 profiles, 660,618 literal cells; exact equality in every width. The uniqueness of each maximum follows by checking all 60 first representatives in its residue (strict max), and positive-correction monotonicity along each 420 progression. By contrast, increasing the doubled identity clock in steps of 7 does not decrease the mass. Z(42)=-462, Z(49)=2310, so for EVERY j>=0,
p0(B union {42+420j}) < 289/1470 < p0(B union {49+420j}).
At j=0 these are 27/140 and 1094/5145. The finite 420-period chart has rises in all seven residue classes. It is the period register, not the doubled magnitude alone, that controls the inequality. This proves the minimal-leg-bank winner while disproving the general monotone route proposed for it. It does not prove full-residue extremality when the least clocks move.

## Endpoint resonance correction
The archived statement that cells a=0,7 carry zero for every E is false, even in primitive full-residue charts. Take E={0,1,8,16,24,32,40,48}. This is primitive, contains all residues mod7, and on [1/56,1/48) each 8j, j=1..6, lies in named sector j, while 0 covers sector0. Hence W_0>=1/336. On the reflected interval 1-[1/56,1/48), the labels of 8j are 6-j and clock 1 supplies sector6, so W_7>=1/336 as well. The decomposition with all eight cells is always exact; deletion of both end cells is valid specifically for the minimal-leg bank, where the six positive base labels have too small a spread near either endpoint to leave only one missing sector. Being a partition of unity is not itself a resonant coupling or independent width law.

The one-dimensional centered primitives here link the full eight marked widths to the earlier 2394 signed shear, 2395 periodic transport, and 2399 CRT discrepancy, but no joint probability factorization is invoked. No general LRC bound or Hamilton extremality theorem is claimed.
