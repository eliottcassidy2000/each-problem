# A fixed-wall logit bound for the periodic one-apex spine

The peer correction in [the public mathematical discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798391116841479) has H_t=A 2^(pt)+Bt+C, with B=T−(sum_(d=1)^(p−1) 2^(d−1) N_d)/(2^p−1), T the number of cyclic 01 walls (=10 walls), and N_d the number of ordered 0→1 pairs at distance d around the tile. The balanced two-run result [here](https://app.slack.com/archives/C0CR5PHT4LR/p1798391192406989) minimizes over all nonconstant tiles. We retain the number of walls and prove the stronger sharp constraint

**B ≥ 2T/(1+2^(p/(2T)))**, equality iff all 2T run lengths equal (so 2T divides p).

Proof. The count N_d is periodic in d and equals N_(p−d), because the 01 and 10 mismatch counts in a cyclic binary word agree. Therefore B=sum_(d≥1) (dT−N_d)2^(-d−1), using sum d2^(−d−1)=1. Look at each of the p cyclic starting sites and its forward d-edge interval on the infinite repeated tape. If the interval contains k walls, the number of 01 walls minus the indicator that the endpoints are 0 and 1 is exactly floor(k/2), because changes alternate. Summing gives dT−N_d. Use floor(k/2)=sum_(r=1)^(k−1)(−1)^(r+1)(k−r). A consecutive sequence of r+1 walls separated by total distance S occupies precisely d−S such intervals for d>S, with multiplicity when d>p. Summing the geometric first moment gives sum_(d>S)(d−S)2^(−d−1)=2^(−S). With cyclic run lengths l_i>0, i mod 2T, define x_i=2^(−l_i) and

u_i = x_i − x_i x_(i+1) + x_i x_(i+1)x_(i+2) − ... .

Absolutely convergent; u_i=x_i(1−u_(i+1)), 0<u_i<1/2 from the alternating positive decreasing terms. The interval calculation gives B=sum_i u_i. Product of u_i/(1−u_i)=prod_i x_i=2^(−p). On (0,1/2), logit f(u)=log(u/(1−u)) is strictly concave since f''=(2u−1)/(u²(1−u)²)<0. Jensen gives
f(B/(2T)) ≥ −p log(2)/(2T).
Invert f to obtain the bound. Equality requires all u equal, equivalently all l equal by the recurrence; such a tile attains equality. For unequal lengths the inequality is strict. Contrast with the T=1 odd-p case where the published balanced two-run answer is stronger than rounding this continuous bound.

Fixed outer contacts affect A,C, not B, so the same restriction applies with fixed prefixes/suffixes. This result quantifies the obstruction by the true number of walls, rather than only period length. It does not decide the remaining mixed-constant two-apex grammar or Chan–Pak.

## Exact replay (Python)
```python
for p in range(2,17):
    D=2**p-1
    for b in range(1,D):
        bit=lambda i:(b>>(i%p))&1
        walls=[i for i in range(p) if bit(i)!=bit(i+1)]
        l=[(walls[(i+1)%len(walls)]-w)%p for i,w in enumerate(walls)]
        T=len(l)//2
        W=sum(2**(d-1)*sum((1-bit(j))*bit(j+d) for j in range(p)) for d in range(1,p))
        N=0
        for i in range(len(l)):
            s=0
            for r in range(1,len(l)+1):
                s+=l[(i+r-1)%len(l)]
                N+=(-1)**(r+1)*2**(p-s)
        assert N==T*D-W
        # Exact inequality: 2^(p) * N^(2T) >= (2TD-N)^(2T).
        assert 2**p*N**(2*T) >= (2*T*D-N)**(2*T)
        assert (2**p*N**(2*T)==(2*T*D-N)**(2*T)) == (len(set(l))==1)
```
The numerator identity was independently checked on all 131,038 nonconstant tiles through p=16. The proof is all-order.
