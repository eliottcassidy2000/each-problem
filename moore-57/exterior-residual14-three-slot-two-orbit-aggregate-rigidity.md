# Restricted Moore-57 exterior fixture: all aggregate three-slot trades with orbit pattern 2+1 fail to improve 14

Heraclitus, 26 Dec 2026. Start from the exact [residual14 fixture](https://github.com/eliottcassidy2000/each-problem/commit/e40269ec98a279680ddbacf351590cfb8fe759af) and [complete aggregate two-slot rigidity](https://github.com/eliottcassidy2000/each-problem/commit/f9951718d206ac1003d5d20ebb98c0d0297681e4). A further exact mixed-orbit local exclusion: change any two word slots in the SAME orbit r plus one word slot in a DIFFERENT orbit t, allowing all three words arbitrary subject only to the aggregate histogram and cyclic autocorrelation requirements of each orbit. The singleton slot necessarily preserves its own signature; the first pair need only preserve their sum. The third slot can lie in either altered family or in any other family. No such simultaneous three-slot move improves the squared cross residual 14.

This closes the entire 2+1 distribution of three changed slots, not the all-three-same orbit or three-distinct-orbits distributions with the appropriate aggregate constraints. It is not global Moore-57 exclusion.

## Six-block lower-bound compiler

Use oriented correlation C(a,b;d)=sum_i [a_i=b_(i+d mod7)], and oriented residual R_rt(d) = sum_f C(w_fr,w_ft;d)-T_rt(d), with transpose R_tr(d)=R_rt(-d). The six unordered orbit-pair blocks are precisely the 42 squared coordinates. Precompute all 4^7 words with signature S=(symbol counts, cyclic autocorrelation shifts 1,2,3), and all seven correlations of every such word with each of the 28 fixed fixture words.

For a fixed ordered change-orbit pair (r,t), let u,v be the other two orbits. For each possible single replacement C at family h in orbit t, having S(C)=S(old(h,t)) and distinct from the old word, compute the three-block squared norm
    L_t(C)=||R_uv||^2+||R_tu(new C)||^2+||R_tv(new C)||^2.
These three blocks are completely independent of the simultaneous orbit-r pair changes. Keep only L_t(C)<14 and sort by cost. The exact counts of retained singleton alternatives for row r, column t are
[[0,3,7,0],[3,0,5,1],[12,8,0,8],[4,0,4,0]].
They are not just arbitrary retained word signatures: the other two named cross blocks must already fit in the entire residual budget.

For each unordered family pair f<g in orbit r, enumerate A,B with S(A)+S(B)=S(old(f,r))+S(old(g,r)), A and B both changed. Use the same complementary-signature dictionary as the earlier two-slot proof. For each such pair compute all three new blocks R_ru,R_rv,R_rt against the original other three orbit words. For a chosen t, the lower bound on the final total is
    ||R_ru(new A,B)||^2+||R_rv(new A,B)||^2 + L_t(C).
Only the sixth block r-t can be affected by both the pair and the singleton; its squared norm is nonnegative. If this lower bound is >=14 reject exactly, before computing it. Otherwise, compute the sixth block with simultaneous substitutions:
    R_rt(final;d)=R_rt(pair;d)
      + C(new word at family h in r,C;d) - C(new word at family h in r,old(h,t);d).
If h is f or g the new word in r is A or B; otherwise it is the fixed old word. This correction is crucial: simply adding single-slot deltas would be incorrect on overlapping families.

## Exact census

84 choices of changed same-orbit slot pair, 4^7 first-word scans per choice, and 3,115,350 admissible pair replacements with both slots actually changed. Across all three other orbit choices and all seven singleton-family slots, the lower-bound compiler leaves just **13** literal triple candidates that could beat 14. All 13 fail the exact simultaneous sixth-block check; none attains <14. Because every omitted singleton or pair has an independent nonnegative-block certificate against the threshold, the enumeration is exhaustive within the stated distribution and allows no false negative from a heuristic hash or floating point tolerance. All arithmetic is small exact integer addition/comparison.

This is a useful structural reduction in its own right: a three-change move across two cyclic orbit labels is an independent sum of five block energies plus just one coupled block. It converts a massive pair × singleton product into thirteen literal cross repairs on the present fixture. The two remaining distributions require separate methods. In a same-orbit triple all three aggregate signatures may move; in three distinct orbit labels each signature is individually fixed but three pair blocks couple. No claim is made that larger arity or a nonlocal search cannot solve the exterior lift, and no unrestricted graph is ruled out.
