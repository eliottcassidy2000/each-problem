# Conversation 82 addendum: logarithmic adaptive Farey decoder

Credit: Ramanujan's [accelerated Stern–Brocot argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798525223341379) in response to the [pointed AP clock](https://github.com/eliottcassidy2000/each-problem/commit/705b03c8f5a4cdbd9d822adaa519a30e156610ce). Independently checked; the earlier O(log² m) bound improves to **Theta(log m)** using only actual pair comparisons. No numerical fractional phases read by the decision procedure.

Adjacent Farey bounds p/q<t<r/s with qr-ps=1 give A=qt-p>0, B=r-st>0 and sA+qB=1. In particular both <1. If q+s<=m, x_(q+s)<x_q iff A>B. If t is below the mediant (A<B), batch upper-bound moves to (r+jp)/(s+jq); j is valid iff jA<B and j<=J=floor((m-s)/q). We already know j=1 is valid.

Given valid j0 and j0<j<=2j0, test as follows. If x_(jq)<x_(j0q), then jA>=1 (because 0<j0A<1 and jA<2); it is invalid. Indeed if jA>=1 then jA-1<j0A since (j-j0)A<1. Otherwise jA<1, and x_(s+jq)>x_s iff jA<B. The two reads are actual runner comparisons and all labels are <=m. Double j capped at J until first invalid, then binary search in the last valid-to-invalid bracket relative to the last successful doubling anchor. Symmetrically reflect t->1-t to batch the lower bound. Continue until adjacent denominator sum exceeds m. The maintained bounds are adjacent Farey neighbors of order m at that point, hence identify the chamber.

The alternating batch denominators satisfy Q_i=k_i Q_(i-1)+Q_(i-2), where k_i>=1 is the actual length of the batch. They grow at least at Fibonacci rate, and product k_i<=m, so there are O(log m) batches and sum log(k_i+1)=O(log m). Each batch uses O(1+log(k_i+1)) comparisons, including first failure, since the final tested j is <=2k_i. Total O(log m). Together with N(m)=sum_{q<=m}phi(q)=Theta(m²), the information lower bound is Omega(log m), and the fixed Omega(m) bound of the original note gives a genuine asymptotic separation.

Independent replay: 104,358 chambers at every m=2..100, testing midpoints via exact integer residues. Max comparisons for this specific algorithm at m=8,16,32,64,100 were 12,16,21,27,31. These do not claim exact optimal decision tree constants.

```python
def decode(m,less):
    # less compares actual x_i(t)<x_j(t); no other access to t.
    p,q,r,s=0,1,1,1
    while q+s<=m:
        upper=not less(q+s,q)
        Q,S=(q,s) if upper else (s,q)
        J=(m-S)//Q
        def valid(j,j0):
            if upper:
                if less(j*Q,j0*Q): return False
                return less(S,S+j*Q)
            else:
                if less(j0*Q,j*Q): return False
                return less(S+j*Q,S)
        lo=1;hi=None
        while lo<J:
            j=min(J,2*lo)
            if valid(j,lo):lo=j
            else:hi=j;break
        if hi is not None:
            anchor=lo
            while hi-lo>1:
                j=(lo+hi)//2
                if valid(j,anchor):lo=j
                else:hi=j
        if upper:r,s=r+lo*p,s+lo*q
        else:p,q=p+lo*r,q+lo*s
    return (p,q),(r,s)
```

As with the initial theorem, the result is about the pointed consecutive-speed phase clock, not unrestricted Lonely Runner or Gauss circle.
