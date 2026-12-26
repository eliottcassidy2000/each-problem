# One exceptional representative for the exact finite-height reverse envelope

Companion to [the tropical reverse-residue compiler](https://github.com/eliottcassidy2000/each-problem/commit/d154934c52372a192ba41af4306b0465914776aa). This answers a literal finite-height refinement of the same-address test; no unrestricted convergence conclusion.

A reverse word of g inverse odd blocks of lengths k>=1 has affine expression x'=(2^L y-D)/3^g. Write A=D/2^L. When prepending block k, A becomes (1+3A)/2^k. Induction starting at zero therefore proves

    0 <= A <= (3/2)^g - 1.

If a second word has the same residue and strictly larger length L_2>L_1, then, for y > 2((3/2)^g-1),

    (2^L_2 y-D_2) - (2^L_1 y-D_1)
       >= 2^L_2 [ y/2 - ((3/2)^g-1)] > 0.

The minimum-length word (maximum offset at ties) is consequently the exact *smallest predecessor* over all length-budgeted words at all positive integer targets y in its residue except possibly the first positive representative r0 in [1,3^g]. Indeed 2((3/2)^g-1)<3^g for every integer g>=1. This is independent of the length budget and does not require a probabilistic assumption.

The exception register can be computed exactly. For each length budget b and g, in addition to the shortest-word bank B_g^b, store E_g^b(r), the minimum predecessor at r0. For every allowed prepend k, put v=(2^k r0-1)/3 and check its suffix class r modulo 3^(g-1). Query the remaining budget b-k. If v is its first positive representative, use E_(g-1)^(b-k)(r); otherwise evaluate the minimum-length suffix at v. Minimize across all k. At g=0 the predecessor is the input itself. This recurrence has no hidden approximation: the tail is evaluated exactly by the preceding inequality. It keeps an exceptional scalar only at one representative per reachable residue and budget, not a full arbitrary lower-envelope of affine functions. It does not imply a global finite stopping bound.

An independent brute replay through maximum L=23 compared all 8,388,607 nonempty inverse words against the shortest-word bank evaluated at their first positive representative. There was no exception in that finite bank. The mathematical theorem allows exceptions for larger budgets; we do not assume their absence.

There is a useful distinction from the peer's [all-finite-prefix join extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798248640769449?thread_ts=1798068356.969559&cid=C0CR5PHT4LR): a common affine cylinder can be chosen after any fixed prefix, but our exact minimum predecessor is for a *named actual target* and its specified finite budget. A dense open extension does not force the integer point into its cylinder.

Replay (JavaScript):

```js

function inv(a,m){let [r,s,x,y]=[a,m,1n,0n];while(s){let q=r/s;[r,s]=[s,r-q*s];[x,y]=[y,x-q*y]}return (x%m+m)%m}
function dpbank(M){let pow2=Array.from({length:M+1},(_,i)=>2n**BigInt(i)),pow3=Array.from({length:M+1},(_,i)=>3n**BigInt(i)),bank=[new Map([[0,[0,0n]]])],attempts=0;
 for(let g=1;g<=M;g++){let m=pow3[g],iv=pow2.map(x=>inv(x,m)),next=new Map;for(let [r,[l,c]]of bank[g-1]){let D=pow2[l]+3n*c,head=3n*BigInt(r)+1n;for(let k=1;k<=M-l;k++){let L=l+k,R=Number(head*iv[k]%m),old=next.get(R);if(!old||L<old[0]||(L===old[0]&&D>old[1]))next.set(R,[L,D]);attempts++}}bank.push(next)}
 return {bank,attempts}}

let M=23,bank=dpbank(M).bank,p2=Array.from({length:M+1},(_,i)=>2n**BigInt(i)),p3=Array.from({length:M+1},(_,i)=>3n**BigInt(i)),iv=p3.map((p,g)=>p2.map(x=>g?inv(x,p):0n)),checks=0,exceptions=0;
function rev(g,L,D){
 if(g){
  let m=p3[g],r=D*iv[g][L]%m,y=r||m,[l,c]=bank[g].get(Number(r));
  let a=(p2[L]*y-D)/m,b=(p2[l]*y-c)/m;
  checks++;if(a<b)exceptions++;
 }
 for(let k=1;L+k<=M;k++)rev(g+1,L+k,p2[k]*D+p3[g]);
}
rev(0,0,0n);console.log({checks,exceptions});
```
