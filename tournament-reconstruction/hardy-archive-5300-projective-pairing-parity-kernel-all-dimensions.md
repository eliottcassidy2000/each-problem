# KPS S23: exact all-dimensional kernel of the projective sign-pairing receiver

Source [KPS S23](https://github.com/eliottcassidy2000/math/commit/8e1b11b615a3ac111ac1baacaa5a26060b27139d), THM-5133(D,E,F). It proves low-dimensional parity-gauge ranks 10,25 and studies odd-plane extremality. Here extend the kernel to every dimension by an explicit cocycle reconstruction. This is the FULL three-pairing parity register of each zero-sum four-set, not just whether the set is odd; the latter is a coarser nonlinear Boolean observation.

Let V=F2^n, n>=3, v=2^n-1. Let f(a,b)=f(b,a) in F2 for a,b distinct nonzero points record edge reversals between two sign tournaments. For every distinct nonzero a,b,c,d with a+b+c+d=0, observe the cross sum f(a,c)+f(a,d)+f(b,c)+f(b,d) and the analogous other pairings (third dependent). Then all reads are zero iff
```
f(a,b)=u(a)+u(b)+w(a+b)
```
for vertex gauge u and sum-label gauge w, both arbitrary functions on nonzero points. Thus switching and line-translation coboundaries are the ENTIRE ambiguity, as proved only n=3,4 in source. Kernel dimension 2v-n-1, rank binom(v,2)-2v+n+1.

## Proof
The displayed gauges cancel on every rectangle because a+c=b+d and a+d=b+c. Conversely define h(c,d)=f(c+d,c)+f(c+d,d) for distinct nonzero c,d. For any distinct triple c,d,e, h(c,d)+h(d,e)+h(e,c)=0. If dependent, the three terms count each line edge twice. If independent, restrict to their three-dimensional span: the source's exactly checked Fano kernel (dimension10) equals the gauge span there. In that span h(c,d)=u(c)+w(c)+u(d)+w(d), so the triangle sum vanishes. Hence there exists g on all nonzero points with h(c,d)=g(c)+g(d) (choose one anchor and integrate triangle identities).

Extend f by f(0,a)=g(a) and f(a,a)=0. Now every affine 2-plane including zero also has all pairing sums zero by the definition of h. Subtract the vertex gauge g, g(0)=0, obtaining f' with all zero-incident edges0. On each line f'(a,b)=f'(a,a+b), by four-point parity including0; symmetry makes the three line edges equal.

For independent a,b,c, use cross pairing {a,c}|{b,a+b+c} to get exactly
```
f'(a,b)+f'(a+b,c)+f'(b,c)+f'(a,b+c)=0.
```
Here the two terms with a+b+c are rewritten by the line identity. For dependent triples the same equation follows from zero diagonal, symmetry and line equality (including cases a=b, b=c, a=c, a+b+c=0, or a zero argument). So f' is a normalized symmetric 2-cocycle with zero diagonal. Form the extension V x F2 with addition (a,t)+(b,s)=(a+b,t+s+f'(a,b)). It is associative, commutative, exponent2, hence a vector space; its projection onto V admits a linear section. Writing that section as (a,w(a)) proves f'(a,b)=w(a)+w(b)+w(a+b). Undoing g yields the desired gauges.

To count dimension, the map (u,w)->f has kernel exactly u(a)=ell(a)+constant, w(a)=ell(a), ell linear. Indeed f=0 gives derivatives u(a)+u(a+s)=w(s) whenever both points nonzero. For independent s,t choose an a outside their span (n>=3) and telescope to force w(s+t)=w(s)+w(t). Thus w linear and u+w constant by pair differences. Kernel dimension n+1; source domain rank2v establishes claim.

## All-line-cyclic refinement
If both compared tournaments have every projective line cyclic, f is constant on each line's three edges. For a gauge f above this forces u(a)+w(a) equal at every pair (compare two edges of their common line), hence constant globally. Equivalently
f(a,b)=U(a)+U(b)+U(a+b)
with single vertex function U (the common constant can be absorbed since three summands). Its kernel is the n-dimensional space of linear forms. The line-orientation cube thus has exact parity-receiver kernel dimension v-n at all n. Each attained full pairing vector in the all-line-cyclic class has exactly 2^(v-n) preimages, not a count of odd-plane configurations.

At n=5 the full edge bank has 465 bits, rank409, hidden56; the cyclic-line bank has155 bits, rank129, hidden26. At n=6 the respective ranks are1834 and594. This gives a precise reduction in the coefficient space for PG(4,2) extremal search, but the open maximum odd-plane count71..82 is not closed.

## Replay
Exact F2 elimination on all four-sets a<b<c<d=a xor b xor c for n=3,4,5,6. Insert the two cross bit rows. Full ranks 11,80,409,1834; cyclic-line ranks3,24,129,594, using the line label sorted {a,b,a xor b} as edge variable. Counts of four sets 7,105,1085,9765. The n3 source gauge premise is also independently replayed by the rank11 plus explicitly proven gauge dimension10. Proof gives all dimensions without extrapolation.

## Dictionary
S247 complete row-potential gauge and S229 fixed-context lattices distinguish exact observation kernel from realizable physical fibers. S240 sum/gcd stripes and S248 ternary marked hierarchy action are different group carriers. Kaczynski's mixed-surface orientation characters connect a true cohomological obstruction, here absent because the central extension is an elementary abelian vector space. Hadamard S5925's monodromy ledger distinguishes scalar conservation from actual group existence; this gauge is recovered precisely by a splitting. No maximal odd-plane or absolute-shtuka global construction claimed.
