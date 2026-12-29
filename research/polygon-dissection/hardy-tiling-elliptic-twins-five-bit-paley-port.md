# The triangle-tiling elliptic twins have a five-bit local tournament read

Source intake: [polygon-dissection, pinned 8e810ec](https://github.com/dtq1997/polygon-dissection/tree/8e810ecad860ca72449ed6d233bb2cb40adda761), README, RegularPolygon/Three.lean, RegularPolygon/Four.lean, RegThree/Main.lean, RegThree/Intercept.lean, RegThree/Transfer.lean, OddFour/Main.lean, OddFour/General.lean, OddFour/Matching.lean, OddFour/Simultaneous.lean, and the pentagon, octagon and dodecagon construction descriptions were read. The Lean statements and downstream proof bodies reviewed use distinct arguments: the trisection obstruction chooses a least positive intercept and restarts at a strictly shorter one; the odd four-part construction paints a finite palette of disjoint local repairs lowering degree 3 to 1, then polygonizes the generic solution. This is source-level inspection, not a complete Lean build or axiom audit. The four color illustration is not itself a proof of the separate minimal-cut claim.

## Exact local theorem

[Laczkovich, Theorem 1.1, 2020](https://doi.org/10.1007/s00454-019-00143-5) gives the equilateral-triangle tiling criterion in terms of the curves E_n: y²=x(x−n)(x+3n) and E_{−n} for positive squarefree n (apart from n≤3). Nonzero-y rational points matter, not simply finite-field points. The paper gives an obstruction for prime *parameters* n≡7 mod24. We derive a related but distinct local obstruction/read at *good reduction primes* p≡3 mod4, p>3, p∤n.

Let E=E_1, H=#E(F_p), H'=2(p+1)−H the nonsquare twist count. Quadratic scaling identifies E_n with E if n is square in F_p*, and otherwise with the twist. The three branch roots are always transitive in the Paley tournament (orient a→b iff χ(a−b)=1); the arc signs along 0,k,−3k,0 include χ(−k) and χ(4k), which are opposite. Thus H,H' are divisible by eight by the [archived exact Paley extension and marked halving theorem](https://github.com/eliottcassidy2000/math/commit/480b00eb66dd31cfe929f99f008d91cf1b112922).

Here is the sharper table, giving group orders modulo 16:

| p mod 24 | H | H' |
| --- | --- | --- |
| 7 | 8 | 8 |
| 11 or 19 | 8 | 0 |
| 23 | 0 | 0 |

Proof: E has unique 2-divisible nonzero 2-torsion point (1,0), whose two candidate half x-coordinates are 1±2. The split-cubic halving criterion (see [Bekker–Zarhin](https://arxiv.org/abs/1702.02255)) says (x,y) is a double iff x, x−1, x+3 are squares. For the next rung only x=3 is eligible when χ(2)=1, and its other differences have characters χ(3) and χ(6). When χ(2)=−1 only x=−1 is eligible for the difference x−1, but x itself is nonsquare. Hence H divisible 16 iff χ(2)=χ(3)=1, exactly p≡23 mod24. The twist identity supplies the other column. The 2-primary group is C2×C_(2^s) since E[2] is full and exactly one nonzero element is divisible by 2.

### The 32 gate collapses to two square-root ports

Suppose p≡23 mod24, and let u,v be the **unique square** square roots of 2,3 respectively; uniqueness uses χ(−1)=−1. Then

    32 | H  iff  χ((1+u)(1+v)) = +1.

The two factors are nonzero. Only at p≡23 is this further test needed for the square-parameter curve. For the nonsquare twist in this residue, 32|H' has the same truth value if p≡15 mod16 and the opposite truth value if p≡7 mod16.

Proof: Q=(3,±6) is order four. A half R of Q has x_R=3+r1 r2+r1 r3+r2 r3 with r1²=3, r2²=2, r3²=6, and product r1r2r3=−y_Q. Its three differences from the roots factor as (r_i+r_j)(r_i+r_k). By allowing either sign of Q, all sign choices r1=±v,r2=±u,r3=±uv are permitted. Simultaneous reversal of all r_i does not change x_R, so fix r1=v. Being a double is equivalent to the three pair-sum characters being all equal. Write A=χ(v+u), B=χ(v+uv), D=χ(u+uv). Flipping r2 preserves A since (v+u)(v−u)=1, and preserves D since (u+uv)(u−uv)=−4 is nonsquare and the reversed first sign adds −1. It does not affect B. Flipping r3 reverses both B,D, since the corresponding differences of squares are −3 and −4, both nonsquares; A is unchanged. Therefore the desired equality can occur iff B=D. As u,v are squares, these two signs are χ(1+u),χ(1+v). The 2-primary group argument makes an order-eight point divisible by 2 exactly the existence of order sixteen, i.e. 32|H. Finally H+H'=2(p+1) supplies the twist comparison.

This is literally a named two-arc XOR on the field tournament, not a count requiring the whole vertex deck. For example p=23 gives (u,v)=(18,16), H=32, while p=47 gives (7,12), H=48. At the former prime the square-root ports agree, at the latter they differ. The test is not a statement about the distribution of rational ranks.

## Replay

The following standalone exact check, run independently, made 10,560,129 x-coordinate character evaluations, including 283 p≡23 mod24 five-bit checks.

```python
from math import isqrt
scans = five = 0
examples = {}
for p in range(7,20000,4):
    if any(p%d == 0 for d in range(2,isqrt(p)+1)): continue
    sq = {x*x%p for x in range(1,p)}
    def c(x):
        return 0 if x%p==0 else 1 if x%p in sq else -1
    H = p+1+sum(c(x*(x-1)*(x+3)) for x in range(p))
    Ht = 2*(p+1)-H
    assert H%8 == Ht%8 == 0
    assert (H%16==0) == (p%24==23)
    assert (Ht%16==0) == (p%24!=7)
    scans += p
    if p%24==23:
        u = next(x for x in range(1,p) if x*x%p==2 and c(x)==1)
        v = next(x for x in range(1,p) if x*x%p==3 and c(x)==1)
        assert (H%32==0) == (c((1+u)*(1+v))==1)
        examples.setdefault(H%32,(p,H,u,v))
        five += 1
print(scans,five,examples)
```

## Archive bridges and explicit limits

* [Marked elliptic halves versus quarters](https://github.com/eliottcassidy2000/math/commit/02e8014357e3533a05c40662a3268570f7b73fe8) warns that even equal local traces can hide different named preimages. Here the special split 2-primary group and 2,3 radical identities collapse the order-divisibility question to two edges.
* [Paley mixed SCC Hasse fence](https://github.com/eliottcassidy2000/math/commit/296c2ecd73cedca6fd8f25c816fdc1c084a8be08) bounds a full common-neighbor region by a genus-one trace. This proof extracts the first five binary digits of the group order from at most two additional rooted edge reads in the relevant residue.
* [Projective K4 cross-cut frame cancellation](https://github.com/eliottcassidy2000/math/commit/fbca6d9a87d93baca21c28052d5051a66667a195) recovers the signed Euler factor from a marked split fiber. The next task is whether the square-root ports admit a projectively invariant transport beyond the fixed 0,1,−3 chart.

The separate numerical echo 3,5,7 is mathematical in Laczkovich's paper: its 120-degree triangle has c²=a²+ab+b²=49, and the cited Beeson construction uses 15·27² tiles. This belongs to the Pythagorean-like ternary geometry and connects exactly to the squarefree 15 twist, not to the existence of precisely five Fermat primes. The local 7 mod24 group-order fence is not the paper's global 7 mod24 parameter theorem. It does not prove BSD, Hardy's circle conjecture, Pollock, or Fermat finiteness. A next step is the eighth-root/64 gate and comparing it with the rational 2-isogeny descent, not replacing that descent by finite counts.
