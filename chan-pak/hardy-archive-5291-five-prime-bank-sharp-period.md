# S242: constant-operation join-bank tariff and the exact first periodic rung

Source [S242](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S242.md), THM-5108. Its actual seed bank and smooth-sector coverage are inherited. The source gives a bounded integer minimization and sufficient eventual threshold K+2. Here solve that minimization exactly and sharpen the threshold independent of the stock of 287 blocks.

Fix exponents a,b,d,e of 3,5,31,41; seven exponent c. Set Y=floor(a/2), X=b+d, W=e, P=Y+X, and baseline B=3a+4b+7d+6e. Mixed blocks 63,35,217,287 spend one 7 each with incremental costs 2,3,3,4 above this baseline. Let cheap(t)=2 min(t,Y)+3 max(0,t-Y) for 0<=t<=P. Let F be the source 49/343 tariff:
F(0)=0, F(1)=infinity, F(3q)=11q, F(3q+2)=11q+8, F(3q+1)=11q+5 for q>=1.

The exact minimum order C=B+G(c) is given without searching over stock:
```
c<=P:           G=cheap(c).
c>P, R=c-P=1:
    W>0:        G=cheap(P)+4.
    W=0,P>0:    G=cheap(P)+8-(3 if X>0 else 2).
    W=P=0:      infinity.
R>=2:           G=cheap(P)+F(R)-[R=1 mod3 and W>0].
```
Infinity denotes the uncovered counts 7 or 21 in this bank.

Proof: for a given number t of mixed blocks the cheapest choices are the prefix of the sorted list of Y cost-2 slots, X cost-3 slots, W cost-4 slots. For remaining seven exponent r>=3, F(r)-F(r-1) is 3 or5, so spending an available cheap slot never increases cost. If c<=P, spending only cheap slots until residual0 is optimal (F(r)>=3r for all feasible r, and dearer slots do not help). If R=1 and W>0 the next cost4 slot gives residual0, cheaper than releasing the last cheap slot and paying F(2); if W=0 the latter release is best by monotonicity before reaching r=2. If R>=2 take all cheap slots; for w cost-4 slots, F(R-w)+4w with residual r nonnegative, r!=1. Its scaled charge above 11R is w+delta_(R-w mod3), delta=(0,4,2); w>=3 can be reduced by3, saving1. Compare 0,1,2 allowed choices: w=1 improves by exactly1 iff R=1 mod3 and available, w=2 can tie but never improve; the infeasible r=1 options do not affect this minimum. This proves the formula.

## Sharp periodic threshold
The least T such that all c>=T are finite and C(c+3)=C(c)+11 for every c>=T is
```
W>0:       T=max(0,P-[X>0]).
W=0,X>=2:  T=max(0,P-2).
W=0,X=1:   T=max(0,P-1).
W=0,X=0:   T=P+2.
```
Proof: the above formula shows periodicity for c>=P+2 in all cases. At c=P+1, P, P-1, P-2 substitute explicitly: P+1 fails only if W=X=0; P always passes; P-1 passes exactly if X>0 (when in domain); P-2 passes exactly if W=0 and X>=2. At c<=P-3 the increase is at most9, so the displayed thresholds are sharp; any earlier start that includes a failing or infinite rung is impossible. The statement is about order in this specified graph bank, not the minimum order of an arbitrary realizing tournament.

The old sufficient threshold P+W+2 can therefore overestimate the true first periodic rung by arbitrarily many exponent steps, even though W additional blocks are available. Only existence of one cost4 slot matters, not how many. This is an exact instance of physical excess stock that cannot improve the eventual optimal tariff.

## Exact controls
29,889 direct min comparisons over Y,X,W=0..8 and c=0..40. Enumerate y=0..Y,x=0..X,w=0..W; compare 2y+3x+4w+F(c-y-x-w) to the displayed formula. Check the claimed periodicity at each finite c>=T, and failure/infinite at T-1 when T>0, all 729 stock triples. The proof is unbounded.

## Dictionary
S219 factor multiset capacity and S233 moving-core rectangular overhead both optimize physical multiplicity rather than scalar divisibility. S228 context factorial horizon is a precision cutoff; the present threshold is a min-plus physical-cost cutoff. Fermat S6003's saturated signed repair span contrasts with nonnegative feasible stock. Neményi S140's honeycomb energy tariff has a genuine threshold without changing abstract tree size. This extends the exact five-prime bank, not the unrestricted Chan-Pak conjecture.
