# S185: the complete negative-intercept context inverse reduces to one terminal gate

2026-12-24. **Proved all orders, finite-exact applications; general terminal-gate impossibility remains unproved.** [S185](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S185.md) and [ordered-context barrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session185_proof_frontiers_20261104/mining/PROOF.md). The archive excludes ordered-context continuations when min(F,G)>−2c−2. Here remove that numerical hypothesis and give a necessary and sufficient one-gate test for EVERY negative-intercept carrier, including arbitrary large contexts and arbitrary integer clock shifts.

## Theorem

Let a marked suffix B have seven-coordinate signature (h,p,F,G,J,e,s), c=h−J<0, F,G>0, with actual terminal-port strongness. For d=2 or4, a strong clock-uniform relation to X→B→Y preserving B with unchanged ports exists for some ordered contexts X,Y (each may be empty) and any fixed integer clock shift **iff**

```
G+e = 2J−2h−d,
oddpart(F+p) = 3 oddpart(F).
```

Every successful ordered context consists of an arbitrary unmarked transitive prefix X and precisely one terminal marked singleton Y. (For the forward direction no sufficiency of physical native guard legality is claimed; these are adjacency constructions.) The only possible slope ratios p/F for a successful gate are 2 or 3·2^k−1, k≥1.

### Proof: first the exact arbitrary-mask inverse

The inherited ordered-sum law gives c'≤h_X h_Y c. If either context is nontransitive, its Hamilton count≥3, so c'≤3c<3c+d. Thus both must be transitive.

Encode X by its reversed port mask g and Y by its forward port mask y. Initial unmarked X vertices have no effect on g; if y>0 the terminal guard requires Y's length precisely bitlength(y), and if y=0 the only allowed Y is empty. The case X empty or all unmarked is g=0. From S183's binary pair tariff j(z), and the S182 signature law, the exact debt is

```
D = c−c' = j(g)+s(g mod2)+Fg
            + h j(y)+e(y mod2)+(pg+G)y.
```

For target d it must be D=−2c−d=2J−2h−d. Reversal of a word preserves its pair tariff, which depends only on pair distances. X's marked endpoint bit is parity(g); Y's marked start bit is parity(y). The two cross terms follow from the intermediate G_X p+G. Every term is nonnegative. This derives the exact inverse rather than using the numerical minimum barrier.

Let m=bitlength(g), m=0 for g=0, rev_m(g) its m-bit reversal. Free padding of X contributes a factor2^k to the slope. The new reduced slope before that padding is

F'=h rev_m(g)+2^m(F+p y).

All shifts are accounted for by oddpart(F')=3 oddpart(F).

### Collapse to a single terminal gate

Because J≤min(F,G), D<2J≤2F,2G. Positivity forces g,y≤1; if both are 1 the cross cost exceeds D. If both are zero the odd slope does not triple. Therefore exactly one marked singleton direction is possible.

* g=1,y=0: F'=2F+h is odd. If F even then 3 oddpart(F)≤3F/2<2F+h. If F odd, equality gives h=F, impossible since c<0 implies J>h whereas J≤F. Thus no prepend solution.
* g=0,y=1: D=G+e, F'=F+p, giving precisely the two conditions. The appended marked singleton ensures terminal strongness, and the oddpart equality determines the integer clock compensation (and legal sufficiently large clocks). This proves sufficiency too.

For the slope ratio, write F=2^a u, p=2^b v with u,v odd. Necessarily p≥F (p counts all the covers of which F is a subset). If b<a, oddpart(F+p)=3u implies v=(3−2^(a−b))u>0, hence a−b=1 and p=F/2, contradiction. If b>a, equality implies p=2F. If b=a, let k=v2(F+p)−a≥1; the condition is p=(3·2^k−1)F. No other possibility.

The old barrier is now an immediate corollary, and in fact the exact constant threshold is a one-sided named G+e rather than min(F,G). The theorem is an exhaustive inverse for negative c; it neither promises nor prohibits a gate on all possible B.

## Finite application: the nine historical carriers

For the archived seven-state tree and two larger escapes, test the constant and slope exactly. There are only four constant-feasible normalized context choices:
```
root +2: g=1,y=0 or g=0,y=1, F'=15, required oddpart21
2 +2: g=1,y=0, F'=45, required oddpart63
42 +2: g=0,y=1, F'=159, required oddpart189
```
None passes the slope. All remaining digit/state pairs fail the constant equation; in particular 24 and44 agree with S185's stricter numerical barrier. This closes arbitrary ordered-context continuations for **all nine** specified carriers, even those below the previous min(F,G) threshold.

The only remaining general search is for a physical B satisfying the two right-gate tests, not a search over arbitrary contexts.

## Exact controls

Endpoint subset DP computes h, p, all one-port and pair responses for every labelled tournament through order5, plus 1000 deterministic labelled samples at each of orders6,7,8. For every nonempty port mask with c<0 compare the two desired constants and the complete bounded inverse on g≤floor(D/F), y≤floor(D/G) (even without requiring terminal strongness, so this test is a superset). Counts: {"ntested":769259,"nconst":8859,"neg":386660,"nonempty":0,"hits":[]}. No actual accepted gate in this finite universe; no claim of universal nonexistence. Replay uses j(2z)=j(z), j(2z+1)=j(z)+z+(z mod2), and the displayed F' formula, with exact integer arithmetic for these orders. The general theorem, not the sample, supplies the global context collapse.

## Cross-links

* S181 positive pair tariff controls J≤min(F,G) with genuine joint response; expanding two surrounding marked contexts at once would double spend this slot budget.
* S183 terminal-context +2 construction changes an existing terminal component, hence precisely escapes the new append-only obstruction. Its triangle births are a different operation.
* S177 divisor-order private resources: the slope ratio is now an explicit dyadic order relation, instead of unbounded search over clocks.
* Hadamard's [ordered moment neutralizer](https://github.com/eliottcassidy2000/each-problem/commit/c9146dbb4290a30f9ade2ab67eed76efd348bafd) illustrates why stripping a common power of two does not eliminate the asymmetric true seam. Germain's [minimal strong cut](https://github.com/eliottcassidy2000/each-problem/commit/3df38d7f916c5ee9cdf82479e3d92c9a0e027612) is the complementary physical-boundary optimality theorem.

The exact single gate motivates a different constructive direction: alter an internal component while using the terminal append as a calibrated positive slope lever, rather than adding arbitrarily many context blocks. Chan–Pak and reusable two-branch closure remain open.
