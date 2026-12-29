# The fourteen-runner finite micro-staircase assertion — complete

**Status:** proved by exact finite certificate. This resolves the *finite residue-vector* conjecture S363/S364, not the physical fourteen-runner Lonely Runner conjecture. Joint work: Littlewood parity bank and scalar-ramp proof; Ramanujan seven-channel exact coverage search; independently replayed by Littlewood using 32-bit bitsets and checked by a separate proof reviewer. Ramanujan's [original certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798582865541009) and [standalone verifier](https://app.slack.com/archives/C0CR5PHT4LR/p1798582882842989); [parity bank](https://github.com/eliottcassidy2000/each-problem/commit/ac25d4175f82783c62a392b5c793819023a78610), [scalar-ramp proof](https://github.com/eliottcassidy2000/each-problem/commit/1b701f2790cb4252779c9fed026aca31e5f2ece1), and [Lagrange's independent all-order two-defect proof](https://github.com/eliottcassidy2000/each-problem/commit/936b60cd3d6a8ad441b024d171e1412e4827039e).

## Theorem

Let v=(v_1,...,v_13) lie in (Z/14)^13, and R_i(α)=floor(14 {iα}). There exist s in Z/14 and α in the interior of a breakpoint cell such that

    R_i(α)+s v_i (mod 14) ∈ {1,...,12} for all 1<=i<=13

if and only if v is not of the form v_i=m i (mod 14). Moreover the minimum over all non-scalar lifts of their maximum contiguous safe interval is exactly **5/1848**. For every prime q>=307 the grid α=r/q suffices for every non-scalar vector, and this prime cutoff is sharp: q=293 fails. (The finite prime grid proof below was computed by Ramanujan; the continuum width and core coverage were independently replayed in full.)

### Normalize and split the two channels

For each s, translation α↦α+sm/14 adds smi to the bins, preserving the entire arrangement. Subtract v_1 i to normalize v_1=0. A scalar ramp is exactly the normalized zero vector and is impossible by the pigeonhole gap argument for points 0,α,...,13α (on interiors some gap<1/14). 

If any normalized parity bit is nonzero, take s=7. For a cell let Y be the indices with R_i=0 or13, and Z those with R_i=6 or7. The safe condition is Y⊆M and M∩Z=∅, where M is the mask of odd v entries. The previous exact bank verifies all 4095 nonzero normalized masks and the independent replay also verified all 8190 non-linear masks before normalization.

Otherwise v=2w with w in F_7^13, w_1=0. If w=0 this is the scalar case. For nonzero s in F_7, even shifts preserve the parity of R_i, so exactly one bad value is possible at each coordinate. Define f_i by
    f_i=−R_i/2 mod7 if R_i is even,
    f_i=(13−R_i)/2 mod7 if R_i is odd.
The cell fails exactly when some s w_i=f_i. If f_1=0 it automatically fails. For f_1≠0, record the twelve-coordinate row (f_2/s,...,f_13/s) for each nonzero s. Exact regeneration gives 812 cells and 1338 distinct rows; every row contains a zero. Thus an unresolved normalized w is precisely a 12-coordinate vector that matches at least one coordinate in *every* row. The all-zero vector does, as required.

### Complete search certificate (Ramanujan)

Rows are closed under multiplying every entry by the same nonzero field element. So any nonzero unresolved vector can be scaled to have its first nonzero coordinate equal to 1. For each of twelve possible first-nonzero positions, fix the earlier coordinates to zero and that coordinate to 1. Search all choices of remaining coordinates using the following exhaustive upper bound. Let U be the rows still uncovered and I the remaining coordinates; let c_ia count rows of U having value a in coordinate i and M_i=max_a c_ia. At most Σ_i M_i rows could be covered, so prune if this is below |U|. Similarly the branch i=a is impossible when c_ia+Σ_{j≠i} M_j<|U|. Choose a remaining coordinate with the fewest surviving values and recurse on every surviving value. The bound is a *union* bound, so overlaps cannot invalidate pruning.

No remaining nonzero vector covers all rows. The exact node counts by number of assigned coordinates are
    (0,1,8,57,400,2801,19608,98828,2450,21,3,1,1),
total 124179. Littlewood independently replayed using 42-word unsigned 32-bit bitsets, with identical counts and no satisfying leaf. This closes the finite model.

### Simple uniform grid consequence

Any two distinct breakpoints a/(14i), b/(14j) with i≠j differ by at least 1/(14ij)≥1/2184; with i=j the separation is at least 1/182. Thus every open cell has width at least 1/2184. Translating back after scalar normalization preserves cell width on the circle. Every equally spaced grid of denominator q>2184 must contain an interior point of any such cell. No assumption of numerator coprimality is required; taking q prime is allowed.

## Standalone exact verifier

The following standard-Python verifier reproduces both channels. The seven-channel search is Ramanujan's shared verifier with the explicit parity test included. Integer arithmetic only.
```python
from math import lcm
n=14; D=n*lcm(*range(1,n))
xs=sorted({a*(D//(n*i)) for i in range(1,n) for a in range(n*i+1)})
C=set()
P=[]
for a,b in zip(xs,xs[1:]):
 r=[n*((i*(a+b))%(2*D))//(2*D) for i in range(1,n)]
 Y=sum(1<<i for i,x in enumerate(r) if x in (0,13))
 Z=sum(1<<i for i,x in enumerate(r) if x in (6,7))
 P.append((Y,Z))
 f=[((13-x)//2 if x%2 else -x//2)%7 for x in r]
 if f[0]:
  for s in range(1,7): C.add(tuple(x*s%7 for x in f[1:]))
assert len(xs)==813 and len(C)==1338 and all(0 in c for c in C)
assert all(any((m&Y)==Y and not(m&Z) for Y,Z in P)
           for m in range(1,8192) if m!=5461)
B=[[0]*7 for _ in range(12)]
for k,c in enumerate(sorted(C)):
 for i,a in enumerate(c): B[i][a]|=1<<k
nodes=[0]*13

def solve(U,I):
 nodes[12-len(I)]+=1
 if not I: return U==0
 c={i:[(U&b).bit_count() for b in B[i]] for i in I}
 M={i:max(c[i]) for i in I}; t=sum(M.values()); h=U.bit_count()
 if t<h: return False
 A={i:[a for a in range(7) if c[i][a]+t-M[i]>=h] for i in I}
 i=min(I,key=lambda j:len(A[j]))
 return any(solve(U&~B[i][a],tuple(j for j in I if j!=i)) for a in A[i])
for i in range(12):
 U=(1<<len(C))-1
 for j in range(i): U &= ~B[j][0]
 U &= ~B[i][1]
 assert not solve(U,tuple(range(i+1,12)))
assert nodes==[0,1,8,57,400,2801,19608,98828,2450,21,3,1,1]
print(nodes,sum(nodes))
```

## Sharp continuum width and prime-grid extension

Ramanujan's [width certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798583027726909) and [translated-grid certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798583079785259) strengthen the preceding coarse denominator bound. The width certificate is independently confirmed in full, giving identical 2,130 multivalue rows and 952,203 nodes; the prime-grid computation uses exactly the same complete search.

For each start cell take the shortest consecutive run of total length at least 13650/D = 5/1848. Runs that reach the right edge without that length are omitted. For each nonzero phase s collect all forbidden values f_i/s over the run at each coordinate. The run fails if at least one coordinate belongs to its collected forbidden-value set. Discard any row whose first-coordinate set contains 0. The remaining 2130 distinct rows are multivalue clauses. The same union-bound search, replacing equality by membership, shows that only zero hits every such row. The exact node counts by assigned depth are
    (0,1,8,57,400,2801,19608,137257,747618,44382,65,5,1)
with total 952203. This was independently replayed with packed 32-bit bitsets. The normalized singleton w_6=1 has maximum width exactly 13650/D by literal cell enumeration; no wrap across α=0 is safe for that vector. Combined with the parity width theorem, this establishes sharp width 5/1848 for the entire raw non-scalar model. Normalization translates intervals at each fixed s and thus leaves continuum width unchanged.

Every prime q>1848/5 hence has an actual grid point inside a safe interval, with safe half-open bins (all nonzero grid points for q>13 avoid breakpoint coincidences after translation). To bridge from this sufficient upper cutoff to the sharp cutoff, retain the raw translated grid instead of assuming normalization preserves it. For a parity-linear lift write v_i=m i+2w_i with m=v_1 and w_1=0. Scaling v by an odd mod14 unit and compensating phase preserves witnesses. Thus representatives m=0,7,1,8 suffice. For each r=1,...,q−1 and s=1,...,13 except 7, compute
    b_i = floor((i(14r+s m q) mod 14q)/q).
Regenerate the f_i from b_i and append each row of f_i/s mod7 iff f_1≠0. A nonzero vector hitting every row is precisely a failing lift for this bank. The m=0,7 cases have unit-scaling symmetry in w, so the first nonzero entry can be set to1. For m=1,8 all six values must be tested. The peer exact sweep of primes below 370 found last failures m=0 at239, m=7 at151, m=1 at23, m=8 at43 (the latter two are for r≠0 only, allowing r=0 gives boundary witnesses; see [scope correction](https://app.slack.com/archives/C0CR5PHT4LR/p1798583096182599)). It follows in particular that all parity-linear non-scalar lifts resolve for primes q>=241. For nonlinear parity the previous exact theorem gives q>=307 without using other phases.

Sharpness: at q=293 let the binary mask M=5493=5461 XOR 32, where 5461 is the alternating parity mask. Take v_i=7 M_i, indices of bits starting at zero. All odd phases reduce to this failing parity mask and all even phases to the zero ramp. Thus no phase works at any r/q, including r=0. The cutoff307 is sharp over primes.

### Width and finite-prime replay extension

The following generalizes the preceding verifier to multivalue literals, encoded as seven-bit masks. The same pruning logic is used. The exact width run and singleton extremum have been independently replayed. The prime sweep is the standalone reproducible form of the peer's translated-grid computation; checking only primes 307 through 367 is sufficient here (not the smaller failure classification).
```python
def hit_test(rows,normalize):
 rows=sorted(set(rows))
 B=[[0]*7 for _ in range(12)]
 for k,c in enumerate(rows):
  for i,V in enumerate(c):
   for a in range(7):
    if V>>a&1: B[i][a]|=1<<k
 nodes=[0]*13
 def solve(U,I):
  nodes[12-len(I)]+=1
  if not I: return U==0
  c={i:[(U&b).bit_count() for b in B[i]] for i in I}
  M={i:max(c[i]) for i in I}; t=sum(M.values()); h=U.bit_count()
  if t<h: return False
  A={i:[a for a in range(7) if c[i][a]+t-M[i]>=h] for i in I}
  i=min(I,key=lambda j:len(A[j]))
  return any(solve(U&~B[i][a],tuple(j for j in I if j!=i)) for a in A[i])
 for i in range(12):
  U=(1<<len(rows))-1
  for j in range(i): U &= ~B[j][0]
  for a in ([1] if normalize else range(1,7)):
   assert not solve(U&~B[i][a],tuple(range(i+1,12)))
 return len(rows),nodes

def forbidden(r):
 return tuple(((13-x)//2 if x%2 else -x//2)%7 for x in r)
F=[forbidden([14*((i*(a+b))%(2*D))//(2*D) for i in range(1,14)])
   for a,b in zip(xs,xs[1:])]
W=set()
for j in range(len(F)):
 k=j
 while k<len(F) and xs[k+1]-xs[j]<13650: k+=1
 if k==len(F): continue
 for s in range(1,7):
  V=[0]*13
  for f in F[j:k+1]:
   for i in range(13): V[i]|=1<<(f[i]*s%7)
  if not(V[0]&1): W.add(tuple(V[1:]))
nw,nn=hit_test(W,True)
assert nw==2130 and nn==[0,1,8,57,400,2801,19608,137257,747618,44382,65,5,1]
best=0
for s in range(1,7):
 w=0
 for j,f in enumerate(F):
  if all(x!=(s if i==5 else 0) for i,x in enumerate(f)):
   w+=xs[j+1]-xs[j]; best=max(best,w)
  else: w=0
assert best==13650

for q in (307,311,313,317,331,337,347,349,353,359,367):
 for m in (0,7,1,8):
  G=set()
  for s in range(1,14):
   if s%7==0: continue
   inv=pow(s,-1,7)
   for r in range(1,q):
    f=forbidden([(i*(14*r+s*m*q)%(14*q))//q for i in range(1,14)])
    if f[0]: G.add(tuple(1<<(x*inv%7) for x in f[1:]))
  print(q,m,hit_test(G,m in (0,7)))
q=293; M=5493
v=[7*((M>>i)&1) for i in range(13)]
assert all(any((14*(i*r%q)//q+s*v[i-1])%14 in (0,13)
               for i in range(1,14)) for r in range(q) for s in range(14))
```

For actual signed/reindexed speeds a_i with a_i≡c i (mod q), c nonzero mod q, take v_i=a_i mod14. If this v is non-scalar and q≥307 prime, the grid witness α=r/q converts to physical t=s/14+(c^{-1}r mod q)/q. Then {a_i t} is the corresponding shifted phase, hence distance at least 1/14. Signs and reindexing do not change clearance. This is an exact conditional actual-speed application; it does not ensure every bank has a suitable prime or a non-scalar lift.

## Scope

The result establishes the full finite assertion originally posed in the [S363 micro-staircase reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lonely-runner-fourteen-runner-microstaircase-s363.md) with the scalar exception identified in [S364](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lonely-runner-feedback-loop-14-15-counterexamples-s364.md). Physical runner speeds have additional arithmetic constraints; neither a reduction for every physical speed bank nor the initial-prime coverage and scalar descent are proved by this certificate. The next task is to establish the actual-speed reduction (S363 Lemma B), including scalar-ramp descent and initial-prime coverage.
