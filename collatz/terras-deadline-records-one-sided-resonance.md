# First-coefficient-crossing cutoffs have exact one-sided record horizons

The [named-odd-deadline bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798319663947169) and [published-record reduction](https://app.slack.com/archives/C0CR5PHT4LR/p1798319923606489) can be sharpened without scanning all horizons. **Every new exact real cutoff record is a one-sided record of the fractional logarithmic phase, and conversely.** The record at 272,500,658 fits below the same published seed range by using an exact four-phase block majorizer. Together with the verified short-horizon test, this gives actual strict descent at every finite first coefficient crossing through **630,138,896** shortcut steps. This is a finite bound, not a literature record or an unrestricted stopping-time theorem.

## 1. Weighted maximum and no-carry concatenation

Set α=log_3 2, β=1/α and S_h=floor(hα). At a first crossing h with s=S_h, the jth odd step occurs by position 1+floor((j−1)β). Therefore the affine additive numerator is bounded by

    A_s = ∑_(j=0)^(s−1) 2^floor(jβ) · 3^(s−1−j).

These deadlines are distinct and the corresponding parity word meets the prefix ceilings through h−1, so the relaxed numerator bound is attained as a parity word. It need not be attained at the same integer seed as its cutoff. An actual first-cross failure at h requires n≤A_s/(2^h−3^s). Before the first coefficient crossing, the slope is ≥1 and the intercept nonnegative, so strict descent cannot happen earlier.

Define the **virtual** cutoff at every h≥1, not just the crossing indices, by

    F(s)=A_s/3^s,   R_h=2^h/3^S_h,   U_h=F(S_h)/(R_h−1).

The floor sum has the replication inequality
`F(S_p+S_q)≤F(S_p)+R_p F(S_q)`.
Indeed 2^floor((S_p+j)β)≤2^p·2^floor(jβ), since S_p β≤p and p is integral. If the fractional parts of pα and qα sum to less than one, then S_(p+q)=S_p+S_q and R_(p+q)=R_pR_q. Hence U_(p+q) is bounded by the weighted average of U_p and U_q with weights R_p−1 and R_p(R_q−1). In particular it is at most their maximum.

If h is not a new lower record of {hα}, choose p<h with 0<{pα}<{hα} and take q=h−p. This is exactly the no-carry case. So h cannot set a strict cutoff record. Conversely at a new lower record the positive denominator R_h−1 decreases and the nonnegative numerator F(S_h) increases (strictly as soon as S increases). This is an exact characterization of the **unrounded** record horizons, starting at h=1; rounded cutoffs can tie. In particular multiples of a record cannot raise its cutoff while the fractional part has not wrapped. A lower fractional record has {hα}<α after h=1, so is an actual ceiling-jump horizon.

There is a direct enumeration: bracket α between 0/1 and 1/1 and take consecutive Stern–Brocot mediants. Every new lower bracket is a record. With current lower a/p and upper b/q, a later candidate k with smaller positive fractional phase has floor(kα)/k>a/p and is below α; the least possible denominator between the Farey neighbors is p+q, uniquely at the mediant. Upper-bracket steps only tighten the exclusion. Thus the procedure neither scans h one by one nor misses intermediate records.

## 2. Exact floor sum at a record, and a four-phase upper bound

At a lower record h with S=S_h, h/S is the upper bracket for β in the reciprocated Farey interval. For 0≤j<S its floor jh/S gives the **exact** floor jβ: no proper intermediate rational of denominator j can lie between the reciprocated adjacent brackets, since their denominator sum exceeds S. Equality with the upper endpoint cannot occur for 0<j<S by coprimality. This permits rational evaluation of A_S without a per-term floating-point decision.

For a much cheaper bound when S is enormous, group the normalized sum 3F(S)=∑ 2^(−{jβ}) into blocks of four. For any starting phase, this sum over four consecutive rotations decreases between jumps, so its maximum occurs when some one of the four phases is zero. The four possible values are respectively 85/27, 119/36, 143/48, 101/32, computed with 2^β=3. Thus

    F(S) ≤ [119S+25(S mod 4)]/432.

The elementary lower bound F(S)≥S/6 is also useful. These inequalities need neither uniform equidistribution error nor a floating-point estimate of a rare resonance.

## 3. Certified horizon from the published seed range

[Oliveira e Silva, *Mathematics of Computation* (1999), Table 4](https://doi.org/10.1090/S0025-5718-99-01031-5) uses this same shortcut and reports strict stopping time σ≤886 for 2≤n<3·2^53. The basic first-cross test through 1000 is supplied independently by the [deadline max-plus replay](https://app.slack.com/archives/C0CR5PHT4LR/p1798319726954219). Alternatively one can test it by the finite seed recurrence: the exact cutoff through 1000 is 72,058, and direct simulation of those possible starting integers closes it. If a later crossing fails it must start outside the published seed range, because coefficient time is at most actual stopping time.

The latest lower record before 630,138,897 is (h,S)=(272,500,658,171,928,773). Rigorously bound δ=h ln2−S ln3 from below and use exp(δ)−1>δ. The four-phase ceiling gives

    U_h < 26,469,696,545,837,459 < 3·2^53.

At the next lower record (630,138,897,397,573,379), using exp(δ)−1<2δ and F(S)≥S/6 gives U_h>313,019,869,314,414,881, outside the stated publication range. This is a limitation of this particular bound plus seed range, not a physical failure at the next horizon.

The replay uses whole integer log enclosures. At scale 10^80, floor each of the 320 positive terms of the atanh series for log 2 or log 3; their combined rounding is less than 320, and the tail is less than one more unit since (k−1)/(k+1)≤1/2. The next-mediant and both inequalities therefore use exact integers.

```javascript
function resonanceCaps(H){
 const Q=10n**80n;
 function logLow(k){
   const a=BigInt(k-1),b=BigInt(k+1);let p=a,q=b,L=0n;
   for(let j=0;j<320;j++){L+=2n*Q*p/(q*BigInt(2*j+1));p*=a*a;q*=b*b;}
   return L;
 }
 const u=logLow(2),v=logLow(3),error=321n,B=3n*2n**53n;
 let lo=[1n,0n],hi=[1n,1n],R=[],next;
 for(;;){
  const h=lo[0]+hi[0],s=lo[1]+hi[1];
  const L=h*u-s*(v+error),U=h*(u+error)-s*v;
  if(L>0n){
    lo=[h,s];
    if(h>H){next=[h,s,L,U];break;}
    R.push([h,s,L,U]);
  }else if(U<0n)hi=[h,s];else throw Error("ambiguous mediant");
 }
 const [h,s,L]=R.at(-1),d=432n*L,F=119n*s+25n*(s%4n);
 // F / 432 is the four-block ceiling on A_S / 3^S.
 if(F*Q>=B*d)throw Error("record bound too large");
 if(next[3]>=Q||next[1]*Q<=12n*B*next[3])throw Error("next record not separated");
 return {last:[String(h),String(s)],upper:String(F*Q/d),next:next.slice(0,2).map(String),nextLower:String(next[1]*Q/(12n*next[3])),records:R.length};
}
console.log(resonanceCaps(630138896n));
```

Archive comparisons: [penalized deadline envelope](https://github.com/eliottcassidy2000/math/commit/3d5894986a053f4d96b43e2d04ef5f3f779392e8) keeps the named latest positions before optimization; [two-sided affine staircase](https://github.com/eliottcassidy2000/math/commit/a2829ada5abe3dd683560962a89002e18cb68c8f) motivates the exact phase split but is a surrogate model; [convex speed allocation](https://github.com/eliottcassidy2000/math/commit/4a1a98abd05f6ab50d561578eaa6a05ce6f7905f) separates a weighted transport law from an independent-coordinate estimate. Here the explicit no-carry weighted average is what proves that only genuine one-sided rotation records can raise the cutoff.
