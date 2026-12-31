"""Run with the companion exact certificate in the same directory.
Checks the fixed-core optimum, tree and arithmetic labels. No packages.
"""
from pathlib import Path
from runpy import run_path
from collections import defaultdict,Counter
from itertools import combinations

R=run_path(str(Path(__file__).with_name('contractible-four-sets-exact-reconstruction.py')))
C,S,B,events,K,side,crossing,line,turn,reflect,pivot,sub,add,move=(
    R[x] for x in "C S B events K side crossing line turn reflect pivot sub add move".split())

def inverse(p,i):
    if i%2:p=reflect(p)
    if i>=2:p=add(pivot,turn(turn(turn(sub(p,pivot)))))
    return p

# Collect precisely the physical edges separating two colors, plus the rim.
net=[]
for table in events.values():
    t=Counter()
    vs=sorted(table,key=K)
    for p,q in zip(vs,vs[1:]):
        t.update(table[p])
        if any(t[i] for i in range(4)):net.append((p,q))
# Intersect the four pulled-back networks on each line.
H=defaultdict(lambda:defaultdict(Counter))
for p,q in net:
    for i in range(4):
        u,v=sorted((inverse(p,i),inverse(q,i)),key=K)
        a=H[line(u,v)]
        a[u][i]+=1;a[v][i]-=1
legal=[]
for a in H.values():
    t=Counter()
    vs=sorted(a,key=K)
    for p,q in zip(vs,vs[1:]):
        t.update(a[p])
        if all(t[i]>0 for i in range(4)):legal.append((p,q))

# Verify that all contacts can be found by endpoint splitting.
# Lexicographic intervals suffice as a first exact rejection.
V=sorted({p for e in legal+B+S for p in e},key=K)
rank={p:i for i,p in enumerate(V)}
def bounds(e):
    x,y=map(rank.get,e)
    return min(x,y),max(x,y)
for e in legal:
    i,j=bounds(e)
    for f in legal+B+S:
        a,b=bounds(f)
        if i<b and a<j:assert not crossing(e,f)
def split(L):
    for e in L:
        a,b=bounds(e)
        xs=[p for p in V[a:b+1] if side(*e,p)==0]
        yield from zip(xs,xs[1:])
core=set(split(B))
free=set(split(legal))-core
chosen=set(split(S))-core
assert chosen<=free
def components(edges):
    par={}
    def root(v):
        while v in par:v=par[v]
        return v
    for p,q in edges:
        a,b=root(p),root(q)
        if a!=b:par[a]=b
    return root
find=components(core)
terms={find(p)for e in core for p in e}
assert len(terms)==11
def connected(E):
    f=components((find(p),find(q))for p,q in E)
    return len({f(p)for p in terms})==1
def must(E):
    assert connected(E)
    return {e for e in E if not connected(E-{e})}
forced=must(free)
lines={line(*e)for e in forced}
W={e for e in free if line(*e) in lines}
fixed=must(W)
print('all available, indispensable, lines, restricted, forced there:',
      len(free),len(forced),len(lines),len(W),len(fixed))
assert len(lines)==len(S)==13 and fixed==chosen
assert connected(chosen)
# Contract each original polygon component. Split only at the stroke
# endpoints and core contacts; delete artificial degree-two subdivisions.
adj=defaultdict(set)
for p,q in chosen:
    a,b=find(p),find(q)
    assert a!=b and b not in adj[a]
    adj[a].add(b);adj[b].add(a)
marked=terms|{find(v)for e in S for v in e}
for v in sorted(set(adj)-marked):
    assert len(adj[v])==2
    a,b=adj.pop(v)
    assert a not in adj[b]
    adj[a].remove(v);adj[b].remove(v)
    adj[a].add(b);adj[b].add(a)
assert set(adj)==marked
# A representative cell index for each component (zero-based).
rep=[4,44,286,270,170,18,180,193,292,285,145]
keys=[find(C[i][0])for i in rep]+sorted(marked-terms)
assert set(keys)==marked and len(keys)==len(marked)==15
labels=[113,1813,21845,349525,3637,2261,29125,5461,1,17,5,85,341,13,53]
val=dict(zip(keys,labels))
E=sorted((min(val[x],val[y]),max(val[x],val[y])) for x in adj for y in adj[x] if val[x]<val[y])
assert len(E)==14
ports=defaultdict(set);seen=set()
for y,x in E:
    assert x%2 and x%3 and (3*x+1)%y==0
    m=(3*x+1)//y
    assert m>=4 and not m&(m-1)
    e=m.bit_length()-1
    p=(7-4*e)%7
    assert p not in ports[x] and p not in ports[y]
    ports[x].add(p);ports[y].add(p)
    assert x not in seen and 17*y<=13*x
    seen.add(x)
    print(y,x,e,p)
assert seen==set(labels)-{1} and len(ports[1])==6
assert [e for e in range(3,21) if 2**e%9 in (4,7)]==[4,8,10,14,16,20]
