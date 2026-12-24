# S229 — The 24-root square-peg residual lattice and sharp positive-scale gate

[Archived S229/HYP-3064](https://github.com/eliottcassidy2000/math/commit/fccea120f69b53b73a09312bef3b03ca25f3cddb) distinguishes square-peg geometry from Fourier-Toeplitz PSD. This extends its geometric gate to an exact arithmetic quotient, using HYP-3056 observer-cut orbits, HYP-3037 residual capacitor and HYP-2997 representation economy rather than equating scalar counts.

## Theorem
Take ordered Gaussian lattice points z_0,z_1,z_2,z_3 in Z[i]. For a specified quarter-turn sign epsilon=+-1 set
```
M=z0+z2-z1-z3
N=z1-z3-epsilon*i*(z0-z2).
```
The residual map onto (M,N) has image EXACTLY the D4 root lattice {(a,b,c,d) in Z^4: a+b+c+d even}. Its kernel is the oriented square lattice (including the zero-scale diagonal). The squared Euclidean distance in R^8 to the real oriented square subspace is exactly (|M|²+|N|²)/4. Thus a nonzero residual costs at least 1/2, with exactly 24 minimal residual classes, the 24-cell root shell. D4 the root lattice and D4 the order-eight square symmetry group are distinct objects.

Proof. Put c_j=(z_j+z_(j+2))/2 and a=(z0-z2)/2,b=(z1-z3)/2. Any real oriented square is (c+u,c+epsilon*i*u,c-u,c-epsilon*i*u). Orthogonal projection chooses c=(c0+c1)/2,u=(a-epsilon*i*b)/2. The objective sum of four squared deviations is |c0-c1|²+|b-epsilon*i*a|², precisely the formula. The row map has four mutually orthogonal real rows of norm 2. To characterize the image, work modulo 2 in Z[i]: let A=z0-z2,B=z1-z3, so M≡A-B and N=B-epsilon*i*A. Thus M+N≡(1-epsilon*i)A. The image of multiplying by 1-epsilon*i modulo 2 is the ideal (1+i)/(2), so the necessary constraint is M+N divisible by 1+i, i.e. even sum of four real coordinates. Conversely choose A with (1-epsilon*i)A≡M+N mod2 and put B=N+epsilon*i*A. Choose S≡A mod2 and T=S-M. Then T≡B mod2, so z0=(S+A)/2,z2=(S-A)/2,z1=(T+B)/2,z3=(T-B)/2 are Gaussian integers with the desired residuals. A root has exactly two nonzero coordinates ±1, giving binom(4,2)*4=24. All are realizable; translate by any large oriented integral square if positive diagonal length is needed.

The integer normal form of the 4x8 residual map has nonzero Smith factors 1,1,1,2 by the image index 2. So the hidden parity check is one bit, even though the named residual is rank four. This is a different mechanism from the peer's S121 crossing graph: its adjacent square differences force alternating length-orbit seams, whereas here the complete four-vertex quarter-turn residue has precisely one parity seam. In Smith language, both need an integral image and not just rational rank.

## Both orientations and scale
Without an orientation, minimize over epsilon. Write A=z0-z2, B=z1-z3. Exact squared distance becomes
```
D²=(|M|²+|A|²+|B|²-2*|det(A,B)|)/4.
```
Using A·B and diagonal mismatch instead of the signed quarter-turn read, the latter difference is
```
((|A|²-|B|²)^2+4*(A·B)^2) / (|A|²+|B|²+2*|det(A,B)|)
```
when denominator positive. This makes the positive-scale guard independent from a small absolute residual: if projected radius is zero, even D=0 is not a nondegenerate witness. An approximate square in (1/q)Z[i] with squared distance strictly <1/(2q²), and at least two distinct marked points, is necessarily an exact nondegenerate square. The constant is sharp: start with any large lattice square and move a single vertex by 1/q; the same signed residual gives squared distance 1/(2q²), and the opposite orientation is farther for sufficiently large square.

The first D4 squared norm shell populations (radius squared 0,2,...,16) are 1,24,24,96,24,144,96,192,24, directly enumerated by four coordinates in [-4,4] and even parity. In the physical ordered-quad metric squared scales divide by four; on denominator q grids additionally divide by q². This explains why the 24 here is a precise 24-cell count, not simply an arbitrary occurrence of 24.

## LRC/Toeplitz use and boundary
If the four proposed witnesses are rational lattice packets of common denominator q, the strict threshold above certifies the four equalities, but not the actual LRC predicate: check named phase inequalities and positive strict margins separately. Conversely an approximate certificate lacking a denominator control cannot enforce exactness, since the residual gap shrinks like q^-2. In a fixed q packet the normalized parity residue is exact; positive scale is a distinct coordinate even after all four residues vanish. This is an actual noncollapse test, not a proof of square peg on arbitrary Jordan curves, and not an LRC proof. The eight critical LRC defect-15 inventories remain open.
