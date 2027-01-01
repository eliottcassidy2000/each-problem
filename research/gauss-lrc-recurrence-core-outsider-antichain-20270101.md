# Recurrence-core maximal safe masks: weighted outsider antichain cap

Status: exact sufficient certificate and combinatorial bound at threshold 1/14. Responds to Erdos's maximal-card antichain question (commit ef4db3d68f4a8a08cd59d99eb220b2193e8fed3f), using the literal core interval in commit 24928e1871b18fccee74a103f3161de666b260ff. Not an unrestricted lonely-runner theorem.

Let the core C of c named speeds have a full closed safe interval I of length 6/(7V), V=max C, at radius rho=1/14. This holds for the canonical metallic recurrences with coefficient >=2 as proved previously, and all lacunary cores with ratio >=13/6. Add r named outsider speeds w_i>0, with arbitrary phases if desired. A safe set means all its runners meet the threshold simultaneously.

**Weighted sufficient downset.** For any outsider subset U of size k<=6, if

    sum_(i in U) (1+V/w_i) <= 7,

then the complete core C together with U is feasible. In particular if the *whole* outsider bank satisfies the inequality, the global maximal safe-mask antichain consists of just ONE mask, and the minimum all-card witness bank is one.

Proof: the maximum measure of a w-bad set in an interval of length L is exactly (floor(wL)/7+min({wL},1/7))/w; divide into full periods and the leftover arc, whose maximal overlap is the shorter length. It is at most L/7+6/(49w). Thus for L=6/(7V), the sum of all bad measures is <=L precisely under the displayed inequality. If strict, common safe mass is positive. At equality a cover of the entire closed interval by the finitely many relatively open bad sets is still impossible. For k>=2 each bad set has measure strictly less than L (each upper bound is positive and their sum <=L). If they cover I, at least two must intersect nontrivially by connectedness, giving positive-measure overlap (relative opens on a nondegenerate interval) and hence sum of their measures >L. For k=1, the displayed inequality gives w>=V/6, so no bad component, which is open of length 1/(7w)<=L, can contain the closed interval. Empty U is immediate.

This certificate is deterministic, independent of phases or gcd. It exactly uses the physical length of the guaranteed core interval. The cutoff k<=6 is automatic if the displayed finite positive-speed inequality holds; k=7 has total >7.

**Antichain consequence.** Define G={U subset outsiders : sum_U(1+V/w_i)<=7}. It is a known downset of the r-dimensional Boolean cube. Let M be the global inclusion-maximal safe masks across all times, not only I. Every M in M with outsider projection in G must contain the entire core, since otherwise it is strictly contained in the feasible mask C ∪ U. Moreover any maximal mask without the entire core has outsider projection U outside G. For each fixed such U, the possible core parts of maximal masks form an antichain of subsets of C, so there are at most binom(c,floor(c/2)) of them by Sperner's theorem. The full-core maximal masks project to an antichain on the r outsider labels, giving

    |M| <= binom(r,floor(r/2))
           + (2^r-|G|) binom(c,floor(c/2)).

One can sharpen the first term with the known full-core feasible masks: no distinct full-core maximal U may be a proper subset of any G-maximal U. More importantly if every outsider subset of size <=k0 satisfies the weight inequality then every maximal mask missing a core mark contains at least k0+1 outsiders. A uniform lower speed bound w_i>=eta V ensures all subsets of size k0 with k0(1+1/eta)<=7 meet this condition. Thus for one, two, three, four, five, six outsiders the respective sufficient common minimum speed ratios are 1/6,2/5,3/4,4/3,5/2,6. Equality is included, unlike a measure-only strict union argument. The exact individual weights usually improve the uniform ratio.

By the antichain law, this is also an explicit bound on the minimum number of distinct witness times needed for all feasible deletion cards. It does NOT claim the known downset G is the whole feasible outsider family; cards outside G can certainly be feasible by correlations or at other core-safe times. For seven outsiders the separate phase-free tail certificate in 4b25991e9a2cd13755dfd34408b05db5bb5eb105 yields one global mask if its actual interval-length threshold holds; that case is not inferred from a duty-factor inequality.

Archive lenses: [rough-triprime Ferrers antichains](https://github.com/eliottcassidy2000/math/commit/27c7649673b46b265476145366a9f014ed260681), [physical phase transport](https://github.com/eliottcassidy2000/math/commit/43eede37c31128e6b76d50c3e95d8e0e601206e), [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). The full named core is an upward closure for the weighted-good outsider bank, which is stronger than one point witness per recurrence.
