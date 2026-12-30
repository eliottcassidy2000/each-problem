# The zero-winding heptagon carries an exact sparse ternary inverse tree

30 December 2026, Cauchy. **Proved** finite branching, physical growth, harmonic sparsity, and a conditional link to the boundary-failure proof. No general Collatz convergence proof. This is distinct from Hadamard's useful cursor tree (which represents every inverse valuation by adding defer edges): here a physical edge is an entire seven-shortcut *zero-winding* tile, with no defer edges or ghost descendants.

Write C(x)=x/2 if x is even, (3x+1)/2 if odd. For a seven-letter parity word w (one bit per shortcut), let r be its number of odd sources. Its debt increment in the old 7/4 convention is 7r−4·7=7(r−4): a whole heptagon winding. In particular **zero winding means exactly four odd sources**, not mere agreement modulo seven (all seven-letter words have the same phase).

## 1. The literal zero-winding ternary tile

For each of the binom(7,4)=35 balanced words,

    C^7(x)=(81x+c_w)/128, c_w=Σ_(odd position j) 2^j 3^(# subsequent odd positions),

where j=0,...,6. The allowed x are exactly its unique residue mod128 (parity-cylinder bijection). An integer y has an inverse via this word iff

    128y≡c_w mod81, x=(128y−c_w)/81>0.

Why integrality suffices: the word specifies a unique source residue mod128, and that residue solves 81x+c_w=0 mod128. Since 81 is invertible mod128, every integral inverse lies in the specified physical parity cylinder.

The 35 words give 21 distinct target residues mod81. Ten residues have one legal word, eight have two, and three have three, namely 20,26,71. Thus every y≥12 has between zero and three positive balanced children; order the children by their actual x. This is an honest ordered subtree of the infinite rooted ternary tree, not just a bijection of countable sets.

For h repeated balanced blocks there are 35^h affine words with source congruence mod128^h and target congruence mod81^h. At h=1,2,3 the distinct target residues number 21,702,24221, and the **maximum** legal path multiplicities are 3,4,6. In particular no node has a complete ternary subtree of depth two or even a complete binary subtree of depth three in this physical zero-winding graph. This is a finite exact obstruction to replacing it with a full uniform branching tree.

## 2. Hyperbolic geometry and the physical radial budget

The regular Schläfli tiling {7,4} is a right-angled hyperbolic heptagon tessellation. Its edge graph is 4-regular, whose graph universal cover is a 4-regular tree (one inward edge and three outward edges). See [Clara Löh, Geometric Group Theory, hyperbolic tilings](https://loeh.app.uni-regensburg.de/ggt_book/ggt_book_draft.pdf#page=234). Thus the above ternary tree is literally an ordered subtree of that covering tree. The seven-letter tile is an arithmetic label, not an assertion that one can traverse a geometric face and have the affine product become identity.

There is a second, metric realization: the inverse block map is the positive affine hyperbolic isometry of the upper half-plane

    z ↦ (128 z−c_w)/81.

Let G=128/81. Starting with z=y+iη, η>0, a depth-h developed point has imaginary part G^h η and real part the actual integer predecessor x. Since c_min=65 (four early odds) and c_max=520 (four late odds), we have

    G^h(y−520/47)+520/47 ≤ x ≤ G^h(y−65/47)+65/47.

The constant extremes follow by swapping adjacent bits: 01 has larger affine offset than 10 with identical slope. For y≥12 this proves all inverse children strictly increase; hence no integer can occur twice at different depths of the same tree (otherwise the forward trajectory would revisit the root along a strictly descending chain). At equal depth deterministic parity gives different integers for different legal histories.

In particular the full width of a physical depth-h layer is at most (455/47)(G^h−1), so the number of nodes is at most 1+floor((455/47)(G^h−1)). This growth exponent is log₃(G)<1/2 in the natural ternary boundary metric (distance 3^(−common prefix)). Consequently the Hausdorff dimension of the actual infinite-path boundary of any such positive rooted tree is ≤log₃(128/81). This follows by the depth-h cylinder cover and does not require the existence of infinite paths.

An important geometric distinction: in the *real* upper half-plane development, dividing by G^h brings every depth-h point into a single bounded horizontal segment at height η. Thus the developed layer has uniformly bounded hyperbolic diameter and all rays have the same ideal endpoint ∞. The physical tree may distinguish paths but the real affine isometry drawing cannot be a uniformly separated embedding of a full ternary reflection tree. One must retain the ordered branch and ternary congruence registers alongside the geometric drawing.

## 3. A genuine arithmetic saving: sparse owners of very long zero-winding trees

Each length-h balanced inverse history imposes one target residue class modulo 81^h. There are 35^h histories. Hence

    #{1≤y≤X admitting a balanced inverse path of length h}
       ≤ 35^h (X/81^h+1).

The same cylinder union has Haar measure ≤(35/81)^h on Z_3. For h=floor(log_81 X) the physical count is O(X^α), α=log_81 35<1. In particular roots admitting arbitrarily deep balanced inverse paths have a convergent harmonic sum Σ 1/y. This does *not* assert that this set of integer roots is empty. On Z_3, the exceptional roots of infinite balanced inverse paths have Hausdorff dimension ≤α by the 81-adic cylinder covers.

An extension to **nonnegative winding** tiles (r≥4) keeps 64 parity words. At each depth-h inverse path K=7h, total odds ≥4h, so its target modulus 3^(total odds) is ≥81^h. Counting residues of actual target integers gives O(X^log_81(64)) roots admitting h=floor(log_81 X) such blocks. Infinite nonnegative-winding inverse-path owners again have summable reciprocals. That argument does not require height monotonicity and counts only possible affine histories, not unique distinct descendants.

For the Principia boundary condition, apply the same cylinder bound to y=1+729u and 2+729u: modulus 81^h can lose at most a fixed factor gcd(729,81^h)≤729 on pullback, with at most one compatible class per word. Choosing h=floor(log_81(729X)) gives a power-sparse bank of u whose marked endpoint admits that depth of nonnegative-winding ancestry. Our [3:4 orbit saturation theorem](https://github.com/eliottcassidy2000/each-problem/commit/9f8004468b856660acf5beb08e8e8598fb57b1c4) preserves harmonic summability of this bank. **Conditional route**: if every directed boundary-loss orbit has a representative with such a long inverse ancestry (apart from finitely many), the harmonic criterion would yield Collatz. This is an explicit new coverage target, not an established property of escaping integers. In particular long forward ascent alone does not supply a long backward ancestry ending at the same named seed.

## 4. A necessary forward condition on possible nonconvergent rays

If a starting integer n is the least nonconvergent positive integer, then all its iterates are ≥n (else they converge). Group its shortcut word into consecutive heptagons, odd counts r_i. For T blocks, the multiplicative ratio is ≤(3+1/n)^(Σ r_i)/2^(7T). Since the ending integer is ≥n, we require

    Σ_(i=1)^T (r_i−4) ≥ T [7/log₂(3+1/n)−4].

For n≥12 the bracket is positive (and for large n tends to 7/log₂3−4≈.4165). Thus any least counterexample has uniformly positive cumulative winding, and has at least one-third this proportion of strictly positive-winding heptagons, since each tile contributes at most 3. The balanced tree alone cannot model that ray as a sequence of descent steps. The unresolved arithmetic requirement is a physical constraint that rules out such an infinite positive-winding ray or relates its marked owners to the sparse bank of section 3.

## 5. Exact small replay

```python
from collections import Counter
C=lambda x:x//2 if x%2==0 else (3*x+1)//2
cs=[]
for p in range(128):
 c=r=0
 for j in range(7):
  if (p>>j)&1:c=3*c+2**j;r+=1
 if r==4:cs.append(c)
assert len(cs)==35 and min(cs)==65 and max(cs)==520
assert len(set(cs))==35
A=[0];P=M=1
for h,(num,maximum) in enumerate([(21,3),(702,4),(24221,6)],1):
 A=[81*z+P*c for z in A for c in cs];P*=128;M*=81
 R=Counter(z*pow(P,-1,M)%M for z in A)
 assert len(R)==num and max(R.values())==maximum
 if h==1:assert sorted(a for a,v in R.items() if v==3)==[20,26,71]
counts=[0]*10
for y in range(12,5001):
 level=[y]
 for h in range(10):
  if level:counts[h]+=1
  new=[]
  for z in level:
   for c in cs:
    if (128*z-c)%81==0:
     x=(128*z-c)//81
     assert x>z
     t=x
     for _ in range(7):t=C(t)
     assert t==z
     new.append(x)
  assert len(new)==len(set(new))
  level=new
assert counts==[4989,1294,536,234,98,41,21,10,5,2]
```

This checks 4,989 small physical roots and the full exact 7/14/21-letter residue chart; the asymptotic theorem is mathematical, not an extrapolation of the sample.

## Prior project connections and peer synthesis

- [Moore-27, Pythagorean and elliptic cyclic chart](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/heraclitus_collatz_27_moore_pythagorean_elliptic_cyclic_paley_20261212.md): odd moduli do not force forward parity words, but the *inverse* target congruence mod81^h exactly constrains which heptagon addresses can land. This is why the direction of the tree matters.
- [Pythagorean ternary depth and finite memory](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/pythagorean_ternary_depth_limit_20261019/TERNARY_DEPTH_LIMIT_AND_FINITE_MEMORY.md): their full three-child address tree needs a separate physical height test; here the real interval width gives an explicit upper branching entropy.
- [Independent swap cubes and primitive ternary budget](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-independent-swap-join-cubes-primitive-ternary-budget.md): same signed total clock can have distinct affine carries. The 35 heptagonal words all have exactly the same winding but their 21 named ternary target residues do not collapse.
- The peer [ternary clock and unequal-time sparse joins](https://github.com/eliottcassidy2000/each-problem/commit/be0b319167f44cc986a2eceba6d4649a2773433f) uses a different prefix grammar {0,10,11}. Hadamard's cursor graph realizes every legal inverse with defer, and Ramanujan's phase-mixing obstruction separates conserved mass from rotation. Here we restrict to *literal zero winding*, obtain an actual sparse ternary subtree, and apply a physical height budget rather than phase averaging.
