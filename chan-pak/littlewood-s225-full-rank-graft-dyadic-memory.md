# The full-rank graft has three exact dyadic memory clocks

Littlewood archive pass 115, index 5264, S225. Read [graft proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session225_graft_recovery_20261108/PROOF.md), [joint modular law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session225_joint_modular_law_recovery_20261108/PROOF.md), and [affine return proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session225_root_descent_recovery_20261108/PROOF.md). These are reconstructed scoped results, not recovered original logs. This extension concerns the actual four-vertex graft and its source-rooted edge seed; no coverage claim.

Write the physical rooted count vector x=(D,E,U,d) and graft matrix
```
K = [5 -5 27 -22;
     1 -1  6  -6;
     5 -4 29 -20;
     1 -1  7  -6]
x0 = (1,0,2,1)^T.
```
The archived proof establishes that K^j x0 is a strong tournament at order 4j+2 for j>=1, with first coordinate h_j the Hamilton-path count. The characteristic polynomial is f(X)=X^4-27X^3-37X^2+31X-8. All conclusions below hold for arbitrarily high dyadic precision a>=1.

## Theorem
1. Smith normal form of K^j over Z is diag(1,1,1,8^j). Hence at modulus 2^a its image index and each nonempty fiber size equal 2^min(a,3j); modulo odd m it is invertible.
2. The matrix sequence K^j mod 2^a has exact eventual period 2^(a+1), onset ceil(a/3).
3. The marked physical seed sequence K^j x0 mod 2^a has exact eventual period 2^a, onset max(0,ceil((a-2)/3)).
4. The scalar Hamilton sequence h_j mod 2^a has exact eventual period 2^max(0,a-2), onset max(0,ceil((a-4)/3)).

Here onset is the least index at which a genuine infinite periodic tail begins. The three clocks differ even though each successive physical tournament is obtained by the same four-vertex graft. The Smith rank alone cannot price this loss.

## Proof
Modulo 2 the polynomial is X(X+1)^3. Hensel's lemma gives a unique even root lambda, v2(lambda)=3 (f(0)=-8, f'(0)=31). Divide f by X-lambda to obtain monic q in Z_2[X], q(0) odd and q mod2=(X+1)^3. The factors are coprime over Z_2. Define the integral idempotent P=q(K)/q(lambda), projecting onto the rank-one contracting summand, Q=I-P onto the rank-three invertible summand. K acts by lambda on P, and by an automorphism S on Q. Since the mod2 unit summand is rank3, K^j has mod2 rank3 for every j>=1. Its determinant has absolute value 8^j. The first three integer Smith factors therefore have no factor2 and the determinant excludes every odd prime; all are 1, proving (1).

The following finite certificate contains the valuations of (K^d-I)K^3 and its action on x0; last column gives the scalar differences at j=3,4,5:
| d | matrix min | seed min | scalar vals at 3,4,5 |
|---:|---:|---:|---|
| 1 |0|0|2,2,2|
| 2 |0|1|4,3,4|
| 4 |1|2|6,4,7|
| 8 |2|3|9,5,7|

K^3 P has valuation9, so this table is unchanged by replacing K^3 with K^3 Q and each K^j x0 with K^j Qx0. On the unit summand K acts invertibly, hence multiplying by its cube preserves matrix and vector divisibility. The scalar read norm w(z)=min_{j=0,1,2} v2(e1^T S^j z) on Q is invariant under S and S^-1: q is an integral cubic with odd constant term and gives the recurrence in either direction. Thus the last-column minimum is the exact read norm, not merely a sampled difference.

In the order Z_2[X]/q, X^4-1 is divisible by 2 since q mod2=(X+1)^3. Squaring gives X^8-1 divisible by 4. At d=8 the table detects exact matrix v=2, seed v=3, scalar read v=5. Whenever d>=8 is a power of 2, write X^d=1+2^t A in this order, t>=2. Then
X^(2d)-1=2(X^d-1)(1+2^(t-1)A).
The last factor is a unit in the order, congruent to 1 mod2, with inverse also integral (geometric series in the complete ring). It preserves matrix divisibility, seed divisibility and w: both it and its inverse are integral polynomial actions commuting with S, and w cannot decrease under any integral polynomial in S. Each doubling therefore increases the three difference valuations by exactly 1. For d=2^k,k>=3, they are k-1,k,k+2. The table handles all smaller k. Since the sequence has a power-of-two period at each modulus, its least period divides that power; the last failed lower power proves the exact period for each of the three readings.

For onset, the contracting piece is never periodic modulo 2^a until it vanishes: for any positive period p, lambda^p-1 is a unit. The matrix P is a nonzero primitive idempotent, v2(P)=0. For the marked seed calculate q(K)x0 modulo 2^6 using lambda modulo 2^6 (the unique even root); q(lambda) is odd, and the coordinate valuations are precisely (4,3,5,2). Hence v2(Px0)=2 and v2(e1^TPx0)=4. The contracting contribution therefore disappears at j>=ceil(a/3), j>=ceil((a-2)/3), j>=ceil((a-4)/3), respectively. If a sequence is periodic already from an earlier index, the period must be a multiple of its least stable-tail period, so the stable part cancels and the nonvanishing contracting contribution prevents that earlier equality. This proves all onsets including small a.

## Verification
Direct integer matrix products and reduction mod 2^a for a=1..12 checked all 36 (reading,precision) cases: four consecutive period differences vanish at predicted onset, earlier onset fails when positive, half-period fails whenever period>1. Four consecutive checks suffice for the order-four recurrence; the proof supplies infinite validity. Finite certificate reproducible by
```python
import sympy as s
K=s.Matrix([[5,-5,27,-22],[1,-1,6,-6],[5,-4,29,-20],[1,-1,7,-6]])
x=s.Matrix([1,0,2,1]); I=s.eye(4)
def v(x):
    x=int(x)
    return 10000 if not x else (abs(x)&-abs(x)).bit_length()-1
for d in (1,2,4,8):
    A=(K**d-I)*K**3
    print(d,min(map(v,A)),min(map(v,A*x)),
          [v(((K**d-I)*K**j*x)[0]) for j in (3,4,5)])
f=lambda l:l**4-27*l**3-37*l*l+31*l-8
l=next(l for l in range(0,64,2) if f(l)%64==0)
qK=K**3+(l-27)*K**2+(l*l-27*l-37)*K+(l**3-27*l*l-37*l+31)*I
print(list(map(v,qK*x))) # [4,3,5,2]
# valuations above depend only on mod64
```
Checks run in exact BigInt arithmetic, with independent recurrence rather than relying on SymPy output here.

## Dictionary
- S215 all-characteristic multi-apex nilpotent factorial truncation: contrast the single lambda contracting slope3 with the three invertible unit coordinates. S223 two-J valuation law separates scalar divisibility from real-height coverage. S225 affine chamber rows 82/292/580 have different return clocks; same root vocabulary does not give equal precision budgets.
- The latest Parmenides odd-width cut Gram Smith classification measures integral memory hidden from rank; this graft provides a one-contracting-plus-three-unit model with exact observer loss. Riemann's seven-orbit local/global seam warns that invertibility at all odd primes cannot reconstruct a physical tournament from its scalar count. Heraclitus's infinite Fourier support is the contrasting infinite-dimensional setting where there is no exact finite linear orbit.
- Next: test products of different full-rank grafts. Individual local periods do not imply a common period or three-dimensional unit component for their noncommuting products.

No new Chan–Pak count coverage, no all-integer Collatz descent, no absolute-shtuka equivalence.
