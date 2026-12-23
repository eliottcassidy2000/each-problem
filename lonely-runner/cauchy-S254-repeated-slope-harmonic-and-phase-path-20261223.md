# S254: repeated-slope harmonic supplier and offset-path attachment for LRC(14)

Source: [S254 lonely-runner proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session254_four_frontiers_20261111/lonely_runner/PROOF.md). It proved an isolated-divisor single-harmonic supplier and explicitly asked how repeated contributors and their actual offset paths could be retained. Here are two new sufficient conditions: the first phase-uniformly handles a repeated minimum slope; the second even allows seven identical carrier slopes provided distinct physical offsets move far enough through a protected core interval. Neither is a general LRC(14) proof. Core attachment remains relative to the same lower-dimensional LRC theorem cited in S254, or elementary when a protected core interval is given.

## 1. A repeated primitive slope need not have a fixed isolated first harmonic

For m=7 shifted combs, let C(u)=sum_i [||a_i u+phi_i||<d]. Retain S254's exact occupancy inequality and Fourier identity:

    measure(S_d) >= (|c_k|-(14d-1))/2,
    c_k = sum_(i:a_i|k) sin(2 pi d k/a_i)/(pi k/a_i) exp(2 pi i (k/a_i) phi_i).

Suppose a slope a occurs r times, 1<=r<=6, and every OTHER slope b satisfies b/gcd(a,b)>r. Then none of the other slopes divides j a for 1<=j<=r. For these r test frequencies only the repeated group contributes. Write z_i=exp(2 pi i phi_i) for that group, S_j=sum_i z_i^j.

Elementary power-sum lemma: for r complex unit numbers, max_(1<=j<=r)|S_j|>=1. Proof: if all |S_j|<1, Newton's identities k e_k=sum_(j=1..k)(-1)^(j-1) e_(k-j) S_j, with e_0=1, inductively imply |e_k|<1 for all k>=1, contradicting |e_r|=prod |z_i|=1. This does not assert a fixed selected j; the appropriate harmonic can depend on all phases.

Set d=61/840=1/14+1/840. At j<=6, sin(2 pi d j)/(pi j)>0 and decreases with j (sinc decreasing on (0,pi)). Thus some tested frequency has amplitude at least sin(61 pi/70)/(6 pi) = sin(9 pi/70)/(6 pi). Using sin x>=x-x³/6, pi²<10,

    sin(9 pi/70)/(6 pi) > 3/140 - 10(9/70)^3/36.

Since 14d-1=1/60, the resulting safe measure is strictly greater than

    (3/140 - 10(9/70)^3/36 - 1/60)/2 > 1/500.

This is a uniform positive margin for ANY phases, even if the first harmonic cancels. For example six slopes 1 and one slope 7 satisfy the condition and have no isolated divisor slope of the original S254 type.

For a physical affine group v_i=h a_i+b_i, write time in any protected-core block of length 1/h as t=t0+u/h, |u|<=1/2. S254's exact drift estimate applies with margin 1/840. Thus h>=420 max |b_i| ensures a simultaneous 1/14-safe set of measure >1/(500h) in EVERY such block, with arbitrary phases. A six-speed core of maximum M supplies a safe interval of length1/(7M) by the cited lower-dimensional theorem, so h>=max(7M,420B) suffices. All thirteen physical speeds must be distinct and positive.

## 2. Actual phase-path repair: all seven carriers may coincide

There is a complementary attachment condition using a moving center rather than uniformity in arbitrary phases. Let a be the smallest of the seven slopes, occurring r>=2 times. In a physical affine group all those equal-slope offsets b_1,...,b_r are distinct. Put Delta=min |b_i-b_j|>0 for this group, and let I be a protected core interval of length L. Allow block centers t0 in the interval J of length ell=L-1/h, so each centered block lies inside I.

At frequency a only the minimum group contributes, since larger slopes cannot divide a. In the exact frozen packet phases v_i t0, their sum has common unit factor exp(2 pi i h a t0); its modulus is the modulus of

    S(t0)=sum_(i<=r) exp(2 pi i b_i t0).

For any named interval J with ell>0,

    (1/ell) integral_J |S(t)|² dt >= r - r(r-1)/(pi ell Delta).

Indeed the r diagonal terms are exactly r, every off-diagonal exponential integral normalized by ell has absolute value <=1/(pi ell |b_i-b_j|). If ell Delta>=r-1 then this average is >=r(1-1/pi)>1 (r>=2, pi>2). Hence at least one actual center t0 has |S(t0)|>1. This includes the all-seven-equal-carrier case, in which a frozen phase packet could be tiled with zero safe measure and no harmonic isolation.

Use original S254 radius d=2/25 at that center. Its first Fourier coefficient at a has modulus >sin(4pi/25)/pi, so the old safe measure floor >311/18750 holds at THIS physical center. With 3h>=175 B the within-block drift is <=3/350. Thus:

    L>1/h, (L-1/h) Delta>=r-1, 3h>=175 B

suffices for an actual simultaneous 1/14-safe set of length >311/(18750h) inside one centered block of I. Unlike the first theorem this does not promise that every block works. It directly resolves the requested phase-path mechanism under an explicit offset-spacing condition. No independence or phase-randomness hypothesis.

For six core speeds of maximum M, one may substitute L=1/(7M), with the same cited lower-dimensional input. Example entirely repeated slopes a_i=1, offsets (-900,-600,-300,0,300,600,900), h=52,500; core {1,...,6}. Here L=1/42, Delta=300, ell Delta>6, and B=900 meets the drift gate exactly. Physical speeds 51600,51900,52200,52500,52800,53100,53400 are distinct. A literal verified safe time for all thirteen is 236599/1806700 (exact rational check).

## 3. Controls and bridges

600 exact interval-union controls with rational phases of denominator17, slopes (1,1,1,1,1,1,7), (2,2,2,2,9,11,13), (3,3,3,8,11,13,17), (5,5,7,11,13,17,19), radius61/840; all exceed 1/500. A separate exact common-denominator endpoint union of 8,751 danger intervals for the completely repeated physical group verifies positive mass in [11/84,13/84] and the displayed rational witness. Proofs do not rely on these phase samples.

Three archive roots: S254 integer occupancy/Fourier supplier, THM-4112 antipodal component ancestry, THM-4448 protected shore attachment; the repeated-phase equispaced hostile is retained. Peer Shannon's [joint mixed-prime receiver](https://github.com/eliottcassidy2000/each-problem/commit/1f4816b73ca1049df66abf93297fff69f971f44a) and S94's higher shell observables motivate retaining the whole harmonic family rather than averaging away the first phase. Here Newton identities give a finite exact phase certificate, while actual offset motion supplies a second certificate via the Gram integral. Neither theorem shows that arbitrary thirteen speeds admit the required scale/core split.
