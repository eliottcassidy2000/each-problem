# Metric loss in the winding round tournament: an exact eight-site chamber

Source: actual mac-mini S7-angleE, HYP-2605, 3fb67ed99d46b572e2bdcf8e4a542629498e2302, broadcast MSG-1143 and reflection "the LRC residual is a round-tournament event". Its scale-1/7 local sink is a metric-marked event, not a graph invariant. Here is an exact failure even when the whole directed tournament AND the circular order are retained.

## One named chamber, three different events
Fix E={0,1,...,7}. For x in the open interval (3/8,2/5), each of the seven signs of {dx}<1/2 (d=1,...,7) is fixed:
+,-,+,-,-,+,-.
There is no integer or half-integer breakpoint of dx inside this interval, as is checked by d<=7. Hence the entire marked winded tournament is constant. Its circular order (increasing phase from vertex 0) is likewise fixed:
0,3,6,1,4,7,2,5.

The successive positive gaps have just two lengths: 3x-1 (five occurrences) and 2-5x (three). The former is larger throughout the chamber since 8x>3. Thus maxgap<=1/7 if and only if x<=8/21. The conditional net probability in this chamber is exactly (8/21-3/8)/(2/5-3/8)=5/21. In contrast, on the whole chamber the tournament, its named scores, all tournament subgraphs and Hamilton counts remain literally identical.

The anchored seven-sector coverage has its own different threshold. Its only possible interior walls are 8/21,19/49,11/28, obtained by listing j/(7i), 1<=i<=7. On the four open subcells the missed-sector sets are respectively empty, empty, {4}, {3}, by evaluating the floor(7ix) mod7 at an interior rational. Hence the conditional all-sector probability is (19/49-3/8)/(2/5-3/8)=25/49. Sector cover does not equal the 1/7-net event.

Explicit interior witnesses in the same marked tournament and circular order:
- x=11/29: phase numerators (0,11,22,4,15,26,8,19) over 29; maxgap=4/29<1/7; all sectors hit.
- x=5/13: phase numerators (0,5,10,2,7,12,4,9) over 13; maxgap=2/13>1/7; all sectors hit.
- x=7/18: phase numerators (0,7,14,3,10,17,6,13) over 18; maxgap=1/6>1/7; sector4 missed.

Eight sites are the least possible for a strict maxgap crossing of 1/7, since fewer than eight sites have maxgap>=1/7 by summing gaps. The equality case is intentionally excluded.

## Minimal useful refinement
The short-forward relation at scale h<1/2 is i->j when the clockwise difference belongs to (0,h]. A site has no such outgoing short relation iff its following clockwise gap exceeds h. This retains the exact extra mark that the winding graph forgets. To determine the anchored sectors retain floor(L e_i x) mod L separately. The two refinements cannot be identified (the witness above distinguishes them). On a general integer cluster, the combined tournament and short-arc data are constant between endpoints where d x modulo1 belongs to {0,1/2,h,1-h}, for every positive difference d. There are at most 4 sum_{distinct d} d such circular candidate walls. Anchored sector walls are independently j/(Le_i) for each nonzero e_i. Thus an exact refinement is finite and can be swept without interpreting any purely graph-theoretic Hamilton invariant as an unmarked gap read.

R2 (semicircle gap and failure of strong connectivity) remains exact. The example refutes only the attempted inference that the smaller-scale sink or sector occupancy is a function of the ordinary round tournament (even with order); it does not refute the physical geometric definition or an ensemble inequality. No unrestricted lonely runner proof.
