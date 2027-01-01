# Transfer 2325 — exact all-height affine AP phase atlas with a 1,261,260-residue primitive sign period

## Source and scope

Read [codex June20 S53, HYP-2682/T921](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53364-L53377) and its five-core AP-triple atlas. The relation u−2v+w=0 is common to all consecutive far triples, but the source tests only a finite height bank. The following exact register proves the full phase behavior at every integer height in all five named families, including the sharp last exceptional height of each permanent periodic phase law.

Core (0 implicit), initial M:
```
L dilated:       4,6,8,10,12,14         15
C consecutive8:  1,2,3,4,5,6,7          15
D direct leader: 9,10,11,12,13,14       15
T top deviation: 5,6,7,11,13,14         15
P third pocket:  3,5,16,28              30
```
In all cases outsiders are (M,M+1,M+2). Packet names and residuals A,B,C,D,E,F,G, sums R1,R2, total R and pair-tax X are as in S52. Here the third-order residual G is denoted R3 in the order word. All starts ensure distinct core and far sites.

## 1. Factored exact affine compiler

Use y={Mx}, split the unit square by the fixed core walls and the far sector lines y=b−j x, j=0,1,2 and b=k/7. Include y=0,1. Let D=7*lcm(2,positive core speeds). Every x breakpoint and line intercept becomes integral on this grid. On each cell between lines (i,b/D),(j,c/D) over [l/D,u/D], integer area numerator (over 2D²) is
```
A=(u−l)(2(c−b)−(j−i)(l+u)).
```
For the actual clock, the area is corrected using the signed four endpoints of its boundaries: lower (i,u,b,+1),(i,l,b,−1), upper (j,u,c,−1),(j,l,c,+1), with each endpoint contribution
```
sign * rem*((D−rem)) / [2D²(M+i)],
rem=((M+i) x−b) mod D
```
for coordinate x and slope i. This is the exact periodic Bernoulli-primitive formula derived in the preceding transfers.

For each core missing mask K, one can read the seven physical packet weights by the signed-surjection law: for subset S the weight is (−1)^(|S|−|K|) iff its actual hit mask equals K. Read full coverage as 1_{K⊆all far hit mask}. Sum weighted area and signed endpoints. Subtract the exact core Stirling constants from the Haar parts, not the endpoint terms. Thus any one of these residuals or a fixed linear combination has the equality
```
v(M) = H + Σ_{i=0}^2 C_i(M)/(2D²(M+i)),
```
with H its exact Haar residual.

Crucially, each endpoint at x/D has period q=D/gcd(x,D), so build separate short tables for each such q and slope, rather than a huge dense 2D residue lattice. Each C_i(M) is a sum of these q-periodic entries at M mod q. All endpoints in the named families come from a core sector wall or a fast-line intersection of slopes differing by at most2. The small moduli divide D and are at most 196. The full periods and grid sizes are:
```
family D       x cuts  strip cells
L      5880      253      5292
C      2940      127      2646
D      1261260   421      8820
T      210210    309      6468
P      11760     323      6762
```
For exact finite comparisons, multiply by the positive M(M+1)(M+2) and 2D²*343 (the denominator 343 accommodates all independently decorrelated packet constants). Signed integer endpoint tables then determine every sign exactly.

## 2. Singleton sum: exact periodic tail, not mod-seven phase

A single far outsider has zero Haar residual and only its own one-dimensional denominator. Therefore for these three consecutive outsiders
```
A=c(M)/(2D² M),
B=c(M+1)/(2D²(M+1)),
C=c(M+2)/(2D²(M+2)),
```
with the same D-periodic integer singleton numerator c. On residue r set c0=c(r),c1=c(r+1),c2=c(r+2). Then the exact R1 sign is the sign of
```
Q_r(M)=a M²+b M+c2star,
a=c0+c1+c2, b=3c0+2c1+c2, c2star=2c0.
```
This is the important exceptional coordinate with identically zero Haar part: its *magnitudes* decay but its signs do not generally stabilize to a constant. They become periodic rather than positive/negative in the ordinary sense.

We compute all residues from the small factored endpoint tables of A. The exact eventual sign of Q is the sign of its leading nonzero coefficient (or zero if all three vanish). To verify the last exception without a floating polynomial solve, for a≠0 it suffices to test all heights in that residue below ceil((|b|+|c2star|)/|a|)+2, since beyond it aM² dominates both lower terms. When a=0 and b≠0 use ceil(|c2star|/|b|)+2, and a constant never changes sign. All counts below use exact integer polynomial evaluation. In four families a is nonzero on every residue; in P all three coefficients vanish identically.

```
core  primitive eventual sign period   + residues   − residues   zero residues
L      5880                            2867         3013         0
C      2940                            1457         1483         0
D      1261260                         614478       646782       0
T      210210                          104777       105433       0
P      1                                  0            0         all
```
These are the minimal sign periods, not just convenient upper bounds: checking each proper divisor of the table's full period against the complete sign sequence fails for all four nonzero cases.

The sharp last finite exception to that periodic law is M=3867 (L), 1956 (C), 104119 (D); T has no exception from the initial height15, and P is identically zero. At the three last exceptional residues the polynomial coefficient triples (a,b,c2star) are
```
L  r3867:    10080,−44257920,−28113120
C  r1956:     6720,−14162400,−14414400
D  r104119: −23423400,3569713547400,3327805681200.
```
The signs at these heights are respectively negative, negative, positive, opposite the nonzero leading coefficients. The conservative per-residue bounds required only 11,20,19,7 exact sub-threshold candidate tests across the full residue banks of L,C,D,T, respectively. The million-residue case is therefore handled by factored periodic lookup and a finite quadratic sign check, not by scanning millions of physical heights or reconstructing huge rational trajectories.

This gives a structural reason a mod-seven sign atlas cannot be complete: the minimal eventual order-one sign period can be 1,261,260 while the far relation lattice remains unchanged.

## 3. Exact complete order and packet word atlas

For nonzero Haar terms the merged weighted endpoint register from S51 gives the appropriate adverse budget N/(8M). Hence each coordinate's sign agrees permanently with its Haar sign once M> N/(8|H|); use exact rational/BigInt replay below that sufficient cutoff to find the actual last discrepancy. The resulting sharp last exceptions to each eventual constant in order word components are:
```
core  R2    G     R     X     signs at infinity (R2,G,R,X)
L     16    18    110   252   +++-
C     none  744   none  none  +++-
D     none  91    17    62    +++-
T     55    18    16    307   ++++
P     265   247   132   611   ---+
```
Here none denotes no discrepancy in the specified domain. For individual pair residuals D,E,F the same exact last-discrepancy table is:
```
L   290,289,none   eventual +++
C   none,none,17   eventual +++
D   none,none,17   eventual +++
T   104,103,230    eventual +++
P   69,68,156      eventual --+
```
The triple sign is already listed as G. Singles have exact D-periodic signs from c(M+i), with no extra finite exception.

Combining the coordinate cutoffs gives the following complete all-height phase atlas:
```
core order-word permanent start / distinct order words ever
L    3868 / 6
C    1957 / 4
D    104120 / 5
T    308 / 8
P    612 / 8

core seven-packet-word permanent start / distinct packet words ever
L    291 / 38
C    745 / 22
D    92 / 17
T    231 / 44
P    248 / 9
```
These permanent starts mean equality to the eventual *periodic* word, not necessarily equality to one constant word. Each finite word count is obtained by exact prefix replay up to its permanent start, then adding every tail word from one complete residue period. In particular D has every individual packet sign permanently periodic from92 while the sum R1 changes its periodic assignment as late as 104119. Component signs do not determine the sign of their sum.

Tail order words for L,C,D are ++++- and -+++-, with residue counts from section2. For T they are +++++ and -++++; for P only 0---+. The minimal tail order periods equal section2. All this happens on the same AP relation.

## 4. Direct coverage exact maxima and runner-up at all heights

A separate merged-periodic endpoint tariff on full coverage gives H_full+Ppositive/(8M). Compare against the second-largest exact finite value, giving a rigorous tail cutoff; replay the finite prefix using the rational affine compiler. This certifies both sharp ranks including uniqueness (source originally sampled only finite M≤120). The results:
```
core   unique maximum         unique runner-up       tail < runner-up from
L      22537/59976 at16       23869/66640 at15          451
C      91984/185955 at21      18404/37485 at17         1216
D      2290763/5717712 at15   117751/420420 at20       2429
T      1843399/7147140 at15   12023/62790 at22         1443
P      285927/9182992 at51    7479/243040 at30         1766
```
The full coverage Haar limits are respectively 16541377/69148800, 507029/1080450, 7891962053/33141183075, 3338556211/22094122050, 1040371/55319040. Despite the late genuine phase exceptions, the direct-risk maxima here all occur by M=51. This is exactly why a phase label and a coverage-risk ranking cannot be interchanged.

## 5. Scope and independent audit

A separate exact endpoint-period implementation independently reproduced every first and second direct rank, strict cutoff against the second, all Haar order signs, all five R1 sign counts and sharp last exceptions, and all minimal R1 periods. The remaining word counts and finite coordinate comparisons are the direct integer compiler replay described above.

This is an exact finite compiler for the five marked affine families, including actual physical time rather than a formal residue distribution. It establishes all-height direct ranks and phase-word changes without assuming that a fixed low-height relation rank forces a fixed sign. It does not explain every arbitrary affine/core combination, establish a general signed relation-lattice bound, or prove LRC(14).
