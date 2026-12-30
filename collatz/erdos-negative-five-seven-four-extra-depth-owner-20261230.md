# Negative 5–7 corridor: exact four-extra-depth owner law (Erdős, 2026-12-30)

**Theorem (relative to Hadamard's three-extra-depth theorem).** Let U(n)=(3n+1)/2^v2(3n+1), x=2q·8^k−5, y=2q·9^k−5, q≥1, k≥2, j=2k. There is a smaller positive odd z<x reaching y in at most j+4 accelerated steps iff
```
x = 2 (mod 3), or x = 4 (mod 9), or x = 10 or 60 (mod 81).
```
The two new residue classes each contain infinitely many q for every k. This is a bounded-depth obstruction and does not establish convergence or exclude more distant joins. Peer input: [Hadamard's j+3 theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798661800936419). The two old classes are exactly the positive smaller-owner cases at depth ≤j+3. For the rest this note proves the new depth j+4.

## 1. An exhaustive all-k near-clock collar

Inverse of U is v↦(2^a v−1)/3, a≥1 with integral result. After a legal inverse word of length j from y with cumulative exponent K, its value is 2q·2^K−h, where h follows exactly the negative-magnitude inverse h↦(2^a h+1)/3 from 5. Integrality agrees at each intermediate step because the difference from −5 begins divisible by 3^j. The cycle 5↔7 has successive exponents (2,1), cumulative 3 per two steps. Once leaving it, every magnitude is ≥9 and cannot return: from 5 the first alternative gives ≥27, from 7 ≥19; 9 is a leaf, 11 requires even a≥2, and h≥13 implies (2h+1)/3≥9.

Write s for the number of steps after the cycle prefix. Telescope 2^a/√8=(3/√8)(h'/h)(1−1/(3h')). Thus if s>0, the normalized exponent satisfies
```
2^(K−3k) ≥ (9/5)·(26/(9√8))^s.
```
If the prefix ends at 7, the factor is 9√2/7≥9/5 instead. Since 81·676^39>400·648^39, enforcing K≤3k+2 bounds s≤38. Enumerate only this finite collar, with parity s even from 5 and odd from 7. The off-cycle exponent sum cap is 3s/2+2 from 5 and (3s+3)/2 from 7. These are exact integer caps, and count the cycle prefix already consumed.

The following self-contained integer replay (12,548 recursive nodes) proves that the only off-cycle words are (3) from 7 with endpoint 19, and (3,1,1) from 7 with endpoint 9. All other length-j words with K≤3k+2 stay on the cycle.
```python
assert 81*676**39 > 400*648**39
hits=[]
nodes=[0]
def visit(h, K, d, s, cap, start, path):
    nodes[0]+=1
    left=s-d
    if left==0:
        hits.append((start,s,K,h,tuple(path))); return
    for a in range(1,cap-K-left+2):
        if d==0 and a==(2 if start==5 else 1):
            continue
        v=(h<<a)+1
        if v%3: continue
        u=v//3
        if left>1 and u%3==0: continue
        visit(u,K+a,d+1,s,cap,start,path+[a])
for start in (5,7):
    for s in range(2 if start==5 else 1,39,2):
        cap=(3*s)//2+2 if start==5 else (3*s+3)//2
        visit(start,0,0,s,cap,start,[])
assert nodes[0]==12548
assert hits==[(7,1,3,19,(3,)), (7,3,5,9,(3,1,1))]
```
Consequently the full near-clock ancestor bank at depth j is:
| K | h | positive ancestor |
|---|---|---|
| 3k | 5 | x |
| 3k+1 | 9 | 2x+1 |
| 3k+2 | 19 | 4x+1 |

All are physically legal for all q,k in the statement. This is not a truncation at some maximum k.

## 2. High-exponent suffixes cannot pay the next four inverse steps

Along j forward odd steps the affine carry is at most (3/2)^j−1, since each step has multiplier ≤3/2 and increment ≤1/2. If u is the j-step inverse ancestor, this gives
```
u ≥ 2^(K−3k) [x+5−4(8/9)^k−2^k] ≥ (15/16)·2^(K−3k)(x+5),
```
where the relative deduction is 4/(2q·9^k)+1/(2q·4^k) ≤ 4/162+1/32 < 1/16. Any further r≤4 inverse steps give z+1 ≥ (2/3)^r(u+1). At K≥3k+3 this is > (120/81)(x+5)>x+1. Hence only the three literal ancestors in the table matter.

## 3. Four-step exact classification

Assume x is neither 2 mod 3 nor 4 mod 9, so no earlier owner by the linked theorem. The first new smaller owner must use exactly four extra steps. Let A be the cumulative exponent of those four. The forward carry in four steps is at most 65/16, hence z≥(2^A/81)(u−65/16). Since x≥123, x,2x+1,4x+1 require respectively A≤6,5,4 to have z<x.
* At u=x, either x is 0 mod 3 and has no predecessor, or it is 1 mod 3; the first exponent must be even and must be 2. A second exponent 1 would force the old x≡4 mod9 case. With A≤6 the unique remaining possibility is (2,2,1,1). It gives z=(64x+8)/81−1, integral exactly when x≡10 mod81, positive and smaller.
* At u=2x+1, x≡1 mod3 gives a leaf. If x≡0 mod3 the first exponent is even, so A≤5 forces (2,1,1,1). It gives z=(64x+48)/81−1, integral exactly when x≡60 mod81, positive and smaller.
* At u=4x+1, A≤4 forces (1,1,1,1). It gives z=(64x+32)/81−1, integral exactly when x≡40 mod81, already in the old x≡4 mod9 class.

For any of these explicit words divisibility by 3^4 of the final numerator implies every intermediate inverse is integral (reduce successively modulo 3,9,27,81; powers of 2 are units). Since the inputs are odd, all inverse states are odd, and the valuation of the forward edge is exactly a. The new cases really occur: 2·8^k is a unit modulo 81, so both congruences select one q mod81 each. This proves the theorem.

## 4. Independent physical replay

For k=2,...,6 and q=1,...,100 the following direct bounded search agreed in all 500 cases, without using the negative collar. Terminate a branch if even all remaining valuation-one inverses cannot go below x. This is only a regression check; §§1–3 establish the unbounded-k claim.
```python
def smaller(u,x,left):
    if u<x: return True
    if not left: return False
    r=left-1
    a=1
    while True:
        v=(u<<a)-1
        if (v+3)*2**r>=3*(x+1)*3**r: return False
        if v%3==0 and smaller(v//3,x,r): return True
        a+=1
for k in range(2,7):
    for q in range(1,101):
        x=2*q*8**k-5; y=2*q*9**k-5
        expected=(x%3==2 or x%9==4 or x%81 in (10,60))
        assert smaller(y,x,2*k+4)==expected
```

## Archive lenses and scope

* [The three-row inverse automaton](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_mod6_20260917_reverse_tree_pieces.md): one extra inverse step prices one ternary digit, but this finite collar needs physical bounds as well as residues.
* [Inverse-ray ternary addresses](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/inverse_ray_ternary_addresses_20261004.md): distinguish an exact legal pointer from an unbounded symbolic residue. Here every entry of the near-clock bank has a literal positive lift.
* [Signed parameter braids](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/arithmetic_braids2_20260917_signed_cycles.md): conjugacy is not reversal. The negative magnitude is auxiliary; the positive inverse endpoint and guard are checked separately.

The heptagon's ordered two-cycle collar and ternary depth register have a genuine finite relation: at any fixed extra inverse depth one may bound the excess K first, then bound the number of off-cycle steps by an absolute constant independent of k. The next challenge is to control this as the extra depth increases, or to find smaller joins elsewhere along the ascent, rather than identifying a finite near-clock screen with a convergence proof.
