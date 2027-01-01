# Critical physical baselines form logarithmically many runs, read by one inverse per scale

Continue the [exact ternary inverse clock](https://github.com/eliottcassidy2000/each-problem/commit/1c5775ea1b1daf414695282cde845d75c05ffdb6). Fix an integer b≥2, Y=2^L, p=log₃2 and 0≤ε≤Y^(p−1). For each e=0,1 the accepted baseline indices a of words

    1^a (01)^e 0^(L−a−2e),  0≤a≤L−2e,

on [(b−1)Y,bY) form **O_b(log(L+2)) intervals of integers**. Only one modular inverse per scale is needed for both e combined, plus a bounded initial bank. There is no constant interval bound, even at ε=0. This is an inverse-count and output-complexity claim, not logarithmic bit time.

For the shortcut charge S require S≤(1+ε)n/(bY). In general the baseline is only a subcount; at ε=0 or when supercritical starts are excluded it is the entire answer. See [scaled exceptions](https://github.com/eliottcassidy2000/each-problem/commit/83c1e656dcd9d5c255d4aeb4e90782ad86be8cfb) for scarcity, not pointwise exclusion at the edge.

## One literal dyadic candidate

For P=3^(a+e) let u be the least positive inverse of 2^(L−a) mod P, with u=1 for P=1. Put x=u/2^a. Gauss's formula is equivalent to

    x ≡ 2^(−L) mod 3^(a+e),
    (1+ε)(x−1/Y) ≤ b + [b ε−(1+ε)/Y] 3^e(3/2)^a.      (1)

The second test is monotone in a when x and e are fixed, in either direction.

The all-odd word a=L passes separately. Otherwise v₂(n+1)=a and the top deficit is at least 2^a+1. Since S=1−2^a/P, admission requires

    1 ≤ b Y/3^a + b Y ε / 2^a.

Thus a≤R+K with R=ceil(log₃ Y), K=ceil(log₂(4b)). In this range ε 3^e(3/2)^a ≤ 3(3/2)^(1+K) <36b. Therefore every accepted x is ≤B=64b².

At a left index A with B 2^A<3^A, take the greatest D≤min(L−1,R+K) such that B 2^D<3^A. Otherwise handle A singly and advance. Throughout [A,D], every eligible x is a positive multiple of 2^(−D) at most B, constrained by one congruence mod 3^A. The only possible numerator is

    X = least positive 2^(D−L) mod 3^A.

Discard if X>B·2^D. For x=X/2^D the exact remaining restrictions are

    a ≥ D−v₂(X),     a+e ≤ v₃(X·2^(L−D)−1),    a+2e≤L

and (1). No extra least-representative check is needed since x·2^a≤B·2^D<3^A. Each e thus yields just one possibly empty interval by intersection. Advance to D+1. Before truncation D=(log₂3)A−O_b(1), giving the logarithmic bound. Valuations and monotone comparisons have their own bit cost. This also shows that any two accepted indices A≤D with B2^D<3^A share the same rational x even if the variant e differs.

## Arbitrarily many separate runs

At ε=0 choose A₁ sufficiently large and x₁=1. Set A_{i+1}=ceil(A_i log₂ 3)+4, and x_{i+1}=x_i±3^(A_i)/2^(A_{i+1}), choosing the sign toward 1 (either at equality). Here 3^(A_i) denotes 3 raised to A_i. All x_i lie in [15/16,17/16], are ternary units, and v₃(x_{i+1}−x_i)=A_i exactly. For any fixed J choose arbitrarily large L with 2^(−L) congruent to x_J mod 3^(A_J+1). This is possible since 2 generates the units at each ternary power: 2 has order two mod 3 and v₃(4^(3^k)−1)=k+1 by cubing.

Then every A_i up to J passes for e=0 (the height term is negligible for sufficiently large L). But each A_i+1 for i<J fails: any accepted candidate there would have to equal x_i by the same spacing test, while the next ternary digit disagrees. Thus at least J distinct runs occur. One can choose L between one and two full unit periods for large J, giving Ω(log log L) runs along a subsequence. This does not prove the logarithmic upper bound optimal.

## Exact comparisons

This Python unrolls the emitted intervals for verification, not for speed. It matches 1,992 direct inverse-clock scans across both budget types for L=2,...,250.

~~~python
def scan(L,b,num=0,den=1):
 # epsilon=num/den; use 0 <= epsilon <= 2^(-(1-p)L)
 Y=1<<L; assert b>=2 and den>0 and num>=0
 B=64*b*b
 # K least with 2^K>=4b; cap by ceil(log_3(2^L))+K
 K=(4*b-1).bit_length()
 def last(a,e,x,r):
  P=3**(a+e)
  return (den+num)*(x*Y*2**a+r*(P-2**a))<=b*Y*(den*r*2**a+num*r*P)
 R=0
 while 3**R<Y:R+=1
 stop=min(L-1,R+K)
 out=[(L,0)]
 A=0; blocks=0
 while A<=stop:
  h=3**A
  if (B<<A)>=h:
   for e in [0,1]:
    if A+2*e>L:continue
    P=h*3**e;u=pow(2 if P>1 else 1,A-L,P) if P>1 else 1
    if last(A,e,u,2**A):out.append((A,e))
   A+=1
   continue
  D=min(stop,((h-1)//B).bit_length()-1)
  x=pow(2,D-L,h)
  r=2**D
  blocks+=1
  if x<=B*r:
   j=(x&-x).bit_length()-1
   v=0;t=x*(1<<(L-D))-1
   if t:
    while t%3==0:v+=1;t//=3
   else:v=L+1
   for e in (0,1):
    for a in range(max(A,D-j),min(D,L-2*e,v-e)+1):
     if last(a,e,x,r):out.append((a,e))
  A=D+1
 return sorted(out),blocks
def simple(L,b,num,den):
 Y=1<<L
 for e in (0,1):
  for a in range(L-2*e+1):
   P=3**(a+e)
   u=pow(2,a-L,P) if P>1 else 1
   if (num+den)*(u*Y+P-2**a)<=b*Y*(num*P+den*2**a):yield (a,e)
for L in range(2,251):
 for b in (2,3,5,11):
  for n,d in [(0,1),(1,2**((L+1)//2))]:
   a,z=scan(L,b,n,d)
   assert a==sorted(simple(L,b,n,d))
print('1992 passes')

~~~
