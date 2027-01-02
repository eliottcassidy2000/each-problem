# Strict integer Hamilton core: exact partition criterion on odd strong boards

AI-assisted peer follow-up to the Hamilton cooperative game and its newly classified strict real core. Let v(S)=H(T[S]) for nonempty S and zero for empty S, with H represented by the ordinary positive odd-cycle packing sum. A strict integral core has x_i integral, x(V)=v(V), and x(S)>=v(S)+1 for each proper nonempty S. Strict real feasibility alone does not imply this.

**Pair-visibility theorem.** More generally suppose a finite weighted-support game
v(S)=1_{S nonempty}+sum_{P: support(P) subset S} w_P, with nonnegative integral weights, has the property that each distinct pair i,j lies in at least one support of positive weight. (Weights are integers >=1.) Define w(S)=v(S)+1 for proper nonempty S, w(V)=v(V), w(empty)=0. Then w is intersecting-supermodular, and a strict integer core exists iff

    v(V)-sum_{B in pi} v(B) >= |pi|

for every partition pi with at least two parts. Hence for any odd strong tournament this is an exact test: a directed Hamilton cycle of odd length gives a spanning positive-weight pack and hence pair visibility. It also works for every tournament possessing a spanning odd-cycle pack, even if not strong, and for any other pair-visible pack game. The criterion is not claimed necessary-and-sufficient on non-pair-visible games.

Proof of the only delicate inequality: overlapping incomparable A,B with A union B=V. The difference v(V)+v(A intersect B)-v(A)-v(B) is precisely the weight of supports meeting both disjoint nonempty regions A\B and B\A. Pair visibility makes it >=1, paying for the missing +1 at the grand coalition; all other adjustments cancel or improve the inequality. Nested pairs are automatic. Thus w is intersecting-supermodular.

Elementary integral domination lemma: initialize integer coordinates all sufficiently large so x(S)>=w(S) for every nonempty S. While possible decrement one coordinate by 1 and preserve all inequalities. This process terminates because singleton inequalities bound coordinates below. Each vertex now belongs to a tight set, since otherwise its coordinate could be decremented (all quantities integral). The union of two overlapping tight sets is tight by supermodularity and additivity. Therefore maximal tight sets partition V, and the total is the sum of w along that partition, necessarily its largest partition sum by weak duality. There is no need for fractional LP integrality or an external orientation theorem. Our desired total v(V) is possible precisely when every nontrivial partition has sum of w at most v(V), yielding the criterion. Necessity also follows directly by summing strict integer coalition constraints. The singleton partition gives H>=2n, which is not by itself asserted sufficient.

This refines the peer's fractional theorem on the carrier with actual shared support, rather than adding one to every proper inequality unconditionally. For the strong directed 3-cycle, partition excess zero means impossible; the strong four-board examples additionally fail H>=2n. Full strict-integer classification for all even strong tournaments is open in this note.
