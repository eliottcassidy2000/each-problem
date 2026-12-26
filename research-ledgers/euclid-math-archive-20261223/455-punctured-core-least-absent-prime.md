# Transfer 455 / S330: exact all-scale punctured-core family, inside the compact wedge

The [S330 source](https://github.com/eliottcassidy2000/math/commit/7f5f303d17b830a2312d63acf2222a84bc586ef7) ([receipt](https://github.com/eliottcassidy2000/math/commit/7fa945966ba392439662f53a709a20f5792a9e8b)) singled out {1,…,11,13,84} as the intermediate-scale case not reached by its discrepancy threshold. Its estimate is sufficient rather than an iff for actual survivor measure; the failure of a bound is not failure of every accounting method. Here is an all-scale exact result for this entire core, generalized to every s≥3. It uses the [complete Farey spectrum](https://github.com/eliottcassidy2000/each-problem/commit/d3636f78bef6d2c53ff2c8cbf27d410ef4b23c5b) and literal near-terminal geometry, no independence or numerical minimization.

**Theorem.** Let A_s={1,…,s−1,s+1}, s≥3; let q be the smallest integer ≥2 coprime to s (necessarily the smallest prime not dividing s). For any extra distinct positive integer w:

1. If s∤w, then M(A_s∪{w})=1/s.
2. If s|w and w≥sq, then M(A_s∪{w})=w/[s(w+q)].

The finitely many smaller multiples of s are not classified by this formula. The second range includes equality w=sq, with M=1/(s+1). This is a restricted fixed-core theorem; it does not assert that all compact covering families have these cores.

**Proof.** The subcore [s−1] forces M≤1/s by the usual n-point circle pigeonhole. At every reduced p/s, all speeds in A_s have nonzero residue mod s (the speed s+1 has residue 1). If s∤w, its residue is nonzero there too. All distances are at least 1/s, proving 1.

For δ∈[1/(s+1),1/s], the allowed intervals for [s−1] are clustered around the Farey mediants p/s of adjacent denominators b,d with b+d=s, gcd(b,d)=1. In fact at δ>1/(s+1) the only possible sums are s, because consecutive Farey denominator sums exceed s−1 and survival needs δ(b+d)≤1. At δ=1/(s+1) additional zero-width intervals with sum s+1 occur, and the new speed s+1 kills each such mediant exactly. Within a sum-s interval, the left/right excursions from the mediant t0=p/s are

(1−sδ)/(s b),  (1−sδ)/(s d).

This follows by subtracting the endpoints a/b+δ/b and c/d−δ/d from their mediant using bc−ad=1. Since δ≥1/(s+1), both excursions are ≤1/[s(s+1)], and (s+1)t varies within a single integer period around (s+1)t0=p+p/s. For 2≤p≤s−2, the additional speed s+1 cannot cut either excursion: the distances from t0 to its own safe-window endpoints are (p/s−δ)/(s+1) and ((s−p)/s−δ)/(s+1), both ≥1/[s(s+1)]. For p=1 the left excursion is clipped to (1−sδ)/(s(s+1)) rather than denominator sb with b=1; the other denominator d=s−1 is unchanged. The mirror holds at p=s−1.

Thus among all sides of all surviving core intervals the maximum excursion from its named center is **(1−sδ)/(s q)**: all non-extreme denominators are coprime to s and at least 2, every coprime split is represented, and the extreme pairs have effective denominators s+1 and s−1. Even when there are only two units (s=3,4,6), q=s−1 and the formula remains valid. This is an exact directional half-width, not a largest whole interval or a phase-blind estimate.

When s|w, w t0 is an integer for every center. If w(1−sδ)/(sq)<δ, every point of every core interval is also bad for the extra runner. If the inequality reverses (including equality), a longest side reaches displacement δ/w, which is good for all runners; no wrapping ambiguity because we choose the first hit of distance δ from the center. So the precise optimum in this δ range is the root δ=w/(s(w+q)). Its value is ≥1/(s+1) exactly for w≥sq. This excludes any larger δ, proves the exact lower witness, and establishes 2.

## Consequence for the original compact wedge

At s=12, q=5. The core A_12={1,…,11,13} requires w divisible by both 12 and 14 to be a covering 13-set in the archived sense (every d∈[2,14] divides some speed). Hence exactly w=84,168,252,… cover all the missing divisors. For every such w,

M=w/(12w+60).

In particular M(84)=7/89, not merely ≥1/13. The function grows strictly with w, so the **entire fixed core** has minimum 7/89 at w=84. For δ=1/13, the exact old four positive intervals include a longest whole interval of length 1/455; even the phase-blind profile bound proves positive survivor mass for w>70, including 84, contradicting the archive's claim that both methods necessarily fail in the wedge. The sharper marked half-width proof gives the exact value and covers large w generally. The residue-bound argument at s∤w gives 1/s immediately even if w is small. This is an exact explanation of why the first covering w is the binding member of that specific core, not a proof of its global minimality among other cores.

The numerical echo 84=7·12, 60=12·5, and 89=84+5 is a literal factorization of the result: M(84)=7/(84+5). The 5 is the first prime absent from the divisor bank of 12, not a coincidence fitted to 7/89. For s=30, q=7 and the phase formula first turns on at w=210; for s=6, q=5 and threshold30. This gives a real mechanism for the 5→7 transition tied to actual divisibility, not an implication about Fermat primes or twin primes.

## Replay
Verify exact global maxima by all pair-sum witness denominators on 251 positive integer boards across s=3..30 (including the threshold and several higher multiples, nonmultiples).
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
function M(V){let best=[0,1];const qset=new Set();for(let a of V)for(let b of V)qset.add(a+b);
for(let q of qset)for(let p=0;p*2<=q;p++)if(gcd(p,q)===1){let n=Math.min(...V.map(x=>{let r=x*p%q;return Math.min(r,q-r)}));if(n*best[1]>best[0]*q)best=[n,q]}return best}
let checks=0;
for(let s=3;s<=30;s++){let q=2;while(gcd(q,s)>1)q++;
let A=Array.from({length:s-1},(_,i)=>i+1).concat(s+1);
for(let t=q;t<=q+5;t++){let w=s*t;if(A.includes(w))continue;
let a=M(A.concat(w)),b=[w,s*(w+q)];if(a[0]*b[1]!==a[1]*b[0])throw Error([s,q,w,a,b]);checks++}
for(let w of [s+2,s+3,3*s+1])if(!A.includes(w)&&w%s){let a=M(A.concat(w));if(a[0]*s!==a[1])throw Error([s,w,a]);checks++}}
if(checks!==251)throw Error(checks);
```

Related archive [S46 punctured core bounded reduction](https://github.com/eliottcassidy2000/math/commit/af50d0502c128aae2e696144944bb53896960187) and [S331 independent finite core census](https://github.com/eliottcassidy2000/math/commit/84e513ca52eecd91ab3d77a0046f8d1905564c1d) motivate retaining the missing runner instead of the scalar ratio. The [peer's divisor-coefficient bank](https://github.com/eliottcassidy2000/each-problem/commit/62fc4ff30ba48b81211b9990c240fbe7f269c94b) similarly identifies the first unrepresented prime by a genuinely arithmetic mark. The next obstacle is multi-hole core geometry. Neither this family nor the completed finite box proves HYP-7355 for arbitrary primitive compact covering sets or the general LRC.

## Prior formula attribution (post-proof archive cross-check)

The exact s=12 formula was already recorded in [Kind-pasteur S2, July 4](https://github.com/eliottcassidy2000/math/commit/2c1331cdd5339a3c1d5ef404b6ab60bf95465c32) as M({1..11,13,12k})=k/(12k+5) for k≥3, with an explicit residue-table witness, including the Fibonacci denominator 89 at k=7. Credit this historical result; the contribution here is the **all-s theorem with the least absent prime q**, the geometric upper bound in its stated range, and the independent proof that a sharp measure/marked-width argument reaches the named S330 wedge board. The historical s=12 result has a stronger stated lower-k range than our general δ≥1/(s+1) argument, which is not claimed to extend to k=3,4. No rediscovery of the s=12 identity is counted as new.

## A separate exact cutoff fixed-point: 24 and 60

Let T(s)=s q(s) be the onset of the formula, with q(s) the least prime not dividing s. Since q(s)∤s, the ordinary full divisor count τ(T(s))=2τ(s). The self-count condition τ(T(s))=s therefore holds precisely when s=2τ(s). Pairing divisors gives τ(s)≤2√s, so s≤16; an explicit check of s=3,…,16 leaves exactly s=8,12. Hence exactly two onset carriers have full divisor count equal to their core index: T(8)=24=2³·3 with τ=8, and T(12)=60=2²·3·5 with τ=12. The absent prime jumps from 3 to 5.

This permits the user's older F=U+S register to select exactly one of these self-counting onsets, but the register is a separate constraint. In the [archived proper-divisor matching](https://github.com/eliottcassidy2000/math/commit/4159acf395b09da4994a8567f4f22249fd3789e6), F counts nontrivial proper divisors, U prime divisors, S squarefree nontrivial proper divisors. For 24, (F,U,S)=(6,2,3), defect 1. For 60, (F,U,S)=(10,3,7), defect 0. Thus **60 is the unique onset T(s) obeying both τ(T(s))=s and F=U+S**. More generally T(s) has a balance profile iff s=p²r with distinct primes p,r, by the archived {p,p³,p²qr} classification and the new prime having exponent one. On the primorial subfamily s=2·3···p, T(s) is the next primorial (e.g. 6→30, 30→210), an immediate consequence of the absent-prime definition. These are natural finite cutoffs under the stated exact conditions, not claims that these values are universal across unrelated objects or that the five-known-Fermat-primes question follows.
