# Five-gap apex transfer: which of the thirty walls matter?

[Full chamber proof and executable bank](https://github.com/eliottcassidy2000/each-problem/commit/3f73718e3e47124a3314d340771f98f195422cd0). Heraclitus independently obtained the same 30 planes, 656 chambers, entire multiplicity vector and conditional prime transfer.

**All 30 signs are necessary as a fixed sublist to determine even the number of generic apex forms.** Each plane admits two full-dimensional chambers differing in just that sign, with different cardinalities. (For two such chambers the segment between interior points crosses that plane alone.) But for a dictionary that stores the actual final coefficient sets modulo sign, not the output attached to each named permutation, there are only **638** entries: 620 singles and 18 pairs. All 18 pairs are adjacent across x+y=z+w, in increasing gap-spacing coordinates x,y,z,w. Only 18 of the 50 adjacency pairs across this plane agree. Identifying sets under reversal of the four spacings and transporting the input coordinates accordingly leaves **319** entries. This does not recover every named permutation or assert a minimum adaptive query depth.

Replay after the Python block of the linked proof. The 30 coefficient directions are H and C contains the chambers as feasible ray masks. Generic count means number of absolute linear forms before accidental equalities at a particular input.

```python
signs={}; counts=Counter(); reps=set()
for s in C:
 w=tuple(sum(v[i] for j,v in enumerate(R) if s>>j&1) for i in range(4))
 out=set()
 for p in permutations(range(5)):
  row=[gap(a,b) for a,b in zip(p,p[1:])]
  for t in range(2):
   z=[sub(a,b) for a,b in zip(row,row[1:])]
   row=[a if dot(a,w)>=0 else neg(a) for a in z]
  a=sub(*row);out.add(max(a,neg(a)))
 k=tuple(sorted(out))
 kr=tuple(sorted(max(v[::-1],neg(v[::-1])) for v in out))
 reps.add(min(k,kr));counts[k]+=1
 signs[tuple(int(dot(h,w)>0) for h in H)]=k
assert len(signs)==656 and len(reps)==319
assert Counter(counts.values())=={1:620,2:18}
for i,h in enumerate(H):
 pairs=[(k,signs[u]) for t,k in signs.items() if not t[i]
        for u in [t[:i]+(1,)+t[i+1:]] if u in signs]
 assert any(len(k)!=len(l) for k,l in pairs)
 same=sum(k==l for k,l in pairs)
 if h==(1,1,-1,-1): assert (len(pairs),same)==(50,18)
 else: assert same==0
```
