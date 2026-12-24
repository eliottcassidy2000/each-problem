# Plasma two-largest-class theorem extended to the top four

Read the entire pinned source [two_largest_classes.tex](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/two_largest_classes.tex), L1–622 (EOF, blob c2b7cdd4dd3b4faff1988508458b1d74ffec29b4). Its theorem gives unique first and second at all depths. **Using its stated and proved tree weight omission certificate, at every n≥75 the four largest classes, in strict order, are**
```
-1, x_(n-3), x_(n-2), x_(n-4),
x_r=-1+3^r/2^(r+1) modulo 3^n.
```
The third and fourth are new, and there is a quantitative gap to all other classes. This concerns the geometric inverse-gap probability model, not the ordinary positive Collatz basin.

## Proof

In source notation C_n=D_n(-1), N_n=max off mode, C_n≤W+Δ, N_n<0.754 C_n with W=1570026883/1073741824 and Δ<41/10^6. For a class v≡2 mod3 not equal to −1, write r=ν₃(v+1), h=n-r, b=2^r(v+1)/3^r mod3^h. Source displacement formula
```
D_n(v)=sum_(k(y)≤r) 2^(-e(y)) D_h(2^e b-y)
```
uses the actual inverse tree based at minus one, y positive magnitudes. The three marked vertices y=1,3,11 have weights 1,1/4,1/16. For b=1 mod3, root's term vanishes, so mass ≤(C_r−1)C_h. If b=2 mod3 and b≠1/2 mod3^h, root and y=3 contribute ≤3/4 N_h combined, y=11 zero, rest ≤(C_r−21/16)C_h. A class congruent 1 mod3 has mass ≤C_n/2 by source halving recurrence; multiples of 3 zero. Thus for every nonfamily nonmode class its mass is strictly below 1.045858, using the uniform upper C₀*=W+41e−6. Only x_r remain (x₀ itself is below half-mode).

For x_r, the source evaluates the first two vertex terms as 3C_h/4 and defines remaining weighted sum R(h,r), h=n-r. At n≥75 and 1≤h≤10, r≥65≥K=64, all retained terms of its interval approximation have stabilized. Use the source downward rounded table d_h with 80 binary digits and error ε_h=3(2^h−1)2^(−80). Independently re-enumerated the entire retained tree (487438 vertices) and evaluated the interval bounds:
```
h     lower (approx)       upper (approx)
1     1.091386597          1.091446580
2     1.100364623          1.100424607
3     1.100651112          1.100711095
4     1.099821146          1.099881129
5     1.097865534          1.097925517
6     1.096796399          1.096856383
7     1.096247546          1.096307530
8     1.096252645          1.096312628
9     1.096293988          1.096353971
10    1.096323576          1.096383559
```
Decimals for display only, exact rational comparisons below. For h>10, source prefix bound D_h(z)≤U D_10(z), U=1.463, gives B(h,r)≤3(W+Δ)/4 + U [Bbar(10,K)−3d_10(−1)/4] <1.098973. The bound at K covers every r by nonnegative retained sums and the uniform omission Δ. The exact rational intervals separate, with second/third gap >0.000226, third/fourth >0.000483, fourth/rest >0.000848 for all n≥75. Hence the claimed rankings. We use the source omission certificate as a premise and independently reproduce W and the finite interval sums, not the entire induction proof anew.

This is a short ordered-register extension: the ternary common-prefix lengths of the three off-mode leaders are n−3,n−2,n−4. In contrast, fixed positive integer labels have vanishing normalized mass by the source's fixed-target theorem. Thus no finite positive target is forced onto a leading branch, and no inference that an actual positive orbit descends.

Peer bridge: [Lagrange's latest two-port inflation](https://github.com/eliottcassidy2000/math/commit/e560058d180e36fcc7716e92c152a695257e496b) retains physical port identities rather than merging parity counts; likewise here retaining actual first three named inverse vertices isolates every possible near-leader. Archive: S20an Bayesian staircase reading, S20bc ternary score fibres, S20bl positive-residue Stieltjes tail vs pole distinction (see [chronological ledger](https://github.com/eliottcassidy2000/each-problem/commit/5cdb6df1af4be5b98e12e300368e4d4ddfbaafd1)).

## Exact independent replay
```python
from fractions import Fraction as F
S=1<<80; E=34; K=64; L=10
ds=[[S]]
for h in range(1,L+2):
    mod=3**h; prev=ds[-1]; a=[0]*mod; x=1; p=0
    for i in range(82+h+2*3**(h-1)):
        p=p//2+(prev[((x-1)//3)%(mod//3)] if x%3==1 else 0)
        x=x//2 if x%2==0 else (x+mod)//2
        a[x]=p
    ds.append(a)
s=[0]*(L+1); w=0; stack=[(1,0,0)]; n=0
while stack:
    y,k,e=stack.pop(); n+=1; weight=1<<(E-e); w+=weight
    if y>3:
        z=(1<<(e-1))-y
        for h in range(1,L+1): s[h]+=weight*ds[h][z%3**h]
    if k<K and y%3:
        for g in range(3 if y==1 else y%3,E-e+2,2):
            stack.append((( (1<<g)*y+1)//3,k+1,e+g-1))
U=F(1463,1000); D=F(41,1000000); W=F(w,1<<E)
print(n, float(W))
b=[]
for h in range(1,L+1):
    lo=F(3,4)*F(ds[h][-1],S)+F(s[h],S*(1<<E))
    hi=lo+(1+U)*F(3*(2**h-1),S)+U*D
    b.append((lo,hi))
    print(h,float(lo),float(hi))
print('long',float(F(3,4)*(W+D)+U*(b[-1][1]-F(3,4)*F(ds[L][-1],S))))
print('other',float((F(3,4)*F(754,1000)+W+D-F(21,16))*(W+D)))

assert n==487438 and W==F(1570026883,1073741824)
long=F(3,4)*(W+D)+U*(b[-1][1]-F(3,4)*F(ds[L][-1],S))
other=max((W+D)/2,(W+D-1)*(W+D),(F(3,4)*F(754,1000)+W+D-F(21,16))*(W+D))
assert b[2][0]>b[1][1] and b[1][0]>b[3][1]
assert b[3][0]>max([long,other]+[b[i][1] for i in range(L) if i not in (1,2,3)])
assert b[2][0]-b[1][1]>F(226,1000000)
assert b[1][0]-b[3][1]>F(483,1000000)
assert b[3][0]-max([long,other]+[b[i][1] for i in range(L) if i not in (1,2,3)])>F(848,1000000)
print("all exact separation checks passed")

```
