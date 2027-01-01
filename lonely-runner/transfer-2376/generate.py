import sys,hashlib
from fractions import Fraction
from pathlib import Path
from pysat.solvers import Solver
m=14;k=13
W=sorted({Fraction(j,14*i) for i in range(1,14) for j in range(14*i+1)})
pat=[tuple(int(14*i*(a+b)/2)%14 for i in range(1,14)) for a,b in zip(W,W[1:])]
C=set()
for s in range(1,14):
 for p in pat:
  if p[0] in (0,13):continue
  C.add(tuple(sorted((i-1)*14+v+1 for i in range(1,13) for v in range(14) if (s*v+p[i])%14 in (0,13))))
for i in range(12):
 C.add(tuple(i*14+v+1 for v in range(14)))
 for v in range(14):
  for w in range(v+1,14):C.add(tuple(sorted((-i*14-v-1,-i*14-w-1))))
C.add(tuple(i*14+v+1 for i in range(12) for v in range(1,14)))
C=sorted(C);print('clauses',len(C),flush=True)
cnf='p cnf 168 '+str(len(C))+'\n'+'\n'.join(' '.join(map(str,c))+' 0' for c in C)+'\n';Path('lrc14lift.cnf').write_text(cnf);print('CNF sha',hashlib.sha256(cnf.encode()).hexdigest(),flush=True)
name=sys.argv[1] if len(sys.argv)>1 else 'cadical195';print('Solver',name,flush=True)
with Solver(name=name,bootstrap_with=C,with_proof=True) as s:
 ans=s.solve();print('SAT?',ans,s.accum_stats(),flush=True)
 if not ans:
  proof=s.get_proof();print('proof lines',len(proof),flush=True)
  path=Path('lrc14-pysat-'+name+'.drat')
  with path.open('w') as f:
   for c in C:f.write('i '+' '.join(map(str,c))+' 0\n')
   for l in proof:f.write(l+'\n')
  h=hashlib.sha256()
  with path.open('rb') as f:
   for b in iter(lambda:f.read(8*1024*1024),b''):h.update(b)
  print('sha',h.hexdigest(),'size',path.stat().st_size,flush=True)
 else:print('model',s.get_model(),flush=True)
