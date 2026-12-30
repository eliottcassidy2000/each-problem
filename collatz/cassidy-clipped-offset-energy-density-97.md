# Clipping the carry before summing the weight layers: a smaller Collatz density cutoff

**Paper deduction, not a new Lean run.** I use the published seventh-order character bound, transfer inequality and density limit in [attack-on-stokes at 91716ef0](https://github.com/randogelist/attack-on-stokes/tree/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne). I have not independently rebuilt the source. This improves the specific [central-window calculation, §5](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/PrimeTransferNotes/Prime-transfer-frontier.md#5-separate-window-widths-for-the-two-groups-of-bits), **not** every proposed lower bound by other methods. No pairing, prime-sampling or convergence assumption is added.

Write $\delta_1$ for the ordinary natural density of reaching one and $\mu=\log(4/3)/2$. Set

$$D=3\cdot2^{316},\quad T=100D,\quad R=50D,\quad p=2\cdot3^{R-1}.$$

Then, on the cited inputs,

$$\delta_1\ \ge\ \frac p{16\mu(2^p-1)} > 10^{-10^{10^{97}}}.$$

The cutoff is $1/65536$ of the §5 paper cutoff $3\cdot2^{332}$; the innermost decimal exponent there is 102. Even 97 leaves a vanishingly small floor. It does not beat a bound on a single-exponential scale such as $2^{-54385}$ if separately established. The improvement here is in the aggregate Fourier error and the rank needed by the existing proof, not a percentage estimate of actual convergence.

## 1. A carry with short memory outside a small exceptional set

Use the [source's forward bit order and histogram](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/CollatzUniformPrefixBound/Spine/Words.lean). All probabilities in this section are over uniform finite words, not an assumption of randomness on one orbit. For a binary word v of length b let $Y(v)=\mathrm{offset}(v)/2^b$. Appending a fair bit e sends Y to $(3^eY+e)/2$. Thus

$$\mathbb E Y_b=b/4,\qquad \mathbb E\sqrt{Y_b}\le 16.$$

Indeed the square-root recurrence has multiplier $\rho=(1+\sqrt3)/(2\sqrt2)<31/32$ and additive term $1/(2\sqrt2)<1/2$.

For total word length $n\ge D$ put $a=\lfloor n/5\rfloor$, $b=n-a$, $L=\log_2 n$, $r=2000\lceil L/10\rceil<b$. Write $v=uv'$ with last r bits $v'$. Retain a b-word if

$$ Y(v)-Y(v')=3^{\mathrm{wt}(v')}2^{-r}Y(u)\le1.$$

The rejected fraction is at most $16\rho^r\le16n^{-9}$ by the square-root moment and independence of the two pieces. On retained words $Y(v)\le1+Y(v')$, so their **total** offset divided by $4^b$ is at most $1+r/4$. This is the saving: one logarithmic bill across all weights, rather than a separate full offset bound on each central weight. Rejection here is an error estimate only; the final histogram includes every word.

## 2. Pay once across all long-block weights

Use [Cassidy's 80-sector calibration](https://github.com/eliottcassidy2000/proven-conjectures/commit/47100b810790a2442de2bf6fd27171fedabe68c9), $C=1-u$ for $u=\cos(\pi u/40)$. Only $3/1000<C<1/320$ is needed. Indeed $u>0.99$ by the quadratic bound for cosine; the fourth-order bound in the opposite direction suffices at $0.99\pi/40$. For lengths $s=a,b$ keep the central weights within $\sqrt{1000CsL}$ of $s/2$; denote these sets by I,J. The product 2000 C appears because each fair binomial two-sided error is at most $2\exp(-2000CL)\le 2n^{-8}$ by the cosh exponential moment bound. Neither number is forced: the historical [80 by 25](https://github.com/eliottcassidy2000/math/commit/499ef11ed936479fed04145a62678d6ef8b6a67c) motivates a convenient scale, not a dynamical identity.

The discarded b-words and outer weight pairs together cost at most $4(16n^{-9}+4n^{-8})$ in normalized histogram error by the absolute row sum of the difference operator. For central pairs
$$
 |I|\le1.6\sqrt{nL},\quad |J|\le3.2\sqrt{nL},\quad i+1\ge n/10.1,\qquad Q=3^{i+j+1}\le2^b .
$$
Indeed $a\le n/5,\ b\le0.801n$, each interval count is at most twice the radius plus one, and $\sqrt{L/n}<10^{-6}$. In particular $i+j+1<0.503n$, and $3^{503}<2^{800}$.

For fixed $i\in I,j\in J$, put $h=i+j$. The [layer convolution](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/CollatzUniformPrefixBound/Spine/Layers.lean) still holds for retained words: the restriction is on the long block alone. Let $p_{ij}$ count the retained b-words of weight j by $2^a\mathrm{offset}$ modulo Q. If $N_j$ and $U_j$ are their count and total offset, then

$$
 Q\sum_v p_{ij}(v)^2\le QN_j+2U_j
 \le 4^b B_j,\qquad B_j=N_j/2^b+2U_j/4^b.
$$

In each fiber the offsets are distinct and congruent modulo Q, so m entries have sum at least $Qm(m-1)/2$. Distinctness holds at fixed weight by the parity of the offset and recursion on the first bit, as in [CentralEnergy](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/CollatzDeltaOne/Positive/Windows/CentralEnergy.lean). Crucially $B_j$ is independent of i, even though the modulus varies. Hence $\sum_j B_j\le3+r/2\le104L$.

For the unrestricted a-block the [stage7 theorem](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/CollatzDeltaOne/Positive/Windows/Staged.lean#L320-L325) bounds each primitive Fourier coefficient by $2^a 2^{1228}/(i+1)^7$. By [fourier_energy](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/CollatzUniformPrefixBound/Spine/Fourier.lean), the normalized defect per pair is at most $3\sqrt{B_j}\,2^{1228}(10.1/n)^7$. Sum over i and use Cauchy on j. With $K=3(10.1)^7(1.6)\sqrt{3.2\cdot104}$ this gives

$$
 2^{-n}\mathrm{err}(n)
 \le64n^{-9}+16n^{-8}
   +K2^{1228}L^{5/4}n^{-25/4}.
$$

Thus $n^6\mathrm{err}(n)\le (A+1)2^n$ with $A=7\cdot 2^{1186}$: $L^5/n$ decreases here, $\log_2 D<318$, and the fourth-power comparison is below.

## 3. Transfer to actual density

The [linear rate lemma](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/CollatzDeltaOne/Positive/Windows/Rate.lean) with s=3 and local cutoff $d=\lfloor t/100\rfloor\ge D$ gives
$$
 V_t(y)\le V_{t+1}(y)+W/[d^3(t+1)^2],\qquad
 W=(3^{40}+1)50\cdot101^3(A+1+2^{60}).
$$
Here $(n+1)^6(99/100)^n\le600^6<2^{60}$ by exponential comparison and maximization. Each block of 100 dates costs at most $W/(100d^5)$. Total loss from T is at most $W(1/4+1/D)/(100D^4)<0.45$.

For clarity the last transfer is the averaging method of the source's §5. At T retain words of weight at most R with every suffix of length v and weight w satisfying $5w\le3v+200$. At least half meet the first test by complementation. The martingale $(3/2)^w/(5/4)^v$ started from the right exceeds $(3/2)^{40}$ at a first suffix violation, so the kept fraction is above 0.499. Let $M(y)$ count the kept legal words with weights $3^{\mathrm{wt}}/2^T$. Each weight-j word fixes one class modulo $3^j$, so the mean over residues modulo $3^R$ is the kept fraction. At multiples of three only the zero word can be legal. Hence the mean over units exceeds $1.5(0.499)-2^{-11}$. By [Median.kept_lower and the fixed-target argument](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/CollatzDeltaOne/Positive/TowardOne/Median.lean), $V_t(y)\ge M(y)-0.45$ for $t\ge T$, and
$$
 4\mu\delta_1\,2^j\ge M(4\cdot2^j)-0.45.
$$
Indeed prefixing j even inverse steps transfers that eventual lower bound to the inverse weight at 4, divided by $2^j$; the source's lower-of-frequent and inverse mass limit give the inequality. Powers of two traverse all p units since $v_3(4^{3^i}-1)=i+1$ by cubing. The mean right side exceeds 1/4. Summation proves the floor. Since $3^{25}<10^{12}$ and $12R+250<25\cdot10^{97}$, $p<10^{10^{97}-9}$, more than sufficient for the decimal display.

This also carries over §5's paired obstruction: if a start through N fails, then $1-\delta_1\ge p/[20N\log(2)(2^p-1)]$. As there, a least failure x is 3 mod 4, so its odd unit successor u fails. Use z=u when nonperiodic, otherwise z=3u+1 (the other predecessor of the successor of u). Then z is a nonperiodic failing unit ≤5N. For $y=2^jz$ all depth-t preimages fail and are disjoint across t. Their reciprocal sum is at least $(M(y)-0.45)/y$ by the same word weights, and their sizes are ≤$2^t y$. Summing through depth H and using partial summation for the failure density gives $(1-\delta_1)y\log2\ge M(y)-0.45$. Sum over j as before. This does not show that any such failure exists.

## Rational replay

The inequalities involving π use $3.14<\pi<22/7$. The 2000 and C calibration can be changed throughout their permitted ranges. No sparse tail, integer or summation inequality in this replay is a substitute for the cited analytic inputs.

```python
from fractions import Fraction as F
D=3*2**316
R=50*D
# Rational trigonometric enclosure (3.14 < pi < 22/7).
x=F(314,100)*F(99,100)/40
assert F(3,1000)<x*x/2-x**4/24
assert (F(22,7)/40)**2/2<F(1,320)
# E sqrt(U) ≤ 31/32, where U is 1/2 or 3/2.
assert (F(31,32)**2-F(1,2))**2 > F(3,16)
assert F(31,32)**200 < F(1,2**9)
assert 3**503<2**800
assert (F(3,2)**3 > F(5,4)**5 and F(2,3)**40 < F(1,1000))
assert 600**6<2**60
assert F(801,1000)*1000/320 < (F(319,100)/2)**2
assert F(1,5)*1000/320 < (F(159,100)/2)**2
# A is the coefficient cap, before adding error from discarded words.
A=7*2**1186
K4=(3*F(101,10)**7*F(8,5))**4*(F(16,5)*104)**2
assert K4*2**(1228*4)*318**5 < D*A**4
W=(3**40+1)*50*101**3*(A+1+2**60)
loss=F(W,100*D**4)*(F(1,4)+F(1,D))
print('loss',float(loss))
assert loss<F(45,100)
assert F(3,2)*F(499,1000)-F(1,2048)-loss>F(1,4)
assert 3**25 < 10**12
assert 12*R+250 < 25*10**97
print('all rational checks pass')
```
