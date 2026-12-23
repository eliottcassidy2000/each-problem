# S143 — sharp characteristic-two cyclic arc decoder

Status: proved for the labelled regular carousel family at every odd size. No general tournament classification, magic square of squares, or Fermat primality theorem.

Sources: [S143 cyclic operator and Hadamard repair](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S143.md), including its Frobenius-cube F5 follow-up. The latter says nine trace labels have an exceptional magic rearrangement, not a curve-level cycle. The former recovers the unit cyclic permutation matrix P from the five-vertex adjacency A=P+P² by Hadamard multiplication. The following is a sharp all-odd-size binary read analogue, distinct from the characteristic-zero integral order calculation.

## Theorem
For odd q=2m+1>=3, let P shift a cyclic q-set by one and let A=P+...+P^m (the regular carousel tournament). Compute A_r=A^(2^r) over F_2 for r=1,...,R. On the support of A, the R bits A_r(i,j) distinguish all m directed arc displacements iff 2^R>=m. In particular R=ceil(log2 m) is sharp, even if the desired output is just P, when using the initial consecutive squaring masks. Any (not necessarily consecutive) fixed bank of binary arc observations that distinguishes all m displacements needs at least that many bits.

Every P^s, s=1,...,m, is therefore an explicit Hadamard Boolean mask in A,A_1,...,A_R. The converse powers follow by transpose, and P^0=I.

### Proof
Since the matrices P^j commute, repeated squaring in F_2 gives
A_r=sum_(j=1)^m P^(2^r j mod q).
There are no coefficient collisions, since 2 is a unit mod q.

For an arc of displacement s between 1 and m, put x_r=2^(-r)s mod q with representative from 1,...,q-1; x_0=s. The r-th mask bit is 1 iff x_r<=m. In fact
2x_r=x_(r-1)+q b_r
where b_r is 0 when x_(r-1) is even and 1 when it is odd. When b_r=0, x_r<=m; when b_r=1, x_r>=m+1. Thus b_r=1-A_r(i,j). Iterating gives
```
2^R x_R=s+q M,    M=sum_(r=1)^R 2^(r-1)b_r.
```
So s=-qM mod 2^R. As q is odd this residue determines the mask word and vice versa. If 2^R>=m the interval 1,...,m has distinct residues. If 2^R<m then 1 and 1+2^R collide, even for recovery of P alone. The edge indicator of P^s is A Hadamard-multiplied by A_r for its 1-bits and by J-A_r for its 0-bits, with J all ones. This proves every assertion; R=0 covers m=1. The general bank lower bound is simple counting.

## Exact Fermat and nine-clock echo
For q=2^k+1, the order of 2 modulo q is 2k: q divides 2^k+1, not any 2^j-1 with 0<j<=k; for k<j<2k reduction gives -2^(j-k), never 1. This is an exact statement even if q composite. Because 2^k=-1 mod q, A_(r+k)=A_r^T. The complete Frobenius-squaring register repeats after 2k; only k-1 fresh masks are required on the original arc support.

At q=5 this is the one-bit recovery; q=9 has a six-step squaring clock and two fresh masks; q=17 has eight steps and three masks; q=257 and q=65537 need seven and fifteen masks. These are constructive connections to the historical 3->5 and Fermat-rung ideas, not a reason later Fermat numbers must be composite.

The exact period of this matrix clock is 2k in this family: if A_r=A_0 then multiplier 2^r carries the interval S={1,...,m} onto itself. The sum of the residues of S is m(m+1)/2 modulo q, a unit because both m and m+1 are units modulo 2m+1 and so is 2. Hence 2^r=1 mod q. This also proves the period equals ord_q(2) for every odd q.

## Connections and verification
This is a genuine reversible dictionary on labelled carousel arcs, not an isomorphism between elliptic curves and tournaments. The Frobenius in characteristic two acts on a commuting matrix algebra; the F5 example uses a two-dimensional arithmetic Frobenius endomorphism and a cube trace. The local carrier and characteristic differ. Three archive mechanisms: S119 binary pair-toggle carry, S130 named cycle sheet data, Rule 90's commuting characteristic-two squaring. The recent S142 aperture theorem (fixed erasure banks with distinct equal-cardinality sums) has a direct analogue here: one needs a residue-separating mask bank rather than just a scalar count.

20,100 displacement checks for odd q=3,5,...,401 used independent explicit modular doubling of each support mask, then decoded the complementary bits by -qM modulo 2^R; all passed. The arithmetic proof is unbounded.

## Full-period error budget (Fermat-shaped moduli)
For q=2^k+1, on the support of A the length-2k trace (A_0,...,A_(2k-1)) is exactly (w, complement(w)), where w runs through all length-k binary words starting with 1. This follows from the sharp k-1 fresh-mask decoder and A_(r+k)=A_r^T. For k>=2, its minimum Hamming distance is exactly 2. Repeating a full period t times gives distance 2t, and corrects every pattern of e errors and f erasures with 2e+f<2t. Conversely this is sharp in the worst case because words that differ in one free bit attain distance 2t. For k=1 there is only a single possible arc displacement, so no separation task. This corrects errors in observed register bits, not errors in the underlying adjacency before squaring (which can propagate).