# Sharp quadratic count of the marked five-active trade addresses

Archive record 5900. [Source: Vitali five-active golden selector](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_vitali_five_active_golden_selector_20261208/README.md) proves the signed divisor inverse, only 49 matched tournament heights through 10^9, and an O_epsilon(C^(2/3+epsilon)) address upper bound. Retain the height cutoff in the divisor coordinate, rather than estimating all divisors of every d²−D independently.

**Theorem.** For each sign g=±1 the number of canonical chart readings (normalized shape Q,d, plus translation t) of the five-active trade e=(1,1,1,−1,−2), with all ten indices pairwise distinct and in [2,B], is Θ(B²). The number of shapes alone is Θ(B). In terms of path-height cap C the same address count is Θ(C^(2/3)), before applying the tournament guard. In particular the upper bound on distinct attainable heights is O(C^(2/3)) with no epsilon or logarithmic overhead. The lower bound is on chart readings, not distinct heights or actual matched tournament switches.

## 1. Height-constrained norm sum
Put D=1+4g=5 or −3. Use the source inverse U=Q−3, d≥0,
```
X=((Q−3−d)/2,(Q−3+d)/2,r,Q+1+r,0),
r=(d²−Q²−6Q−D)/(4Q).
```
Indeed the source numerator is d²−(Q+3)²+8−4g=d²−Q²−6Q−D. Equivalently d²=Q²+6Q+D+4Qr; Q divides d²−D, Q≠0. This last equality is the sign convention for every calculation that follows. (The intermediate alternative forms displayed above are not the inverse.)

If all indices fit [2,B], then |r|≤B−2, |Q+1|≤B−2, and d²≤O(B|Q|), for signed Q. In particular for |Q|=m, the number of admissible d is bounded by rho_D(m)(O(sqrt(B/m))+1), where rho_D(m)=#{roots of d²=D mod m}. 

For odd m the multiplicative root function has mean value
```
sum_{m≤Y, m odd} rho_D(m) = [L(1,chi_D)/zeta(2)]Y + O(sqrt(Y) log Y)
```
with chi_D the real quadratic character of fundamental discriminant D. Proof: at an odd unramified prime, all powers have 1+chi_D(p) roots; a ramified prime has one root at first power and none above. Thus the odd-prime series equals zeta_odd(s)L_odd(s,chi_D)/zeta_odd(2s). The elementary hyperbola split of sum_{ab≤Y,a,b odd}chi_D(b) is (Y/2)L_odd(1,chi_D)+O(sqrt Y), using bounded partial sums of the periodic character. Convolve with μ on odd squares, giving O(sqrt Y log Y); since chi_D(2)=−1 for both discriminants, L_odd=(3/2)L and zeta_odd(2)=(3/4)zeta(2), yielding the constant above. The constant is positive, by the usual nonvanishing/positivity of L(1,chi_D) (also by direct grouping of these two small periodic characters). Both D are 5 mod8, so no root mod8 and only finitely many 2-power factors occur. Hence the sum over ALL m≤Y is O(Y).

By dyadic blocks, sum_{m≤O(B)}rho_D(m)(sqrt(B/m)+1)=O(B) (the blocks of m≈B/2^j contribute O(B·2^(−j/2))). Multiply by O(B) translations. This removes the divisor-function epsilon loss.

## 2. A matching lower bound with ten distinct literal indices
Restrict to positive odd Q≤B/10 and choose for each root modulo Q the unique even d in [0,2Q). Then U even and the reconstructed r integral: the numerator d²−(Q+3)²+8−4g is divisible by4 and Q. All five normalized coordinates are O(Q), with total span of X and Y ≤5Q+O(1) (r lies between −Q/4−O(1) and3Q/4+O(1), and x1,x2 between −Q/2−O(1) and3Q/2+O(1)). Thus every distinct shape has Ω(B) translations. The mean-value theorem supplies Θ(B) initial Q,d addresses.

Exclude row collisions. A collision between the ten entries X,Y of different rows implies two normalized X coordinates differ by some fixed integer c of magnitude ≤4. (Same-row collision is impossible.) There are finitely many such row pair and c cases:
- x1,x2 collision forces d bounded, hence Q divides a fixed nonzero d²−D.
- x1 or x2 within c of zero forces d=±Q+O(1), so Q divides a fixed nonzero square minus D.
- r=c gives d²=(Q+3+2c)²+D−(3+2c)². Two integer squares of fixed nonzero difference occur finitely often, since D is not an integer square.
- Q+1+r=c gives d²=−3Q²+(2+4c)Q+D, impossible for large Q.
- r=x_i+c, i=1,2, gives (d∓Q)²=(2Q+c)²+D−c², again only finitely many Q.
- Q+1+r=x_i+c gives (d∓Q)²=(4c−4)Q+D, permitting only O(sqrt B) Q up to B (when coefficient zero there is no solution since D nonsquare). For each square, Q,d are fixed up to bounded multiplicity.
- r and Q+1+r differ by Q+1, not bounded for large Q.
Here x_i means the appropriate signed first coordinate; sign in the completed square corresponds to that coordinate. Hence only O(sqrt B) initial addresses are spoiled. The remaining Θ(B) have distinct rows and Ω(B) translations, proving the lower bound. 

For C-height, a valid pair automatically has B=O(C^(1/3)). Conversely, imposing B=floor(c C^(1/3)) for a sufficiently small fixed c guarantees all ten indices allowed and 2 sum F(z)+1≤C for both boards. So the sharp address exponent transfers. It does not control collisions between unrelated heights, nor intersection with the six-site tournament guard.

## Exact replay
Enumerate d from0 to B−2, signed divisors of nonzero d²−D, check source r formula, parity, and ten distinct entries; translation count max(0,B−1−(max−min)). Results (shapes, chart readings):
- B100, positive (30,990), negative (60,2088).
- B300, positive (138,17778), negative (234,30582).
- B1000, positive (600,276060), negative (912,430836).
- B3000, positive (2046,2907666), negative (2988,4317372).
These readings keep the two sorted equal-displacement rows and the remaining named rows, as in the original inverse. Quotienting by the three interchangeable +1 rows changes counts by a bounded factor only.

## Historical translations
[Fixed-center height fence](hadamard-archive-5899-fixed-center-height-fence.md) shows how holding an actual height sharpens constraints that are invisible under local residues. [Exact two-slot elliptic density](hadamard-archive-5894-two-slot-elliptic-trace-density.md) similarly retains multiplicity rather than support. [Signed Collatz CRT clock](../collatz/hadamard-archive-5865-exact-balanced-word-crt-clock.md) distinguishes a marked residue and its absolute lift. The source's Vitali four-window archive requires literal shared witnesses, not marginal density. Peer S5978's canonical address counting is likewise a program count rather than distinct value count. To advance toward universal selectors we need unbounded or differently shaped physical edits, not more scans of these same 5 active rows.
