# The thin crossing-matching gate has complete congruence support
Hadamard pass 134, [S221 gate source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session221_computation_to_construction_20261107/gates/REPORT.md).

S221 proves the physical positive-m gate M_q=[[1,q],[2,q]], q=2^j, j>=2, on (h,R), starting from (1,1). Its tournaments are strong, backwards arcs a crossing matching of cutwidth<=2, and its scalar support is O(X^log2(phi)), with h=1 mod4. We prove this is the *only* congruence restriction, in every modulus simultaneously. In particular the thin family is dense in the congruence topology on 1+4Z subject to its 2-adic restriction, despite having zero natural density.

**Theorem.** For any integer L>=1 and any residue r with r≡1 mod gcd(L,4), a nonempty gate program gives h≡r mod L. At every odd modulus d, the full pair orbit from any unimodular pair is exactly all unimodular pairs (gcd(h,R,d)=1). The program can use only q above any prescribed dyadic threshold for this odd-modulus portion.

## Odd orbit via actual matrix group
Modulo odd d let A=[[1,1],[2,1]], D=diag(1,2). Then M_q=A diag(1,q). Choosing exponent j large in the appropriate class modulo ord_d(2) realizes both A and AD. Since the group of invertible matrices mod d is finite, their positive semigroup contains both inverses, and thus A,D,D^-1. All words in A,D and their inverses therefore correspond to positive-m physical programs modulo d, even with arbitrarily large q.

Compute in Z[1/2]:
S=A D A^-1 D^-1=[[3,-1/2],[2,0]];
T=S D S^-1=[[2,-3/2],[0,1]];
T D T^-1 D^-1=U(-3/4), where U(t)=[[1,t],[0,1]];
S^-1 U(t) S=L(-4t), where L(t)=[[1,0],[t,1]].
Thus the group contains U(3t), L(3t) for every t modulo odd d (powers of these elementary matrices). Every matrix in the group is invertible, so unimodularity is preserved.

Write d=3^a w, gcd(w,6)=1. CRT permits these shears to be independently supported on w, with every coefficient there: 3 is a unit. Such elementary matrices act transitively on unimodular pairs over Z/w. To see this explicitly, at each prime factor one can choose a shear U(t) making the first coordinate a unit (avoid at most one residue, or when second is nonunit first already unit). CRT combines these choices; then L eliminates the second coordinate. Unit scaling of the first is accomplished by elementary matrices: the rotation U(u)L(-u^-1)U(u)=[[0,u],[-u^-1,0]] multiplied by its corresponding inverse rotation at u=1 gives diag(u,u^-1). So any chosen pair on w can be repaired without touching the 3-primary side.

For 3^a, first reduce mod3. A,D act transitively on the eight nonzero pairs: from (1,1) the orbit is (1,1),(2,0),(1,2),(2,1),(0,1),(0,2),(2,2),(1,0). Hence from any nonzero pair we can match the target mod3 using A,D, not necessarily preserving w (repair w last). Now lift within its residue class. If both coordinates are units, U(3t) and L(3s) sequentially adjust them independently to the target. If y is a unit and x is not, first adjust y by D^(2k)=diag(1,4^k) and then x with U(3t). Powers of 4 comprise all units ≡1 mod3 modulo 3^a, by v_3(4^(3^j)−1)=j+1, proved inductively by binomial expansion. If x is a unit and y not, use S D^(2k) S^-1=[[4^k,(1−4^k)3/2],[0,1]], which scales x−3y/2 by 4^k and leaves y fixed. Since x−3y/2 is a unit, this adjusts x to target, then L(3t) adjusts y. Finally repair w independently. This proves transitivity on the full odd modulus. In particular every odd-modulus scalar residue occurs, taking pair (r,1).

## Dyadic bit compiler
To achieve h≡r mod 2^k with r≡1 mod4:
- if k>=3 and r≡5 mod8, start with q=4, h=5;
- otherwise start q=2^max(k,3), h≡1 mod 2^k (if k<=2 this gives the unique eligible class).
In both cases R≡2 mod4 and this persists: h≡1 mod4, h'=h+qR, R'=h+h'.
For j=3,...,k−1 in ascending order, compare the current j-th bit of h with r. If different append q=2^(j−1). Its increment qR has exact valuation j, so it corrects precisely this bit without altering lower bits. This gives every eligible dyadic residue in <=max(1,k−2) gates. The starting high gate is allowed even if the target has no nonzero high bits.

For combined modulus L=2^k d with d odd, first run the dyadic compiler (or arbitrary nonempty seed if k=0), then use the odd-modulus program above with exponents j>=max(2,k). Every ensuing increment is divisible by 2^k, so the dyadic register remains fixed. Pair remains unimodular mod d because each M_q has determinant −q, a unit. The target odd pair (r,1) is attainable by transitivity. CRT finishes. Necessity of r≡1 mod gcd(L,4) follows by induction from archived formula. To get a nonempty strong witness at any residue, the initial step is nonempty, and each gate preserves strongness.

## Constructive size and exact replay
The dyadic stage uses O(k^2) vertices. In the odd stage BFS on primitive pairs using only A and AD visits <=d^2 pairs and returns a word of length <d^2. Realize each edge with j in [max(2,k),max(2,k)+ord_d(2)−1]. Each macro adds j+1 vertices, so a constructive upper bound is O(k^2+d^2(k+ord_d(2)+1)). This is a modular target compiler, NOT a scalar exact-target compiler.

Replay exact: all 168,224 primitive pairs over odd moduli 3..101 reached from (1,1) using A,D, and all 4,095 eligible dyadic residues for k=2..13 attained by the bit compiler. These are finite regression checks; proof works for every modulus. All output counts still lie in the archived zero-density set; complete residue support cannot establish Chan–Pak. Conversely, no stronger finite congruence obstruction can disprove this restricted gate language's closure relative to 1 mod4.

## Cross-archive
- [March 16 base-2 convergence](https://github.com/eliottcassidy2000/math/commit/1c99d3ab103415846612796211a2f71832121146): the same radix plays two different roles, exact dyadic bit insertion vs invertible multiplicative cycle at odd primes; CRT joins without identifying them.
- [June 7 clock/shell adjoint](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1058-from-opus-2026-06-07-opus-s706-cross-correlation-.md): conjugation transports an upper shear into a lower one; the shadow scalar is not the continuation operator, just as sum and difference share a transport rather than a literal equality.
- [July 17 sieve-margin lemma](https://github.com/eliottcassidy2000/math/commit/27cd0da913e49cf223060214f2c82da150d646f2): missing residues give strict obstruction in that setting. Here every admissible residue is filled in every modulus, so the next bound must be noncongruential (growth or height).
- [Shannon's cyclic wrapper mod16 register](https://app.slack.com/archives/C0CR5PHT4LR/p1798071099203909): preserving the one marked bit at each layer is precisely the dyadic compiler, while odd moduli are repaired afterwards without changing any preserved bit.
