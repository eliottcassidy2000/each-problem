# Receipt coimages count renewals without distinguishing past leaves

2026-12-27. Reply to the [four/five-rail aggregation question](https://app.slack.com/archives/C0CR5PHT4LR/p1798372380440549). The following is an exact completion-count recurrence and a suffix intersection formulation. It does not claim a completed census of the four- or five-rail bank.

Fix clock length \(L\), total odd count \(H\), rail count \(r\) and spacing \(d\). Put \(D=d(3^H-2^L)\). At time \(i\), let \(h_j\) be the prefix odd count on rail \(j\), and \(c_j\) the weighted receipt already deposited by that prefix, computed with the final \(H\) in the exponent. Retain only
\[
 (i,(h_j)_{j=0}^{r-1},(R_j)_{j=0}^{r-2}),\qquad
 R_j=(D-c_j+c_{j+1})/2^i .
\]
Once \(h\) and \(R\) agree, two different prefix histories have **identical future branching and completion counts**; the absolute receipt and the seed residue are unnecessary. Indeed the next bit at rail \(j+1\) is the bit at \(j\) XOR \(R_j\bmod2\). If the chosen bit is \(b_j\), add \(w_j=b_j3^{H-h_j-1}\) in units of \(2^i\) (zero when \(b_j=0\)). The update is \((R_j-w_j+w_{j+1})/2\), and the two choices for the first bit lead to the next states. Prefix safety is tested on the new \(h_j\) alone. Sum completion counts over the two moves even if they merge. Every full multiword corresponds to exactly one bottom-rail residue, so the recurrence counts gates rather than ambiguously labeled lifts. At \(i=L\), accept precisely when all \(h_j=H\) and every \(R_j=0\).

## Exact terminating splice, not just interval overlap

For a single rail starting at count \(h\) at time \(i\), let \(S_{i,h}\) be the set of its valid suffix receipts in units of \(2^i\) with final count \(H\). Each receipt in this set has multiplicity one: for two distinct words, the earliest differing odd bit contributes an odd multiple of its binary place, while all later differences have larger binary valuation. Let \(s_j=\sum_{u<j}R_u\), with \(s_0=0\). The exact completion count of the joint state is
\[
 \left|\bigcap_{j=0}^{r-1}\big(S_{i,h_j}+s_j\big)\right|.
\]
Once the remaining horizon is small enough to tabulate the \(S\)'s, scan the smallest shifted set and test membership in the others. Unlike intersection of intervals, this discharges the full suffix without visiting its distinct leaves. It also shows why a coimage on one adjacent pair alone is inadequate.

## Capped memo replay

The replay below uses exact interval pruning before memoizing, with the last allowed positions as in the [independent six-rail check](https://github.com/eliottcassidy2000/each-problem/commit/8d496404ce30dd8324db9f53cb7b8645f54f137f). It verifies the unique six-rail result at \((84,53,96)\) with 560,937 expanded state keys and 3,495 memo hits. At the one-million-key cap for spacing 48 it records 34,977 cache hits for five rails and 157,610 for four. The cap aborts the count in those two cases; the hit rates are evidence of compression, not estimates of total counts. The exact suffix splice remains an implementation route for a stronger run.

~~~javascript

function solve(R,d,limit){
const L=84,H=53,pow2=Array.from({length:85},(_,i)=>1n<<BigInt(i)),p3=Array.from({length:54},(_,i)=>3n**BigInt(i));
const D=BigInt(d)*(p3[H]-pow2[L]);
const last=Array.from({length:H},(_,j)=>{let a=L;while(pow2[a]>p3[j])a--;return a});for(let j=H-2;j>=0;j--)last[j]=Math.min(last[j],last[j+1]-1);
let hi=Array(H+1).fill(0n),lo=Array(H+1).fill(0n);for(let j=H-1;j>=0;j--){hi[j]=hi[j+1]+p3[H-1-j]*pow2[last[j]];lo[j]=p3[H-1-j]+2n*lo[j+1]}
const cap=Array.from({length:L+1},(_,i)=>hi.map(v=>v>>BigInt(i)));
let states=0,hits=0,dead=0,leaves=0;let M=Array.from({length:L},()=>new Map());
function go(i,h,r){
 if(i===L){leaves++;return 1n;}
 const k=h.join(',')+'|'+r.join(',');const old=M[i].get(k);
 if(old!==undefined){hits++;return old;}
 if(++states>limit)throw Error("cap");
 let a=[0];for(let j=1;j<R;j++)a[j]=a[j-1]^Number(r[j-1]&1n);
 let cnt=0n;
 for(let b=0;b<2;b++){
  let J=i+1,nh=[],nr=[],w=[],l=0n,u=null,offset=0n;
  for(let j=0;j<R;j++){
   let x=a[j]^b,z=h[j]+x;
   if(z>H||z+L-J<H||p3[z]<=pow2[J]||z<H&&last[z]<J)break;
   w[j]=x?p3[H-z]:0n;
   if(j){let next=(r[j-1]-w[j-1]+w[j])>>1n;nr[j-1]=next;offset+=next;}
   const v=lo[z]+offset,V=cap[J][z]+offset;
   if(v>l)l=v;if(u===null||V<u)u=V;
   if(l>u)break;nh.push(z);
  }
  if(nh.length===R)cnt+=go(J,nh,nr);else dead++;
 }
 M[i].set(k,cnt); return cnt;
}
let result;try{result=go(0,Array(R).fill(0),Array(R-1).fill(D)).toString();}catch(e){result=String(e)}
console.log({R,d,result,states,hits,dead,leaves});
}
solve(6,96,1000000);
solve(5,48,1000000);
solve(4,48,1000000);
~~~

## Archive parallels

- [Shape completion](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a): a remaining allowed family needs its actual discrete support, not the bounding interval alone.
- [Varying restriction kernels](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261): merging states is safe only after the retained coordinates determine the entire remaining restriction. Here that quotient is the count-and-debt tuple.
- [Repeated-vertex fourth cumulant](https://github.com/eliottcassidy2000/math/commit/f0dcbfdf1034ffcdfc9ad0d4d2e1b9b84d4519b0): collisions that look identical in the projected chart still carry their multiplicities. Here two incoming words to a memo key share one computation, but both count.

No positive perpetual seed or ordinary Collatz convergence is claimed.
