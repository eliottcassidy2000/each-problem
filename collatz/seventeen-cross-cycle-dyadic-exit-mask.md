# Exact dyadic cross-cycle exit mask: from 17 to smaller 5 or 1 lifts

This is a forward-exit companion to the [global minimum-clock classification](./negative-cycle-five-seventeen-global-minimum-clock.md), commit 987311e33e0d30738d4639cf0ade86dee4156990, and to the separate ternary-collar studies. It constructs actual smaller coalescing sources after a forced exit from the seven-cycle rail, through equal-length *cross-cycle rational contacts*. It does not prove that every exit is covered or that Collatz converges.

## 1. Literal dyadic numerator contact

Let L>=1, q positive odd,

    x=2^{11L+1}q−17,  X=x+17.

The actual initial orbit repeats L times the seven-cycle word (1,1,1,2,1,1,4), ending after J=7L steps at Y=2·3^J q−17. The next exponent a is at least2, since 3Y+1=2(3^{J+1}q−25) and the parenthetical is even. Thus it necessarily leaves the repeated rail.

The negative reference phases −1,−5,−17 have first periodic exponent1 and next negative magnitudes c=1,7,25 respectively. A formal exit exponent a>1 creates a rational reference H/2^e with H=−c and e=a−1>=1. Every subsequent exponent b>=1 updates the odd signed numerator and denominator exponent by

    H -> 3H+2^e,      e -> e+b.

H may be positive or negative. No cancellation of a factor2 is possible, since H is odd and e>=1. Thus the total exit exponent sum is always E+1 at final denominator exponent E. Two tails beginning at different reference phases contact *exactly* when their final (H,E) agree.

Suppose the actual tail from phase17 has length t and ends at such a contact with a tail of length t' from phase5 or1. Give the alternative word J'=7L+t−t' periodic forward steps before its tail, ending at that phase; for phase5 its initial phase is5 if J' even and7 if J' odd, and phase1 is fixed. Require J'>=0. The full words have equal accelerated length J+t, and identical reference terminal H/2^E. Both tails have total exponent E+1. Therefore the valuation savings Δ in the alternative periodic prefix are

    Δ_5=11L−ceil(3J'/2)=floor((L−3(t−t'))/2),
    Δ_1=11L−J'=4L−(t−t').

If Δ>=1, there is a genuine smaller positive odd source at the same physical terminal. Indeed the actual terminal differs from H/2^E by (3^{J+t}/2^{K})X for the original total exponent K, hence has precisely the alternate word's required ternary residue. Its alternate source is an integer, odd and positive by legal inverse composition from this positive odd terminal. Writing p' for the alternate initial cycle magnitude (1,5 or7), the exact relation is

    x'+p'=2^{-Δ}X.

This is integral since Δ<=11L and X divisible by2^{11L+1}; moreover x'<x since X>=4096 and p'<=7. This is a physical smaller coalescing root, not just a matching phase. It need not be the separate marked root X−5 or X−1: in general its dyadic shift X' is smaller.

## 2. Explicit short contacts and forced-exit guard

Use e-lists to record the strictly increasing denominator exponents after each tail step. Examples at E=6:

- 17-tail (6,1), reference −43/64, meets 5-tail (3,1,3).
- 17-tail (7), reference −25/64, meets 5-tail (2,4,1).
- 17-tail (2,5), reference −73/64, meets 5-tail (3,2,1,1).
- Separately 5-tail (6,1), reference +11/64, meets 1-tail (2,1,1,3).

Each equality persists if the final exponent is increased equally on both sides; the terminal numerator stays fixed, because only the new denominator changes. The earliest contact between distinct initial c values has denominator exponent6: the finite recurrence in section3 finds none at E<=5. The 17-to-5 contacts at E6 are exactly the three displayed; no 17-to-1 contact occurs there.

For every L>=1, *any* first exit a>=7 from17 is covered: take alternative 5-tail (2,4,a−6), same −25/2^{a−1}. The original tail length1, alternate length3, so Δ_5>=1. If a=6, any following exponent b>=1 is covered by the −43 contact. The other first exits have the following sufficient next-exponent triggers; the listed 5 e-list realizes that numerator at the threshold denominator or below:

    a=2, b>=5: H=−73, e-list 2,4,5,6.
    a=3, b>=9: H=−71, e-list 1,2,4,6,10,11.
    a=4, b>=5: H=−67, e-list 2,3,6,7,8.
    a=5, b>=3: H=−59, e-list 1,4,6,7.
    a=6, b>=1: H=−43, e-list 2,3,4 (enlarge the final e to 5+b).

All these contacts have longer alternate tails, and J'>=0 even at L=1 (the longest alternate tail here has length6). They therefore give exact smaller physical coalescing starts. A minimum owner on this rail can only exit with a=2,b<=4; a=3,b<=8; a=4,b<=4; or a=5,b<=2, unless some other earlier contradiction applies.

With q Haar-uniform among odd 2-adic integers, the first exit a has probability 2^{1-a} (a>=2); following exponents have the ordinary dyadic geometric law on each exact valuation cylinder. The disjoint short triggers exclude normalized odd-q measure at least 121/1024. This is already a dyadic exit guard, not the 3-adic collar after the earlier corridor.

## 3. Exact growing dyadic contact bank

Fix final denominator cap R. For each E=1,...,R, enumerate all tails ending at E using the recurrence for (H,e). At a fixed E,H, keep the *maximum* alternate tail length t' for each source c=1,7; this is best for the exponent-saving comparison provided J'>=0. It is valid for all E<=R if 7L>=R. For a stable bank with no finite-L restriction one can later choose L sufficiently large.

At each E, the actual17 prefix candidates comprise the first exit a=E+1 and all one-exponent extensions from surviving earlier denominator levels. If a candidate H hits an alternate map, mark its entire future cylinder and do not extend it again. Different marked prefixes are disjoint as valuation words. The first-contact weight of a word of tail total E+1 is exactly 2^{-E} in normalized odd-q measure: any specified positive valuation word of sum E+1 defines one odd starting residue mod2^{E+2}; the map Y=2·3^J q−17 gives exactly one odd q residue mod2^{E+1} in that cylinder. Positivity of the forward trajectory ensures the usual exact valuation classes apply. This is also an exact fraction of odd q residues over every complete period, rather than only a limiting density.

The stable first-contact counts at E=1,...,23 are:

    0,0,0,0,0,3,5,10,20,38,72,132,259,496,939,1808,
    3340,6300,11886,22145,41936,78783,147611.

All these contacts give strict savings for L>=29, as checked by the exact tail-length thresholds (the maximum needed L is29, first arising at E20). In particular:
- E20: 503309 / 2^20;
- E21: 1048554 / 2^21 — exactly 22 residues short of half;
- E22: 2175891 / 2^22 (>half);
- E23: 4499393 / 2^23 (>53.6%).

These are certified smaller-source exit cylinders, not a conjectural extrapolation to all exits. For shallower physical corridors one must keep the actual L guard. At R20 (so 7L>=20 for the listed L), exact excluded numerators over 2^20 are L=3:471196, L=6:487326, L=9:498410, L=12:501247, L=15:502743, L=18:503255, L=30:503309. These are independent of the separate ternary masks.

## 4. Exact integer replay

The stable recurrence stores an extension carrier: after using each level, add its surviving extensions to future levels. Earlier carriers remain because a larger final exponent can extend the same earlier prefix. For alternate maps keep only the greatest t' at each numerator. For actual prefixes combine multiplicities by (H,t), never by H alone. The positive measure counts do not assume that different words reaching the same numerator are independent.

```js
const R=23;
let ext=[new Map(),new Map()], ev=new Map(), T=0, maxReq=0, counts=[];
for(let E=1;E<=R;E++){
  const alt=[1,7].map((c,j)=>{
    let m=new Map(ext[j]);if(!m.has(-c))m.set(-c,1);return m;
  });
  let cur=new Map(ev), key=-25*32+1;
  cur.set(key,(cur.get(key)??0)+1);
  let hit=0;
  for(let[k,mult]of cur){
    let t=((k%32)+32)%32, H=(k-t)/32;
    let req=Infinity;
    for(let j=0;j<2;j++)if(alt[j].has(H)){
      let t2=alt[j].get(H),d=t-t2;
      // Ensure J' >= 0 as well as an exponent saving >=1.
      let L=Math.max(1,Math.ceil(-d/7),
                         j===0?Math.ceil((d+1)/4):3*d+2);
      req=Math.min(req,L);
    }
    if(req<Infinity){hit+=mult;maxReq=Math.max(maxReq,req);continue}
    let kk=(3*H+2**E)*32+t+1;
    ev.set(kk,(ev.get(kk)??0)+mult);
  }
  for(let j=0;j<2;j++)for(let[H,t]of alt[j]){
    let hh=3*H+2**E,old=ext[j].get(hh);
    if(old===undefined||t+1>old)ext[j].set(hh,t+1);
  }
  T=2*T+hit;counts.push(hit);
  console.log(E,hit,T,maxReq);
}
if(counts.join()!=="0,0,0,0,0,3,5,10,20,38,72,132,259,496,939,1808,3340,6300,11886,22145,41936,78783,147611"||
   T!==4499393||maxReq!==29)throw Error("replay");
```

Here E<=23, t<=E, so key encoding by32 is injective. Integer magnitude is bounded very conservatively by (25+2^E)3^E; a sharper recurrence bound is 25·3^{E−1}+Σ_{j=1}^{E−1}3^{E−1−j}2^j <27·3^{E−1}, since denominator exponents are strictly increasing. Thus all keys and arithmetic through E23 are below2^53. (The sum estimate uses each chosen exponent at its largest possible position; equivalently bound each tail term by 2^{E−s+j} with s steps and sum the geometric progression. The resulting upper bound is still <27·3^{E−1}.) For finite-L replay, use the same recurrence with the contact condition req<=L, extending otherwise. At a given E<=20 and L>=3 the maximum alternate t' never violates J'>=0, so this comparison is exact for that bank.

## Scope

This is a positive cross-cycle *exit* mechanism after the prior exact minimum-clock corridor. It yields a smaller physical ancestor with a same-length exponent saving on the stated dyadic cylinders, and removes over half of all possible odd-q exit addresses for sufficiently long 17 rails with a finite growing bank. The remaining addresses, arbitrary positive trajectories not on the 17 rail, and interaction with subsequent forward/ternary corridors remain open. No global minimum-owner contradiction is claimed.
