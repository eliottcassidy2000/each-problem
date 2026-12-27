# Sub-band endpoint-aware odd occupancy: 21-bit high floor and port <57/25

Refines the [complete port <3 certificate](https://github.com/eliottcassidy2000/each-problem/commit/5a667cf8a51fb177ddac1c4d965b41478df10441) and [integrated physical interval](https://github.com/eliottcassidy2000/each-problem/commit/d5acddd3a1ed17afbced1a6a45a5c61567f63338). Consider any nonrepeating actual shortcut segment whose counted states are >=X=2^M, with M>=21. A(V) counts its odd states in [X,V]. Shift r odd visits; at most r are terminal exceptions. If a shifted landing y is not charged to A(V/3), its value is at least max(X,V/3). Thus for V in a sub-band [l,h], the exact port identity gives
2^E <= min(3,h/X)*(3+1/X)^r.
Let K be floor log2 of that expression. Each positive r-valuation word of sum E has one start residue mod 2^(E+1). The physical interval [X,h] contains at most R=floor((h-X)/2^(E+1))+1 representatives of it; at most ceil(2R/3) are 3-units. At most one odd of the entire segment is divisible by 3 (because every subsequent odd is produced by an odd step and halving). Therefore uniformly over the sub-band,
A(V)<=A(V/3)+r+1+sum_{E=r..K} binom(E-1,r-1) ceil(2R/3).
Crucial difference: the first few sub-bands use their actual floor X as landing threshold rather than letting V/3 fall below it.

Integrate against dV/V². The recursion term contributes one-third of the full integral since A(V)=0 below X. For each dyadic [2^N,2^(N+1)] split into 32 equal bands and choose r independently near floor(N log_3 2). Multiply the integer upper bound on the band by (1/l-1/h). The exact integrated finite cost after factor 3/2 is <2.050650 for M=21 and <1.774242 for M=24, through N=600. Candidate r is chosen numerically only to save time, then K and every coefficient and endpoint are recomputed exactly, so no numerical choice is relied on for validity.

For N>=601 take r=floor(N log_3 2). Then r-1>=.63N-2, K-1<=(1.002)N since log2(3+1/X)/log2(3)<1+10^-6 and log2(3)-1<1. No representative restriction is needed in this tail: integrated bin bound for each word is <=max(2^-E,2^-N) times binom(E-1,r-1), using R<=2^(N-E)+1. Put z=12/7; entropy majorant as in [previous exact odd-address proof](https://github.com/eliottcassidy2000/each-problem/commit/86d14f70e1c012689d1bc505e6b47a45abe72f40) bounds this by z² B^N<3(.97)^N, B=(19/7)^1.002*(12/7)^(-.63)/2. The exact integer inequality for B<.97 is
19^1002 *7^630 *100^1000 <14^1000 *7^2 *12^630 *97^1000.
At most 2N words sums, factor 3/2, and terminal r+1 charge give tail <9 sum_{N>=601}N(.97)^N + (3/2)sum_{N>=601}(N+1)2^(-N-1) <0.002132.

Thus high segment at 2^21 has odd mass <2.052782<3ln2, one-bit decoding uniformly in duration. At 2^24 the prefix mass is <1.776374. Add the [exact low suffix](https://github.com/eliottcassidy2000/each-problem/commit/a872d5d793114e6a1f52fa701fd192ad06803a86) charge <.689864: total <2.466238<3ln(57/25). **Complete proper excursion port <57/25.** Below the L297 t(l) threshold, the E=2l alias is confined to ((50/57)t(l),t(l)); actual u_l <= (50/57)t(l) forces E<=2l-1. The known undercut remains.

## Replay
```js
function cert(M){
 const X=2n**BigInt(M),Q=32n,U=2n**70n;
 let sum=0n,checks=0;
 for(let n=M;n<=600;n++){
  let base=2n**BigInt(n),step=base/Q;
  let r0=Math.floor(n/Math.log2(3));
  for(let k=0;k<32;k++){
   let lo=base+BigInt(k)*step,hi=lo+step;
   let xf=Number(X),hf=Number(hi),ratio=Math.min(3,hf/xf),best=Infinity,br=1;
   for(let r=Math.max(1,r0-16);r<=r0+4;r++){
    let K=Math.floor(Math.log2(ratio)+r*Math.log2(3+1/xf)),comb=1,s=r+1;
    for(let e=r;e<=K;e++){
     if(e>r)comb*=(e-1)/(e-r);
     let reps=Math.floor((hf-xf)/2**(e+1))+1;
     s+=comb*Math.ceil(2*reps/3);
    }
    if(s<best){best=s;br=r;}
   }
   let r=br,R=BigInt(r),a=hi<3n*X?hi:3n*X,b=X;
   let rhs=a*(3n*X+1n)**R,den=b*X**R,K=0;
   while(den*2n**BigInt(K+1)<=rhs)K++;
   let comb=1n,s=R+1n;
   for(let e=r;e<=K;e++){
    if(e>r)comb=comb*BigInt(e-1)/BigInt(e-r);
    let reps=(hi-X)/(2n**BigInt(e+1))+1n;
    s+=comb*((2n*reps+2n)/3n);checks++;
   }
   let d=lo*hi,numer=s*step*U;
   sum+=(numer+d-1n)/d;
  }
 }
 let bound=M===21?2050650n:1774242n;
 if(sum*3n*1000000n>=bound*2n*U)throw Error("finite");
 console.log(M,checks,Number(sum*3n*1000000000n/(2n*U))/1e9);
}
cert(21);cert(24);
// 21 2126823 2.050649593
// 24 2125996 1.774241048
if(19n**1002n*7n**630n*100n**1000n>=14n**1000n*7n**2n*12n**630n*97n**1000n)throw Error("ratio");
```

The [exact phase-cell floor](https://github.com/eliottcassidy2000/math/commit/b687a9687cd4d35077662ca9a4ecc9b9eca6ce16) motivates the sub-band integration, [landing multiplicity](https://github.com/eliottcassidy2000/math/commit/1ad2808516b37550a1fa8125e2fc719182c637b2) retains the actual floor endpoint, and [slab root-weight clock](https://github.com/eliottcassidy2000/math/commit/fdef9558f068e5369d3b88f09f575a5a9573eae5) suggests adapting the shift before summing. This remains a quantitative certificate for actual segments, not an exclusion of divergence.
