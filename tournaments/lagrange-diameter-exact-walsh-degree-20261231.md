# The AP Hamilton cube has exact Walsh degree floor((4m+2)/5)

Use the [signed-order notation and exact distribution compiler](https://github.com/eliottcassidy2000/each-problem/commit/ada3f8b05547614b60ea57aef0da651191c24faa) on 2m+1 sites with m independently oriented antipodal pairs, 0 for the regular setting. Write W(R)=Σ_b (−1)^Σ_{i∈R}b_i H(b), unnormalized. Here the exponent in the sign is the sum of the marked bits.

**Theorem.** W vanishes above r=floor((4m+2)/5), and W({1,…,r})≠0. Thus even the next-to-top layer vanishes from m=8 onwards. The result concerns this specific cube, not the full Boolean tournament cube.

## Endpoint capacity

A contributing permutation must use each marked pair consecutively, else its weight cancels under reversing that bit. Contract the marked pairs, retaining their order of traversal. There are r marked blocks and L=2(m−r)+1 individual vertices, called singles. Give lower sites sign +1, upper sites −1 and the middle singleton +1. Each marked block starts with sign τ and ends with sign −τ. The internal orientation fixes its bit, contributing Walsh sign −τ.

Sum over macro permutations. For each neighboring transition expand the allowed-arc indicator as (1+S)/2. Between different folded ranks S equals the sign of the rank increase times the product of the facing signs. Between two singles of one antipodal pair use S=0: that edge is averaged over a free bit which can occur only once. This averaging contributes the outside multiplier 2^(m−r).

Choose a subset of transitions to use S and take 1 on the rest. Summing independently over the τ's forces exactly one selected incidence at each marked block. A selected marked-to-marked link cancels: swap the labels of the two blocks on the leftmost such link, holding their start signs in position. Its rank comparison reverses, and neither block has another selected incidence. Thus all r blocks must attach to single vertices. Each single has at most two slots, implying r≤2L, exactly the claimed upper bound.

## A noncancelling coefficient in every residue class

Now mark the first r pairs at the stated upper bound. Write b=m−r, L=2b+1 and d=2L−r, so 0≤d≤4. Every marked rank is below every single rank. Including its Walsh sign, a block attached to a single of sign s contributes s, regardless of direction.

On the singles let F be the selected single-to-single transitions, a directed linear forest with h edges. There are 2(L−h) free end slots (two even at an isolated vertex). Attach the r distinct marked labels to r slots in r! orders per choice. The resulting L−h chains may be permuted in (L−h)! orders. Unselected links impose no constraints in this expansion. The overall prefactor is 2^m/2^(L+r−1)=2^(−b). Reversing an odd-edge chain of F negates its sign product without changing the slot polynomial, so only even-edge chains survive. Also 2h≤d. Thus only h=0 or a single two-edge chain for d=4 can remain.

For h=0 the slot polynomial is (1+z)^(L+1)(1−z)^(L−1). Its coefficient of degree r equals its coefficient of degree d by reciprocity. For d=0,…,4 the answers are

    1, 2, 2−L, −2(L−1), (L−1)(L−4)/2.

For h=2 all slots are used. On chain i→j→k the signs of the outer vertices cancel against the slot signs, leaving just sign(rank_j−rank_i) sign(rank_k−rank_j). Write the rank sizes as b copies of 2 and one 1. Three distinct ranks contribute −2 per choice of three vertices (two monotone orders, four others); equal outer ranks contribute −1 per ordered triple, adjacent ties contribute zero. Thus divide W by 2^(−b) r! L! and take the above coefficient with the following quantity subtracted **only at d=4**:

    [16 binom(b,3)+8 binom(b,2)+2b(L−2)] / [L(L−1)].

The d=4 corrected values are −4/3 at L=3 and 1 at L=5. At L≥7 the subtraction is at most L−2 by the total ordered-triple count, strictly below the positive main term. L=1 permits only d=0,1 for m≥1. This proves nonvanishing.

## Checks

Walsh-transforming the entire computed distributions with bit labels retained gives, at m=1,…,12, the degrees

    1,2,2,3,4,5,6,6,7,8,9,10

and these first-r unnormalized coefficients (rightmost r interchangeable by reflection):

    2,2,−8,−72,−72,720,2160,21600,−1209600,−3628800,21772800,108864000.

Replay after the linked Python cube definition:

```python
for m in range(1,13):
 A=list(dict(cube(m)).values())
 for j in range(m):
  for i in range(2**m):
   if (i>>j)&1:
    k=i^(1<<j)
    A[k],A[i]=A[k]+A[i],A[k]-A[i]
 r=max(i.bit_count() for i,v in enumerate(A) if v)
 print(m,r,A[(1<<r)-1])
```
