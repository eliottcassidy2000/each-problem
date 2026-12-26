import re,json,gzip,collections
s=gzip.open('maps.gz','rt').read()
maps=re.findall(r'#(\d+)=(\[\[.*?\]\])',s,re.S)
out={}
for l in open('scan.out'):
 i,c,n,z,p=l.strip().split()
 out[int(i)]=(int(c),int(z),[tuple(map(int,e.split(','))) for e in p.strip(';').split(';')])
for i,s in maps:
 i=int(i);F=json.loads(s);c,z,Z=out[i]
 assert c==64 and z>0 and len(Z)==12
 assert len(set(sum(([a,b] for a,b in Z),[])))==24
 Z={tuple(sorted(e)) for e in Z}
 E=collections.defaultdict(list)
 link=[collections.defaultdict(list) for _ in range(25)]
 for j,f in enumerate(F):
  for k in range(3):
   a,b=f[k],f[(k+1)%3]
   E[tuple(sorted((a,b)))].append((j,1 if a<b else -1))
   v=f[(k+2)%3];link[v][a].append(b);link[v][b].append(a)
 assert Z<=E.keys()
 for v in range(1,25):
  l=link[v];assert len(l)==7 and all(len(q)==2 for q in l.values())
  seen=set();todo=[next(iter(l))]
  while todo:
   a=todo.pop()
   if a not in seen:seen.add(a);todo.extend(l[a])
  assert len(seen)==7
 adj=[[] for _ in F];orient=[[] for _ in F]
 for e,ls in E.items():
  assert len(ls)==2
  (a,x),(b,y)=ls
  w=int(e not in Z)
  adj[a].append((b,w));adj[b].append((a,w))
  # Two directed incidences must be opposite after orienting faces.
  t=int(x==y)
  orient[a].append((b,t));orient[b].append((a,t))
 for G in (adj,orient):
  bits={0:0};stack=[0]
  while stack:
   u=stack.pop()
   for v,w in G[u]:
    q=bits[u]^w
    if v in bits:assert bits[v]==q
    else:bits[v]=q;stack.append(v)
  assert len(bits)==56
print('Independent orientability, vertex-link, and exact zero-class witness replay:',len(maps),'passed')
