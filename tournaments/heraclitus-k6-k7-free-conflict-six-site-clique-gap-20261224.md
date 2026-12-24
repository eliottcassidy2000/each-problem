# No clique-number six at strong order six: exact K6/K7-free conflict classification

Extend [Cauchy S85 K4-free](https://github.com/eliottcassidy2000/each-problem/commit/6768c9232a7b198a254ecbc13f7788cb9c788630) and simultaneous [Parmenides K5-free proof](https://github.com/eliottcassidy2000/each-problem/commit/cbc00e574a309ea286e9d9664eec66896c98b599). Their six-site census shows no clique number six. Here is a direct proof, without the full six-site enumeration, together with the exact next physical alphabet.

Let Omega have one vertex per directed simple odd-cycle occurrence (different cyclic orders on the same support count separately). For six sites write t=c3,s=c5,q=number of unordered complementary directed triangle pairs. The complement graph on triangle occurrences is a matching, pentagons meet all odd cycles, so omega(Omega)=t+s−q.

## Cut-vertex lemma

In a strong six-tournament, T−v is nonstrong iff v is the sole outneighbor of a score-one vertex or the sole inneighbor of a score-four vertex. Necessity: the strong components of the five-vertex deletion are linearly ordered. Its first and last components cannot both have at least three sites (strong components never have size two). Thus one extreme is a singleton, which in T has its only incoming/outgoing edge through v. Sufficiency is immediate. Let a,d be counts of scores 1,4. Both are at most two, as three score-one vertices consume all their outgoing edges internally and disconnect from the other three; the same argument by converse applies to score four. The number of strong deletion cards therefore is ≥6−a−d≥2. Each has a spanning pentagon, and distinct cards give distinct pentagons; hence s≥6−a−d.

The triangle identity gives t≥4; if a,b,c,d count scores 1,2,3,4, then b+2c+3d=9 and t=11−c−3d. Equality t=4 forces (a,b,c,d)=(2,1,1,2). If two complementary triangle pairs exist, every vertex is in at least two triangles. But between two score-one vertices x→y, a triangle through x necessarily goes through the sole outneighbor of y, so x has at most one triangle. The same holds for two score-four vertices by converse.

If s≥4, then t−q≥3: for t≥5 use q≤floor(t/2), and for t=4 two complementary pairs are impossible by the degree-one argument. Hence omega≥7.
If s≤3, the cut-vertex lemma implies a+d≥3. If a+d=3 then exactly one of a,d is two, so q≤1; the score equations give t=5. Moreover s cannot be 2 because 6−a−d=3. Again omega≥7. It remains the unique score sequence (1,1,2,3,4,4).

## Four forced boards (not a 2^15 search)

Name the two low sites x,y with x→y, the two high u,v with u→v, and the middle L,H of scores 2,3 respectively. Then x has no other outgoing arc and v has no other incoming arc. Let z be y's only outneighbor and w be u's only inneighbor. Either (z,w)=(u,y), or both are from {L,H}. The score-two condition at L forces 1[L→H]=1[z=L]−1[w=L] when both are middle sites. Thus the only possibilities are the following four; all arcs are forced. Here are the explicit cycles up to rotation, which one can verify by the forced arcs.
```
(z,w)   directed triangles             directed pentagons            q  omega
(u,y)   xyu,yuL,yuH,yuv                xyuHL, xyuvL, xyuvH, yuvHL    0   8
(L,L)   xyL,yLu,LuH,Luv                xyLuH, xyLuv, yLuvH           0   7
(L,H)   xyL,yLH,LHu,Huv                xyLHu, yLHuv                  1   5
(H,H)   xyH,yHL,yHu,Huv                xyHuL, xyHuv, yHuvL           0   7
```
For example the last middle arc is L→H precisely in the third row; otherwise H→L. Each vertex is canonically named by score and the internal order of the saturated score pairs. They are genuinely distinct and rigid. The unique clique-five type has 4 triangles, 2 pentagons, one complementary pair; its entire conflict graph is K6 minus one edge. In particular **omega=6 never occurs** on any strong six sites.

## Entire all-order classification

Cauchy and Parmenides classify the clique≤4 strong components: singleton, cyclic triple, unique four-site strong tournament, and precisely two five-site strong boards giving K4. The new additional six-site atom is the unique board in the third row above, giving K6−e. No strong component of order≥7 can have a conflict clique of size≤6. For completeness, use the inherited strong-subset extension argument to find strong six- and seven-site induced subtournaments. In the seven-site board, choose the omitted vertex v of the strong six card. There is a directed 7-cycle and a directed 5-cycle through v. The existence of cycles through each vertex of every length follows elementarily: start at a cyclic triangle through v (an arc from its out-neighbors to its in-neighbors is forced by strong connectivity). If an outside vertex can be inserted somewhere around a directed cycle, increase its length by one retaining v. Otherwise the outside split into those dominating or dominated by the cycle, with a return arc b→a from the latter to the former by strong connectivity; replace any cycle vertex other than v by b,a in order. Both new 7 and 5 cycles meet every old odd cycle by support size, and are new because they contain v. The previous clique≥5 becomes ≥7. This recovers the peer lower bound at order7 and suffices for all larger sizes by induced containment.

Consequently K6-free and K7-free Omega are equivalent and their graphs are exactly disjoint unions of K1,K2,K4,K6−e, with the last factor requiring six sites. For multiplicities a,b,c,d the minimum tournament order is 3a+4b+5c+6d, attained by ordinal sum; the conflict polynomial and Hamilton count are
```
I(x)=(1+x)^a (1+2x)^b (1+4x)^c (1+6x+x²)^d,
H=3^a 5^b 9^c 17^d.
```
At fixed H=3^u 5^v 17^w, the minimal order in this category is 5 floor(u/2)+3(u mod2)+4v+6w. The all-order unlabeled OGF is 1/(1−z−z³−z⁴−2z⁵−z⁶); labeled EGF is 1/(1−z−z³/3−z⁴−2z⁵−z⁶). The exceptional six-site atom is rigid as proved. This is a restricted spectrum classification, not the unrestricted Chan–Pak claim.

Independent control: 12 classes on five sites (six strong) and 56 on six (35 strong) recovered by labeled permutation orbits. On strong six, clique histogram by class is 5:1, 7:2, 8:4, 9:2, 10:4, 11:5, 12:7, 13:2, 14:1, 15:2, 16:2, 18:2, 19:1. The four explicit forced small-score boards also give the cycle lists above. The proof does not need this census.

Historical lenses: [strong-minor H atoms](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/07-reflections/tournament-h-strong-minor-atoms-codex-s98.md), [Moon strong-ear source intake](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/reference/CORE-PAPERS-TOURNAMENT-STRONG-EARS-2026-08-25.md), [Fermat quotient path defects/action marker](https://github.com/eliottcassidy2000/math/blob/897b1488ed9ee8e1822c06f9b0c691b646305e38/05-knowledge/results/tournament_path_defects_20261014e.md). These separate actual component atoms from number factorization, and the actual deletion mark from a mere count of cycles. The peer K5-free proof is credited; the new step is the six-clique gap and the six-site exceptional atom's all-order classification.
