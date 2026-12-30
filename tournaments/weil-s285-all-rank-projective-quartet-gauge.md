# All-rank kernel of the projective quartet crossing register
Transfer 655, chronological index 5302, Kind-Pasteur Nov11 S23. Source [THM-5133](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5133-flip-and-spin-kernel-signature-sign-tournaments-of-twisted-algebras-and-the-pg32-extremal-theorems.md) proves the gauge kernel for dimensions 3 and 4. The extension here is all dimensions; it concerns the full three named pairing reads, not merely whether a quartet is odd.

Let V=F2^n, P=V\{0}, N=2^n-1. On each unordered distinct pair in P take a flip bit f(a,b). For every four distinct nonzero points a+b+c+d=0, require
f(a,b)+f(c,d)=f(a,c)+f(b,d)=f(a,d)+f(b,c).
Equivalently all named cross-pair cut parities are unchanged. Then for every n>=2 exactly the solutions are
f(a,b)=u(a)+u(b)+h(a+b), u,h:P->F2.
The kernel dimension is 2N-n-1, response rank binom(N,2)-(2N-n-1), and its intersection with flips of whole projective lines has dimension N-n. In particular at 31 points the full named kernel is 56, not a free independent 465-bit register.

## Proof
The displayed gauge obviously satisfies the equations. For n=2 the equations are absent and the three edge bits are obtained by choosing h at three nonzero sums. For n=3,4 the source has independently audited exact ranks 11,80. The explicit rank computation below also verifies both. Gauge parameter kernel has dimension n+1 as proved below, so these ranks imply the desired decomposition at the base sizes. We now prove extension by local gluing, not by extrapolating finite ranks.

Fix r in P. Translate labels by r, so the vertex domain becomes D=V\{r} with distinguished vertex 0. Switch at vertices so every edge at 0 has value zero: set g(x,y)=f(x+r,y+r)+f(r,x+r)+f(r,y+r) for distinct nonzero x,y in D, and g(0,x)=0. Extend g to a symmetric function on V squared by g(x,x)=0 and g(0,x)=0; for x outside {0,r} put
g(r,x)=g(x,r)=g(x,x+r).
There is no missing value, since x,x+r are distinct and both in D.

For any x,y,z in V, take their span with r; it has dimension <=4. Embed it in a 4-dimensional subspace if n>=4 (otherwise use the base theorem). On that subspace the original f has the gauge representation with some h_W on its nonzero points. After translating and switching, the formula becomes g(x,y)=h_W(x)+h_W(y)+h_W(x+y) on the eligible distinct pairs. Set h_W(0)=0. This same formula holds on the extended pairs involving r, since g(x,x+r)=h_W(x)+h_W(x+r)+h_W(r); diagonals and zero pairs agree too. Consequently for every triple globally, g(x,y)+g(x+y,z)=g(y,z)+g(x,y+z). Here the local potential can vary with the subspace; the cocycle identity does not.

The group with underlying set F2 x V and product (s,x)+(t,y)=(s+t+g(x,y),x+y) is associative by that identity, commutative by symmetry, and every element has order dividing 2 by the diagonal condition. Therefore it is a vector space over F2, and the surjection onto V splits linearly. A section (h(x),x) satisfies g(x,y)=h(x)+h(y)+h(x+y), with a *single* global potential. Undo the switch and translation to get f(a,b)=u(a)+u(b)+h(a+b), where u(a)=h(a+r)+f(r,a) for a!=r and u(r)=h(0)=0. (Edges at r check directly by g(0,y)=0.)

For the dimension of the parameter kernel, if u(a)+u(b)+h(a+b)=0 for all edges, the translated extended g is zero identically by construction, and the same formula for g from this parameter h holds even on the extended pairs. Thus h, extended by h(0)=0, is additive and u=h+constant on P. Conversely all such parameters give zero. Hence the 2N parameters have n+1 redundancies. This reasoning includes n=2 without needing the main theorem. If f is constant on every line {a,b,a+b}, comparing edges gives (u+h)(a)=(u+h)(b) for every a,b. Thus the line-flip kernel is exactly f(a,b)=u(a)+u(b)+u(a+b)+c. Absorb c into u by adding a constant. Its parameter kernel consists of the n-dimensional additive maps, proving N-n.

## Integer-exact finite certificate
For dimensions 3..7, enumerate unordered pairs in lexicographic order, encode each as a distinct binary column. Loop a<b<c, set d=a xor b xor c and accept d>c. Add the two rows e_ab+e_cd+e_ac+e_bd and e_ab+e_cd+e_ad+e_bc. Binary elimination by highest set bit gives:
| n | edges | quartets | rank | kernel |
|---|---:|---:|---:|---:|
|3|21|7|11|10|
|4|105|105|80|25|
|5|465|1085|409|56|
|6|1953|9765|1834|119|
|7|8001|82677|7755|246|
The first two ranks suffice for the proof; the later ranks are independent controls. All arithmetic exact. No assumption that the coarser odd-quartet statistic alone forces all three pairing reads.

Connections: the archival [two-sign towers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5130-sign-flip-towers-gadget-transfer-law-and-seeds-of-both-signs.md) distinguishes actual sign from unmarked counts; the four-dimensional local anchor is a finite extension principle rather than an enumeration of all larger boards. [Peer torus near-span periods](https://github.com/eliottcassidy2000/each-problem/commit/497a5d3826f8714fb86d1130bf92358a8fc1d87d) illustrates a related local closure with surviving global periods; here exponent-two group splitting removes the residual in the named quartet register. The open task is maximizing odd planes, not classifying the kernel. No Chan–Pak, Fermat-prime or Jacobian conjecture conclusion.