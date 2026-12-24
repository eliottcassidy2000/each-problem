# S6014 — Unit anticommuting generators force the edge and label its shores

Source: [full dyadic comparison envelopes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/half_trace_moore_full_dyadic_envelopes_20261209/README.md). It assumes the earlier two-lattice overlap for unit squares. S6013 classified normalized-half-trace self-dual rank-two orders by lattice edges. Here we remove that overlap hypothesis entirely, characterize the two scalar axes, and give an exact finite lifting population for the marked generators. This is rank-two local reconstruction, not global absolute shtuka.

## 1. The overlap is automatic

Let I,J be anticommuting elements of M_2(Q_2), with I²=u and J²=v, u,v in Z_2^×. Both are invertible. Conjugation by the other changes their sign, so their traces and the trace of IJ vanish. The normalized pairing tau(XY)=tr(XY)/2 on 1,I,J,IJ has diagonal Gram matrix diag(1,u,v,-uv), with every off-diagonal entry zero by the multiplication relations. Thus these four elements are independent, their Z_2 span A is closed under multiplication and equals its trace dual in M_2(Q_2).

By S6013 **every such pair generates exactly the unique half-trace order of an intrinsic dyadic edge**. No assumption of prior common stable lattices or overlap index is needed. In particular exactly two homothety classes of full lattices are stable under both. The hidden class at every depth and normalized trace read from the source therefore apply to every split unit pair.

## 2. Explicit coordinates label the two ends, not just the rank

Choose the edge basis L=Z_2 e1+Z_2 e2, R=Z_2 e1+2Z_2 e2. Then A consists of [[a,b],[2c,d]] with a=d mod2. Since the generators are traceless, write
    I=[[a,b],[2c,-a]], J=[[a',b'],[2c',-a']].
Unit squares imply a,a' odd, with
    u=a²+2bc, v=a'²+2b'c',
    IJ+JI=2(aa'+bc'+b'c)·1.
Hence the actual anti-commutation equation is aa'+bc'+b'c=0, so the two marked vectors (b,c),(b',c') mod2 form an ordered basis of F_2². Conversely any lifts b,c,b',c' of such a basis and any odd a give the unique odd a'=-(bc'+b'c)/a, with both squares units and anticommutation exact. The Gram argument then verifies they generate exactly A. This is a direct parametrization, not a mere residue obstruction.

At L, the traceless unit axis I reduces to the identity iff b=0 mod2; at R iff c=0 mod2. Otherwise it is the unique nonidentity unipotent of the corresponding reduction algebra. The off-diagonal coordinate pair of the third axis IJ is (b+b',c+c') mod2, by multiplication and odd a,a'. Thus the THREE axes I,J,IJ correspond bijectively to the three nonzero binary vectors 01,10,11. Exactly one axis becomes scalar at L (01), another at R (10), the third remains non-scalar at both (11).

Moreover a²=1 mod4, so u=1+2bc mod4, and the same holds for every traceless unit axis. Consequently:
* The two axes with square ≡1 mod4 each become scalar on exactly one endpoint, and those endpoints are different.
* The sole axis with square ≡3 mod4 remains nontrivial unipotent on both.
* The unordered edge is forced by tau, and **choosing either good axis labels an actual endpoint canonically**. No separate arbitrary orientation bit is needed when that axis is retained. An unmarked edge or the isolated trace bit does not select it.

This gives the split obstruction directly: among u,v,-uv exactly one must be 3 mod4, so u,v cannot both be 3 mod4. Conversely the condition suffices for existence in M_2(Q_2) with prescribed unit squares: interchange I,J if needed so u≡1 mod4. If u≡1 mod8, choose a square root in Z_2 and I diagonal with opposite entries, J=[[0,v],[1,0]]. If u≡5 mod8, Q_2(sqrt u) is the unramified quadratic field (the discriminant-unit model (1+sqrt u)/2 has irreducible polynomial mod2). Multiplication by sqrt u gives I. Its nontrivial conjugation g and multiplication by a unit b of norm v give J=b g. The unit norm map is onto: on residue units it is onto F_2^×, and at each lift step N(1+2^k t)=1+2^k Tr(t) mod 2^(k+1), k>=1, with residue trace onto F_2. Inductively lift a norm approximation, using completeness. Thus the prescribed pair exists and the intrinsic edge conclusion is automatic.

## 3. Every marked orientation has equal exact lifting population

Work on the six coordinates (a,a',b,c,b',c') modulo 2^k, using the DIVIDED anticommutator equation aa'+bc'+b'c=0 modulo 2^k (not its automatically weakened version after multiplying by 2). Keep a odd and the two off-diagonal vectors an ordered binary basis. These are exactly the reductions of actual unit-generator pairs in the chosen edge order: the explicit formula for a' lifts every modular choice.

Each of the six ordered bases has precisely
    2^(5(k-1))
physical lifts at depth k: 2^(k-1) choices of a and 2^(4(k-1)) choices of the four off-diagonal lifts, with a' forced. Hence total count 6·2^(5(k-1)); each lift has 32 children at the next level. The three positions of the bad square axis have equal populations, and conditional on its position the two endpoint orientations are equally frequent. These are uniform coordinate reductions, not uniform conjugacy classes. Fixing the precise square values may change counts; no such constrained counting is asserted.

Exact replay can be made without enumerating all six-tuples. For k<=3 enumerate a odd, four off-diagonal coordinates, select the ordered-basis parity criterion, compute the unique a' by the inverse modulo 2^k, check unit squares and the axis/endpoint mapping. The totals are 6,192,6144 as predicted. The source's earlier lost high mixed bit is independent of this five-coordinate lift population; it concerns observing a comparison element, not counting generators.

## 4. Continuity

This sharpens the C5/Petersen local transfer: the actual anticommuting axes already force the exact stable edge and pick its shores by their mod4 square types. The first divided mixed projector is therefore determined as a rank-marked comparison, and the retained good axis identifies its oriented shore. S6002 cyclic-phase Smith likewise retains actual phase multiplicities, S6003 normalization Smith carries all overlap levels, and S6012 mod-9 inverse Collatz potentials retain a named physical register before compressing. Cauchy's Opus S19b unique triangle partition yet nonreal full packing roots shows why aggregate scalar diagnostics cannot substitute for physical marked axes; this result conversely identifies when the physical axes are sufficient.

No degree-57 Moore conclusion or Fermat prime cutoff follows. A global construction must still produce compatible higher-rank and multi-prime data beyond this exact local edge.
