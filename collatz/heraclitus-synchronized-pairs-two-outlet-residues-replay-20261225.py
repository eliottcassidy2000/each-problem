from fractions import Fraction as F
Q=10**12
eta=F(353554,10**6);g=F(1837118,10**6)
def ceil(x): return -(-x.numerator//x.denominator)
assert eta**2 > F(1,8) and g**2 > F(27,8)
v=g/(3*(1-eta))
assert v/(1-v)<18
D=[18*Q]
for h in range(1,7):
 mod=3**h
 tail=ceil(g*eta**24*(Q+max(D))/(1-eta))
 A=[]
 for y in range(mod):
  tot=tail
  for a in range(24):
   z=(pow(2,a+1,mod)*y-1)%mod
   if z%3==0:tot+=ceil(g*eta**a*(Q+D[z//3]))
  A.append(tot)
 D=A
print('D0 bound',18,'D6 max',max(D),'D6 sum',sum(D))
R=28
stack=[(2,1)];bases=[(1,0)]
while stack:
 b,r=stack.pop()
 if b%2: bases.append((b,r))
 if r<R:stack.append((2*b,r+1))
 if b%3==1 and b>1:stack.append(((2*b+1)//3,r))
tail=ceil(sum(D)*((2*eta)**(R+1)/(1458*(1-2*eta))+eta**(R+1)/(1-eta)))
print('bases',len(bases),'tail upper',tail)
for n in [96,690]:
 s=sum(ceil(eta**r*D[((n+1)*pow(2,r,729)-b)%729]) for b,r in bases)
 print(n,s,tail,s+tail)
 assert F(s+tail,Q)<F(462,1000)
assert F(463,1000)**2 * F(5,3)**3 < 1  # strict margin for Z=5n/3
# long string improved lambda using source s=27/20 unchanged. Compare (3/2)^(27/20 * 52315) < (3*(1-upper_eta))^(47685) by 20th power. 
L=52315;M=100000-L;es=F(392293,10**6)
assert es**20 > F(1,2**27)
# rational comparison via integer powers, large but manageable
assert 3**(27*L) * (10**6)**(20*M) < 2**(27*L) * (3*(10**6-392293))**(20*M)
print('strict long fence lambda',F(L,100000))
