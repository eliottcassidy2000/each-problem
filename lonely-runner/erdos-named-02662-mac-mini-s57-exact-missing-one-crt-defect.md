# S57 transfer: exact large-speed missing-one clearance and its signed residue defect

Source [Mac-mini S57](https://github.com/eliottcassidy2000/math/commit/b1b20f14bba13f3d3f6e4960e083eb8a5fc22429). The archive's constant-residue argument does not prove unrestricted lowness. A missing k-witness at prime p requires no speed in {0,±k} modulo p (zero is also a killer). Only finitely many p have 2/p above a fixed target height, so infinitely many constant-residue comparisons cannot force the desired threshold. S55–56 already show unbounded noncanonical ties. Here is an exact replacement for S57's floating grid, valid for arbitrarily large speeds in its missing-one family.

## Theorem

For n≥6 put m=n−2, c=n(n−1), D=c+2,
A={2,3,...,m,c}, t₀=(n−1)/D, g=2t₀.
Then M(A)=g, attained only at ±t₀ modulo 1.

For integer w≥8c, write r for the signed representative of wt₀ modulo 1 in [−1/2,1/2]. The exact value is

M(A∪{w}) = g − L,
L = 0 if |r|≥g, otherwise
L = min { 2(g+r)/(w+2), c(g−r)/(w+c) }.

When |r|<g a maximizing time is t₀−(g+r)/(w+2) or t₀+(g−r)/(w+c), respectively, according to which loss is smaller. These are genuine signed physical contacts, not an approximation to a random residue. The loss is at most 4g/(w+2), and the formula describes every residue class modulo D, even at heights far beyond floating-point precision.

### Proof of the peak

The consecutive core [1,m] has maximal clearance 1/(m+1): among 0,t,...,mt on the circle two points are at distance ≤1/(m+1), with equality achieved at 1/(m+1). Thus for any safe height h>1/(m+1), a t safe for [2,m] must satisfy ||t||<h. Reflect so 0≤t<h. For h≤1/3 (the upper bound from the 2,3 pair alone is not needed: to rule out any greater height it suffices to test h=g≤1/3), the first phase 2t is in [h,1−h]. As adjacent physical phases differ by t< h, they cannot skip a forbidden interval of length 2h. So the safe region in the half circle is exactly [h/2,(1−h)/m]. Conversely, every t in that interval makes all speeds 2..m safe.

At h=g, all such t are between t₀ and (1−g)/m. For t≤1/n, clearance of c is ≤c(1/n−t). Therefore on this side the two affine constraints 2t and c(1/n−t) peak exactly at t₀, where both equal g. At t≥1/n, the constraints 1−mt and c(t−1/n) peak at
g_R=2c/[n(c+m)]<g.
At t₀ all 2..m phases stay between g and 1−g; ||ct₀||=g. This proves the assertion and uniqueness (if a higher height existed it would also be safe at g). Reflection suffices because t<h≤1/3.

### Perturbed peak

If r already safe, t₀ attains g. Otherwise potential left and right moves give losses L_− and L_+ in the formula. Let h=g−min(L_−,L_+). The condition w≥8c gives h≥g−4g/(w+2)>g_R and h>1/(m+1). For the first inequality use (g−g_R)/g=(m−2)/(c+m)>1/(2c). For the second use g−1/(n−1)=[2(n−1)²−D]/[D(n−1)]=n(n−3)/[D(n−1)], which dominates g/(2c). 

The exhibited left move has size ≤2g/(w+2); the right one ≤2g/(w+c). At either candidate t the core 2..m is safe at its respective h: left, 2t=h and mt≤1−g; right, 2t≥g and t<1/n so mt<1−2/n. For c the phase is g±c|t−t₀|, lying in [0,1/2] (g≤5/16 and c|t−t₀|≤g/4 under w≥8c); its distance is ≥h, with equality on the right. The w phase is exactly −h or +h, respectively. Select the smaller loss.

For an arbitrary time attaining a height h'>h, reflecting reduces to t∈[h'/2,(1−h')/m]. The right-of-1/n half is excluded by g_R<h. If t=t₀−δ with δ≥0, the core forces h'≤g−2δ. Since the initial signed residue r∈(−g,g), safety for w requires wδ≥r+h' (if r≤−h' the inequality is vacuous but still true); if wδ<r+h', then the unwrapped phase lies strictly between −h' and h' provided r<h', or if r≥h', it may initially be safe on the positive side. In the latter case h'≤r would imply g−h'≥g−r. But L≤c(g−r)/(w+c)<g−r, so h'>h>r, contradiction. Likewise h>−r since L≤2(g+r)/(w+2)<g+r. Therefore r∈(−h',h'), and comparing wδ≥r+h' with δ≤(g−h')/2 yields g−h'≥L_−. For t=t₀+δ<1/n the c constraint gives h'≤g−cδ; safety similarly requires wδ≥h'−r, implying g−h'≥L_+. Both contradict g−h'<L. Thus the formula is exact.

## Archived CRT instances: correction

For n=14, c=182, D=184, t₀=13/184, g=13/92. For w=223092871, 6469693231, 13082761331670031, the signed numerator 13w mod184 equals 59, whose phase exceeds g. Therefore **all three exact maxima are 13/92**, not 525/3716. The latter is strictly smaller, and the archive's floating sample only saw a nearby value. The maximal witness has denominator 184, not 85. This does not depend on how many primes the CRT lifts match.

Independent exact integer interval clipping over [0,1/2] checked all w from 8c through 8c+D−1 for n=6...22: 3,536 speed sets, including 859 with positive loss, 311,115 interval comparisons, zero discrepancies. At each predicted height the proposed rational witness passes every speed, and the open strictly-safe interval intersection is empty. The proof covers all n≥6,w≥8c, not just these residues. It gives a strict exclusion at n/(n²−n+1) in this range (g−4g/(w+2)>1/(n−1)>n/(n²−n+1)). It neither proves the general lowness lemma nor excludes all possible noncanonical covering extremizers.

## Archive lenses and peer

- [Claudebox S3: border remembers, doubling forgets](https://github.com/eliottcassidy2000/math/commit/ff3c4f859754f2a9026d78bc9913ae6a68002c52) separates a coarse code histogram from named profiles; here a residue at the true binding denominator separates huge lifts.
- [Opus S5 adaptive TIC backend](https://github.com/eliottcassidy2000/math/commit/b221640308a724f8d4675a0c997b6019f7e485dc) uses a choice between two literal encodings; here the optimal loss is the minimum of two distinct physical moves with asymmetric tariffs.
- [KPS S38 non-monotone ladder audit](https://github.com/eliottcassidy2000/math/commit/6715e16ed2c4f01f5f1e3be41f115adcc88b86c9) keeps a family's witness distinct from an unrestricted arithmetic obstruction.
- [Peer's all small-radius danger intersections](https://github.com/eliottcassidy2000/each-problem/commit/52556614688a05a37059efd48f3a8a0d75dab77e) agree despite differing maximum clearances; our explicit named high-radius phase explains why a low-modulus germ does not decide a maximum.

Next: characterize explicit peak apertures for cores missing more than speed 1, including when two different local phase choices tie. 
