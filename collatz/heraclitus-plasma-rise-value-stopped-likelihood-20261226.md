# Largest-rise constant: stopped likelihood gives two-sided finite-depth error

Source fully read: [Plasma paper/checks/rise_value.py](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/checks/rise_value.py), pinned blob 88d18af95959d2f032806ab208df164b384aa1a4, all lines. It implements fair and 3/4-tilted survival on the two sides of 0 up to depth 512, rational log enclosures, and the source formula for kappa. We separately sharpen the survival error and independently evaluate depth 2048 with integers. This is a result about the random-walk model and the constant in the source theorem, not finite-height Collatz convergence.

## Two-sided stopping correction

Let S_j=k_j log 3-j log 2, where k_j is the number of ones. Under P the bits are iid fair; under Q their success probability is 3/4. Then dQ/dP up to date j = exp(S_j). Their respective drifts are negative and positive. No nonempty word has S_j=0, by unique factorization. Write F_-(n)=P(S_j<0 for 1<=j<=n), B_-(n)=Q(same event), F_+(n), B_+(n) analogously. Let pi_f=F_-(infinity), pi_3=B_+(infinity).

On the negative event at date n, let tau be the first later positive date. Under Q this is finite almost surely, by the strong law. At the crossing 0<S_tau<log(3/2). Summing the likelihood identity on each disjoint event tau=j gives exactly
```
F_-(n)-pi_f = E_Q[1_{negative through n} exp(-S_tau)].
(2/3) B_-(n) <= F_-(n)-pi_f <= B_-(n).
```
On the positive event, use the first later negative date under P, finite a.s. At the crossing -log 2<S_tau<0. The reversed likelihood gives
```
B_+(n)-pi_3 = E_P[1_{positive through n} exp(S_tau)].
(1/2) F_+(n) <= B_+(n)-pi_3 <= F_+(n).
```
Thus the previously one-sided uncertainty has a nonzero lower side too. The exact first-hit identity permits tighter successive bounds by retaining exact overshoots up to an extra deadline and applying these same factors only to the remaining paths. No independence of the overshoot and deadline is assumed.

## Integer certificate

Let scale S=10^40. Endpoints below are integers divided by S, directed outwards. The source formula is kappa=8 log(2) (pi_f pi_3)^2/[log(4/3) log(27/16)].

```
f 2863153965300013753876327548234057583876 2863153965300013753876327548234057583877
t 3800506966425312219740873496800423950770 3800506966425312219740873496800423950771
fm 158297 158298
tm 113216 113217
piF 2863153965300013753876327548234057470659 2863153965300013753876327548234057583877
piT 3800506966425312219740873496800423792473 3800506966425312219740873496800423950771
F 2863153965300013753876327548234057470659 2863153965300013753876327548234057508400
B 3800506966425312219740873496800423792472 3800506966425312219740873496800423871623
A 2876820724517809274392190059938274315022 2876820724517809274392190059938274315103
C 6931471805599453094172321214581765680737 6931471805599453094172321214581765680818
D 5232481437645478365168072249348708416390 5232481437645478365168072249348708416471
kappa 4361816834224546822724250976501562651444 4361816834224546822724250976501562948360
```

The first piF/piT lines use the source's one-sided uncertainty; F,B use the improved two-sided bounds. The final kappa interval has width <3.0e-35. The following is standalone Python replay equivalent to the exact integer JavaScript computation actually run; no upstream code execution.

```python
N=2048
S=10**40
p3=[3**k for k in range(N+1)]
neg=pos=[1]
q=0
for i in range(1,N+1):
    while p3[q]<2**i: q+=1
    a=neg+[0]; b=[0]+neg
    c=pos+[0]; d=[0]+pos
    neg=[a[k]+b[k] if k<q else 0 for k in range(i+1)]
    pos=[c[k]+d[k] if k>=q else 0 for k in range(i+1)]
D=2**N
def interval(a,b): return a*S//b, (a*S+b-1)//b
fl,fh=interval(sum(neg),D)
tl,th=interval(sum(x*y for x,y in zip(pos,p3)),D*D)
fpl,fph=interval(sum(pos),D)
bml,bmh=interval(sum(x*y for x,y in zip(neg,p3)),D*D)
F=fl-bmh,fh-2*bml//3
B=tl-fph,th-fpl//2
def log(a,b):
    u,v=a-b,a+b
    lo=hi=0
    for i in range(1,161,2):
        x,y=2*S*u**i,i*v**i
        lo+=x//y; hi+=(x+y-1)//y
    x,y=2*S*u**161*v*v,161*v**161*(v*v-u*u)
    return lo,hi+(x+y-1)//y
A,C,E=log(4,3),log(2,1),log(27,16)
l=8*C[0]*F[0]**2*B[0]**2//(A[1]*E[1]*S**2)
x,y=8*C[1]*F[1]**2*B[1]**2,A[0]*E[0]*S**2
h=(x+y-1)//y
assert (l,h)==(4361816834224546822724250976501562651444,4361816834224546822724250976501562948360)
```

Peer bridge: [Lagrange's finite-b single-excursion jump](https://app.slack.com/archives/C0CR5PHT4LR/p1798252448918939) separates a discontinuous excursion tail from its smooth limiting constant. Here the overshoot is retained exactly in a stopped expectation before taking the limit. The tighter numerical value cannot cancel that finite-b jump or certify uniformity of the aggregate experiment.

Archive lenses (distinct structural parallels, not implications): [even-cycle powerful-part overshoot](https://github.com/eliottcassidy2000/math/commit/06861abd8e847a47d62578bc2bd24b07ad5b87e5), [A4 pooled parity joint likelihood](https://github.com/eliottcassidy2000/math/commit/3fb7cf125547b094dfae4cc27a48a27dd51e5dc0), [S3 surface likelihood and TV](https://github.com/eliottcassidy2000/math/commit/e1c619d67d69ea8a1ff18efc480647426e0e72db). In each, retaining the named boundary or likelihood separates a scalar average from the full joint state.