# C032: exact Boolean complexity of guarded prime-state tournament address toggles

Source convo.md lines 12537–12869, the 16-address chart with two redundant triples, prime-state toggles, the shared translation direction and 3→5 microcosm. The address rotations below are permutations of descriptions, not rotations of the physical arc orientation field.

Let the two redundant fibers in F₂⁴ be A={3,9,10} and B={7,11,14}, with the other ten points singleton. Their direction planes U_A,U_B meet in the line <9>. Use algebraic degree of a permutation's output functions in squarefree Boolean algebraic normal form (ANF).

**Theorem 1.** The class-preserving permutation group is S₃×S₃ of order 36. Exactly one map has degree one (identity), exactly one has degree two, and the remaining 34 have degree three. The unique nontrivial quadratic map is simultaneous transposition (3 10)(7 14). In particular rotating either punctured plane cyclically necessarily has degree three, even allowing the other plane to rotate concurrently.

Proof: each coordinate of any permutation of F₂⁴ is balanced, so the top degree-four ANF coefficient is zero (xor of all 16 outputs); hence degree≤3. A nonidentity affine map fixes at most 8 points, but every fiber-preserving permutation fixes the ten singleton points. A nonzero Boolean polynomial of degree ≤d in n bits has support at least 2^(n−d) (Reed–Muller bound; induct on n using f=f₀+x_n f₁, and either f₁≠0 so opposite slices differ on its support, or f₁=0 so support doubles).

For a quadratic map, write displacement f(x)+x. For any linear functional ℓ annihilating U_B, the displacement read is supported only on A; its weight is even since a permutation preserves the xor of every scalar linear coordinate. If nonzero it has weight 2 since |A|=3, contradicting minimum support 4. Thus all displacements on A lie in U_B, and symmetrically the B displacements lie in U_A. Every displacement therefore belongs to <9>. In A this permits only swapping 3 and 10; in B only 7 and 14. Single swaps are excluded by support 2. Swapping both produces displacement 9 on the affine plane {3,10,7,14}, with direction plane span(9,4), zero elsewhere. Its indicator is a product of two affine linear constraints, exactly quadratic. This proves uniqueness and the distribution. It is a logical guard complexity, not a lower bound for circuit length with unrestricted intermediate address changes.

**Theorem 2 (every prime state available, with a physical support tariff).** Let p be odd prime, d=ord_p(2), and n≥d. On a chosen affine d-flat in F₂ⁿ choose origin and identify its coordinates with F_(2^d). Multiply by a primitive p-th root in this finite field, fixing the remaining address space. This gives order p, one fixed center and (2^d−1)/p disjoint p-cycles. Its exact ANF degree is n−d+1. The guard indicator has degree n−d and multiplication-minus-identity is a nonzero linear map; hence the upper bound. Every nonzero scalar output read of the displacement inside the guard has support exactly 2^(d−1), so the Reed–Muller bound gives the matching lower. If p=2^d−1 is Mersenne prime the macro is one single p-cycle, and this degree is optimal among all isolated p-cycles by the support bound below.

For any isolated odd p-cycle (all other addresses fixed), every scalar displacement has even weight ≤p−1. Thus degree is at least n−floor(log₂(p−1)). When p=2^d+1 is prime with d≥2, the equality at that lower bound is impossible: degree n−d would force every nonzero scalar displacement read to have exactly 2^d ones. Let r be the dimension of the span of its p nonzero displacement vectors. Counting across all nonzero linear forms on that span, each displacement is detected by 2^(r−1) forms, so
```
p 2^(r−1) = 2^d(2^r−1).
```
For p=2^d+1 this would require 2^(d+1−r)=2^d−1, impossible for d≥2. Therefore the degree is at least n−d+1. In particular an isolated **5-cycle has exact degree n−1** (balanced coordinate parity gives upper bound n−1), just like an isolated 3-cycle. But the 5-state finite-field macro on a 4-flat has three simultaneous 5-cycles and degree n−3, so its cheaper uniform rule requires the extra 15-state carrier. This is a precise prime-state 3→5/15 distinction, not a bound on the number of Fermat primes or a Moore graph existence claim.

## Exact 16-address replay
```js
function perms(a){if(!a.length)return [[]];return a.flatMap((v,i)=>perms(a.filter((_,j)=>j!==i)).map(x=>[v,...x]))}
const A=[3,9,10],B=[7,11,14],hist={};
for(const a of perms(A))for(const b of perms(B)){
 const f=Array.from({length:16},(_,i)=>i);
 A.forEach((x,i)=>f[x]=a[i]);B.forEach((x,i)=>f[x]=b[i]);
 const h=f.slice();for(let i=0;i<4;i++)for(let x=0;x<16;x++)if(x>>i&1)h[x]^=h[x^(1<<i)];
 const deg=Math.max(...h.map((v,i)=>v?i.toString(2).replaceAll("0","").length:0));
 hist[deg]=(hist[deg]||0)+1;
}
console.log(hist); // {1:1,2:1,3:34}
```

## Cross-lenses
- [Partial bit codewords](https://github.com/eliottcassidy2000/math/commit/b1bcdb94e6db1131e37425d48d5089d53f63d38e): the support count is an exact lower bound for a guard polynomial.
- [Square/hexagon coherence](https://github.com/eliottcassidy2000/math/commit/bb0a7d440834ce72506a05d068956aceb214ed6c): sharing one direction permits the one quadratic simultaneous swap, not the independent ternary rotations.
- [Rank-minimal marked dyadic refinement](https://github.com/eliottcassidy2000/each-problem/commit/36e0f740d576e9371b11fb024b58a2d62bf6604a): an efficient macro preserves inherited marks while extra states are not arbitrary.
- [Peer 2/4/8 physical modular word](https://github.com/eliottcassidy2000/each-problem/commit/fbe94b000377a2146b118153f4042c4fe047a238): conditional physical state transitions differ from a free abstract product of choices.
- [Chan–Pak prime/7p gate bank](https://github.com/eliottcassidy2000/each-problem/commit/29afbeb7512f5053d9f974b4c4cdb76e62db83ba) motivates distinguishing the multiplicative prime p and actual finite register order p. This result does not realize arbitrary Hamilton counts or prove Chan–Pak.

No claim that all isolated Fermat-prime cycles attain the new lower bound for p>5. The exact gate-circuit complexity with intermediate non-fiber-preserving toggles is also open.
