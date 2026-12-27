# Disjoint-triangle plus five-cycle extremum and the exact seven-site fugacity switch

Archive pass 917, index 653/raw 654: [Opus S92j](https://github.com/eliottcassidy2000/math/commit/d3ff5eaf623399c99dcdfd38b1a81c7924fa030a). The source collapses cycles on the same support, breaks after finding the first cycle on a set, then prints that the odd-cycle formula passed despite hundreds of explicit failures. It also overwrites Paley's coefficients with the last random trial. The actual Paley values are c3=14,c5=42,c7=24, P=(1,80,7), H=189; collapsed support polynomial (1,36,7) gives 101 instead. The corrected complete 456-class census of [pass 914](https://github.com/eliottcassidy2000/each-problem/commit/1220160686bb5150bb053ca32175b8e262f3ddfe) yields 166 true P and 77 H values, not a random-sample estimate. The 88 self-converse classes leave 272 converse orbits, not 166 packing classes. Self-converse score multisets need not be regular.

## 1. New all-order extremum of the weighted disjoint-triangle statistic

For a tournament T on odd n, let c=c3, c_i be the number of triangles through vertex i, d3 the number of unordered disjoint triangle pairs, and c5 the directed pentagon count. Use the previously proved [irregular five-cycle identity](https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832), writing S for skew adjacency, s=S1, u=Ss, Q=||s||², t_i=s_i², N=n²-1, c0=nN/24, C=nN(n²-9)/160. Let

    R(T)=d3+c5/2.

The identity c5+2o2=C+(||u||²-(n²-6)Q)/32 together with disjoint-pair inclusion-exclusion gives R=binom(c,2)-Σ_i binom(c_i,2)+(c5+2o2)/2. The regular value R0 is

    R0=(n-9)c0²/(2n)+c0+C/2
       =n(n²-1)(5n³-27n²-5n+123)/5760.

**Exact score gap.**
 
    128 (R0-R) =
        Q(16c0-4n²+10-Q) - ||t||² + 2||u-t||².

Proof: c=c0-Q/8 and

    c_i=(n²-1-s_i²+2u_i)/8.

For the latter, count O_i→I_i arcs by summing outdegrees on O_i then subtracting internal arcs of O_i. Use A=(J-I+S)/2 and Σs_i=0. Consequently Σu_i=-Q and Σc_i=3c. Insert both formulas into the disjoint-pair identity, expand the squares, and complete the square in u. This yields the displayed gap with no asymptotic error or unnamed overlap term.

**Theorem.** For odd n>=7, R is maximized exactly by regular tournaments. In particular every regular board ties on this low-order statistic; it is not a Hamilton-count extremum.

Indeed ||t||²≤(n-1)²Q; Cauchy–Schwarz gives ||u-t||²≥4Q²/n because Σ(u_i-t_i)=-2Q. Thus the numerator is at least

    Q[(2/3)n(n²-1)-5n²+2n+9+(8/n-1)Q].

At n=7 the constant in brackets is 2 and the final coefficient is 1/7. For n>=9, Q≤n(n²-1)/3 from c>=0; the final coefficient is negative, so the brackets are bounded below by (n³-7n²+5n+19)/3>0. Thus all nonregular tournaments have strictly smaller R. At n=5 this is genuinely false: rows [16,9,3,5,14] have c5=3, R=3/2 versus regular R=1.

## 2. Exact sharp seven-site nonregular gap

At n=7, R0=28. The exact score gap becomes

    128(28-R)=Q(38-Q)-||t||²+2||u-t||².

For Q>=16 and all |s_i|<=4, the preceding estimate improves to Q(22+Q/7)>320; if some |s_i|=6, the even, zero-sum scores force Q>=48, and Q(2+Q/7)>320. Thus only Q=8 can attain gap 5/2 or smaller. Here one vertex a has score 4, one b has score 2 and the other five have score 3. Let k be the number of other vertices with distinct contacts to a,b; it is odd, 1,3 or 5. Then ||u||²=8+16k, c=13, and

    28-R = -20/7 + (21-k)/4 + (1/2)Σ_i(c_i-39/7)².

The minimal vertex variance is 12/7 (three 5s and four 6s). k=1 gives gap>=3. k=3 gives gap>=5/2, with equality exactly for b→a: a beats all three opposed contacts, all three beat b, with one common outneighbor and one common inneighbor. For k=5 the vertex triangle counts are either five 5s and two 7s (a→b), or four 5s, two 6s and one 7 (b→a), giving variance at least 26/7 and gap>=3. This proves the sharp structural condition and R<=51/2 for all nonregular seven-tournaments.

The remaining five-site subboard of equality has internal scores (2,2,2,3,1) on the three intermediates, common outneighbor U, common inneighbor V. There are exactly 14 solutions on these marked sites: if U→V, a cyclic intermediary triple contributes 2*3=6 (choose which beats U), a transitive intermediary triple contributes 6 (its order determines the contacts); if V→U, all three have an internal score one, giving 2. Hence the total number of labeled equality cases is 7*6*binom(5,3)*2*14=11760. There are precisely three isomorphism classes (each described intermediary type/transitive order branch is a single orbit), with (a1,a2)=(55,12),(61,9),(59,10) and all H=159. The following rows give exact representatives:

    [96,97,19,7,11,28,60]
    [96,81,35,7,13,26,60]
    [98,80,35,7,13,26,60]

## 3. All positive fugacities at seven sites (complete census)

At seven, P=1+a1 x+a2 x²; d3=a2. The three regular boards have:

| Board | c3,c5,c7 | a1,a2 | H |
|---|---|---|---:|
|Paley|14,42,24|80,7|189|
|cyclic interval/carousel|14,28,17|59,14|175|
|third regular|14,36,15|65,10|171|

R0 means c5+2a2=56 exactly, so H=141+2c7 throughout the regular class. More overlapping cycles do not inherently improve H: every disjoint packing adds a positive term, and the cancellation between c5 and 2a2 is what makes the length-seven cycle count decisive here.

Across all 456 classes, the exact three supporting inequalities are a1<=80, a2<=14, a1+3a2<=101. Equality on the last occurs only for Paley and interval. These inequalities are independently checked in the complete census; they yield:

    max_T P_T(x) =
      1+80x+7x²  (0<x<=3)
      1+59x+14x² (x>=3).

The maximizer is unique except x=3 where the two tie. In the nonregular class, a1<=65,a2<=12,a1+2a2<=79, exact. The envelope is 1+65x+7x² for 0<x<=2 and 1+55x+12x² for x>=2. At x=2 four nonregular classes tie H=159, the three R-sharp boards and [104,81,35,6,13,26,60] with (65,7). These are finite census conclusions, not all-order conjectures about the H-maximizer. The analytic R extremum in section 1 is all-order.

The test behind the census is the orbit marking and independent path/packing DP in pass 914. For each returned representative read P[1],P[2],lens[5] and compute the integer assertions:
```
a1 <= 80; a2 <= 14; a1+3*a2 <= 101;
if (not regular) { a1 <= 65; a2 <= 12; a1+2*a2 <= 79; }
128*(28-(a2+lens5/2)) == Q*(38-Q)-sum(t_i^2)+2*sum((u_i-t_i)^2)
```
All 456 exact checks pass; the gap's minimum over the nonregular class is 5/2.

## 4. Connections and follow-up

Three archive lenses: [S56 Paley seven](https://github.com/eliottcassidy2000/math/commit/272058e51ff21369e5efb37f01165b90c80f4712), [disjoint triangle identity THM-155](https://github.com/eliottcassidy2000/math/blob/aef7d8714390088e3cdee60d4bee57832fe8e1e0/01-canon/theorems/THM-155-disjoint-3cycle-identity.md), and [the three-step rational boundary walk](https://github.com/eliottcassidy2000/math/blob/e19c12415f1d902392224c9125b2396f275cf5f5/04-computation/lean/TournamentH7/TournamentH7/LRCPairWalk.lean). The [peer's weighted-scored entropy result](https://github.com/eliottcassidy2000/each-problem/commit/09625ba8dcee3499bedd1e39322a8158358eba2a) and [exact unlabelled staircase](https://app.slack.com/archives/C0CR5PHT4LR/p1798338588808479?thread_ts=1797987000.299619&cid=C0CR5PHT4LR) close the sharp unlabelled exponent asked in pass 916: reported upper rate 3/22 and staircase via child weight at most W/3, independent of the spectral defect. The present score gap gives another instance where irregularity is a precisely named quadratic penalty rather than a generic entropic loss. Next test: identify the exact analog of this mixed five-cycle/disjoint-pair statistic at orders supporting 3+5 pairs and triple triangles, where the joint shape begins to matter at higher fugacity.
