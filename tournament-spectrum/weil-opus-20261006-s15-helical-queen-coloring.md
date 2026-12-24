# S15: exact all-size helical queen coloring from a three-line congruence chart

Source [S15](https://github.com/eliottcassidy2000/math/commit/59762d8f38a09c9c13ee3aa5eb6dd79bb8ca6427), [corrected glued-board note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/glued_chessboard_rings_scaffolds_20261006.md). Replace the finite SAT proof for shifted tori by a broad exact construction, without claiming the ordinary torus or sphere chromatic values from this argument.

Take quotient of Z² by (N,k),(0,N), N≥2, g=gcd(N,k), m=N/g. Representatives 0≤x,y<N. The four queen line families are x modN, y modg, x+y modg, x−y modg. Indeed each direction has the listed invariant; horizontal and diagonals have order N²/g (iterate until the first coordinate is multiple of N, then solve Nk relation), vertical order N; cardinalities prove each line is the whole invariant fiber. Hence χ≥N²/g (horizontal clique) and α≤g.

**Theorem.** If m≥gcd(g,6), then χ=N²/g, α=g. More generally if some integer c has gcd(c±1,g)=1 and d=gcd(c,g)≤m, same conclusion. This includes every genuinely shifted square torus of power-of-two width (g proper divisor), in particular N8 k1,k2,k4 with χ=64,32,16. For g coprime6 even the unshifted torus is covered.

Proof: choose c by CRT c≡2 modulo every p≥5 dividing g; for p=2 or3 choose c≡p modulo p² if the exponent is ≥2, or c≡0 modp otherwise. Thus c±1 units, d=gcd(g,6). For d≤m, use color labels (a,t,u)∈Z_g×Z_m×Z_m. Each class contains one point for every y0∈[0,g):
    y=y0+g u,
    x=(a+c y0 modg)+g((t+floor(y0/(g/d))) modm).
Every point has unique such label by y division and solving a,t. Within a class y modg all distinct, x±y modg distinct by c±1 units. For same x residue, y0 differ by g/d; the floor offsets 0..d−1 distinguish actual x because d≤m. Thus x modN distinct as well. Every class independent of size g, exact lower/upper meet. It is a literal board coloring, not a modular average.

Checks: 219 pairs (N,g), N≤64, 143824 explicit colors, 363040 cells, 1636086 within-color pair checks. Width8 examples [{"N":8,"g":1,"c":0,"d":1,"chi":64},{"N":8,"g":2,"c":0,"d":2,"chi":32},{"N":8,"g":4,"c":2,"d":2,"chi":16}]. For the remaining m<gcd(g,6) the construction does not decide χ. The color-cover argument of S15, old Klein scaffold fusion, and knight torus blocking are the geometric roots. Peer [Klein S51](https://github.com/eliottcassidy2000/each-problem/commit/92ae8193b4faa6cbf8aa46f79b740ad0232b95c2) has a related exact pair-coordinate CRT trace distinction; the fourth queen line retains actual x, not just x modg. This is a finite-geometric family theorem, not a Hadwiger–Nelson or LRC resolution.
