# Rotation 309 — the folded pair sum is an integrated rank-seven residue board

Source: [opus-2026-07-17-S345](https://github.com/eliottcassidy2000/math/commit/35e2d57cb1b168c0ada1aba8d22daf0610403653), draft `04-computation/lean-drafts/LRCFoldedIdentity.lean` (HYP-7290). The archived Lean draft contains three explicit sorries. The following is a division-free mathematical proof and a new mixed-difference theorem; no claim of a checked Lean transcription.

For integer q>=2 and nonnegative integral a,b put S=a+b,D=|b-a|, c=2min(a,b).
Define N_q(a,b)=c+2 sum_{j>=1} min((S-qj)_+,c). At q=14 this is the archived muNum numerator (for the normalized pair, not an assertion that arbitrary nonprimitive pairs have physical overlap N_q/(qab)).

## 1. Eliminate the triangular-sum bookkeeping

Let H(x)=x+2 sum_{j>=1}(x-qj)_+ for x>=0, and extend H evenly to negative integers. Since min((S-qj)_+,S-D)=(S-qj)_+-(D-qj)_+, it follows that N=H(S)-H(D). On nonnegative integers
H(x+1)-H(x)=1+2 floor(x/q).
Writing x=qu+r, 0<=r<q, the integer expression K(x)=x²+r(q-r) has K(0)=0 and
K(x+1)-K(x)=q(2 floor(x/q)+1), including at r=q-1. Therefore qH(x)=K(x) by induction on x, giving

q N_q(a,b)=4ab+fold_q((a+b) mod q)-fold_q(|a-b| mod q).

No triangular-number division or natural subtraction under a cast is necessary. This directly replaces the Gauss-sum tail of the draft in principle.

## 2. Exact mixed increment

Write B(a,b)=(N(a+1,b+1)-N(a+1,b)-N(a,b+1)+N(a,b))/2.
For S>=0, H(S+2)-2H(S+1)+H(S)=2 1[q divides S+1].
For any integer d, H(d+1)-2H(d)+H(d-1)=2 1[q divides d]. At d=0 this is 2H(1)=2; elsewhere use the forward difference and evenness. Hence

B(a,b)=1[a=b mod q]+1[a+b+1=0 mod q].

This also proves N(a,b) is exactly twice the prefix-rectangle sum of B on [0,a-1] x [0,b-1], since both axis values of N are zero. It is an exact discrete integral, not just the asymptotic residue correction. At q=14 there are seven disjoint pairs {r,13-r}; B is the union of seven 2x2 all-one blocks after reordering. On one q x q period the Smith normal form consists of q/2 unit entries and q/2 zeros for even q. For odd q there are (q-1)/2 pair blocks and one singleton [2], giving (q-1)/2 units, a 2, and (q-1)/2 zeros. Proof: subtract one row and column in each all-one block and keep the singleton. The *half mixed increment* has rank 7 over every field at q=14; the unnormalized mixed increment has all entries even, so is zero in characteristic two.

## 3. Exact sufficient register for mixed rectangle queries

For arbitrary named nonnegative row and column weights, aggregate each by the reflection orbit r~q-1-r. The rectangle sum of B is the dot product of those orbit totals, with coefficient 2 at the singleton when q is odd. At even q the q/2 orbit totals are necessary in the linear-observer sense: probes at one singleton residue per orbit recover all totals, so any linear register answering all these probes has rank >=q/2 over every field. This accounts for the physical difference between the ordinary rank and the integral (unnormalized) information at p=2.

This also gives a limited transfer to the [Cartesian cover compiler](https://github.com/eliottcassidy2000/each-problem/commit/6bb99626bb1cae0591559dd52dbd10d18c62c2ae): for an ordered cross piece X x Y restricted by the mask B>0, replace it by the disjoint union (X intersect class o) x (Y intersect class o). Summing the exact one-axis product prices gives a valid upper bound, without any independence across residue classes. It is exactly optimal if every allowed group is contained in a single reflection class (then each allowed rectangle meets at most one class); in other menus it is not necessarily optimal. This does not assert actual Collatz high-incoming families are described by B, nor that total cover is small. It gives a concrete way to incorporate a *verified* reflected-residue mask before the covering LP.

## Replay

The following standalone Python checks 151900 mixed increments directly against the original cap sum, including the diagonal, every q=2,...,32 and a,b=0,...,69 (executed the equivalent integer loops in JS).

~~~python
def N(a,b,q):
    s=a+b;c=2*min(a,b)
    return c+2*sum(min(s-j*q,c) for j in range(1,s//q+1))
checks=0
for q in range(2,33):
    for a in range(70):
        for b in range(70):
            z=N(a+1,b+1,q)-N(a+1,b,q)-N(a,b+1,q)+N(a,b,q)
            assert z==2*((a+b+1)%q==0)+2*((a-b)%q==0)
            checks+=1
assert checks==151900
~~~

## Archive bridges

- [Unimodular floor-reciprocity board](https://github.com/eliottcassidy2000/math/commit/b1ab43f9839b59323b803576b65e380fc56e13a1): retain the Boolean derivative before summing the floor.
- [Ordered path-union Ferrers capacity](https://github.com/eliottcassidy2000/math/commit/05f9e577449c6edfe82773d490541bf46b55c931): cut the named rectangle into true Cartesian pieces.
- [Binary Smith area deficits using marked reflection graphs](https://github.com/eliottcassidy2000/math/commit/eb4b60033c188ab97cd9abeda4c20b8b3d19f993): distinguish the reflection blocks from their scalar sum.

The overlap identity and mixed increment do not prove LRC(14), and a paper-level proof is not a Lean build.
