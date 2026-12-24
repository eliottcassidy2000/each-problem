# S213 transfer: exact lag kernel of the physical comb-deletion register

**PROVED** for the canonical sole-exit deletion family from Session213, not unrestricted Chan–Pak. Finite controls below are separate.

## Input and previous work

Pinned archive: [S213 context-transform](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session213/context-transform/PROOF.md), [endpoint equality](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session213/cycle-arithmetic/EQUALITY.md), [S199 exact digital source net](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session199/digital-source-net/PROOF.md). The latter already gives bit reversal with a bounded zero-run correction and joint geometric discrepancy; that is inherited, not new.

For the tau=1 sole-exit comb with C=k, delete its sole-exit vertex to obtain H=D(k)=2k+g(k-1), where g(0)=1, g(2a+1)=g(a), g(2a)=g(a)+a+(a mod 2). Thus 2k+1<=D(k)<=3k. The earlier work gives a scalar limit-set and an exact equality classification; here the goal is the *joint* lag law along consecutive integer targets, not just the marginal histogram.

## 1. Exact adjacent physical jump

Put n=k-1, r=v_2(n+1) (the number of trailing ones of n), and a=floor(n/2^(r+1)). Then

    D(k+1)-D(k) =
      2-a-(a mod 2),                              if r=0,
      2+(2^(r+1)-3)a+2^r-(a mod 2),               if r>=1.

Indeed n=2^(r+1)a+2^r-1, so stripping the r ones gives g(n)=g(2a)=g(a)+a+(a mod2). For r>=1, n+1=2^r(2a+1); stripping its r zeros gives increments (2^r-1)(2a+1)+1 before reaching g(2a+1)=g(a). For r=0 the increment is simply g(a)-g(2a).

Every even k gives a positive jump; odd k>=7 gives a negative jump, while k=3,5 gives equality. Thus after the initial exceptions the actual integer target curve has strict alternating extrema. This is a directional comparison of distinct deletion inputs, not induced tournament growth.

## 2. Full finite and limiting lag covariance

Let X be Haar uniform on Z_2, with binary digits b_i(X), and define

    V(X)=sum_(i>=0) (1-b_i(X))/2^(i+1).

V is uniform on [0,1]. In the physical shell 2^(m-1)<= n<2^m=B, S199 gives g(n)=n V_m(n)+delta(n), 1<=delta<=1+floor(m/2), where V_m is the first m digits. Consequently,

    |D(n+1)/(n+1)-2-V_m(n)| <= (m+2)/B.

For a fixed integer lag d, take n uniform on the shell, excluding the at most |d| endpoints whose translate exits the shell. Every fixed block of low bits of n is exactly Haar uniform before the endpoint exclusion and both physical ratios converge jointly in law to (2+V(X),2+V(X+d)). Truncating both at L bits introduces at most 2^(-L) per coordinate. The physical error is <=(m+2)/B; the discarded mass is O(|d|/B). In particular choosing L=m-1 gives an explicit O((m+|d|+1)/B) error for bounded Lipschitz observables, since low m-1 digits of the whole shell are exactly uniform.

Let dist(d,PZ) be the shortest integral distance from d to a multiple of P. The exact covariance is

    K(d) = (1/4) sum_(i>=0) 4^(-i-1) [1-4 dist(d,2^(i+1) Z)/2^(i+1)].

**Proof:** distinct bit levels i<j have zero covariance, even at different translates: X->X+2^j fixes the lower bit and flips the higher bit, preserving Haar. At a single level i the cyclic square wave of period P=2^(i+1) changes sign on exactly 2 dist(d,PZ) of its P residues, giving the bracket. Absolute convergence permits termwise expectation. The same finite sum through m-1 is EXACT for the centered cyclic length-B reversal net, no asymptotics needed.

For d=2^s, only levels i>=s contribute to the loss, and all distances equal 2^s. Thus

    K(2^s)=1/12-1/(7*4^s),
    Corr(V(X),V(X+2^s))=1-12/(7*4^s).

The immediate correlation is -5/7, lag two is +4/7, lag four is +25/28. The zero-lag variance is 1/12. The register is nonmixing along dyadic lags; the full one-dimensional uniform limit does not imply independent nearby sources.

## 3. Exact signed jump law and all finite lags

For d=1 let R=v_2(X+1), excluding the null point X=-1. The trailing R ones become zeros and bit R becomes one. Hence

    V(X+1)-V(X)=1-3/2^(R+1),  P(R=r)=2^(-r-1), r>=0.

Half of the mass is at -1/2; the positive atoms begin +1/4,+5/8,+13/16. Mean zero, variance 1/6-2K(1)=2/7. This agrees with the exact physical jump after division by k (the 2k baseline only contributes 2/k).

For d>=1 arbitrary, choose b with d<2^b. Write X=u+2^bY, u uniform 0..2^b-1 independent of Haar Y. Set u'=(u+d) mod 2^b and c=floor((u+d)/2^b). Then

    V(X+d)-V(X)=V_b(u')-V_b(u) + 2^(-b)c J,

where J has exactly the increment distribution above, independent of u; c=0 is literal no carry. This yields a finite mixture of point masses and geometrically weighted translates. Negative d follows by stationarity and sign reversal. A fixed low-b-bit word, not just the marginal height, selects the relevant atom or carry tail. This is an exact all-lag register for the physical family in its limiting sense, not a claimed exact independent source. The finite integer formula in Section 1 is exact without a limit.

## 4. Connections and next target

- S199's zero-run carry correction is the physical positive tariff, not just bit reversal.
- [Signed one-apex 2-adic responses](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/PROBLEM-LEDGER.md) distinguish residue rays from exact value coverage; the lag kernel shows why a consecutive input block is not a set of independent scalar trials.
- [S213 endpoint equality](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session213/cycle-arithmetic/EQUALITY.md) fixes the lower endpoint powers of two; extreme trailing-one runs in this register expose the same binary endpoints without proving any other target attainable.
- Peer Euclid's [signed support periodic register](https://github.com/eliottcassidy2000/each-problem/commit/0389a28a1235c10900a7e096065551ed39c9e844) separates residue-controlled signs from magnitude. Here a finite residue controls the chief term and a carry into the older digits controls the geometric tail. This is an analogous register, not an identification of the two models.

Future work: exploit the negative nearest-lag dependence and the exact longer-lag kernel in a second moment for two-source target windows. Exact integer coverage still requires residue and carry correction control; this theorem does not establish the Chan–Pak conjecture.

## Finite controls

25141 exact checks (m=1..13): for n in the upper half, the inherited zero-run bound; all adjacent integer jump formulas throughout [0,2^m-2]; all lag covariances d=0..min(64,2^m-1) in the cyclic finite net. For the last control, with R_n=rev_m(n), compare the integer sum of (B-1-2R_n)(B-1-2R_(n+d mod B)) against sum_i B*(B/P)^2*(P-4dist(d,PZ))/P, P=2^(i+1). All match. The proof is independent of the controls.
