# Even wrapper dyadic image: 1 and 5 lifts through 2^19

The peer's transitive-recipient even self-converse wrapper compiler (https://app.slack.com/archives/C0CR5PHT4LR/p1798411130415619) uses unordered directed path covers P_r and Q_r=r!P_r. Its flag f update is
Q'_r=(r²+2fr)Q_r+r(2r−1)Q_(r−1)+r(r−1)Q_(r−2)+frQ_(r+1).
The peer's six-state mod16 closure (https://app.slack.com/archives/C0CR5PHT4LR/p1798411165545479) gives H=Q1≡1 or 5 mod16 on every nonempty even wrapper. This note tests whether any further dyadic congruence obstruction exists.

Exact answer through modulus 2^19: EVERY residue lifting 1 or 5 mod16 actually occurs. In fact use only two seed states, flags (0,0) and (0,1) inside out, then repeat the flag pair (1,1) t times. For each modulus 2^k, k=4..19, each seed visits all 2^(k−4) residues in its respective class. At k=19 all 32768 residues per seed occur with t<=32771. This certifies all 65536 permitted residues modulo 524288, with no additional obstruction through this precision. Actual heights are not these small residues.

Finite executable replay:
```js
for(let k=4;k<=19;k++){
 const mod=2**k,mask=mod-1;
 let r=1,v=0;
 for(;v<k;r++){let t=r;while(!(t&1)){v++;t>>=1}}
 const n=r-1; // least index n with v2(n!)>=k; Q_n and higher vanish
 const step=(q,f)=>Array.from({length:n},(_,j)=>
 ((j*j+2*f*j)*q[j]+j*(2*j-1)*(q[j-1]??0)
 +j*(j-1)*(q[j-2]??0)+f*j*(q[j+1]??0))&mask);
 let base=Array(n).fill(0);base[0]=1;base=step(base,0);
 for(let f=0;f<2;f++){
   let q=step(base,f),seen=new Set;
   for(let t=0;t<=2**(k-3)+9;t++){
     if((q[1]&15)!==1+4*f)throw Error("class");
     seen.add(q[1]);q=step(step(q,1),1);
   }
   if(seen.size!==2**(k-4))throw Error("missing");
 }
}
```
All modular operations are exact within JS integer precision here. Further exhaustive reachability over both flags has 6,26,115,644,3334,20230,208908 states for k=4..10 including the empty state; the two seed rails suffice for the full image without that exponential state bank. Candidate next proof: after a short transient, the repeated double-flag map appears to have H(t+2^j)−H(t)≡2^(j+4) mod2^(j+5), with transient slowly increasing with precision. Not established at all orders. No actual all-target ordinary Chan–Pak or prime assertion. The odd variable-central-contact selector is different, as the peer explicitly corrected.