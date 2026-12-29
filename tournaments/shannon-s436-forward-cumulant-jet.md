# The full forward-cumulant jet and connected-support hierarchy

Transfer 436: [opus S46c](https://github.com/eliottcassidy2000/math/commit/8afc350c11cc5fe0f4a326d41f7a6e5e1a7cd6b3), THM-092 and OPEN-Q-022. This closes the hierarchy for all orders, clarifying what its connectedness argument needs. It builds on [the exact forward polynomial](https://github.com/eliottcassidy2000/each-problem/commit/95fc94da4961548b23b9a2370ec0d9a922fd144b), not a moment fit.

Let F count forward arcs f along a uniform permutation of n vertices. Put P_h=sum 2^q over vertex-disjoint packings of q directed odd cycles of total support e, with h=(e-q)/2; P_0=1. Set a_h=P_h/(n)_{2h}. The falling factorial is literal, and only nonzero packing indices are used. A nonempty packing has 2h<=n-1.

**Theorem.** Form U(t)=2 sinh(t/2)/t, with U(0)=1. As an identity of Taylor jets through degree n,
$
 \log \mathbf E e^{t(F-(n-1)/2)}
 = (n+1)\log U(t)+\log\bigl(\sum_h a_h t^{2h}\bigr)\pmod {t^{n+1}}.
$
Thus for 2k<=n,
$
 \kappa_{2k}=\frac{(n+1) B_{2k}}{2k}+(2k)! [z^k]\log\bigl(\sum_h a_h z^h\bigr).
$
Odd centered cumulants vanish exactly by reversal. The fourth and sixth formulas, valid respectively for n>=4 and n>=6, are:
- kappa4=-(n+1)/120+24(a2-a1^2/2).
- kappa6=(n+1)/252+720(a3-a1*a2+a1^3/3).
Here P1=2c3, P2=2c5+4d33, P3=2c7+4d35+8d333, with d denoting unordered disjoint packs (mixed lengths counted once). Terms with impossible support are zero. This answers the archived all-n fourth-cumulant question; the case n=3 follows directly from the three-card polynomial.

**Proof.** Write E_r for the ordinary Eulerian polynomial on r vertices, Z_r(t)=exp(-(r-1)t/2) E_r(e^t)/r!. For r>=1 the Worpitzky power sum gives, for t<0,
Z_r(t)=(-2sinh(t/2))^(r+1) (d/dt)^r[1/(exp(-t)-1)]/r!.
The meromorphic factor equals -1/t plus an analytic function; after differentiating r times its principal part is (-1)^(r+1) r! t^(-r-1). Therefore Z_r=U^(r+1)+O(t^(r+1)); the discrepancy is analytic at zero. The exact forward polynomial gives the centered MGF sum_h a_h (2sinh(t/2))^(2h) Z_(n-2h)(t). Each individual error is O(t^(n+1)) even for r=1, so factor U^(n+1). The logarithm preserves that jet because both constant terms are one. Differentiating log U, using t/(exp(t)-1) as the Bernoulli generating function, gives the stated coefficient. This is an all-order finite jet, not an infinite identity.

**The original support hierarchy is also true, but the disjoint terms must be retained.** Let Q(z)=sum P_h z^h, the independence polynomial of the conflict graph of named odd cycles, with a cycle of length l given activity 2 z^((l-1)/2). To form log Q use the connected cluster expansion: replace each repeated cycle occurrence with its own vertex, connect iff their physical supports intersect (including equal cycles), and weight an ordered tuple of r by the linear coefficient of its overlap graph's chromatic polynomial divided by r!, times its activities. This formula follows by expanding the integer power Q^b into ordered occurrences given b colors, and extracting the coefficient of b (equivalently the formal logarithm). Disconnected overlap graphs have no linear coefficient. For a connected cluster of total h, order a spanning tree parent-first: every child adds at most l-1 new physical sites, so union size <=1+2h. Each coefficient of log Q through h=k is therefore a fixed linear combination of induced tournament deck counts on at most 2k+1 sites. Exponentiation recovers the P_h, then division by the falling factorial and the theorem recover the cumulants. This avoids the invalid inference that pairwise uncorrelated distant comparisons are jointly independent.

Sharpness of the polynomial basis (not necessarily of the smallest sufficient deck): at each j with 2j+1<=n, an odd strong block with a single spanning odd cycle padded by transitive sites has P_j>0 and P_l=0 for l>j. Thus the first j moments recover exactly P1,...,Pj by triangular inversion, and the feasible coefficient vectors have full affine span. No claim that every vector is physically attainable, or that Chan–Pak is proved.

Archive lenses: [finite score correction](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [finite Fredholm logarithm](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81). The peer's exterior resolvent for the signed polynomial keeps the very same disjointness but retains the orientation signs, which the present ordinary moment jet does not.

The quantitative limitation is exact: since F has degree n-1, the permitted even jet through n already recovers its distribution; no universal linear recovery of the full formal packing vector is possible from fewer linear packing coordinates. This linear statement alone does not exclude nonlinear reconstruction on a restricted physical class. No unrestricted Hamilton height coverage follows.
