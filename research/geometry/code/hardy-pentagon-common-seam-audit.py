import sys,json,itertools
from collections import defaultdict,Counter
from pathlib import Path
repo=Path(sys.argv[1]).resolve()
sys.path.insert(0,str(repo/'exact'))
from verify import *
from topology import Components
D=json.loads((repo/'exact'/((sys.argv[2] if len(sys.argv)>2 else '182')+'.json')).read_text())
print('source certificate', verify(D), flush=True)
C=[list(map(point,p)) for p in D['convex_cells']];pivot=point(D['center']);steps=D['rotation_steps']
def img(v,i):
 if i>=2:v=add(rotate(sub(v,pivot),steps),pivot)
 return mirror(v) if i%2 else v
def inv(v,i):
 if i%2:v=mirror(v)
 if i>=2:v=add(rotate(sub(v,pivot),-steps),pivot)
 return v
def unkey(line,t):
 a,b=line
 return (b,t) if a is None else (t,a*t+b)
def has(p,e):
 a,b=e
 return cross(sub(b,a),sub(p,a))==O and all(min(x,y)<=z<=max(x,y) for x,y,z in zip(a,b,p))
def order(e):return tuple(sorted(e))
def split(edges):
 # all exact intersections, including T junctions
 E=list(set(map(order,edges))); P=[set(e) for e in E]
 for i,(a,b) in enumerate(E):
  d=sub(b,a)
  for j in range(i):
   c,e=E[j]; f=sub(e,c);z=cross(d,f)
   if z==O:
    if cross(d,sub(c,a))!=O:continue
    for p in (a,b,c,e):
     if has(p,(a,b)) and has(p,(c,e)):P[i].add(p);P[j].add(p)
   else:
    t=cross(sub(c,a),f)/z;u=cross(sub(c,a),d)/z
    if O<=t<=ONE and O<=u<=ONE:
     p=add(a,(d[0]*t,d[1]*t));P[i].add(p);P[j].add(p)
 return set((a,b) for Q in P for a,b in zip(sorted(Q),sorted(Q)[1:]))
def contains(poly,p):return all(cross(sub(b,a),sub(p,a))>=O for a,b in sides(poly))
# complete template cellulation
E=split([e for poly in C for e in sides(poly)])
V=set(x for e in E for x in e);vs=sorted(V);ind={x:i for i,x in enumerate(vs)};ds=Components(len(vs))
for a,b in E:ds.join(ind[a],ind[b])
chi=len(V)-len(E)+len(C);print('base V E F components chi beta1',len(V),len(E),len(C),ds.count,chi,ds.count-chi,flush=True)
# build physical skeleton from interval sweep
L=defaultdict(lambda:defaultdict(Counter))
for i in range(4):
 for poly in C:
  p=[img(x,i) for x in poly]
  for a,b in sides(p):
   line,l,r=key(a,b);l,r=sorted((l,r));L[line][l][i]+=1;L[line][r][i]-=1
B=[]
for line,ev in L.items():
 cur=Counter();xs=sorted(ev)
 for x,y in zip(xs,xs[1:]):
  cur.update(ev[x]);colors=[i for i,v in cur.items() if v]
  if len(colors)==2 or (len(colors)==1 and cur[colors[0]]==1):B.append((unkey(line,x),unkey(line,y)))
print('physical skeleton intervals',len(B),flush=True)
# intersection across placements
L=defaultdict(lambda:defaultdict(Counter))
for i in range(4):
 for a,b in B:
  line,l,r=key(inv(a,i),inv(b,i));l,r=sorted((l,r));L[line][l][i]+=1;L[line][r][i]-=1
A=[]
for line,ev in L.items():
 cur=Counter();xs=sorted(ev)
 for x,y in zip(xs,xs[1:]):
  cur.update(ev[x]);
  if all(cur[i]>0 for i in range(4)):A.append((unkey(line,x),unkey(line,y)))
print('shared intervals',len(A),flush=True)
# subdivide A and E jointly; union base vertices within connected components, discard segments inside base
allE=split(A+list(E));allV=sorted(set(p for e in allE for p in e));idx={p:i for i,p in enumerate(allV)};dd=Components(len(allV));baseE=[];fresh=[]
for a,b in allE:
 m=tuple((x+y)/K(F(2)) for x,y in zip(a,b))
 if any(contains(poly,m) for poly in C):dd.join(idx[a],idx[b]);baseE.append((a,b))
 else:fresh.append((a,b))
roots=set(dd.root(idx[x]) for x in V);print('base roots',len(roots),'fresh atomic',len(fresh),flush=True)
# Connectedness of all available seams after contracting base components.
EE=[(dd.root(idx[a]),dd.root(idx[b])) for a,b in fresh]
dsu=Components(len(allV))
for x,y in EE:dsu.join(x,y)
print('terminal quotient components',len(set(dsu.root(x) for x in roots)))
