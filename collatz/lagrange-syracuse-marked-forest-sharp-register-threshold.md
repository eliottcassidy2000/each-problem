# Sharp sampling threshold for the whole set of strict smaller Syracuse ancestors

The [reviewed all-length density theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/454a499f9ae389de41cb01d0d8eeded51d6035b6) counts targets having at least one smaller odd ancestor. Here we retain **every first-lower inverse word**. There is an exact necessary and sufficient condition for a moving-modulus conditional Haar model to work in averaged total variation. Necessity already holds for the single existence bit. No irrationality of the limiting density is required.

## Statements

Let U(y)=(3y+1)/2^{v₂(3y+1)}, on positive odds. Sample n uniformly among odd integers of [X,2X). Read backwards from n using y ↦ (2^b y−1)/3, b≥1, only on integral branches. Let F(n) be the set of all exponent words with each nonempty proper intermediate **strictly above n** and endpoint strictly below n. This is finite: each smaller endpoint can give at most one such word because its forward path must stop at its first hit of n. F(n)≠∅ is exactly the event D of some smaller odd ancestor, by shortening a shortest witness if an intermediate is ≤n.

For z∈ℤ₃ put α=log₂3 and define F*(z) by including b=(b₁,…,b_j) exactly when, with S_i=Σ_{l≤i}b_l,

    S_i > iα (1≤i<j),    S_j < jα,
    z ≡ Σ_{i=1}^j 3^{i−1}2^{−S_i}  (mod 3^j).

Its nonemptiness is the shadow D* of the density theorem: cut a longer candidate at its first crossing. For Haar z it is almost surely finite by the composition bound below. Do not retain just inclusion-minimal cylinders here. For example on z≡20 mod 81 both (1) and (3,1,1,1) occur.

Let Q=Q(X)≥1 be any integer with 3^a=O(X), where a=v₃(Q), and let A=n mod Q. This covers every Q=O(X), and all dyadic Q without restriction. In the comparison law **keep the actual marginal of A**, then draw z from ternary Haar conditioned on z≡A mod 3^a. Write T_X for the total variation distance between the laws of (A,F(n)) and (A,F*(z)). Thus it is the average conditional distance weighted by actual cell populations.

**Theorem.** Each of the following is equivalent:

1. T_X tends to zero.
2. The corresponding distance with F replaced by its nonemptiness bit tends to zero.
3. X/Q + 3^a tends to infinity.

In particular for Q a power of two, Q=o(X) is **sharp** for asymptotic independence, even of the existence bit. One may replace the actual marginal by uniform residues attainable by odds in this dyadic statement: sufficiency follows by rounding, and convergence with the uniform marginal implies convergence with the actual one by projection and the triangle inequality. This latter implication holds for any proposed marginal with the same conditional kernel. For general Q the identical-marginal convention avoids a separate sampling obstruction.

## 1. Tightness for the whole set, not just the shortest depth

Write δ_k=min_{1≤i≤k}‖iα‖, R=α^α/(α−1)^(α−1), r=R/3<1. The number of candidate words at depth j is at most binom(⌊αj⌋,j)=O(R^j/√j). Therefore Haar probability of any longer word beyond k is O(r^k/√k).

For Xδ_k≥10k the truncations to depth k of F(n) and F*(n) agree simultaneously for all shell n. Integrality of every inverse prefix follows by reducing the displayed congruence. Up to the first actual comparison ≤n, entering values in the corresponding forward segments are ≥X/2, since the last inverse output is ≥(2n−1)/3. Thus the inverse log-ratio at each such prefix is S_i−iα−E with 0<E≤i/X, from summing log₂(1+1/(3y)). This preserves signs and excludes equality. Conversely along a formal first-crossing word the same estimate rules out an earlier physical crossing and forces the final one.

The proportion with **any** word in F(n) longer than k is

    O((r^k+R^k/X)/(δ_k√k)).

Indeed the [restart argument §§2–3](https://github.com/eliottcassidy2000/each-problem/commit/d4fdc813642cca38b6faf4e9e832ea969e9199bc) requires only the strict intermediate condition. Pick one long word, even if shorter words also exist. Its smaller endpoint m survives k forward steps above m. The successive strict lower records starting at U(m) and ending at n lie in [X,3X]. Charge the start of the last record edge lasting >k steps, or m if none exists. Either is among O((Xr^k+R^k)/√k) forward survivors in [X/2,3X]. The restart type and charged integer determine the next site; every remaining record step spends ≥δ_k/2 of log height. This bounds distinct targets per charge by O(1/δ_k), not the number of paths per target. This distinction is why the argument controls arbitrary bounded tests but does not automatically transfer unbounded moments of |F|.

Choose arbitrarily large k with δ_k≫1/k as in §4 of the reviewed theorem. The physical tail then vanishes in the iterated limit X→∞ followed by k→∞.

## 2. Sufficiency

The unconditional comparator z has density bounded by O(1+3^a/X)=O(1) relative to Haar: the shell frequency of any residue mod 3^a is at most 3^(−a)+O(1/X). Thus its tail is also O(r^k/√k). At fixed k, if a≥k then all truncated labels are already determined by A. If a<k, within each observed residue the odd sample is a progression of step lcm(2,Q), and each compatible ternary cylinder through depth k gets its conditional Haar proportion with count error at most one.

In fact an arbitrary event on all short labels costs at most one such error per distinct cylinder. For fixed A the cylinders are nested or disjoint. Group coincident labels. Write the test as its value on the empty set plus, for every cylinder, its indicator times the change from adding that cylinder's labels to all strict enclosing labels. These signed differences telescope along each membership chain; each has magnitude ≤1. Consequently

    T_X ≪ (r^k+R^k/X)/(δ_k√k) + 1_{a<k} Q R^k/(X√k).

If (3) holds, for each fixed k the last term vanishes: whenever a<k we must have X/Q→∞ along those indices. Take limits as in §1. This proves (3)⇒(1), and (1)⇒(2) follows by projection. The bounded-density assumption above matters; we make no assertion here about arbitrarily sparse sampling of superlinear ternary moduli.

## 3. Necessity even for a single bit

**Forcing lemma.** Every unit ball mod 3^d (d≥1) contains a subball mod 3^{6d} contained in D*. Start with any representative. For d steps choose b from {1,3} or {2,4} according as the current unit is 2 or 1 mod 3. Both choices give an integral inverse and at least one stays a unit, because their powers differ by a factor 4≢1 mod 9. Having fixed d exponents of total ≤4d, append 5d ones. The resulting cylinder agrees with the prescribed d trits and has total ≤9d<6dα. Every positive odd integer in it belongs to D, without a size guard. A finite check for d=1 through 9 constructed and reversed this word on the least positive odd representative of its subball for all 19,682 starting unit classes. Conversely D and D* exclude multiples of three. Thus D* is dense open in the units, but its Haar mass p<0.47 is strictly less than 2/3.

If (3) fails, pass to a subsequence with a fixed and X/Q bounded. Write h=lcm(2,Q). List the shell odds as fibers x,x+h,…,x+(t−1)h with x the least shell member of its residue. Their heads are consecutive odds in [X,min(2X,X+h)), numbering ≫X. The lengths t are uniformly bounded by a constant C and take at most two consecutive values (or just one); a consecutive interval of ≫X heads has one common length t.

* For a=0 choose x mod 3 so that at least 2t/3 of the t sites are units, possible by averaging over x mod 3. The model probability is p in this fiber.
* For a>0 choose a unit residue x mod 3^a in which the conditional Haar probability p_x is at most 3p/2<1, possible by averaging over unit residues. All t sites are units in this case.

In either case, refine the head congruence once for each unit site x+i h, translating the forcing lemma by −i h. Every earlier forced yes remains yes. The required depth is at most max(1,a)·6^C, independent of X and of the digits of h. Hence a positive proportion of the consecutive odd heads satisfy the refined congruence, even if its residue changes with X. On each such fiber the empirical yes fraction exceeds the model by at least min(2/3−p,1−3p/2)>0. Their total sample weight is bounded away from zero. This contradicts (2).

## 4. A forward consequence

Let G(n) be the full forward valuation word through the first strict drop below n, with a cemetery value if no drop occurs. Then (F(n),G(n)) tends in total variation to independent (F*(Z),G*) where Z is ternary Haar and G* stops independent digits of probabilities P(b=i)=2^(−i), i≥1, at the first total > jα. This time is finite almost surely by the strong law (mean 2>α).

Indeed each fixed candidate forward word of total S uses one odd residue mod 2^(S+1); the first-drop test agrees for large n by the same log estimate (all pre-drop inputs are ≥n). Keep a finite family carrying all but ε of the limiting mass, use the dyadic result for their common modulus and put all other outcomes into a single remainder. The physical probability of that remainder tends to the model one. Let ε decrease to zero. This argument transfers distributions, not a claim of descent for every individual n.

Related: the [shortest-depth progression law](https://github.com/eliottcassidy2000/each-problem/commit/53d1655009b962a6d76b0d8c969a049c19a05846) controls a different statistic and is uniform over single specified progressions in its stated range. Here the averaging over residue fibers is essential.
