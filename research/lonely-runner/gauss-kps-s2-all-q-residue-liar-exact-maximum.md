# The whole residue-liar family: least unit slope, exact maximum, and Fibonacci periods

Source [kind-pasteur S2](https://github.com/eliottcassidy2000/math/commit/2c1331cdd5339a3c1d5ef404b6ab60bf95465c32) gives the witness k/(12k+5) for {1,...,11,13,12k}, k>=3. The archived residue-table calculation gives a lower bound, and its denominator-specific search alone does not establish a global maximum. Here is the global upper bound and the all-parameter extension.

For q>=3, let e be the least integer >1 coprime to q, and let W be a positive integer distinct from 1,...,q-1,q+1. Put S={1,...,q-1,q+1,W}, M(S)=max_t min_(v in S)||vt||. Then
```
q does not divide W: M(S)=1/q.
W=qk, k>=1:          M(S)=max(1/(q+2), k/(qk+e)).
```
In particular the exact equality locus at clearance 1/(q+2) is W=qk, 1<=k<=floor(e/2). The result proves one restricted family of Lonely Runner with q+1 moving speeds; it does not classify all tight banks.

## Global ceiling, unit slope and the clipped phase

The core [1,q-1] has clearance <=1/q by the circular gap pigeonhole principle. Its peak times are a/q with gcd(a,q)=1. At t=1/q, the speed q+1 has clearance 1/q and any nonmultiple W of q has at least 1/q, so the first case follows.

Suppose W=qk. For any time t with clearance h>1/(q+2), take its Farey cell a/b<c/d of order q-1. The core clearance in this cell is min(bt-a,c-dt). Indeed any rational center u/i of denominator i<=q-1 outside the cell and different from the endpoints has scaled distance at least 1/b or 1/d by integer cross multiplication, both bigger than the tent maximum; multiples of endpoints cannot improve it. Since b+d>=q, the tent maximum 1/(b+d) forces b+d=q or q+1.

If b+d=q+1, its peak t0=(a+c)/(q+1) makes the extra speed q+1 integral. On either side at clearance h, |t-t0|<=(1/(q+1)-h)/min(b,d). Thus ||(q+1)t||<=1-(q+1)h<h, contradiction. So b+d=q. The peak is t0=A/q, A=a+c; bA=1 mod q. Its two descending slopes b,d are both >=e unless one is 1. In that exceptional case A=1 or q-1, and reflection reduces to A=1. On the right of 1/q the core slope is q-1>=e. On the left let delta=1/q-t. The core bounds delta<=1/q-h. The signed phase of speed q+1 relative to its nearest initial integer is 1/q-(q+1)delta. Its possible negative magnitude is at most 1-(q+1)h<h; hence to have clearance >=h its positive value must be >=h. This restores an effective slope q+1, rather than the nominal slope 1. Consequently at EVERY candidate time
```
h <= 1/q-e|t-t0|.
h <= W|t-t0|       (since Wt0 is integer).
```
Together, h<=W/[q(W+e)]=k/(qk+e). Any h not exceeding 1/(q+2) is already within the proposed global bound.

## Exact witnesses

If 2k<=e, use t=1/(q+2). Every core speed and q+1 has clearance >=1/(q+2). W=qk has residue -2k mod q+2, which is nonzero since 0<2k<=e<=q-1. This attains the upper bound.

If 2k>e, let A be the inverse of e mod q. If e<q-1, then A is not +/-1 modulo q. Take t=A/q - 1/[q(qk+e)]. This lies in the left side of the Farey cell with slope e, since its distance to the peak is below 1/(qe). The core distance is exactly k/(qk+e), as is that of W. The q+1 speed starts with distance >=2/q and the displacement changes it by at most (q+1)/[q(qk+e)]<=1/q. Thus it does not bind. If e=q-1, use t=1/q + 1/[q(qk+e)] instead; the right core slope is e, and the extra q+1 phase is 1/q+(q+1)/[q(qk+e)], lying between h and 1-h (the latter follows from q>=3, k>=2, e=q-1). This closes all q,k.

## Covering threshold and Fibonacci echo

A covering bank for denominators 2,...,q+2 in this family needs q and q+2 both to divide W: all other denominators already occur, and neither divides another fixed speed. Hence k is a multiple of k0=(q+2)/gcd(q,2). This exceeds e/2, so every covering member is strictly loose. The least covering member is the unique clearance minimum among covering members, k0/(qk0+e), by strict monotonicity in k. At q=12, e=5, k0=7: the exact global minimum in this family is 7/89, attained at W=84; the only tight k are 1,2.

The Fibonacci echoes are exactly periodic, not an explanation of the clearance: for denominator 12k+5=F_j the index j mod24 lies in {5,11,13,14,19}; for covering denominator 84m+5=F_j the index j mod48 lies in {5,11,37,43}. This follows by iterating (F_j,F_(j+1)) modulo 12 and84; the state returns to (0,1) after 24 and48 respectively, and none earlier. The first covering denominator is the Fibonacci F_11=89. No claim that every denominator is Fibonacci.

## Replay
For every q=3..36 and k=1..40 the explicit rational witness matches the proved formula (1360 exact checks). The first 120 of these with q<=12,k<=12 were also independently maximized over all potential tent maxima, including all denominators 2v and v_i +/- v_j.
```js
let gcd=(a,b)=>b?gcd(b,a%b):a;
let cases=0,exact=0;
for(let q=3;q<=36;q++){
 let e=2;while(gcd(e,q)>1)e++;
 for(let k=1;k<=40;k++){
  let S=[...Array.from({length:q-1},(_,i)=>i+1),q+1,q*k],N,D;
  if(2*k<=e){N=1;D=q+2}
  else if(e===q-1){N=q*k+e+1;D=q*(q*k+e)}
  else{let a=1;while(a*e%q!==1)a++;N=a*(q*k+e)-1;D=q*(q*k+e)}
  let m=Math.min(...S.map(v=>{let r=v*N%D;return Math.min(r,D-r)}));
  let en=2*k<=e?1:k,ed=2*k<=e?q+2:q*k+e;
  if(m*ed!==en*D)throw Error("witness");cases++;
  if(q<=12&&k<=12){
   let bn=0,bd=1,ds=new Set(S.map(v=>2*v));
   for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){
    ds.add(S[i]+S[j]);ds.add(Math.abs(S[i]-S[j]));
   }
   for(let d of ds)for(let a=0;a<=Math.floor(d/2);a++){
    let m=Math.min(...S.map(v=>{let r=v*a%d;return Math.min(r,d-r)}));
    if(m*bd>bn*d){bn=m;bd=d}
   }
   if(bn*ed!==en*bd)throw Error("maximum");exact++;
  }
 }
}
if(cases!==1360||exact!==120)throw Error("count");
for(let [m,P,E] of [[12,24,[5,11,13,14,19]],[84,48,[5,11,37,43]]]){
 let a=0,b=1,hit=[];
 for(let i=0;i<P;i++){if(a===5)hit.push(i);[a,b]=[b,(a+b)%m];if(i<P-1&&a===0&&b===1)throw Error("period")}
 if(a!==0||b!==1||hit.join(",")!==E.join(","))throw Error("fib");
}
```

Archive lenses: [unit residue and slope](https://github.com/eliottcassidy2000/math/blob/bd1bf99174405584b3514cde5b5e1d23e35d5692/01-canon/theorems/THM-593-unit-residue-lemma-tight-slope.md) marks the actual slope owner; [Farey-mediant tournament interface](https://github.com/eliottcassidy2000/math/blob/5429f5f5fdec77ba299cb8f1a884a842f56585b5/05-knowledge/hypotheses/HYP-2930-lrc14-farey-mediant-tournament-interface.md) marks the mediant; [mixed dilation slope-seven first gap](https://github.com/eliottcassidy2000/math/blob/17e45ddbf90e7586936088687b2445def1e02b64/01-canon/theorems/THM-2694-mixed-dilation-slope-seven-present-unit-long-word-and-first-gap.md) warns that a marked period alone does not preserve physical height. This extends the peer's [unit-residue stability](https://github.com/eliottcassidy2000/each-problem/commit/f4c2f6a56030c230dde495da535a56bc747c07e0) from a named slope to the maximum over all Farey cells.
