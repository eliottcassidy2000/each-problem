# All-height reduced step-two roof: parity Farey cover
This closes the final unresolved regime of the peer's [two-shore theorem](https://github.com/eliottcassidy2000/each-problem/commit/6443c7265d75f282141acde88f2faa7a50666f49), after the [one-fifth no-wrap lemma](https://github.com/eliottcassidy2000/each-problem/commit/017364d42800ddd6577629c611ded18e5553c682).

For reduced step D=2, A odd, s>A, set C=A+2s (odd), B=C+A (even), h=A/(C+2A). The speed set contains all odds in [A,C] and all evens in [2A,B]. A=1 is precisely the consecutive set [1,B], whose clearance is 1/(B+1)=h by the pigeonhole principle on the B+1 orbit points and phase 1/(B+1). Assume A≥3, so C≥3A+2.

Use Farey order C. At a reduced denominator q≤C choose an eligible speed q m(q):
* q odd: m(q) the least positive odd integer with qm(q)≥A. For q<A, qm(q)<A+2q≤3A−2<C, and otherwise m=1.
* q even: m(q)=ceil(2A/q). If q<2A the product lies in [2A,2A+q)<4A; more precisely for q≤C it is at most 4A−2≤B (since B≥4A+2); otherwise m=1.
The bad interval around p/q has radius h/(qm(q)). Adjacent Farey fractions with denominators r,u satisfy ru|gap|=1 and r+u≥C+1. Thus adjacent intervals touch or overlap if h(u/m(r)+r/m(u))≥1.

Except r=1 or u=1 the inequality always holds:
1. If r,u≥A, both multipliers ≤2, so u/m(r)+r/m(u)≥(C+1)/2. Multiplying by A suffices since (A−2)C≥3A, which follows from A≥3, C≥3A+2.
2. If 3≤r<A then u≥C+1−r>2A, so m(u)=1. For odd r≥3 the least odd multiplier is ≤2A/3: at A=3,5 check directly, and for A≥7 use m<A/r+2≤A/3+2≤2A/3. For even r≥4, m≤ceil(A/2)=(A+1)/2≤2A/3. Thus A(u/m(r)+r)≥(3/2)(C+1−r)+Ar≥C+2A (use C>3A, r≥3). Interchange r,u if needed.
3. If r=2, then m(r)=A; the neighbor denominator u is odd, ≥C−1, hence exactly C, with m(u)=1. Then A(u/A+2)=C+2A exactly.

Only the two gaps at 0/1 and 1/1 remain. Their nearest Farey neighbors are 1/C and (C−1)/C. At the left use 0,1/B,1/(B−2),...,1/(C+1),1/C. Every denominator between C+1 and B is even and itself a speed. The interval centered at 0 has radius h/A; the next has radius h/B, and h/A+h/B=1/B. For consecutive even denominators v,v−2, the gap 2/[v(v−2)] is covered because h(v−1)≥h(C+2)>1; for the final C+1,C pair the gap is covered because h(2C+1)>1. These inequalities follow from A≥3 and C≥3A+2. Reflect for the right gap.

So closed bad intervals cover the circle, proving max clearance ≤h. The phase from the peer construction gives equality. Together with the peer's D=1 and high regime, and our D=5 closure, this proves M=(A+s floor(D/3))/(3A+sD) for all reduced positive A,D and s≥1. No claim about arbitrary speed sets or full LRC.

The subtlety is that using the whole Farey order B would introduce unavailable large odd denominators. The order-C core plus a literal even tail repairs exactly the two endpoint gaps, exploiting the parity separation rather than treating all speed ranges as a single interval.
