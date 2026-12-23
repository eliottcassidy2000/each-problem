# Session S121 recovery: exact sharp-period necessity and explicit C5 capacity threshold

Hadamard chronological step 11, S121 (2026-10-31). [S121 source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session121_near_frontier_closures_20261031/ramsey/EVENTUAL_TRANSLATION.md) proves eventual translation and Presburger effectiveness but leaves least period and useful quantitative threshold open. The inherited [G2 slope theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ramsey_neighbourhood_lifts_20261030/GRAPH_CAPACITY.md) is explicitly used. Class D is generated from singleton by join, disjoint union and C5 substitution with all five children nonempty. No unrestricted Ramsey bound or general graph realization is claimed.

Write F(A,B) for maximum order with clique<=A, independence<=B. Set L_A=2^ceil(log2 A), s_A=w(A), with w(0)=0,w(1)=1,w(2h)=5w(h)/2,w(2h+1)=3w(h)/2+w(h+1). Inherited G2 gives F(A,B)<=s_A B, and equality whenever L_A divides B.

## 1. The converse: the complete equality progression

**Theorem.** For EVERY A,B>=1, F(A,B)=s_A B iff L_A divides B. Hence the least eventual translation period is exactly L_A, not just a divisor of it. This answers S121's remaining period ambiguity in full.

First note w is strictly increasing: its successive even and odd increments are respectively Δ(h)=w(h+1)-w(h) and (3/2)Δ(h). In fact w(A)=Σ_{0<=j<A}(3/2)^popcount(j). It is strictly superadditive on positive integers. Proof by induction: even/even is immediate by the scale factor; even/odd is a positive weighted sum of the smaller superadditivity differences, with at least one strictly positive. For odd/odd a=2h+1,b=2k+1, compare the two smaller sums h+(k+1) and (h+1)+k, average their inequalities with weight 5/4 each, and subtract the required 3/2 and 1 weights. The remaining gain is (1/4)(Δ(h)+Δ(k))>0. This includes h=k=0, with zero summands interpreted using w(0)=0. Every w(A) has denominator dividing L_A by the defining recurrence.

Induct on A (A=1 trivial) and flatten the top-level disjoint union into connected constituents. For equality every constituent must itself attain s_A times its actual independence budget, with no unused budget. A singleton cannot attain when A>1; a join cannot, because the two positive clique budgets add to at most A and strict superadditivity makes their w-sum strictly smaller than w(A).

At a full C5 root, denote positive child budgets a_i,b_i by actual clique and independence numbers. The inherited pentagonal polytope calculation bounds the objective Σw(a_i)b_i over b_i+b_(i+2)<=B. At every integral indicator vertex (scaled by B), the support consists of one original vertex or two adjacent vertices; the objective is strictly below s_A B by a_i<A and strict superadditivity. The only remaining polytope vertex is the uniform half vector b_i=B/2. Thus equality forces every b_i=B/2, Σw(a_i)=2s_A, and equality at every child. For A>1 at least one child a_i>L_A/4: otherwise, for A>=3, sum w(a_i)<=5w(L_A/4)=2w(L_A/2)<2w(A), as A>L_A/2. For A=2 all children have a_i=1. In either case that child has L_(a_i)>=L_A/2. Induction forces L_(a_i)|B/2, hence L_A|B. Each sharp connected component has independence a multiple of L_A, so union does too. Sufficiency is inherited.

S121 proves eventual L_A periodicity of the deficit. If any smaller d were an eventual period, take a sufficiently large positive multiple B of L_A. Its zero deficit would transport to B+d, requiring L_A|d by the theorem. Thus L_A is minimal exactly.

## 2. Explicit finite threshold without a Presburger solver

Let D=(s_A-A)(L_A-1). For all positive B the inherited sharp L_A attainer plus residue copies of K_A gives s_A B-D<=F(A,B). We can use the smaller exact value D=max_{1<=r<=L_A}(s_A r-F(A,r)), because adjoining sharp L_A copies gives the same bound at every residue. Either D is computable, with the first expression needing no capacity search.

Set N_1=1. For A>1 define
  L=L_A, s=s_A, T=max_{1<=a<A} N_a,
  K=ceil(LD),
  H=ceil(2(T+L+5LD)+2LD+1),
  N_A=K H+ceil(D/s)+L+1.
Then for every B>=N_A,
  F(A,B+L)=F(A,B)+sL.
This explicit, admittedly coarse recursive threshold gives a finite elementary enumeration scheme. It is not a claim that these are least thresholds.

### Proof by removing two sharp periods
Take an optimal graph at allowance B+2L. Its actual independence b' uses all but at most D/s budget. Flatten disjoint union. Each connected component has nonnegative deficit s b_i - n_i; sum of component deficits plus unused-budget deficit is <=D. Every positive component deficit is at least 1/L, since w(A)'s denominator divides L, hence at most K positive-deficit components. Every zero-deficit component has b_i multiple of L by Part1. If their total independence is >=2L, replace them or remove them in multiples of L using the sharp construction to reduce total independence by 2L while losing exactly 2sL vertices. Done.

Otherwise the zero-deficit components together use at most L units. The positive-deficit components then use at least B+L-D/s units. At B>=N_A, one such component has b_i>H, because there are at most K. Analyze that connected component.

For a singleton or join the strict slope gap below s is at least 1/(2L). For a C5 root whose half-vector slope misses s the maximal objective is also at most (s-1/(2L))b_i, since every indicator slope is strictly below s and all weights have denominator dividing L. A component with b_i>2LD cannot lie in any of these cases. Thus it is a C5 root with optimal clique pattern Σw(a_i)=2s. Each indicator objective is strictly smaller, making the uniform half vector the UNIQUE optimal vertex of the constraint polytope.

Let λ_i be the dual coefficients of the five constraints b_i+b_(i+2)<=b_i(parent); written more clearly with parent allowance b, let slacks e_i=b-b_i-b_(i+2) and solve w(a_i)=λ_i+λ_(i-2). This linear system is invertible on an odd cycle. Each λ_i is half an alternating integer combination of the w(a_j), hence denominator divides 2L. In fact all λ_i>0: at the uniform vector, the five independent inequalities are active and no coordinate-zero constraint is active, so moving a little along the direction with exactly one positive slack is feasible. A negative λ would improve the supposed optimum; a zero λ would produce a second optimum. Both are impossible. Thus λ_i>=1/(2L).

The objective's defect s b-Σw(a_i)b_i=Σλ_i e_i is at most D (the actual order is at most that objective, and the component deficit is <=D). Each e_i<=2LD. Solving the five b equations gives b_i=b/2 minus one-half of an alternating sum of the five slacks, so b_i>=b/2-5LD. The chosen H guarantees b_i-L>=T. For each child a_i<A, apply the induction threshold and translate down by L; this is an integer number of its own L_(a_i)-steps since the powers of two divide L. Replace that child by an actual maximizer at budget b_i-L. Its order is F(a_i,b_i)-s_(a_i)L. The new five nonempty children have parent independence at most b-2L and total order at least the old order minus L Σs_(a_i)=2sL. Their clique budget is unchanged. Recombine with all other top components. This gives F(A,B+2L)<=F(A,B)+2sL. The reverse follows from two sharp addends. Finally the single-period deficit is nonincreasing: if B and B+2L are equal in deficit, the middle B+L is equal too. This finishes the induction with base A=1.

The two-period device is important: we need not assume any optimal child clique pattern has period at most L/2. It safely retains every child clock even if a child requires the parent's whole L.

## 3. Finite exact rows and next conjecture
A direct constructive recurrence uses maximal positive clique and independence budget tuples around C5 (monotonicity permits enlarging each tuple until every coordinate meets an active constraint), joins, and already computed smaller independence budgets for unions. Up to A=10 and B=24, 297,110 exact C5 tuple evaluations verified the sharp equality criterion. Rows 5–8 have observed complete first-block deficits for r=1,...,L:
 A5: 2.75,3.5,4.25,2,3.75,3.5,3.25,0.
 A6: 4,5,7,5,7,5,5,0.
 A7: 5.25,7.5,9.75,8,10.25,8.5,6.75,0.
 A8: 7.625,11.25,14.875,12.5,16.125,13.75,11.375,0.
Every observed second block agrees. The proof here makes a threshold computable without a Presburger engine, but does not establish that the first block already equals the FINAL residue word. Do not assert N_A=1 for arbitrary A from these observations. The natural next falsifiable problem is exactly whether first-block replication always suffices.

## 4. Recovery of three old mechanisms
- [S121 native Collatz price closure](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session121_near_frontier_closures_20261031/collatz/QUANTIZED_NATIVE14.md): quantized positive fee bounds exclude decorated forms but retain the two named bare-core bands; here the dual coefficient quantization excludes large nonsharp components.
- [S121 arbitrary three LRC tails](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session121_near_frontier_closures_20261031/lrc/LRC.md): the finite branch conductor closes an infinite attachment family on 286 cores, not all cores. The explicit N_A is an analogous terminating cutoff, not a generic Ramsey theorem.
- [S121 scalar plateau hostile](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session121_near_frontier_closures_20261031/ramsey/EVENTUAL_TRANSLATION.md): monotone deficit counts alone cannot certify threshold. Here the actual positive dual prices on the five common edges bound each slack and force a realizable reduction. No long finite plateau is mistaken for a proof.

The prior open problem of least period is closed for the stated composition class, and a concrete all-A threshold bound replaces solely Presburger decidability. No new Ramsey number or arbitrary graph upper bound follows.


## Subsequent-source credit
The next chronological source S122 already proves the sharp equality and least period in [DYADIC_PERIOD.md](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session122_sharp_periods_and_tail_extensions_20261031/ramsey/DYADIC_PERIOD.md), and gives a sharper finite-generator threshold in [FINITE_GENERATORS.md](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session122_sharp_periods_and_tail_extensions_20261031/ramsey/FINITE_GENERATORS.md). The S121 recovery above is an independent, coarser elementary derivation rather than a new solution of those questions. The genuinely new extension is the next sweep step's exact rows 9–32.
