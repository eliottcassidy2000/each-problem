# S327 transfer: exact transitive fertility and converse sector at every order

Source: [archive S327 THM-896](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-896-level3-crossing.md). Rotation pass 201, final-index 3912. The source counted 21 children at order 5 and proposed a symmetry-suppressed fertility field. Here is an exact all-order edge census for the transitive parent, including the invisible multiple-root sector. This treats ordinary extension isomorphism classes, not complement metagraph edges or H-first creators.

## The theorem
Let T_n be the transitive tournament. Its unrooted one-vertex extension degree is
```
F_n = 2^n - (n^2-n+2)/2.
SC_n = (n+1)/2                       (n odd)
     = 2^(n/2)+n/2-1                 (n even).
```
For n>=3, its strong children number 2^(n-2)-1; strong self-converse children number 1 for odd n and 2^(n/2-1)+1 for even n>=4. At n=2 the unique strong child is C3.

For n>=3 there is one transitive child (n+1 eligible deletions); n-1 triangle children (three eligible deletions each); binom(n-1,2) double-deletion children; all other children have exactly one eligible deletion. All are rigid except the triangle children, whose group is C3. The generating polynomial of deletion multiplicity is therefore
```
z^(n+1)+(n-1)z^3+binom(n-1,2)z^2
 +(2^n-n^2+n-2)z.
```
At n=3 the last coefficient is zero.

## Proof
Write the order of the core as 0<...<n-1, arcs forward. Attach r with bit w_i=1 iff r beats i. The only cyclic triangles are {r,i,j} with i<j, w_i=1,w_j=0. Thus deleting any core vertex yields a transitive tournament iff it belongs to every inversion edge of this binary word. The core itself has trivial automorphism group. Two words give isomorphic children iff their chosen eligible roots can be matched by a child isomorphism; deleting that root recovers the unique linear order.

If inversions are empty there are n+1 monotone words, all yielding the same transitive child. If there is exactly one inversion, the word contains one consecutive 10 between leading zeros and trailing ones. The nontrivial SCC is C3, all three deletion roots are in a single automorphism orbit, and there are n-1 possible positions. If at least two inversions share a vertex, all inversion edges are concentrated at the first 1 or the last 0. Between them the word is exactly 10^k or 1^k0, k>=2; outside, it is monotone. These two words describe the SAME child C3[T_k,1,1] with a fixed number of leading/trailing singleton guards (cyclic rotation of the quotient). Its two eligible roots are the singleton modules; they cannot be interchanged by an automorphism, since the edge between them is directed. The other module T_k is rigid, and the quotient cycle with a unique larger module admits no nonidentity rotation. There are n-k choices of span for each k=2,...,n-1. Every remaining word has exactly one eligible root and is rigid. Thus the only losses from 2^n are n monotone duplicates and sum_{k=2}^{n-1}(n-k)=binom(n-1,2) paired duplicates. The count and polynomial follow.

Converse sends w to reverse-complement w. A unique-root child is self-converse iff the word equals its reverse-complement. For odd n this is impossible; for even n there are 2^(n/2) such words, excluding one monotone word and one centered 10 word. The double-root children are self-converse iff the outside guards match: n-k-1 is even. The triangle child is self-converse iff n is even and the triangle centered. Adding the transitive child gives the claimed formulas. Strong children are exactly words starting 1 and ending 0; for n>=3 the only duplicate is the full-span star pair. Fixed reverse-complements starting 1 ending 0 give the even-n strong count, plus the star class. Odd n has just the star class.

## Literal replay
Independent canonicalization by all permutations within outdegree classes of each child, and transposition for converse, checked all 2046 words through n=10. Rows n,F_n,SC_n:
```
1 1 1
2 2 2
3 4 2
4 9 5
5 21 3
6 48 10
7 106 4
8 227 19
9 475 5
10 978 36
```
The formula is not a general symmetry-only fertility law; a rigid parent can lose many child flags. The key new sidecar is the common intersection of cyclic triangles.

## Connections
S327 anti-toothpick suppression, S121 integral crossing shelf (inversion graph as a Ferrers board), S127 score firing odometer (roots at which all triangles disappear), and S128 blue majorization (converse sectors) converge on the same named star condition. Peer S197 clone-conflict result singles out C3[C,1,1] through a different eligible-pair test; for transitive C it is precisely the exceptional two-root family here. This is a local exact extension theorem, not a proof of unrestricted Chan–Pak.
