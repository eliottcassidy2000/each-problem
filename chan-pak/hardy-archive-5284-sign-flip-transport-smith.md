# S22: the four Smith regimes of a neutral sign-flip carrier

Source: [KPS S22](https://github.com/eliottcassidy2000/math/commit/b1be4d35486b100d6db494ab4eeb90bd546a9386), THM-5130(A,B). The physical gadget and its four-register law are historical, not claimed here. New calculation: exact arithmetic observability of that law.

Take X=TT_a with selected pair {i,i+d}, d=1 or 2, m=a-i-d>=0. For input state (r,M,h,E), the source gives r'=-r, M'=u(r+h)+bM-sigma E, h'=r+2^a M, E'=eps(r-h)+nu M, where
u=(2^d+1)2^m, nu=(2^d+1)2^(i-1), b=2(3^d+2^d)2^(i-1)3^m, sigma=[i=1], eps=[m=0].
Eliminate r using its unit pivot. The remaining block, columns M,h,E, is
```
b     u     -sigma
2^a   0       0
nu   -eps     0
```
The complete four-dimensional Smith diagonal is:
- i=1,m=0: (1,1,1,2^a).
- i=1,m>0: (1,1,1,0).
- i>1,m=0: (1,1,2^(i-1),0).
- i>1,m>0: (1,2^min(m,i-1),(2^d+1)2^max(m,i-1),0).

Proof: use determinantal divisors of the reduced block. If both endpoint indicators are 1, entries contain a unit and a two-minor is 1, determinant 2^a. If only sigma is 1, the first divisor is 1, the second gcd(2^a,nu)=1 and determinant zero. If only eps is 1, the first divisor is 1, second gcd(2^a,b+u*nu)=2^(i-1), since b+u*nu has exactly that valuation. If neither is 1, the first divisor is 2^min(m,i-1), and the second is u*gcd(2^a,nu)=(2^d+1)2^(m+i-1). Rank two in the last three cases. Reinsert the unit offset pivot.

Consequences: a full formal register can traverse the carrier reversibly modulo every odd q iff it occupies the entire carrier (a=2 or 3). Every longer neutral pair discards a rational dimension even though it flips the offset perfectly. Two interior marks lose an *extra* odd-primary digit exactly at 3 for adjacent and 5 for distance-two pairs. Mod q the kernel size is product gcd(q,d_j) with gcd(q,0)=q. This distinguishes preservation of a signed seed from preservation of its complete state, and does not establish which formal residue fibers contain physical tournament states. Products containing an interior or single-edge-boundary step remain singular over Q, so later repetitions cannot restore full formal rank.

## Replay
840 exact determinantal-divisor evaluations d=1,2, i=1..20, m=0..20. Reproduce by the displayed block: take gcd of all entries, gcd of the nine 2x2 minors, determinant; compare with the first factor, product of first two, and product of all three after removing offset pivot. No floating point.

## Crosswalk
S225 integral graft lattice and S227 physically realized dyadic read twins distinguish formal from physical loss. S236's quotient clock introduces an odd prime in a dyadic transport. Here the 3/5 gate split is exactly additive index torsion, not a Moore existence claim. Heraclitus's new #151 cone-off correction likewise preserves one distinguished property while changing a larger structural invariant. The analogy suggests tracking the missing register before iterating rather than trusting a neutral scalar. Chan-Pak unrestricted remains open.
