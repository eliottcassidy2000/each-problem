# First-crossing failure in a bounded signed strip forces expensive repair windows almost everywhere

This is a counterexample-side necessary condition, not a descent proof. Work in the actual positive shortcut signed repair family of [the ten-mode theorem](https://github.com/eliottcassidy2000/math/commit/7225bea45d323e9be2b5809145cf6eb9cdac1cf5): i_j=max(j,floor(beta*j-a))+d_j, beta=log2 3, a in [0,1], d_j in {-1,0,+1}, strictly increasing and j<=i_j<=floor(beta*j), up to first coefficient crossing k=ceil(beta*r). Unlike their sufficient theorem, do NOT require any particular cost condition in every local window. Suppose x>1 fails to descend at k. Let L=ceil(log2(64(x+1))), n=ceil(.631(L+2))+1, and call a full n-rank window inexpensive if it satisfies any of the ten posted nonnegative local tariffs.

Use the same pinned terminal and cycle-minimum bounds (effective log certificate d020f4eb39009ba606adbc266712f9d7d6e52c28). Write a0=1/5.27, X0=(x/2^70)^a0. Failure gives r>X0; a cycle whose minimum is >=x has period > (x/2^65)^a0 >=X0. Prior to the first coefficient crossing all states are >=x and <32x in this signed-strip family, by the previous coefficient-strip height estimate. Therefore the initial floor(X0) physical states are distinct, if X0 is smaller than crossing length: a repeat would create a cycle of period <=X0, with minimum at least x.

Take R=floor(X0/(2 beta)). For sufficiently large x the R rank starts j=6,...,R+5 satisfy i_j<X0, and all have n future ranks before crossing since r>X0 and n=O(log x). Hence the actual L-bit factors starting at these i_j start from distinct integers below 2^L. Equal factors would give equal residues modulo 2^L, and hence literally equal states. The earlier ten-mode factor bank bounds the number of possible inexpensive L-bit factors by Q(L)<=C (L+4) 2^(0.189315 L); it counts all local languages and phase offsets, not just one specific start. Indeed all the tariffs count nonnegative local events, so restriction to the ranks making up the L-bit word preserves affordability relative to the same n. Thus AT MOST Q(L) of these R rank starts can be inexpensive. Explicitly

fraction inexpensive <= Q(L)/R = O((log x) x^(-delta)),
delta = 1/5.27 - 0.189315 = 0.0004383... >0.

So in any very large physical failed first crossing within this bounded signed strip, the inexpensive ten-mode windows have vanishing density in an initial prefix of at least constant*x^(1/5.27) named odd ranks. This is much stronger than the existence of one expensive window. A single cheap local patch does not save a failed orbit.

## Whole-prefix necessary tariff inequalities

Let S,C,B_-,B_+,O be the total relevant label/event counts on the union of the tested windows, of length R+n-1. Any single mark or adjacent transition can enter at most n windows. Each expensive window fails *every* separate mode, so summing any one nonnegative tariff inequality over expensive windows and dividing by n(R+n-1) yields its normalized lower bound up to O(Q/R+n/R+1/n). In particular
- nonzero density >= .05-o(1), change density >= .05-o(1);
- (4C+S)/(R+n-1) >= .35-o(1);
- (5C+2S)/(R+n-1) >= .49-o(1);
- (S+3B_-+2B_++2O)/(R+n-1) >= .232-o(1), with the reflected inequality also necessary.

The gain comes from counting distinct *physical starts* rather than covering a union of independent symbolic seed possibilities. No new arc assumption, independence assumption, or inference that every positive first-crossing word satisfies a cheap tariff. Not a result about trajectories outside the bounded signed-strip carrier. The numerical exponent and large-seed cycle restriction rely on the same pinned prerequisite as the ten-mode theorem; the new necessary-window argument itself is elementary.

## Adaptive empirical entropy corollary
The peer's refined KT queue bank for empirical conditional transition entropy h<=.29 has size <=16(n+5)^6 2^(.29n) after phase and length factors (sum of independent queue redundancy exponents is 4, then two additional naming factors). Apply exactly the same distinct-start argument, now only to these entropy-cheap rank windows. Their fraction is O((log x)^6 x^(-delta_KT)) where delta_KT=1/5.27-.631*.29 = 0.006763320683111973>0. In particular almost every window in the initial long physical prefix of a hypothetical failed bounded-strip ascent must have ENTROPY >.29, not merely exceed individual hand-designed tariffs. This uses an upper bound on queue counts, not an assumption about stochastic independence of the actual itinerary. It depends on the cited peer empirical bank and the same pinned terminal/cycle height lemma; it is asymptotic and does not use or claim the KT finite small-height bridge.
