from fractions import Fraction as F
from math import ceil
D=388080
rows=[]
for line in open('r615actual.out'):
 mask,h,g,S,M,c,L0,delta0,A,b,C,tariff,tA,tB,tC,*caps=map(int,line.split())
 m=F(M,D);U=ceil(F(6*S,7))
 f=min(m*(F(1,49)-F(1,100)),m/49-F(5*c,54*4096))
 assert f>0
 opts=[]
 for j,cap in enumerate(caps):
  Q=2000+250*j
  assert F(29,28)>=1+F(58,Q+1)
  d=f-F(8*g,Q+1)
  if d<=0:continue
  a=F(1,14)-F(2,Q+1)
  best=max(F(4*c)/m,F(392*U)/m,(F(20*U*28)+31*c)/m,F(cap),F(28*g*c+1+U)/d,*((F(20*U)/(a-F(1,q))+c*(q+3))/m for q in (29,Q)))
  R=ceil(best)+1
  assert F(R)*m>4*c
  assert F(U,R)<m/392
  assert R>cap
  assert R*m-31*c>20*U*28
  assert (F(1,14)-F(2,Q+1))*15>=1
  assert F(28*g*c+1+U,R)+F(8*g,Q+1)<f
  for q in (29,Q):assert (a-F(1,q))*(R*m-c*(q+3))>20*U
  opts.append((ceil(F(R,h)),Q,R,cap))
 B0,Q,R,cap=min(opts)
 rows.append((B0,mask,h,g,S,m,c,Q,R,cap,tariff,f))
print('N',len(rows),'max',max(rows),'max cap',max(rows,key=lambda x:x[9]))
print('core',tuple(i for i in range(1,13) if max(rows)[1]>>(i-1)&1))
