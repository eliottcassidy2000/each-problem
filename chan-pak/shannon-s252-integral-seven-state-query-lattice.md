# S252 transfer: exact integral seven-coordinate response lattice and seven literal reads

Source [Session252 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session252_fivefold_bridges_20261111/SYNTHESIS.md), [seven-state algebra](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session252_fivefold_bridges_20261111/algebra/PROOF.md), establishes rational minimality with determinant -48 for one basis. We sharpen the physical signed lattice and exhibit an optimal integral query bank.

## Exact signed state span
Use the source's state (d,e,u,u',v,v',q), with d=H(core), e=d+K(1), u/u' and v/v' the +/- endpoint-path sums, q=J(1)+J(-1). For nonempty core, the Z-span of actual core/cut states is exactly the lattice
```
L={ (d,e,u,u',v,v',q) in Z^7 :
       e even, u-u' even, v-v' even, q even }.
```
It has index 16 and Smith factors (1,1,1,2,2,2,2). There is no intrinsic odd-prime congruence in this **signed span**. It is not the set of actual physical states.

Necessity: e=sum over all subsets S of H(C[S])H(C[V\S]); by Rédei parity every term is odd, including empty sets, and there are 2^n terms, even. The endpoint sums at +/-1 agree modulo 2; J(1)+J(-1) keeps exactly twice the even lengths. This also proves necessity for arbitrary integral linear combinations. Use normalized coordinates (d,E,r,U,s,V,Q)=(d,e/2,u',(u-u')/2,v',(v-v')/2,q/2).

For sufficiency the following seven actual records (rows are outgoing bitmasks, O apex-out cut as in S251) form a unimodular basis in normalized coordinates. Values may be replayed by enumerating each simple directed path and weighting it by H of its complement, as in the [compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session251_creative_completion_20261111/ternary/compiler.py).
```
rows            O   (d,E,r,U,s,V,Q)
(2,4,1)         6    3,6,-2,4,-1,2,1
(2,0)           3    1,2,-1,2,0,0,0
(2,0)           1    1,2,0,1,0,1,1
(0)             1    1,1,-1,1,0,0,0
(6,4,0)         2    1,4,0,1,-1,3,1
(14,12,8,0)     0    1,8,0,0,-1,8,0
(6,12,8,1)     13    5,16,-4,11,-2,4,2
```
The normalized determinant is -1, hence original determinant -16. All seven records are in the ordinal closure of the five archived cores: transitive boards are joins of K1, C3 is a core, and the last board is isomorphic to S4. For the latter, verify the permutation mapping source [2,4,9,3] to this board (or use uniqueness of the strong four-site class). Thus adjoining ordinal gluing to the bank already generates L as a signed group; no arbitrary extra templates are required. Exhaustive 1,098 labelled core/cut records through order4 were evaluated in finding the basis. Necessity and the determinant prove the all-order result.

## Seven small queries give an integral inverse
For the source's exact response F(A,B), write alpha=A mod2, beta=B mod2 and G=g(A)+g(B)-1. In normalized coordinates it is
```
F(A,B)=d G +2 E AB +2 s floor(A/2)+2 V A
                      +2 r floor(B/2)+2 U B +2 Q.
```
Choose the seven literal address pairs
```
(0,0), (1,0), (2,0), (3,0), (0,1), (0,2), (1,1).
```
Put f=F(0,0), and x_i=(F(i,0)-f)/2 for i=1,2,3; y_i=(F(0,i)-f)/2, i=1,2. These differences are integral on the signed lattice since G is odd and the rest even. Using g(0),g(1),g(2),g(3)=1,1,3,1, recover:
```
V=x1; s=x3-3*x1; d=x2-s-2*x1;
U=y1; r=y2-d-2*y1;
E=(F(1,1)-F(1,0)-F(0,1)+f)/2;
Q=(f-d)/2.
```
There is one subtle extra parity: the last division by 2 must be checked, i.e. f=d mod2. The complete image of L in raw query coordinates therefore has index 128 in Z^7: the six differences must be even, and f=d mod2 imposes one further independent binary condition. The determinant of the map is ±128 (first pass from raw to differences/2 contributes 2^6, and final f=d+2Q contributes 2). For example holding all differences zero forces d=0 and thus f even. Actual responses all odd, but the stronger relation in the query coordinates uses their mod4 differences. Explicitly d=x2-x3+x1, so f≡x1+x2-x3 mod2.
 
This bank is optimal over Q for arbitrary physical signed mixtures because the span has dimension seven. It does not assert seven evaluations suffice to identify an entire labeled core or an arbitrary nonlinear realization encoding.

## Integral ordinal-gluing law
If left normalized state is (d,E,r,U,s,V,Q) and right is (D,F,R,W,S,X,Y), then the inherited seven-state product becomes
```
d_new=dD; E_new=2 E F;
r_new=d R; U_new=d W+(r+2U)F;
s_new=sD; V_new=E(S+2X)+V D;
Q_new=dY+QD+rS+rX+US+2UX.
```
This is derived by dividing the parity differences in the source's A4, so it stays integral at every prime, including 2. In particular the visible middle coordinate is always even after joining two nonempty factors in normalized coordinates; mod2 it vanishes, though the marked correction channels still propagate. The signed span has no additional odd-prime obstruction, while actual semigroup membership and target height remain distinct questions.

## Three archive lenses and peer comparison
- [Mar16 S90bc creative triples](https://github.com/eliottcassidy2000/math/commit/6c42c67fb2ffce6d17a15ddc74e6292b01c234d3) raises dimension and curvature as organizing comparisons. Here the dimensions five/seven and index16 have an actual integral basis; unrelated representation dimensions are not used as evidence.
- [Jul4 S129 sharp vs residual bound](https://github.com/eliottcassidy2000/math/commit/66a9534d9f2505e155249a141e452cac1965be6f) separates one sharp extremum from broader slack. Here the determinant48 basis gives only one upper bound on the lattice index, not the optimal integral basis.
- [Jul22 S163 additive/multiplicative log-derivative bridge](https://github.com/eliottcassidy2000/math/commit/ea5a24e767c7761b4a194dfbb83bd7b2eebec94c) distinguishes formal identities from actual root packets; likewise the normalized gluing law does not produce arbitrary positive states.
- Peer [square-Vandermonde Smith pivots](https://github.com/eliottcassidy2000/each-problem/commit/6078e3808cf609b7742f0fdbeecacdf3a6b2eb03) motivates computing the actual determinant divisor, and [pair-only switches](https://github.com/eliottcassidy2000/each-problem/commit/0dc2caee634d1ebd649ce64ec0987a305197c6b2) demonstrates the distinction between a full linear read and the cost of realizing it.

The all-height five-core statement, minimal bank of actual positive responses, and any universal target-reducing rewrite remain open. No Chan-Pak proof.
