# Inverse Collatz slope-return as a prefix-antichain poset

## Theorem (unconditional, symbolic Haar density)

Let E(y)=2y, O(y)=(2y−1)/3 (the latter is admissible for y≡2 mod 3). In the inverse shortcut Collatz tree, a word with q odd-inverse letters O and e even-inverse letters E has slope 2^(q+e)/3^q. Let U be the set of 3-adic starts admitting at least one integral inverse word of slope strictly below one. Then
```
247889/531441 <= Haar(U) < 0.477491 < 0.478.
```
For each fixed bound Q on q, this is also a bound on the eventual natural density of starts with a smaller positive inverse predecessor within that odd budget (the finitely many affine exceptional initial fringes do not affect density). **It does not bound the natural density of the unbounded physical-predecessor union, or the forward Collatz basin.**

### A first-crossing prefix antichain

Write a=log_2(3/2). The word is slope-contracting iff e<a q. Every such word has a unique shortest contracting prefix. Hence U is the union of the congruence cylinders of first-crossing words. These words form an antichain in the binary word prefix poset; their arithmetic residue cylinders need not be disjoint. The admissible cylinder for a word is exactly one residue mod 3^q: write its inverse as (2^(q+e)y-A)/3^q. Each interim congruence follows by reducing the final congruence (or reverse induction); A updates as 2A for E and 2A+3^q for O. Accordingly each cylinder has Haar measure 3^-q. This also specifies the geometric branching principle: legal noncontracting prefixes occupy a lattice half-plane and the first crossing is the frontier, rather than an arbitrary numerical pattern.

A first crossing necessarily ends O, with e=floor(a q). For q>1, e>=(q-1)a before that final O, so a step where floor(a q)=floor(a(q-1)) contributes no new words. Starting from the origin, the exact ballot recurrence propagates a prefix's multiplicity to (q,e+1), and to (q+1,e) only if 2^(q+1+e)>=3^(q+1); otherwise the latter transition contributes to the first-hit count h_(q+1).

### Finite exact census and infinite tail

For q=1,...,12 the h_q are [1,1,0,2,0,7,30,0,113,0,525,2652]. Exact union of the residue classes modulo 3^12 has 247889 elements; newly admitted classes at their own modulus are [1,1,0,1,0,2,8,0,28,0,124,602]. This matches the prior all-clock compiler through q=6, and retains actual overlap rather than counting histories twice.

To bound the infinite tail give E probability 3/8 and O probability 5/8 in an auxiliary independent binary stream. First-crossing words are prefix-free, so their probability masses sum to at most 1. For each such word,
```
3^-q / ((3/8)^e*(5/8)^q) = (8/15)^q*(8/3)^e < (19/20)^q.
```
Indeed a<10/17 follows 3^17<2^27, and (8/15)*(8/3)^(10/17)<19/20 follows (160)^17*8^10<285^17*3^10. Thus the total Haar mass of cylinders with q>=201 is at most (19/20)^201, even with arbitrarily many possible paths. For q=13,...,200 use the exact h_q union bound. The exact rational upper is
```
247889/3^12 + sum_{q=13}^{200} h_q/3^q + (19/20)^201
  = 0.477490456371... < 0.477491.
```
For fixed Q, any inverse path reaching a larger target from a smaller positive start has length L<=2q−1, because each forward odd shortcut at most doubles and each even shortcut halves. There are only finitely many words. Those with slope >1 can yield a smaller predecessor only on a bounded interval, and slope=1 is impossible for q>0. This proves the stated eventual density interpretation for fixed Q, not an interchange of limits. In particular no conclusion about every physical integer follows from Haar mass.

### Exact independent replay (Python 3, no packages)
```python
from fractions import Fraction
K=12
M=3**K
seen=set()
by=[[] for _ in range(K+1)]
def visit(q,e,A):
    if q>=K or e>7:return
    visit(q,e+1,2*A)
    B=2*A+3**q
    if 2**(q+1+e)<3**(q+1):
        m=3**(q+1)
        by[q+1].append(B*pow(2**(q+1+e),-1,m)%m)
    else: visit(q+1,e,B)
visit(0,0,0)
assert [len(v) for v in by[1:]]==[1,1,0,2,0,7,30,0,113,0,525,2652]
increments=[]
for q in range(1,K+1):
    n=len(seen)
    for r in set(by[q]):seen.update(range(r,M,3**q))
    increments.append((len(seen)-n)//3**(K-q))
assert increments==[1,1,0,1,0,2,8,0,28,0,124,602]
assert len(seen)==247889
Q=200
# At any first hit with q<=200, e<120 (since a<3/5);
# prefixes beyond this cap cannot contribute.
D=[[0]*120 for _ in range(Q+1)]
D[0][0]=1
h=[0]*(Q+1)
for q in range(Q):
    for e in range(120):
        v=D[q][e]
        if e+1<120:D[q][e+1]+=v
        if 2**(q+1+e)<3**(q+1):h[q+1]+=v
        else:D[q+1][e]+=v
assert h[1:13]==[len(v) for v in by[1:]]
assert 3**17<2**27 and 160**17*8**10<285**17*3**10
upper=Fraction(len(seen),M)+sum(Fraction(h[q],3**q) for q in range(13,201))+Fraction(19,20)**201
assert upper<Fraction(477491,1000000)
print(len(seen), float(upper))
```

### Structural connections and next obstruction

- [Plasma L3914](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/wiki/theory/g1_tower/L3914_unbounded_inverse_return_budget/_proof.md): fixed odd budgets and the marked obstruction. The antichain and tilted prefix measure compress the all-budget symbolic tail.
- [Clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352): residue marks retain admissibility but are not physical address bounds.
- [Two-ended ballot clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d): the boundary is the genuine irrational slope, not a rational staircase surrogate.
- [Stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1): first-arrival cylinder measures distinguish actual overlap and physical paths.

The tilted prefix antichain is a tree arising from the well-founded first-crossing operation in the prefix poset; it is not an isomorphism between the full positive integer Collatz tree and a regular Moore or heptagon tree. A usable lower charge from this symbolic register to physical forward descent would still be needed, as would the actual tournament lift for Chan–Pak.
