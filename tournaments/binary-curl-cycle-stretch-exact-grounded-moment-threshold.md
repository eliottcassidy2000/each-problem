# Edge stretching gives an exact linear delay for the grounded moment deck

Take U=112122112212 and V=112122121122. For each integer m≥1, replace every letter by m consecutive copies. Put distinct positive conductances a,b on letters 1,2. The resulting two 12m-cycles are non-dihedral, are isospectral at every common boundary twist, and have identical joint rooted moment decks through degree 4m. The decks first differ at degree 4m+1. Here the degree-d deck is the multiset, over vertices i, of ((L^j)_ii : 1≤j≤d); it is not the individual sequence at a preassigned vertex.

## Global equality

Use [Klein's two-matrix identity](https://github.com/eliottcassidy2000/each-problem/commit/ab9f22376f9386314850ffcea13716df58b49107). In letters A,B let X=A²B², Z=AB and Y=A²BAB². The two words are YXZ and YZX. By determinant-one Cayley–Hamilton, Y=(tr Z)X−Z, so tr(Y[X,Z])=0. In the resistance/flux recurrence use A=M_(1/a)^m and B=M_(1/b)^m. These matrices still have determinant one, so their cyclic monodromy has equal trace; the twisted eigencondition reads tr T=2 cos θ, and the conductance products agree. A dihedral isomorphism would preserve change points; those all have a common residue modulo m, so the isomorphism would descend to the original dihedral words.

## Local equality and exact first distinction

The oriented cyclic length-five decks of U and V agree (list the twelve factors, or use the replay below). All shorter decks consequently agree. At degree j the diagonal entry only uses the floor((j+1)/2) edges on each side: seeing the k-th edge can first happen at degree 2k−1, by getting to its nearer endpoint, using its diagonal weight and returning. This is valid on these cycles for the degrees in question; a walk cannot wind around within 4m+1 steps. At each fixed offset modulo m, a window of at most 4m edges meets at most five old letters, so equality of the length-five decks proves the full joint assertion through 4m.

Now restrict to the roots whose moments agree with the constant-a line through degree 2m. These are exactly the middle sites of the two runs of 2m a-edges. In fact the first moment different from the constant line occurs at 2k−1 where the nearest b-edge is the k-th edge on at least one side. If both sides first meet b at once the two changes have the same sign and cannot cancel. To agree through 2m, all first m edges on both sides must be a; there is no longer a-run and no other eligible root.

Read outward in coarse letters from each selected root. Both halves start with ab. At their third letters, U has a,a at one root and b,b at the other; V has a,b at each. The common first 2m edges give product (ab)^m to either side. At degree 4m+1, changing one third letter from b to a changes the diagonal entry by D=(ab)^(2m)(a−b): the only new walk is the direct trip of 2m steps, a diagonal stay, and the return. If M denotes the value for a mixed continuation, the restricted decks are {M−D,M+D} versus {M,M}. This proves the first split for every ratio a≠b; the earlier coordinates identify the restricted subset from the deck itself.

```python
from collections import Counter
U,V="112122112212","112122121122"
def factors(w,j): return Counter((w+w)[i:i+j] for i in range(len(w)))
assert factors(U,5)==factors(V,5)
for w in U,V:
    rows=[((w+w)[i+2], (w+w)[i-3 if i>=3 else i-3+12])
          for i in range(12) if w[i]==w[(i-1)%12]=="1"]
    assert sorted(tuple(sorted(row)) for row in rows)==(
        [('1','1'),('2','2')] if w==U else [('1','2'),('1','2')])
```

The moment prediction was also checked by literal matrix-vector iteration for m=1 through 7. The split degree is exactly one more than a third of the cycle order. In the curl application take physical strong block sizes 1 and 3, for 24m tournament vertices; the common global precision scalar does not alter any equality or split. This extends the [independent forest and distance-histogram calculation](https://github.com/eliottcassidy2000/each-problem/commit/2f606df8069759687509dfaac609180539c1b9c6) and complements padded-marker substitutions: the homogeneous stretch has an exact first split, not only a lower bound on visibility. No claim that these grounded spectra coincide in full.
