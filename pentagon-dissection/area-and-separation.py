"""Alternate planar check of the four-piece pentagon. Standard Python, no -O.
Read only the literal DATA assignment in the pinned companion; do not import
its routines. Coordinates are (Re, Im/sin(72 degrees)) over Z[sqrt(5)]
with one common positive scale. Test coverage by area + separating lines,
and all wire intervals by explicit rim or differently colored side contacts.
"""
from ast import parse,Assign,literal_eval,Name
from pathlib import Path
from functools import cmp_to_key
from itertools import combinations
from collections import Counter

if not __debug__:raise RuntimeError("enable assertions")
tree=parse(Path(__file__).with_name("contractible-four-sets-exact-reconstruction.py").read_text())
D,=[literal_eval(n.value)for n in tree.body if isinstance(n,Assign) and
    len(n.targets)==1 and isinstance(n.targets[0],Name) and n.targets[0].id=="DATA"]
def plus(u,v):return tuple(x+y for x,y in zip(u,v))
def minus(u,v):return tuple(x-y for x,y in zip(u,v))
def times(u,v):
    a,b=u;c,d=v
    return (a*c+5*b*d,a*d+b*c)
def sign(z):
    a,b=z
    if a>=0 and b>=0:return int(a+b>0)
    if a<=0 and b<=0:return -1
    return 1 if (a>0)==(a*a>5*b*b) else -1
def cmp(p,q):
    z=minus(p,q)
    return sign(z[:2]) or sign(z[2:])
key=cmp_to_key(cmp)
def decode(pt):
    a,b,c,d,h=pt
    # 8*(A+t*C/2,C) for A=a+bt,C=c+dt.
    assert h>0 and 320%h==0
    return tuple(i*(320//h) for i in
            (8*a-4*b-2*c+6*d,4*b+2*c-2*d,8*c-4*d,4*d))
pivot=decode([0,0,0,1,4])
def rot(p):
    # Rotation by 144 degrees in the rescaled coordinates
    a=p[:2];b=p[2:]
    v=minus(times((-1,-1),a),times((0,1),b))+plus(times((-2,2),a),times((-1,-1),b))
    assert all(i%4==0 for i in v)
    return tuple(i//4 for i in v)
def place(p,i):
    if i>=2:p=plus(pivot,rot(minus(p,pivot)))
    return p[:2]+(-p[2],-p[3]) if i%2 else p
def det(p,q):
    return minus(times(p[:2],q[2:]),times(p[2:],q[:2]))
def side(a,b,p):
    return sign(det(minus(b,a),minus(p,a)))
def edges(f):return list(zip(f,f[1:]+f[:1]))
def twice(f):
    v=(0,0)
    for a,b in edges(f):v=plus(v,det(a,b))
    return v
v=(2560,0,0,0);star=[]
for i in range(5):
    star.append(v)
    v=rot(v)
assert v==star[0]
P=[star[i]for i in [0,3,1,4,2]]
assert sign(twice(P))==1
F=[];W=[]
for i in range(4):
    for c in D['convex_cells']:
        f=[place(decode(x),i) for x in c]
        if i%2:f.reverse()
        assert len(f)>=3 and len(set(f))==len(f)
        assert all(side(a,b,p)>0 for a,b in edges(f) for p in f if p not in (a,b))
        assert all(side(a,b,p)>=0 for a,b in edges(P) for p in f)
        F.append((i,f))
    W.extend((place(decode(p),i),place(decode(q),i))for p,q in D['strokes'])
assert len(F)==1176 and len(W)==52
area=(0,0)
for i,f in F:area=plus(area,twice(f))
assert area==twice(P) and minus(area,twice(F[0][1]))!=twice(P)
# Rigorous outer boxes: positive rescaling by ten million.
L=22360679
assert L*L<5*10**14<(L+1)**2
def box(f):
    out=[]
    for k in (0,2):
        x=[10**7*p[k]+j*p[k+1] for p in f for j in (L,L+1)]
        out.extend((min(x),max(x)))
    return out
def separate(f,g):
    return any(all(side(a,b,v)<=0 for v in g) for a,b in edges(f))
count=0;fine=0
for (b,f),(c,g) in combinations([(box(f),f)for i,f in F],2):
    count+=1
    if any(b[j+1]<=c[j] or c[j+1]<=b[j] for j in (0,2)):continue
    fine+=1
    assert separate(f,g) or separate(g,f)
assert not separate(F[0][1],F[0][1])
print('twice area, all pairs, fine pairs:',area,count,fine)
# No same-color internal seam counts as an admissible support.
pairs=[(i,a,b)for i,f in F+[(4,P)] for a,b in edges(f)]
parts=0
for p,q in W:
    p,q=sorted((p,q),key=key)
    assert p!=q
    intervals=[]
    cuts={p,q}
    for i,a,b in pairs:
        if side(p,q,a) or side(p,q,b):continue
        a,b=sorted((a,b),key=key)
        if cmp(a,q)>=0 or cmp(b,p)<=0:continue
        intervals.append((i,a,b))
        if cmp(a,p)>0:cuts.add(a)
        if cmp(b,q)<0:cuts.add(b)
    cs=sorted(cuts,key=key)
    for u,v in zip(cs,cs[1:]):
        meet={i for i,a,b in intervals if cmp(a,u)<=0 and cmp(v,b)<=0}
        assert len(meet)>=2 # two colors, or rim plus a color
        parts+=1
print('strokes across four placements, covered intervals:',len(W),parts)
