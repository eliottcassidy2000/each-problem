# Transfer Klein S123: many-odd fold and three-tightener arithmetic compatibility

Source: [S123's Lean folding engine](https://github.com/eliottcassidy2000/math/commit/a3a7eadaa26a01409fe18f23bcff65cefc3a5c7d), especially reach_add_half, min_min_fold and psi_ge_of_not_extremity. This is an exact mathematical extension, not a new Lean build or a proof of the loose-U confinement claim.

Let the even core have clearance g(t)=min ||2u t||, and let m odd tighteners have a_i(t)=||w_i t||. Half-turn sends every a_i to 1/2-a_i, keeping g unchanged. Thus the folded optimum is

    max_t min(g(t), max(min_i a_i(t),1/2-max_i a_i(t))).

For 0<h<1/4, let L(t)=# {i:a_i<h} and H(t)=# {i:a_i>1/2-h}. The bad folded event is precisely L(t)H(t)>0. In particular the exact pair correlation previously proved in [S64](https://github.com/eliottcassidy2000/each-problem/commit/026a86a6d2b3a9d006c9ac596990165e6877f188) controls any number of odd tighteners through named opposite-extreme events, with no unjustified product assumptions.

For m=3 the exact identity is
    1_bad = L H - 1_{L H=2}.
The last term is precisely the sum of the six disjoint mixed all-three-extreme events (choose the unique opposite sign and its site). Each is a phase-shifted triple overlap of three arcs of radius h, computable by the localized determinant lattice in [S24](https://github.com/eliottcassidy2000/each-problem/commit/9f222b91d2f54769c85c11a5e6ca1710b07cab05). This gives exact all-window measures; the global probability of at least one conflict isn't the sum of the pair probabilities.

## A strict arithmetic improvement to the three-pair union bound at h=1/12

For positive odd p,q reduced by gcd, define C(p,q) as the opposite-extreme pair mass. S64 gave
    C(p,q)=1/18 + 2/(pq)[B2({1/2+(p-q)/12})-B2({1/2+(p+q)/12})].
Its unique maximal ratio is 1:7, mass 2/21. The *second* upper bound, on all other ratios, is 2/27. Indeed for pq>=27 use the Bernoulli oscillation 1/4, giving 1/18+1/(2pq)<=2/27. For pq<27, the odd coprime pairs are (1,q), q odd≤25, and (3,5),(3,7); the exact S64 formula gives all values
    q=1,3,5,7,9,11,13,15,17,19,21,23,25:
    0,0,0,2/21,2/27,2/33,2/39,2/45,2/51,4/57,4/63,4/69,4/75.
    (3,5):2/45; (3,7):4/63.

Now take THREE distinct odd speeds. If none of their pairs has ratio 1:7, the folded bad mass <=3·2/27=2/9. If exactly one does, the bad mass <=2/21+4/27=46/189. If TWO do, the speeds must be proportional to (1,7,49), since they are distinct. In this exceptional chain the pair sum is exactly 12/49, but the mixed all-three correction is 8/147. Thus its actual folded bad mass is 4/21. This is strictly below 46/189.

Proof of exceptional exact correction: divide the unit time circle into 588 equal cells, sufficient for all breaks (12·49). Use endpoints (12k+r)/(12w) for r=1,5,7,11 and w=1,7,49. On each cell count L,H; midpoint evaluation is exact. Total bad numerator is 112/588, pair numerator 144/588, and LH=2 numerator 32/588. A short integer replay:
```python
D=588
V=[1,7,49]
ends=sorted({0,D}|{(12*k+r)*D//(12*w) for w in V for k in range(w) for r in (1,5,7,11)})
tot=pair=extra=0
for l,h in zip(ends,ends[1:]):
    ds=[min(w*(l+h)%(2*D),2*D-w*(l+h)%(2*D)) for w in V]
    a=sum(6*d<D for d in ds)
    b=sum(6*d>5*D for d in ds)
    tot+=(h-l)*(a*b>0)
    pair+=(h-l)*a*b
    extra+=(h-l)*(a*b==2)
assert (tot,pair,extra)==(112,144,32)
```

Consequently every three distinct odd tightener bank has a universal folded bad mass at most **46/189<2/7** (and at most 2/9 outside any ratio 1:7). This is a strict improvement of the naive three-pair maximum sum 2/7; it is NOT asserted sharp. A core whose safe mass exceeds the corresponding bound survives this triple. The shared-clock arithmetic excludes simultaneously realizing every worst pair; it does not give a general LRC or a fixed-window positivity theorem.

For independent uniform phases the folded bad mass would instead be 1−2(1−2h)^m+(1−4h)^m, giving 5/36 at m=3,h=1/12. The physical arithmetic phase bank can differ; in particular 1:7:49 gives 4/21. Keeping the named triple correction is essential.
