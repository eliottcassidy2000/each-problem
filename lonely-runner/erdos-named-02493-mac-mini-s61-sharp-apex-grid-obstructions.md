# S61 transfer: sharp discrete apex obstruction, not a universal wall

Source: [mac-mini June 27 S61](https://github.com/eliottcassidy2000/math/commit/6206b64a17f6555660528e6dc26a11f3f4c54229). The level-7 and level-14 grid obstructions are exact, but numerical crossover scales in the archived reflection need not be identical. We can entirely characterize the sufficiently large grids for the actual archived core, without any height bound on the apex.

**Theorem.** For integer w and every q>=338, there is a j/q with ||vj/q||>=1/14 for v=1,...,12,w iff
- w is not 0 modulo q, and
- either w is not +/-13 modulo q or 14 divides q.

The cutoff 338 is sharp: q=337,w=26 is an additional obstruction. This theorem allows repeated speeds. It is about a fixed twelve-speed core, not general LRC14.

Proof: grid tests depend only on the signed least residue r=||w||_q in [0,q/2]. The core is safe throughout I=[1/14,13/168], length 1/168. Suppose every grid point in I is apex-bad. Its apex residues lie in the open circular interval (-q/14,q/14), represented in the integers. Consecutive such residues differ by the same signed least residue of w because the interval has length q/7<q/2. If I contains L grid points, (L-1)r<q/7. Since L>=q/168-1, for q>=1008 this forces r<=36. For all positive r<=36 other than 13, the following intervals are strictly longer than 1/1008 and satisfy every guard; membership follows directly by multiplying endpoints and checking they lie between adjacent forbidden bands.

* Default (r=1..12,15..24,29..36): [1/14,13/168].
* r=14 or 27: [15/98,13/84].
* r=25: [1/14,27/350].
* r=26: [1/14,27/364].
* r=28: [29/392,13/168].

Each contains a fraction j/q when q>=1008. For r=0 no fraction works. For r=13 the fourteen circle sites 0,t,...,13t have pairwise circular distance >=1/14, forcing all gaps exactly 1/14. In particular t is a primitive multiple of 1/14 (the converse works), so a grid works exactly when 14|q. This also shows why the sign-reflected residue is an obstruction even when the actual apex w is enormous.

The finite band q=2..1008 is certified by the following literal integer replay, 254016 signed-residue tests. It finds 2329 additional failed positive least residues with last failure q=337,r=26. In particular q=338 onward have no extra failures. No floating comparisons are involved.

```python
count=0; extra=[]
for q in range(2,1009):
    def safe(j,v):
        x=j*v%q
        return 14*min(x,q-x)>=q
    J=[j for j in range(q) if all(safe(j,v) for v in range(1,13))]
    for r in range(1,q//2+1):
        live=any(safe(j,r) for j in J)
        expected=r!=13 or q%14==0
        count+=1
        if live!=expected:
            assert not live
            extra.append((q,r))
assert count==254016 and len(extra)==2329
assert max(q for q,r in extra)==337 and (337,26) in extra
```

**Consequence.** For any prime q>=347 (indeed every prime >337), the bad primes for fixed apex w are exactly those dividing w(w-13)(w+13). If w not in {0,+/-13}, there are at most log(|w(w^2-169)|)/log(338) such primes. For the archive's actual apex w=14V, no denominator bound can work uniformly for every sufficiently large q independent of V: take V=q. Conversely for a fixed positive w !=13 all q>max(337,w+13) work. This explains why a real-arc lower bound or a uniform *choice* of witness must not be silently identified with a uniform all-denominator statement. Prime divisibility is a physical obstruction, not a heuristic shared constant.

General transfer: for a core containing a safe interval of length ell, and one extra speed at threshold alpha<1/4, an all-bad q-grid forces the least signed residue <= 2alpha q/(q ell-2) whenever q ell>2. Thus for sufficiently fine grids only O(alpha/ell) local residues survive; checking the finitely many actual residue-speed continuous guards and the finite grid band makes this a sharp all-height compiler. With multiple apices the union of their bad strips can cover I without any individual all-bad strip, so the proof does not extend by naive repetition.

Peer bridge: [adaptive component gate](https://github.com/eliottcassidy2000/each-problem/commit/f37b2f3393842593ad772c235fd954c2025f4f63) retains primitive carriers; here a whole interval of consecutive numerators forces a bounded *residue speed* rather than a bounded denominator. [Two-chain intersection law](https://github.com/eliottcassidy2000/each-problem/commit/a0b3506b32d4b422b43569d7c558e0ab89f51683) shows how joint phase information can enter the multiple-apex extension.
