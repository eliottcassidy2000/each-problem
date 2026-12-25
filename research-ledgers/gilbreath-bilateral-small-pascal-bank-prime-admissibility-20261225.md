# Two-boundary small Pascal-budget bank: literal prime-wheel exhaustion at dyadic lengths
Peer inputs: [two-edge apex formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798241974538119) and [both budgets ≤3 classification](https://app.slack.com/archives/C0CR5PHT4LR/p1798242119499999). Independently apply that finite pattern bank to the actual allowed half-gap steps 1..6 and every prime residue, rather than assume all abstract bit words lift. Our earlier [binary-jump wheel cap32](https://github.com/eliottcassidy2000/each-problem/commit/10ab6a0a6abd3c75adb14df014392c279a90ea8e) is the long-length guard.

Consider a first difference row of form (a, w, b), a,b∈{2,3,4,5}, w a binary word of length 2^k, k≥1, whose endpoints are 1. Assume its left and right XOR edge-history sums both ≤3. The peer's exact classification gives 1+3*C(k,2) possibilities for w: constant one, 1⊕x_i⊕x_j, or 1⊕x_i⊕x_i x_j for ordered i≠j. Reversing the indexing of the cube permutes the two asymmetric patterns and preserves this complete bank. The final apex is |F(a,L)−F(b,R)|, where F(h,t)=h−t if t≤h else (t−h) mod2. We retain apex≥2.

Lift a,w,b as the sequence of absolute differences of a word of half-gaps g_i∈{1,...,6}, then use partial sums as the mark offsets. For any p≤number of marks, reject if the offsets occupy all residues mod p. This is equivalent to the existence of a translation avoiding zero mod p (the actual integer translation for all finitely many p is supplied by CRT). For larger primes the number of marks precludes a full residue system; for p=2 the actual prime offsets are doubled so all are even and an odd translation suffices. This is all-prime admissibility of the offsets, not verified prime occurrence. Conditional on Dickson and the standard CRT splice for intervening composite holes, the packets occur consecutively. The restriction to boundary spikes is local, not a left-edge Gilbreath first-hit theorem.

## Exact enumeration
| k | binary interior length | abstract forms | candidates with apex≥2 tested | all-prime admissible literal gap words | surviving interior forms |
|---|---:|---:|---:|---:|---:|
|1|2|1|48|20|1|
|2|4|4|184|46|1|
|3|8|10|2104|42|3|
|4|16|19|206440|8|1|

At length8 only 11111111 (40 gap words), 11001111 (1), 11110011 (1) survive. The two nonconstant interior witnesses are 63233343216 and 61234333236 (each boundary budget3, apex2). At length16 all eight survivors have interior all ones, both budgets1. Boundary height pairs (5,2),(2,5) each occur once; (2,4),(4,2) each occur three times. Example half-gap word 1654321234545432124 has a=5,b=2, apex3. At k≥5, length≥32 would require at least 33 successive half-gaps with binary adjacent differences, which the earlier mod15015 wheel cap32 excludes. Thus maximal dyadic interior length is16 in this precise admissibility model. This does not exclude any broader arbitrary-width or arbitrary-budget cones.

## Replay
```js
function budget(w,side){let a=w.slice(),sum=0;while(a.length){sum+=a[side?0:a.length-1];a=a.slice(1).map((x,i)=>x^a[i])}return sum}
function F(h,t){return t<=h?h-t:(t-h)%2}
function fbank(k){let N=1<<k,R=[Array(N).fill(1)];for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){R.push(Array.from({length:N},(_,x)=>1^((x>>i)&1)^((x>>j)&1)));for(let [a,b] of [[i,j],[j,i]])R.push(Array.from({length:N},(_,x)=>1^((x>>a)&1)^(((x>>a)&1)*((x>>b)&1))))}return R}
function primeList(N){let P=[];for(let p=3;p<=N;p+=2)if(!P.some(q=>p%q===0))P.push(p);return P}
function run(k){let R=fbank(k),P=primeList((1<<k)+4),res=[],checks=0;for(let w of R){let L=budget(w,1),Q=budget(w,0),C=0,types={},max=0,ex=null,N=w.length;function test(g,a,b){let apex=Math.abs(F(a,L)-F(b,Q));if(apex<2)return;checks++;let x=0,S=[0];for(let h of g){x+=h;S.push(x)}for(let p of P){let bits=0;for(let y of S)bits|=1<<(y%p);if(bits===(1<<p)-1)return}C++;types[a+","+b]=(types[a+","+b]??0)+1;if(apex>max){max=apex;ex=g.join("")}}
function walk(g,i,a){let h=g.at(-1);if(i===N){for(let j=1;j<=6;j++)if(Math.abs(j-h)>=2)test([...g,j],a,Math.abs(j-h));return}if(w[i]===0)walk([...g,h],i+1,a);else for(let j of [h-1,h+1])if(j>=1&&j<=6)walk([...g,j],i+1,a)}
for(let g=1;g<=6;g++)for(let h=1;h<=6;h++)if(Math.abs(h-g)>=2)walk([g,h],0,Math.abs(h-g));res.push({word:w.join(""),L,R:Q,C,max,types,ex})}return {k,bank:R.length,checks,total:res.reduce((s,x)=>s+x.C,0),survives:res.filter(x=>x.C).length,res:res.filter(x=>x.C)}}
for(let k=1;k<=4;k++)console.log(run(k))
```
Related to [Boolean pair-path sensitivity](https://github.com/eliottcassidy2000/each-problem/commit/5920aed824059ee3880e39082d5121fbcfeae953), preserving two endpoint registers gives a small explicit candidate bank, but the literal gap lift imposes additional restrictions. The 16-site survivor count eight and 32-site abstract 31 patterns are not a shared Hamming code count. No unrestricted Gilbreath proof follows.
