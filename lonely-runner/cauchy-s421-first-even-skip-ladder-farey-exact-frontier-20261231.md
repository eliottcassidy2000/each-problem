# S421: exact first-even odd-core ladder frontier

**PROVED for every odd core b≥3 and the specified designed ladder**, not unrestricted Lonely Runner. This transfers the [S421 two-mode reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-two-mode-adic-recursion-s421.md) and [actual source computation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_adic_column_modes_s421.py), source codex:2026-05-31:S421. The table's first-even child gaps and debts have an exact all-height formula along the odd +2 column.

Write n=2b, r=b−1 (even), and let ℓ be the smallest prime not dividing r. Consider the n−1 speeds

    {1} ∪ {bq: 1≤q≤n−1, q≠r}.

At threshold 1/n, denote by G the largest real good-interval length multiplied by n, and by D the distinct good boundary endpoint count (isolated points count once). Then

    D=(b−1)(4φ(b−1)+φ(b)),
    G=(r+4−ℓ)/(2b r(r+ℓ)).

For b=3,5,7,9 this gives (D,G)=(12,1/20),(48,1/56),(84,5/924),(176,1/176), exactly reproducing the archived S421 table. No sample extrapolation is involved.

## Farey proof of the full component deck

First discard speed1 and divide the other speeds by b. The strict forbidden set for speed q consists of open intervals centered at all reduced fractions of denominator dividing q, radius 1/(nq). At each reduced center a/d of Farey order n−1, the union over q gives the maximal radius 1/(nd), except at d=r; there radius 1/(2nr) is present since 2r=n−2, and the removed q=r is the only smaller possible speed. Therefore *all* Farey centers remain; exactly the r-denominator intervals shrink.

The left and right boundaries of these intervals are both increasing with their centers. Indeed any distinct fractions of denominators d,e<n have separation ≥1/(de)>1/(n min(d,e)), which is larger than the absolute difference of even the full radii. Thus no non-adjacent interval can erase a gap between consecutive centers. For consecutive reduced fractions a/d,c/e their difference is 1/(de) and d+e≥n. If neither denominator is r, the good gap width is (n−d−e)/(nde), hence zero or absent. The zero-width gaps are exactly the original φ(n) unit witnesses, via the initial-segment argument. If one denominator is r, the new width is

    (2n−2r−e)/(2nre) >0,

since e≤n−1 and 2(n−r)=n+2. There are 2φ(r) such gaps (two neighbors of each r-denominator center); none overlaps an original unit singleton, because r+e=n would force e=r+2, and gcd(r,r+2)=2. Thus the normalized core has φ(n) isolated points and 2φ(r) positive intervals.

Each Farey neighbor denominator of a/r is the unique e in [n−r,n−1]=[r+2,2r+1] satisfying ae≡±1 mod r. As a varies through units there is one occurrence of each e coprime to r on each side. The smallest such denominator is e=r+ℓ, because the least integer ≥2 coprime to r is prime (and ≤r+1). The new width decreases strictly in e, giving the maximal width

    (r+4−ℓ)/(2n r(r+ℓ)).

This is a literal gap certificate, not a total-density heuristic. For completeness the sum of the positive widths in the undilated core is

    [2(n−r) Σ_{r+2≤e≤2r+1, gcd(e,r)=1} 1/e − φ(r)]/(nr).

## Reattach the speed 1

Every core component lifts to b copies by t=(x+j)/b. The extra speed1 keeps exactly [1/n,1−1/n]=[1/(2b),1−1/(2b)]. Only the extreme lifts j=0 and j=b−1 are affected, removing respectively the half x<1/2 and x>1/2. Since the core excludes 1/2 (speed2 remains) every component lies wholly on one side and loses *exactly one* of its b copies. Thus the actual good set has (b−1)φ(n) isolated points and 2(b−1)φ(r) positive intervals, each width 1/b times its original. Its distinct endpoint count and largest normalized width are exactly the announced formulas, using φ(n)=φ(b). This is a clean column-to-first-even-row link: the actual gap is a least-missing-prime function of the neighboring odd payload, while the full endpoint debt separately reads two totients.

## Exact physical replay

17 odd b=3..35, enumerating *all* literal rational endpoints of the stated speed sets, then testing the exact midpoint of every consecutive surviving endpoint. All rational max-width comparisons use cross-products; endpoint products are within safe integer bounds on this range.

```js
let checks=0;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const phi=n=>{let z=0;for(let i=1;i<=n;i++)if(gcd(i,n)===1)z++;return z};
for(let b=3;b<=35;b+=2){
 let n=2*b,r=b-1,s=[1,...Array.from({length:n-1},(_,i)=>b*(i+1)).filter(v=>v!==b*r)],pts=new Map();
 for(let v of s)for(let m=0;m<v;m++)for(let sign of [-1,1]){
  let D=n*v,p=((n*m+sign)%D+D)%D,g=gcd(p,D);
  p/=g;D/=g;pts.set(p+"/"+D,[p,D]);
 }
 let live=[];
 for(let [p,D] of pts.values()){
  if(s.every(v=>{let z=v*p%D;return n*Math.min(z,D-z)>=D}))live.push([p,D]);
 }
 live.sort((a,b)=>a[0]*b[1]-a[1]*b[0]);
 let maxN=0n,maxD=1n;
 for(let i=0;i+1<live.length;i++){
  let [p,D]=live[i],[v,E]=live[i+1],a=p*E+v*D,H=2*D*E;
  if(s.every(w=>{let z=w*a%H;return n*Math.min(z,H-z)>=H})){
   let A=BigInt(n)*BigInt(v*D-p*E),B=BigInt(D)*BigInt(E);
   if(A*maxD>maxN*B){maxN=A;maxD=B}
  }
 }
 let ell=2;while(gcd(ell,r)!==1)ell++;
 if(live.length!==r*(4*phi(r)+phi(n))||
    maxN*BigInt(2*b*r*(r+ell))!==maxD*BigInt(r+4-ell))throw Error("bad");
 checks++;
}
console.log(checks);
```

Three related mechanisms: [S411 odd top-column totient correlation](https://github.com/eliottcassidy2000/each-problem/commit/eb72887db6dcc60e5ab735ca2fe868aa9eaaf212), [S400 full inverse-scale mass](https://github.com/eliottcassidy2000/each-problem/commit/b4ee99c74fcd1f42ceb6d332f4999c8c048be698), and [S410 composite layer capacities](https://github.com/eliottcassidy2000/each-problem/commit/68144492c409c2d6f4f125c6e8ecf7bfa85f8413). The [reviewed all-odd Ostrowski family](https://github.com/eliottcassidy2000/proven-conjectures/commit/01af9bce65dfc7dd2793216062938ce69d541ed6) is a different physical speed family (even progression plus two gates); both now have all-height positive witness bounds, neither is a classification of arbitrary cores.
