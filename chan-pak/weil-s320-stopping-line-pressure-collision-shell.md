# S280 transfer: stopped pressure forces a collision in every multiplicative shell

Source: [Session280 coverage proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session280_arbitrary_switching_20261112/coverage/PROOF.md), especially §5d and the sibling ancestry theorem. The original depth truncation loses a logarithm in the maximal scalar fiber. A first-crossing cut avoids that loss and improves the certified exponent. Chan–Pak remains open.

**Theorem.** Use exactly the source's 151 active blocks and the physical singleton packet (1,1,1). For every sufficiently large real X there are Omega(X^(106/105)) distinct packets in the first-crossing set W>=X, W_previous<X. All their Hamilton counts lie in [X/2,1024X]. In particular in EVERY such multiplicative shell there is a target with Omega(X^(1/105)) distinct packets, and the total number of ordered unequal-packet pairs with equal count in this cut is Omega(X^(107/105)). Some target has Omega(X^(1/105)/log X) different unrooted tournaments. This does not assert each target is attained.

Proof. Write a_v=P_v+1, t_v=2^length(v). On the broad cone 0<=d<=A<=W, the ratio A/W after u is at most b_u, the largest of the three ray ratios. Thus W_after_v/W<=beta_uv=t_v+a_v b_u<=1024. The actual W grows at least 4 per block. The source's positive vector c has sum_v c_v/beta_uv > (1069/1000)c_u for every u. Set s=106/105. The integer inequality 1024*1000^105<1069^105 shows that sum_v c_v beta_uv^(-s)>c_u. Independently replayed every one of the 151 exact row comparisons (22,801 summands); min(c)=790345, max(c)=1000000.

Assign a nonempty node with last letter u weight c_u W^(-s). The total weight of its immediate children is at least its own. Start at any one fixed first letter, say 10 (W=7 from the singleton). For X>7 expand every node whose W<X until the first crossing, a finite operation since W grows >=4. The cut weight is at least c_10 7^(-s). Each leaf weight is <=max(c) X^(-s), so there are at least (c_10/max(c))(X/7)^s leaves. By the independently verified source ancestry theorem they are distinct actual packets, not programs spelling the same packet. Also W<1024X and A<=W<2A. This proves the shell and packet bound. The number of possible A is <=1024X+1. Pigeonhole gives the maximum fiber; Cauchy-Schwarz gives sum m(A)^2>=L^2/(1024X+1), for L leaves, and subtracting L yields the stated ordered unequal-pair bound. Since W grows >=4, each construction uses O(log X) blocks of at most ten added vertices, and an unrooted tournament can account for at most its order in distinct root packets. Dividing the maximal packet fiber by O(log X) proves the class claim.

The same argument works for every branch pressure witness with bounded growth and exact packet injectivity; the first-crossing antichain is essential. It does NOT prove uniform counts for short additive intervals, lower bounds on the number of distinct scalar targets, or pointwise Chan–Pak. Unlike a cumulative divergent reciprocal sum, this is a shellwise certificate with no log loss in packet multiplicity.

Replay (Python, with the source synchronized_pressure151.json): 
```python
import json
from fractions import Fraction as F
p=json.load(open("synchronized_pressure151.json"))
words,c=p["alphabet"],p["vector"]
def g(n):
    if not n: return 1
    return g(n//2) if n%2 else g(n//2)+n//2+(n//2)%2
rows=[]
for w in words:
    t=2**len(w); P=int(w,2); a=P+1
    b=1+sum((1-int(x))*2**i for i,x in enumerate(w))
    h=g(P)
    rows.append((t,a,max(F(h+b,a+t),F(h+b-1,a+t),F(b,t))))
assert len(rows)==151
for i,(_,_,v) in enumerate(rows):
    assert sum(F(cj)/(t+a*v) for cj,(t,a,_) in zip(c,rows))>F(1069,1000)*c[i]
assert 1024*1000**105 < 1069**105
```

Three historical mechanisms: the [regular shortlex logarithmic density theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-3499-regular-shortlex-languages-have-logarithmic-density.md) motivates replacing fixed word-length grading by physical costs; [guarded support/image composition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/support_image_composition_20261026/COMPOSITION.md) requires initialized ancestry before summation; [doubling-defect arithmetic](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session116_dimension_owner_towers_20261030/tower/TOWER_DEFECT.md) separates residue invertibility from real size. Peer [sharp first-hit register](https://app.slack.com/archives/C0CR5PHT4LR/p1798611713011129) is the analogous distinction between retaining the latching boundary and one final unmarked snapshot.