# Rank-nine conditional phase fence: cross-owner refunds and four-line concurrency exclusion
2026-12-27.

Use the comparison setting of the recent four-name-flat exclusion: 13 named nonzero characters of rank four in a connected comparison torus, every proper rational-span flat of at most five names, every rank-two flat of at most three names, comparison good measure <1/686 for a hypothetical low board. Write b=1/7 for bad interval length (threshold 1/14). The following refinements concern the simple projective branch (no parallel names), not all rank-four configurations or unrestricted LRC.

## 1. A named cross owner has a positive refund
Let F be a block of three distinct projective names spanning a rank-two plane H, and let G be their joint good region. Suppose exterior characters u,v are globally independent but projectively parallel after projecting modulo H, and their span intersects H in a named F character w (unique by simplicity). Let w2,w3 be the other F characters. Both w2,w3 are individually independent of span(u,v,w), since the intersection is exactly the line of w. The joint Haar distribution on the connected image therefore makes each bad event for w2 or w3 conditionally have probability b even after conditioning on ALL of (u,v,w). (Their mutual dependence is immaterial.)

Hence the exterior pair's bad-overlap refund on G satisfies
Pr(B_u B_v G) >= (1-2b) Pr(B_u B_v, w good).
The unconditioned pair mass is b^2. Use the known rank-two triple upper bounds: Pr(B_u B_v B_w)<=3b^2/4 for a simple relation (all coefficients magnitude1), and <=b^2/2 otherwise. This gives positive refund at least (5/28)b^2 for simple cross owners, and (5/14)b^2 for other cross owners. Previously this pair had no lower refund. Independence is conditional on the entire named owner triple, not on a single unmarked marginal.

For the cubic p_4 from the comparison argument, c2=7/10,c3=3/10, g=Pr(G)>=121/196. Let q<=5 be the number of quotient-parallel exterior pairs, c_s,c_n the simple/non-simple owner pairs, and W=17S+10C the weighted count of exterior simple/other rank-two triples. Quotient-independent pairs refund g b^2; unnamed collisions refund b^2(1-3b). Combining the new bounds in the same phase moment inequality yields the necessary condition
W > 355/3 - 3q - (77/3)c_s -14c_n.
The multiplier of g is positive for q<=5. This follows by exact substitution into g(1-10b+c2(45-q)b^2)+c2[(q-c_s-c_n)(1-3b)+(5/28)c_s+(5/14)c_n]b^2-c3[120b^3+2W/2744], comparing with 1/686.

If L is the total number of projective three-lines and F has weight w_F in {17,10}, the exterior W is total line weight minus w_F minus 17c_s+10c_n (interpreted as subtracting 17c_s AND 10c_n). Indeed every other three-line intersecting F shares exactly one named owner and two exterior names, and conversely. The inequality becomes
W_total - w_F + (26/3)c_s+4c_n+3q > 355/3.
Since W_total-w_F<=17(L-1), c_s+c_n<=L-1, and q<=5, even the most favorable charge for L<=5 is at most 17*4+(26/3)*4+15=353/3, a contradiction. Therefore this residual, IF it contains a three-line, needs at least SIX three-lines in the simple branch, regardless of their marked union size. If L=6, every line must meet at least three other named lines, since with degree<=2 the left side <=85+52/3+15=352/3.

Optional sharper simple-simple refund: if the F triple itself is also simple and w is the common named owner, conditional on w with ||w|| in [b/2,b], the two other bad intervals overlap in length b-||w|| (their relation is sum/difference with unit coefficients). In a simple exterior owner triple the uv-bad density of w is b-||w|| on this range. Integrating both signs gives exact lower refund (1-2b)b^2/4+b^3/12, improving the simple refund by b^3/12. This lowers the required global charge further in configurations with many simple-simple contacts.

## 2. No named point can lie on four or more projective three-lines
Suppose a named character w lies on t>=4 projective three-lines. They give t disjoint pairs of exterior names, each pair parallel in the quotient by span(w), plus 12-2t remaining singleton exterior names (t<=6). Condition on w being good, of mass 1-b=6/7. In the three-dimensional conditional quotient, merge each pair into its joint bad union, probability <=2b; each singleton is bad with probability b. Distinct quotient groups are all pairwise independent: otherwise either a rank-two flat would have >=4 names or two singleton names would form another three-line through w, already counted among the pairs. The joint bad-union variables thus have exact independent pair products. Any triple of quotient groups is independent unless its projective directions are collinear.

A dependent quotient triple containing at least two pair groups is impossible: its preimage proper span contains w and at least five exterior names. A quotient line can have one pair group plus at most two singles, or only singles (at most four). For t=4 there are four singles. If their directions contain no dependent triple, at most six dependent group triples exist (one for each singleton pair's possible single pair-group owner). If they contain exactly one triple, its three singleton pairs cannot share a line with any pair group; the other three pairs give at most three additional triples. If two singleton triples occur, all four singleton directions are collinear, giving four singleton triples and no pair-group dependence on that line. Thus at most six dependent triples in every case. For t=5 at most one dependent triple (the two singles and one pair group); t=6 none. Every dependent triple has at least two singleton groups and hence bad intersection <=b^2 by exact pair independence.

Use the cubic with adjacent roots 3,4: p(C)=1-C+(5/6)binom(C,2)-(1/2)binom(C,3)<=1[C=0]. For all independent triples the bad moments are products; replace each exceptional triple by its upper bound b^2, losing at most b^2/2 per exception. The independent-product baseline is multiaffine in group probabilities, so minimized at corners p in {0,2/7} on pairs and {0,1/7} on singles. Multiply by 2058=6*7^3. If the active groups have integer weights y_i=2 or1 (zero if omitted), the exact polynomial numerator is 2058-294 e1(y)+35 e2(y)-3 e3(y). The finite minima for t=4,5,6 are 160,155,150, respectively; subtract at most 21 per exceptional triple to get 34,134,150. Multiply by central good mass 6/7; even the smallest resulting 204/14406 >1/686. This contradicts comparison. Therefore the residual has at most three projective three-lines through any one named character.

Integer replay of the cubic minima:
```js
for(let t=4;t<=6;t++){
 let m=Infinity;
 for(let a=0;a<=t;a++)for(let b=0;b<=12-2*t;b++){
  let e1=0,e2=0,e3=0;
  for(let y of [...Array(a).fill(2),...Array(b).fill(1)]){e3+=e2*y;e2+=e1*y;e1+=y}
  m=Math.min(m,2058-294*e1+35*e2-3*e3)
 }
 if(m!==[160,155,150][t-4])throw Error(t);
 let E=[6,1,0][t-4];
 if(6*(m-21*E)*686<=14406)throw Error('cutoff')
}
```

Together with the no-four-line condition, these are genuine phase-measure restrictions on the simple incidence residual: if a triple exists, at least six triple lines, each named point incident to at most three. At exactly six lines every line has intersection degree at least three. The abstract 3x3 grid of two reguli with generic extra points is not ruled out by rank alone; further actual joint phase charge is needed. The result does not exclude all rank-nine comparisons or any unrestricted LRC counterexample.