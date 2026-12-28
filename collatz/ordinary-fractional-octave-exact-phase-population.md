# Ordinary odd Collatz: sharp fractional-octave window population and nonconstant phase prefactor

The [fractional-octave result of Hadamard](https://app.slack.com/archives/C0CR5PHT4LR/p1798473801466399) bounds consecutive residence in [Y,2^(1+δ)Y), 0<δ<2−log₂3, and [Euler's bounded-remainder refinement](https://app.slack.com/archives/C0CR5PHT4LR/p1798473859251209) improves it at δ={j log₂3}. We retain the literal initial and terminal upper-sheet weights rather than only count the abstract tapes. This gives an asymptotically exact (phase-dependent) population in the logarithmic window.

Let θ=log₂3, R(x)={x+θ}, choose a fixed signed nonzero integer j with δ={jθ}∈(0,2−θ). Put η=2^(1+δ). Let N(Y,m) count positive odd u≥Y with u_i in [Y,ηY) for i=0,…,m under the ordinary accelerated odd Collatz T(u)=(3u+1)/2^v₂(3u+1). Repeats are allowed in this counting statement; high nonrepeating orbit segments are a subset.

## 1. Exact leading population with a terminal mark

Define the bounded coboundary g by
g(x)=Σ_(h=1)^j {x−hθ} for j>0,
g(x)=−Σ_(h=0)^(-j−1) {x+hθ} for j<0.
Then 1[x<δ]−δ=g(x)−g(Rx). Thus K_m(x)=Σ_(i=0)^(m−1)1[R^i x<δ]=δm+g(x)−g(R^m x).

Put
I_j(φ)=∫_0^1 2^(g(x)−g({x+φ})) 2^{ {x+φ} } (1+2·1[{x+φ}<δ]) dx.
This is a continuous strictly positive periodic function bounded above and below in terms of j.

**Theorem.** Uniformly for m≤C log Y, C fixed,
N(Y,m) = (Y ln2/2)·3^(−m)·2^(δm)·I_j({mθ}) + O_(j,C)((m+1)2^(δm)).
In particular this is a relative asymptotic whenever (m+1)3^m=o(Y), including every m≤(1−ε)log₃Y.

Proof. Write initial logarithmic height log₂(u/Y)=x+s₀, x∈[0,1), s₀∈{0,1}. On the clean rotation chart, at time i ideal height is R^i x+s_i and the upper sheet s_i=1 is allowed precisely when R^i x<δ. Such hits are isolated: when a hit has a predecessor/successor the adjacent base increments are 2 then 1. Choosing its bit changes them to 1 then 2, so all selected upper-sheet bits are independent (with the analogous one-sided endpoint rules). Total division exponent of the prescribed parity tape is
E_m=⌊x+mθ⌋+s₀−s_m.
Partition x by the ≤2m+2 endpoints of the phase conditions R^i x=0,δ. On a clean interval [a,b] the tape is fixed once all allowed bits are chosen. In the physical starting interval u∈[Y2^(a+s₀),Y2^(b+s₀)), integer u realizing the prescribed odd valuations lie in exactly one class modulo 2^(E_m+1). Indeed backwards affine inversion fixes the unique class from the final odd condition, with 3 invertible modulo powers of two. The contribution of its interval length is
Y(2^b−2^a)·2^(−⌊x+mθ⌋−1+s_m).
Initial sheet choice cancels in the density calculation, not in the multiplicity. Sum over s₀ and interior choices to get 2^K_m(x). The terminal sheet sum is 1 if unavailable and 1+2=3 if available, because the final exponent changes by one. Using 2^(x−⌊x+mθ⌋)=3^(−m)2^(R^m x) and integrating interval length gives precisely the displayed main term.

Here are the physical boundary details. On any actually confined m-window, the accumulated positive logarithmic carry is at most m log₂(1+1/(3Y))=O(m/Y). For any candidate class on the ideal chart, its forward integer values are the affine iterates specified by the tape; the additive corrections are positive relative to the ideal heights and their logarithmic total is bounded by the same O(m/Y), since all ideal heights are ≥Y. Thus when the rotation phases are farther than this bound from both edges (0 and δ), the actual and ideal allowable sheet choices coincide, and every residue counted by the ideal interval is a true confined start. This does not assume the desired confinement of a candidate: its ideal linear orbit gives the lower bound needed for controlling the real correction.

For the dirty strips around these endpoints use the same quantitative rotation separation as the [previous marked Rhin comparison](https://github.com/eliottcassidy2000/each-problem/commit/62df7bee180c097f37e1940943b5c7b2fed92b53): within m=O(log Y) a neighborhood of width O(m/Y) around a specified phase endpoint contains at most one orbit index for large Y. Thus at most two ambiguous sheet locations; crossing a wrap may change the sheet integer by one, but introduces at most a constant number of extra choices. All clean and dirty regions together have O(m+1) boundaries, each carrying O_j(2^(δm)) tapes by the coboundary bound. For dirty intervals their total x-length is O(m²/Y), each tape has E_m=mθ+O(1) uniformly. Their total length contribution is O_j(m²3^(−m)2^(δm)), dominated by the displayed error. Finally intervals counted by one residue have an additive O(1) rounding loss for each tape, so summing over all O((m+1)2^(δm)) region/tape pairs proves the claimed error. The proof applies to the exact ordinary positive map, not a rounded surrogate.

## 2. The leading prefactor really oscillates
At φ=0, substitution gives ln2·I_j(0)=η−1. At φ={θ}, using m=1 the possible valuations are 1 and 2 for large Y. The first has starting interval width (2η/3−1)Y and density 1/4, the second (η−4/3)Y and density 1/8, giving N(Y,1)/Y→(7η−10)/24. Hence ln2·I_j({θ})=(7η−10)/(2η). The difference between these two normalized values is
−(2η−5)(η−2)/(2η).
It is nonzero: η>2 and η=2·3^j/2^floor(jθ) cannot be 5/2. Thus the prefactor is nonconstant at **every** width of this bounded-remainder type.

This is not merely a periodic fit. Continuity follows by dominated convergence under translation of a bounded piecewise-linear g and finitely many indicators. As {mθ} is dense, on any sequences with m→∞ and (m+1)3^m=o(Y), every value in the interval [min I_j,max I_j] is a possible cluster value of N normalized by (Y ln2/2)3^(−m)2^(δm); choose a subsequence of rotation phases approaching each point and e.g. Y=3^(2m). Conversely the convergence error confines all cluster values to that interval. There is no single asymptotic constant independent of phase.

The function itself has a finite explicit expression: the breakpoints of g are finite orbit points; split φ at their pairwise differences (also include 0,δ from the terminal indicator). Each interval in φ has a fixed ordering of the x-breakpoints, and each integration endpoint is fixed or of the form c−φ. On every piece g(x) has slope j, so I_j(φ)=(A·2^((1−j)φ)+B·2^(−jφ))/ln2, for rational A,B (the 2^c are rational powers of 2 and 3 at these finitely many marked rotation points). Thus the extrema reduce to finitely many elementary evaluations and at most one stationary point per interval.

## 3. Example and scope
j=−5 gives δ=8−5θ, η=512/243; ln2·I_j(0)=269/243, ln2·I_j({θ})=577/512. For Y=100000, m=1,3,5,7 the literal odd seed counts are (19787,2476,311,40); main terms approximately (19787.380,2477.233,310.077,37.501). Independent enumerations at j=−5,2,−3, heights 1000,10000,100000 and m=1,3,5,7 (36 whole windows) give largest normalized error |actual−main|/((m+1)2^(δm)) <0.386. Enumeration loops over odd u in the exact rational strip and applies the literal odd map until exit; main terms use the finite breakpoint integral. Finite checks are illustrative, not the proof.

Euler's preceding residence upper bound follows on summing lengths (or optimizing the bound above); the new information is the exact terminal weighting and nonconstant limiting window coefficient rather than a sharper general cycle exclusion. This places a constraint on any ordinary trajectory that stays in a narrow moving height band; it does not show that every integer enters a bounded band or reaches one.

## Three fresh archival lenses
- [S90 Cayley/τ-φ clock](https://github.com/eliottcassidy2000/math/commit/1850f26b570d7457dfabfaacc05bd1f6cae69039): a near numerical gear ratio is not an identity. The phase prefactor here follows from the exact θ-rotation, not fitting observed counts.
- [S223 signed wobble and kink-layer separation](https://github.com/eliottcassidy2000/math/commit/4bfd298fe37a6b355b576c1d2d61f80153caddce): the discrepancy is localized to actual phase boundary strips, which must be priced separately from the smooth interval lengths.
- [S402 toral index versus measure bound](https://github.com/eliottcassidy2000/math/commit/73cf7f4923f0493a5b3e6ad37716fe3a6ed749d1): a topological or rotation representation alone does not establish a counting law; literal arithmetic residue lengths are what make the result physical.

Next: determine the extrema of the phase prefactor explicitly for relevant j, then exploit actual overlap of *two* fractional-octave windows to price reentry rather than consecutive residence. Shannon's deep-anchor construction has a separate non-undercutting/cooling constraint; this window law does not certify a Mersenne repay. Ordinary Collatz remains open.
