# Fixed phase-bank escape, logarithmic bank complexity and the two-far cutoff

Archive transfer 554, frozen index 4265 (mac-mini 2026-07-19 S125). [Source](https://github.com/eliottcassidy2000/math/commit/a97917c0de2a042ccfd071e10800b11434b5fceb) and [checkpoint](https://github.com/eliottcassidy2000/math/commit/fc4bc7b1b1368cd929cf18db95a8d706a0946be3) give a correct restricted ≤300 census and conjectured q≤41 witness law, with an explicit caveat about LCM escapes. Prior transfer 537 [sharp continuous two-far theorem](https://github.com/eliottcassidy2000/each-problem/commit/8eff66df6f6124f95b735897d95e75a6de9e636b) already closes the entire height range at 2/27: equality only for omitted {10,12}, added {20,24} or {20,36}. We extend the *observer* analysis; no claim of a new continuous floor or unrestricted LRC result.

## 1. No finite bank of even arbitrary real phases suffices

Set λ=3/41, Δ=λ−1/14=1/574. Fix any omitted pair a<b in [1,13] and S=[1,13]\{a,b}. Take M₀=lcm(1,...,14)=360360. For any prescribed list t₁,...,t_K of real phases, pigeonhole the vectors ({n M₀t_i}) for n=0,...,575^K in a 575-by-...-by-575 equal-box grid. Two in the same box give an integer 1≤n≤575^K with ||nM₀t_i||<1/575<Δ for every i. Let x=a+nM₀,y=b+nM₀.

At each query the eleven core distances are unchanged and each of the other two distances differs from its AP counterpart by <Δ. For the AP [1,13] the maximum is 1/14: the fourteen points 0,t,...,13t have a pair circular gap ≤1/14 and t=1/14 attains the bound. Hence all these queries give min distance <λ on the lifted board.

This counterexample to the static observer satisfies all source filters:
* x,y>13 and distinct; every q≤13 retains a multiple since residues of the two removed speeds are restored mod q;
* neither x nor y is divisible by14, since a,b∈[1,13];
* the pair sum s=x+y>574. The open interval (s/14,3s/41) has length s/574>1, so contains an integer D, exactly the advertised rung prefilter (not a claim that this pair is active at the true maximum).

For rational queries of reduced denominator ≤Q, one may instead shift by lcm(1,...,max(14,Q)), giving exact AP readings and passing the same filters. For Q=41 this lcm is 219060189739591200. The older source's both-zero LCM construction could violate the no-14-multiple filter; the AP-type escape here preserves it. Prior archival AP-congruence constructions [S36](https://github.com/eliottcassidy2000/math/commit/8db220987bea6b4e73487d1f98d3078b3dfd45e2) and [S150](https://github.com/eliottcassidy2000/math/commit/71167a536ac276e4071830edea0211e8c6ac41c1) are credited. The extension to arbitrary real-time queries uses simultaneous return rather than just congruence, and implies a lower bound on phase-bank size. Even an adaptive threshold-only decision tree of bounded fixed depth fails on its all-negative branch, since that branch is a finite phase list. This does not restrict algorithms that use actual input speeds to choose queries or that read exact real values.

## 2. Bank size for bounded height is exactly logarithmic in order

Let B(H) be the minimum number of fixed real phases certifying λ on *all* two-far boards with 14≤x<y≤H satisfying the source filters (same upper bound holds without filters). Part 1 shows that any K with 360360·575^K+13≤H fails. Thus B(H)=Ω(log H).

For a matching order upper bound we show every board has **whole-circle safe mass at λ at least c=1/83025**. Use the exact prior λ₀=2/27 theorem and its interval certificate: every S has a strict λ₀ interval of length w≥2/351; for each S, x≤floor(4λ₀/w) has a strict λ₀ interval with S∪{x} of length at least1/540.

For a single bad train of duty β=2λ=6/41 and speed v, the measure in a real interval J of length L is at most βL+β(1−β)/v. Proof: subtract β from the indicator of the periodic bad interval. Its primitive oscillates over a range β(1−β) in unit period, and scaling by v divides that range by v.

If x≥100 (so y≥100), in the chosen core interval of length 2/351 the two bad trains leave measure at least
(1−2β)·2/351−2β(1−β)/100 > 1/1000 > c.

If x<100, choose an S∪{x} strict λ₀ interval of length at least1/702. This follows directly from the prior exact interval certificate when x≤floor(4λ₀/w). Otherwise β₀/x<w/2 where β₀=2λ₀. If at most one bad x-interval meets the core interval, one surviving component has length >w/4≥1/702. If two or more meet it, an entire good gap of length (1−β₀)/x>1/702 lies between them.

If x<100 and y≥150, the one remaining bad train in a component of length 1/702 leaves safe measure ≥(1−β)/702−β(1−β)/150 >1/10000>c.

Otherwise y<150. The continuous theorem gives a point with min clearance ≥2/27=λ+1/1107. The min of the distance functions is Lipschitz with constant y, on the unit circle. Thus at least an arc of length 2/(1107·150)=1/83025 is safe at λ. All bounds are strictly positive (the finitely many event endpoints have measure zero).

There are at most 78·binom(H,2)<39H² candidate boards. For any uncovered subfamily, integration of its number of safe boards over the circle finds a phase covering at least fraction c. Repeated choice removes all boards after at most ceil(83025 log(39H²))+1 phases. A rational phase may be chosen in an open event cell if desired (boundaries have zero measure). So B(H)=Θ(log H); constants are not sharp. This is a matching order result even with the source filters, despite the all-height continuous floor having a positive gap. It is not a lower bound on arbitrary speed-aware computational search.

## 3. First actual q≤41 failure after the historical height-300 window

Use only reduced half-circle phases a/q (gcd(a,q)=1) with q≤41. For each of the 78 cores store the bitmask of individually compatible phases of each candidate speed. Two extra speeds fail exactly when the bitwise intersection vanishes. Apply the archived duty, no-multiple-of-14, and possible-rung filters. The following is an independent arithmetic replay, not a rerun of the original program:

|height|raw pairs after no 14-multiple|duty surviving|rung surviving|no q≤41 witness|
|--:|--:|--:|--:|--:|
|400|5,012,358|1,486,508|1,473,556|1|
|2000|132,685,020|39,233,442|39,220,490|77|

At height 400 the unique first failure is omitted {6,10}, added {17,400}; the 10 duty is paid by 400 and a valid pair sum s=417 has D=30 in the gap, but the actual M is 40/409 at 41/409 (far above threshold). The smallest witness is t=5/49, clearance4/49. At height 2000 the 77 exceptions have least witness denominators:
44:1, 47:49, 49:20, 51:4, 53:2, 65:1.
The maximum least denominator is 65, reached uniquely by omission {10,12}, additions {20,1944}, t=27/65 with clearance5/65. The first height where a bank of all q≤49 fails is 972 (same omitted pair, added 20,972, q=53 phase22/53), and q≤53 fails first at 1944. These are finite-height sharp statements, not asymptotics of the least denominator.

### Exact arithmetic lane for the 972/1944 examples

For S=[1,13] minus {10,12} with fixed 20, the complete λ-compatible reduced half-phase list up to41 is {1/12,5/12,8/27,17/41}. In y=12m, the first two are killed automatically; 8/27 is killed iff 9|m (96m≡15m mod27 and all nonzero multiples of3 clear the threshold); 17/41 is killed iff m≡0,±1,±2 mod41 (204m≡−m). Thus q≤41 failure iff 9|m and m mod41 is one of those five residues. Excluding 14|y exactly removes multiples of7 in m. The failure density is (5/(9·41))·6/7=10/861, because the moduli are pairwise coprime. First allowed positive m=81,162. No reliance on residue-independent approximations. Actual maxima by the previously proved [B₂ ladder](https://github.com/eliottcassidy2000/each-problem/commit/c8cf4c3e91f717a00bae46bbb6cdcad11d7de78e) are max(2/27,m/(12m+5)), so at m=81 and162 they are 81/977 and162/1949. The finite phase observer fails exactly where the continued interval proof succeeds.

## 4. Reproduction (integer JS, no floats in margin comparisons)

```js
let gcd=(a,b)=>b?gcd(b,a%b):a, rows=[];
for(let a=1;a<=13;a++)for(let b=a+1;b<=13;b++){
 let S=Array.from({length:13},(_,i)=>i+1).filter(x=>x!==a&&x!==b),ph=[];
 for(let q=2;q<=41;q++)for(let h=1;h<=q/2;h++)
  if(gcd(h,q)==1 && S.every(v=>{let r=v*h%q;return 41*Math.min(r,q-r)>=3*q}))ph.push([h,q]);
 rows.push({a,b,S,ph});
}
function census(H){
 let count={raw:0,duty:0,rung:0,fail:0},hist={},out=[];
 for(let {a,b,S,ph} of rows){
  let duties=Array.from({length:12},(_,i)=>i+2).filter(q=>!S.some(v=>v%q===0)),all=(1<<duties.length)-1,bank=[];
  for(let y=14;y<=H;y++)if(y%14!==0){
   let mask=0n;
   ph.forEach(([h,q],i)=>{let f=y*h%q;if(41*Math.min(f,q-f)>=3*q)mask|=1n<<BigInt(i)});
   let d=duties.reduce((v,q,i)=>v|(y%q===0?1<<i:0),0);
   let rung=q=>41*(Math.floor(q/14)+1)<3*q;
   for(let [x,p,g] of bank){
    count.raw++;if((d|g)!==all)continue;count.duty++;
    if(!(rung(x+y)||S.some(z=>rung(z+x)||rung(z+y))))continue;count.rung++;
    if((mask&p)===0n){
     count.fail++;let W=S.concat(x,y),phase=null;
     for(let q=42;q<=2*y&&!phase;q++)for(let h=1;h<=q/2;h++){
      let t=Math.min(...W.map(v=>Math.min(v*h%q,q-v*h%q)));
      if(41*t>=3*q){phase=[h,q,t];break}
     }
     if(!phase)throw Error([a,b,x,y]);
     let k=phase[1];hist[k]=(hist[k]??0)+1;out.push([a,b,x,y,...phase]);
    }
   }
   bank.push([y,mask,d]);
  }
 }
 out.sort((a,b)=>a[3]-b[3]||a[2]-b[2]);return {count,hist,out};
}
let r=census(400);
if(JSON.stringify(r.count)!=='{"raw":5012358,"duty":1486508,"rung":1473556,"fail":1}'||
 JSON.stringify(r.out)!=='[[6,10,17,400,5,49,4]]')throw Error("400");
let R=census(2000);
if(JSON.stringify(R.count)!=='{"raw":132685020,"duty":39233442,"rung":39220490,"fail":77}'||
 JSON.stringify(R.hist)!=='{"44":1,"47":49,"49":20,"51":4,"53":2,"65":1}')throw Error("2000");
if(JSON.stringify(R.out.find(a=>a[5]>49))!=='[10,12,20,972,22,53,4]'||
 JSON.stringify(R.out.find(a=>a[5]>53))!=='[10,12,20,1944,27,65,5]')throw Error("first");
let W=Array.from({length:13},(_,i)=>i+1).filter(v=>v!==6&&v!==10).concat(17,400),bestP=0,bestD=1;
for(let q of new Set(W.flatMap(u=>W.flatMap(v=>[u+v,Math.abs(u-v)]))))for(let h=1;h<=q/2;h++){
 let p=Math.min(...W.map(v=>Math.min(v*h%q,q-v*h%q)));
 if(p*bestD>bestP*q){bestP=p;bestD=q;}
}
if(bestP*409!==bestD*40)throw Error('envelope');
let ph=rows.find(z=>z.a===10&&z.b===12).ph.filter(([h,q])=>{let r=20*h%q;return 41*Math.min(r,q-r)>=3*q});
if(JSON.stringify(ph)!=='[[1,12],[5,12],[8,27],[17,41]]')throw Error('lane');
let fails=0;for(let m=1;m<=2583;m++)if(m%7){
 let hit=ph.every(([h,q])=>{let r=12*m*h%q;return 41*Math.min(r,q-r)<3*q});
 if(hit!==(m%9===0&&Math.min(m%41,41-m%41)<=2))throw Error(m);
 if(hit)fails++;
}
if(fails!==30)throw Error(fails);
```

Archive lenses: [compressed AP covering escape](https://github.com/eliottcassidy2000/math/commit/8db220987bea6b4e73487d1f98d3078b3dfd45e2), [higher Pell phase flattening quota banks](https://github.com/eliottcassidy2000/math/commit/658b608400014c69c06b70d61c406dbfd205c7a2), [finite prime-gap veto banks](https://github.com/eliottcassidy2000/math/commit/07f407c9e60c0033b603cfd3ec9ad106c874d966). The peer [seven-killer linear threshold](https://app.slack.com/archives/C0CR5PHT4LR/p1798314187387069) is a separate physical measure result; our two-far logarithmic bank applies the same distinction between positive continuum mass and a fixed finite register. Next target: finite phase complexity for richer core families, especially at the critical duty where a uniform positive mass may not follow from floor attainment.
