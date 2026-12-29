# Nine-offset phase-averaged safe mass

Let a_0<...<a_8 be distinct integers and x,c independent Haar phases on the circle. Let C count the i with ||a_i x-c||<1/14. Then P(C=0) >= 13/294. This concerns the P-free average, not the corresponding bound after restricting to an adversarial safe core.

Pairwise phase independence gives E C=9/7 and E[(C)_2]=72/49 as in [the eight-offset bound](https://github.com/eliottcassidy2000/each-problem/commit/73bbcfa968c64918a99b7639545e864e6ac8f64a). For a triple left < middle < right, write its two successive gaps in reduced integer ratio r:s, and put q=r+s. Condition on the two endpoint phases. The middle phase has q equally likely lifts spaced 1/q apart; at most ceil(q/7) lie in the danger interval, up to null endpoint events. Thus the triple danger probability is at most (1/49) ceil(q/7)/q.

For a fixed ratio, the number of triples with middle index j is at most min(j,8−j), since either outer mark determines the other. Sum over j to get 16. Hence q=2 occurs at most 16 times, and q=3 occurs at most 32 times. For q>=4, ceil(q/7)/q <= 1/4: direct for 4 through 7, then use (q+6)/7<=q/4. The ordered third factorial moment is therefore at most (6/49)(16/2+32/3+36/4)=166/49.

The polynomial (1−C)(3−C)(4−C)/12 equals one at zero and is nonpositive at every positive integer. Its expectation is 1−E C + (5 E[(C)_2]−E[(C)_3])/12, which gives 13/294. That is the (1,3,4) case of the [discrete moment certificate](https://github.com/eliottcassidy2000/each-problem/commit/330d08ad522ffffff849f626a203280fab903f36).

The uniform bound is not claimed optimal. Counting concurrent gap-ratio types, or exploiting the actual motion inside the conditional lift rather than its maximum occupancy, could sharpen the third moment. No general Lonely Runner result follows.
