# S318: the exact order obstruction and cycle index for cyclic two-sheet lifts

Source [VOLTAGE_LIFTS](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session318_reservoir_descent_20261113/VOLTAGE_LIFTS.md). Pass 227, actual index 5376. Dec 24, 2026.

The source's involutive test is extended to all finite orders, including a closed cycle index and an exact count of same-order lifts. This concerns the ordinary weighted dart matrix, not unrestricted marked tiling automorphisms.

Let g be a merged diagram permutation of exact order m preserving fibre sizes, weights and magnitudes of the odd-channel coefficients d_ij for double fibres. Include all colors simultaneously. Require diagonal signs preserved. Build the signed difference constraints e_i+e_j=w_ij over F2 for nonzero off-diagonal d, as in source. The lift sends (i,s) to (g(i),s+e_i), and singles follow g. If constraints inconsistent there are no lifts. Otherwise let e^0 be one solution, let c be the number of connected components of the union of nonzero signed supports, including isolated double fibres. All lifts have e_i=e_i^0+a_[i] for arbitrary binary component bits a.

## Exact order theorem

The induced permutation of components has orbits C of length t_C dividing m. For a component representative vertex i set
b_C = sum_{j=0}^{m-1} e^0_{g^j i} mod 2.
This is independent of representative in the whole component orbit: the m-th power of a lift fixes the base and preserves the signed support, so its flips are constant in each component; it commutes with the lift itself, hence constant along the orbit.

Then for an arbitrary solution, the m-th power has flip on C
b_C + (m/t_C) sum_{J in C} a_J mod 2.
This follows by counting visits to each component during the m steps. Every ordinary lift therefore has order m or 2m, since its projection has order m and the kernel is elementary abelian.

**If some C has m/t_C even and b_C=1, all 2^c lifts have order 2m. Otherwise put k=#{C : m/t_C odd}. Exactly 2^(c-k) lifts have order m; the other 2^c-2^(c-k) have order 2m.** Indeed each odd quotient imposes one independent sum condition on disjoint component variables; each even quotient is immutable. This also treats m odd (k is then the number of component orbits, no obstruction). For a connected double locus, even m either permits all or no same-order lifts, and odd m permits exactly one of two. This gives a sharp refinement of the source's C4/C8 half-turn obstruction.

## Whole cycle index, without enumerating 2^c lifts

For a base vertex cycle L of length l inside a double-component orbit C, define s_L=sum_{i in L} e_i^0. Since t_C divides l, its parity under any lift is
s_L+(l/t_C) z_C, where z_C=sum_{J in C} a_J.
Parity zero contributes two l-cycles upstairs; one contributes one 2l-cycle. Write f_L(0)=x_l^2 and f_L(1)=x_(2l). Each z_C occurs for precisely 2^(t_C-1) assignments. Consequently the unnormalized cycle index summed over all ordinary lifts over g is
`prod_{single cycles L} x_|L| * prod_C [2^(t_C-1) sum_{z=0,1} prod_{L in C} f_L(s_L+(|L|/t_C)z mod 2)]`.
The fixed-point-count enumerator is the specialization x_1=x, x_j=1 for j>1. It recovers the involution formula only after filtering out order-four lifts when m=2. The exact-order-m index is obtained with the same product, restricting z_C whenever m/t_C is odd to b_C; reject if an even quotient has b_C=1. This handles arbitrarily many parallel colored edges, zero odd entries, or singleton boundaries without pretending that the full quotient is a free cover.

## Literal replay

Enumerate all symmetric off-diagonal signed support matrices on n=1..4 with entries -1,0,1 and diagonal zero, every permutation g preserving absolute support, every possible flip vector e. 4,009 support-preserving pairs, 2,857 feasible, 7,170 lifts. Of feasible pairs 72 admit no same-order lift, 2,785 do. The count formula agrees in every case. Reproducer:

```python
from itertools import product,permutations,combinations
from math import lcm
def cycles(g):
 seen=set(); out=[]
 for i in range(len(g)):
  if i in seen: continue
  L=[]; j=i
  while j not in seen:
   seen.add(j); L.append(j); j=g[j]
  out.append(L)
 return out
N=feasible=bad=good=total=0
for n in range(1,5):
 E=list(combinations(range(n),2))
 for signs in product((-1,0,1),repeat=len(E)):
  d=[[0]*n for _ in range(n)]
  for (i,j),s in zip(E,signs): d[i][j]=d[j][i]=s
  cc=[-1]*n; c=0
  for i in range(n):
   if cc[i]>=0: continue
   cc[i]=c; stack=[i]
   while stack:
    j=stack.pop()
    for k in range(n):
     if d[j][k] and cc[k]<0: cc[k]=c; stack.append(k)
   c+=1
  for g in permutations(range(n)):
   if any(abs(d[i][j])!=abs(d[g[i]][g[j]]) for i,j in E): continue
   N+=1
   L=cycles(g); m=lcm(*map(len,L))
   S=[e for e in product((0,1),repeat=n)
      if all(d[i][j]==d[g[i]][g[j]]*(-1)**(e[i]^e[j]) for i,j in E)]
   if not S: continue
   feasible+=1; total+=len(S); assert len(S)==2**c
   cg=[cc[g[cc.index(k)]] for k in range(c)]
   k=0; block=False
   for C in cycles(cg):
    t=len(C); i=cc.index(C[0]); b=0
    for _ in range(m): b^=S[0][i]; i=g[i]
    if (m//t)%2: k+=1
    elif b: block=True
   actual=sum(all(m//len(A)%2==0 or sum(e[i] for i in A)%2==0 for A in L) for e in S)
   assert actual==(0 if block else 2**(c-k))
   bad+=block; good+=not block
assert (N,feasible,total,bad,good)==(4009,2857,7170,72,2785)
```

## Dictionary and limits

S318 tight-suffix factorization supplies the distinction between independent components and numerical factorization; joint metagraph dyadic pairing provides the actual gauges; S318 character channels retain the forgotten odd matrix rather than using aggregate degrees. The user's strong return-arc H3 example provides a separate illustration: even identical ordinary deletion ranks do not recover the integral primitive class (his later unit-pivot replay certifies it). Here the missing order obstruction is recovered by retaining the entire component orbit flip, not by tracking fixed-point numbers alone. A shared full-group action would require compatible choices for multiple generators and their relations, not separate solvability for every cyclic subgroup. No all-order metagraph rigidity, Chan–Pak coverage, or lift through actual named tilings is asserted.
