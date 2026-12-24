# Quantitative wandering: a triple-log lower bound on the stationary quotient entropy deficit

2026-12-24. Builds on [critical adelic singularity via affine joins](https://github.com/eliottcassidy2000/each-problem/commit/bcfd249b99fbb4faf25029704e235751c80412ae), [Boole's unique coding and finite first-bit ambiguity rate](https://github.com/eliottcassidy2000/each-problem/commit/2bd4d24612ce62bef4018d01bf47e76195f74130), and [the half-log upper entropy-deficit bound](https://github.com/eliottcassidy2000/each-problem/commit/1d470b0d49d529c534a1772d790776f4e068d9fd). The missing quantitative ingredient for the wandering argument is a compiler whose length grows linearly, not quadratically, in the dilation exponent. It yields an explicit (albeit very slow) divergence rate for grid entropy on the compact solenoid.

Let μ be the quotient stationary measure, m compact quotient Haar, and Q_r the usual finite real dyadic r-grid times ternary residue cells of size comparable to r in the chart [0,1)×Z_3. Let D_r=D(μ_{Q_r}||m_{Q_r}), the relative entropy. Then
```
liminf_(r=2^-j→0) D_r / log log log(1/r) >= 1.
```
In particular the entropy deficit diverges at least on the triple-log scale. The existing upper bound is of order log log(1/r). The actual asymptotic remains open. For the full joint dyadic/ternary grid, the same lower deficit holds up to an additive constant: its cell label is bijective with the quotient cell label together with floor(X_real), since the dyadic mesh divides one and the ternary chart shifts by that same integer. The integer-part entropy is finite by the half-moment bound, so the two grid entropies differ by at most a fixed constant. The two deficits have the same divergent lower scale (and ternary-rounding volume is an O(1) correction).

## 1. Linear-length affine compiler

For X=3^e Z+c, e>0, the three elementary rules are E/E halving c, O/O updating c to (3c+1−3^e)/2, and, when c is odd, E/O reducing e by one with c'=(c−3^(e−1))/2. The earlier termination proof did not price the number of halvings.

Put s_e=v2(3^e−1)−1>=0. If c is a nonzero even integer with v2(c)<=s_e+1, use at most s_e+1 E/E steps until c is odd. If c=0 or v2(c)>s_e+1, use one O/O step: the resulting c has valuation exactly s_e (the c contribution has valuation >=s_e+1 whereas (1−3^e)/2 has valuation s_e). Then use s_e E/E steps. Finally E/O reduces e by one. In all cases the stage length is at most s_e+2=v2(3^e−1)+1.

The elementary lifting formula is v2(3^e−1)=1 for odd e, and 2+v2(e) for even e (factor a double exponent and use 3^(2j)+1=2 mod8). Thus the total alignment length is bounded by
```
sum_(e=1..d) [v2(3^e−1)+1]
 =3d+floor(d/2)−s2(d) <= 3.5d.
```
At most one O/O is used at each stage; all E/E steps reduce absolute c. The final E/O gives the bound |c_new| <=(3/4)|c_old|+(5/12)3^e, also valid if no O/O was used. Summing the geometric envelope gives final gap g<=|C|+3^d. The previous balanced gap compiler closes it in at most 2(log_(4/3) max(1,g)+1)+3 steps. Therefore the full affine identity W(3^d z+C)=V(z) admits distinct equal-length W,V of length
```
h <= 30[d+ln(2+|C|)+1].
```
Constant 30 is deliberately generous. This is an all-address bound with no random coalescence assumption.

## 2. Finite discrimination of affine copies

Write L=j ln2, base dyadic scale 2^-j. The preceding unique-coding result provides a first-bit decision rule with probability of error ε_L=O(log L/L), on the arithmetic partition with real mesh s=2^-j 3^-n, n=floor(L/4), and ternary modulus 3^q for q=floor(log_3(2^j)). We retain the literal residue and mesh rather than substituting a nearby arbitrary grid.

For any h<=H, the finer partition with real mesh s/2^H and ternary modulus 3^(q+H) allows the same first-bit rule on each successive tail when the earlier bits are known: images of base real boundaries under a length-i prefix of slope 3^k/2^i have mesh dividing s/2^H, and the ternary precision increases by at most H. A sequential decoder makes at most Hε_L probability of any prefix error by a union bound on the events that the true preceding bits were given. Each cylinder of length h has probability 2^-h, so the conditional decoder error on any single word is <=2^H H ε_L. Two distinct cylinder laws of length h consequently have histogram overlap <=2^(H+1) H ε_L (overlap means sum of minimum atom masses).

For a compiler identity W∘F_{d,C}=V, pull that classifier back through W. Its inverse real boundaries lie in the common fine mesh s/(2^H3^H) (since all translations have dyadic denominator and s divides 1); its inverse ternary precision requires no more than q+H. Thus on this one arithmetic partition P,
```
Overlap_P(ν,(F_{d,C})_*ν) <= 2^(H+1) H ε_L
```
uniformly over every compiler of length <=H. Classifier error, not arbitrary fine-resolution support separation, supplies this quantitative overlap.

## 3. Pack a growing family in the quotient at finite resolution

Use the fixed chart [0,1)×Z_3. Put B=L^β and D=floor(δ log L), where β=δ=1/1000; set M=D+1. The real stationary half-moment gives Pr(X_real>B)=O(B^-1/2). Truncate both ν and (3^d)_*ν by original real height B when comparing μ to T^d_*μ for d<=D, T multiplication by 3 on the quotient. The truncated laws fold into O(B) and O(3^d B) integer cells respectively. Each pair of cells differs by a diagonal integer C with |C|<=O(3^D B). Translating back to the original two laws leaves the same arithmetic mesh. The overlap between two sums of positive subprobabilities is bounded by the sum of overlaps over their pairwise components (then add the discarded mass). Take
```
H=ceil(30[D+ln(2+4·3^D(B+1))+1]).
```
The compiler and the preceding overlap estimate give
```
Overlap_P(μ,T^d_*μ)
 <= O(B^-1/2 + B²3^D 2^H H ε_L),
```
uniformly for d=1,...,D. This tends to zero at a power of L. Indeed the second term's polynomial exponent besides ε_L is at most 2β+δln3+30 ln2[(1+ln3)δ+β]<.1, and ε_L=O(log L/L). In particular it is o(1/M²).

For the laws μ_i=T^i_*μ, i=0,...,D, use a common refinement of P that also resolves T^{-i} back to P for all i<=D. In the fundamental chart, T^{-i}(x,y)=((x+a)/3^i,(y+a)/3^i) where a is the unique integer 0<=a<3^i making the ternary coordinate divisible by 3^i. Thus the same real mesh as P and increasing ternary precision by D suffice. The resulting pairwise overlap of μ_i,μ_j is bounded by the preceding o(1/M²).

The maximum-likelihood label decoder on this common finite partition assigns each atom to one label of largest probability. Let its disjoint decision regions be A_i. Its average error is bounded by M^-1 times the sum of pairwise overlaps, hence is o(1). Also sum m(A_i)=1. Among labels, at least half have m(A_i)<=2/M, and a 1−o(1) fraction have μ_i(A_i)>=1−o(1) (use Markov with the square root of the average error as tolerance). Choose one satisfying both. Then the pullback E=T^{-i}A_i has
```
m(E)<=2/M,   μ(E)>=1−o(1).
```
It is measurable in the common arithmetic partition refined once more by real factor 3^D; ternary precision can be increased by D as well. This follows directly by considering the piecewise chart map T^i: integer real carries are constant on this refinement and the linear ternary part is determined by its residue.

Finally choose the ordinary isotropic dyadic grid Q_R with R no larger than half both side scales of this last arithmetic partition (and comparable to their minimum). Cover E by the union E' of all its intersecting Q_R cells. Ternary cells nest, and the dyadic real interval covering any arithmetic interval of width a uses total length <=a+2R<=2a. Thus m(E')<=2m(E)<=4/M, μ(E')>=1−o(1). Binary-event relative entropy gives
```
D_R >= μ(E') ln(1/m(E')) − ln2
     >= (1−o(1)) ln M − O(1).
```
The real and ternary refinement scales have logarithms between L and O(L), since n~L/4 and H,D=O(log L). Hence ln M=ln log L+O(1)=log log log(1/R)+O(1). The constructed dyadic resolutions have successive logarithmic sizes asymptotically proportional to j (the base real mesh dominates; additional factors have O(log L) logarithms). Their logarithmic ratio tends to one even allowing rounding and occasional jumps. The usual Q_r dyadic partitions are nested since their ternary exponents grow monotonically, so D_r is nondecreasing under refinement. Interpolation between this sequence of resolutions proves the liminf over every dyadic r. In particular the bound quantifies divergence rather than just an atomwise statement.

## Archive lenses
- [Critical gauge endpoint](https://github.com/eliottcassidy2000/math/commit/f813c3277c882d1352490c9816f33ab10efa0c05) keeps the slowly varying factor rather than inferring a dimension deficit.
- [Quarter-fold free translations](https://github.com/eliottcassidy2000/math/commit/ac30d52e95351cc76432d0ac3c96c22961151597) becomes a finite-resolution almost-wandering family.
- [Per-object vs uniform separation](https://github.com/eliottcassidy2000/math/commit/07e2d89ec16165119346b8a3083ee4c73e63991b) is the distinction between pairwise singularity at fixed d,C and a decoder that separates a growing address bank.
- [Exact finite endpoint half-log entropy](https://github.com/eliottcassidy2000/each-problem/commit/449186c030c9f82d40e810345972ac7987c24709) is a stronger divergence scale in a different observation model. Improving the present triple-log lower to the double-log upper would require an efficiently separated family much larger than O(log L), or a different mechanism.

Nothing here turns the stationary law into a universal theorem about positive integer Collatz iterates.

Compiler length check: all 40,020 cases d=1,...,20 and integer C=-1000,...,1000 satisfy the displayed linear bound (maximum actual length 66), with the stage count using the valuation rule above. This finite check is not needed for the analytic bound.
