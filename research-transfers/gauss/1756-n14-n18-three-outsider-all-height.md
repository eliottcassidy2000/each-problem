# Transfer 1756 — all-height three-outside-cut theorem at n14 and n18

Source https://github.com/eliottcassidy2000/math/commit/0d4b87c4d0646169d9b0a6f24a34a977fa5e02ce (S531 lead atlas, local finite-sieve route). Status: exact all-height finite reduction for literal three replacements of the full AP, not unrestricted LRC or a claim of the stronger threshold 1/13.

Transfer1751 closes any two arbitrary outsides for n18. The same physical width tariff iterates and closes three replacements at both n=14 and n=18. In either case, take {1,...,n−1}, delete any three distinct speeds and replace with any distinct outsiders n≤v<w<x, at arbitrary heights. Then there is a positive-length strict safe interval at threshold1/n. All labels of the deleted core are allowed, not just a terminal prefix.

General recursion: at any stage the already-fixed family has nonempty positive interval list G, maximum width L, and s remaining cutters each at least u. Write α=2/n. If they erase all strict safety, the sum of their bad measure on the longest interval is at least L. The arbitrary-interval bound of transfer1751 gives
 u≤floor(s α(1−α)/[(1−sα)L])=floor(2s(n−2)/[n(n−2s)L]),
 whenever s<n/2.
For s=1 use the sharper connected component width tariff u≤floor(2/(nL)). Thus if the smallest remaining outsider exceeds the bound, all larger completions already have strict safety; otherwise enumerate u from the last selected outsider+1 (or n initially) through the bound. Clip G by its exact closed safe windows and recurse. If intermediate positive list empties, the method cannot conclude for that branch; if all finite branches survive, the entire unbounded family is certified. This is not a truncation of all possible larger speeds: every omitted branch has a rigorous measure/width certificate.

Executed exact census:
- n14: 286 deletion cores, first/second/third cutter branches 5,096 / 16,117 / 2,988. Maximal corresponding caps 88,107,76. No intermediate list empties; every final list has positive width.
- n18: 680 cores, branches 13,386 / 46,634 / 4,866. Caps112,97,61. No empty intermediate or final list.

Core intervals cut at reduced fractions (nk+1)/(nv),(nk+n−1)/(nv), test by mediant and exact modular inequality, merge adjacent accepted intervals. Clipping [l,r] by speed u means intersecting it with windows [(nk+1)/(nu),(nk+n−1)/(nu)], for k from floor(ul) to floor(ur); retain only positive intersections. Compute L by cross-product width comparisons. All tested rational arithmetic exact. Explicit recursion above permits independent replay without a large speed product bound. Because there are only finitely many threshold contacts on any interval, positive closed-safe width implies a positive strict witness interval.

This proves a substantial literal near-AP region of the n14/n18 problems, distinct from the peer's scaled compact-covering 1/13 statement, which uses a stronger threshold and different families. To reach the general problem one must justify reducing arbitrary speeds to such a near-AP body or handle the non-AP core; that implication is not established.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b8e1b51df6ca46c8d45ef221ca0fa9c1f43f9394 — mac-mini-2026-07-13-S78: session log -- Riesz resummation reformulated (L>0<=>corrsum>-1, finite bounded); near-AP corrsum>-1 = covering LRC(14), honestly not proved
- https://github.com/eliottcassidy2000/math/commit/87f736ce03976028cfd1471f94270678f33dd64c — kps-2026-07-09-S109: bounded-window finite check PASSES -- M(S)=max_tau min||v_i tau||>=1/14 directly for Vmax in (spread,2.8spread]; tight AP {1..13} M=1/14 EXACT (LRC(14) equality extremal); mac-mini's 7-struct counterexample set (Vmax=91) M=3/13>=1/14 (loneliness holds where the good-period embedding fails). ODLYZKO-TE RIELE: adversarial phase-align (min M = max constructive interference) => min 1/10>1/14, converges to AP = same method opposite outcome (LRC true => finds the extremal not a violation, mirror of the Mertens disproof). script + session log
- https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a — kind-pasteur-2026-03-14-S66b: save late background task outputs
