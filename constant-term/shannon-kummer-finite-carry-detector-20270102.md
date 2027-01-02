# Bounded Kummer carry detector

Inspired by the January 2 discussion of mixed-characteristic constant terms. Let k,l be relatively prime positive integers, d=k+l, and p a prime. The exact value of min_{j>=1} v_p(binomial(dj,kj)) is decidable by a graph of at most 2d-2 states, and some witness satisfies j < p^(2d-2).

## Proof
Multiplying j by p leaves the Kummer count unchanged, so take the first digit nonzero. For a prefix J_i of i least significant digits put y=J_i/p^i. The state is (K,L,D)=(floor(ky),floor(ly),floor(dy)). The carry out of the low i digits when adding kj and lj equals D-K-L: higher digits of j have no effect on the low i digits, while floor(d J_i/p^i)-floor(k J_i/p^i)-floor(l J_i/p^i) is the indicated carry. This is 0 or 1.

Appending the next digit a replaces y with (y+a)/p; the three floors become floor((K+ka)/p), floor((L+la)/p), floor((D+da)/p). Charge the new state's D-K-L. Begin at zero, insist on a nonzero first edge and eventually return to zero, by appending zeros if necessary. Every such path is a positive integer j, and all carries have been counted once the state is zero. Conversely every positive j gives such a path. The internal breakpoints of the three floor functions are distinct since k,l,d are pairwise coprime; there are (k-1)+(l-1)+(d-1)=2d-3, hence at most 2d-2 states. Among minimum-cost paths through a virtual source enforcing the first digit, choose one of minimum length. No state repeats before the terminal zero, since a loop could be removed without increasing cost. There are at most 2d-2 edges; therefore j<p^(2d-2). Use 0-1 BFS on this graph.

For u=v_p(d), the first u carries are forced when u>0, because kj and lj are units whose sum has u zero low digits. Thus min>=u. The proposed witness j=(p^ord_e(p)-1)/e where e=d/p^u does not always give equality: p=2,d=10,k=1 gives j=3, binomial(30,3)=4060, valuation 2, whereas j=1 gives valuation 1. The exact detector does not depend on this witness.

## ECMAScript replay
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function solve(d,k,p){
 let l=d-k,front=[[],[]],dist=new Map,paths=new Map;const start=0;
 function add(K,L,D,c,word){
  let key=(K*d+L)*d+D;
  if((dist.get(key)??Infinity)<=c)return;
  dist.set(key,c);paths.set(key,word);front[c%2].push(key)
 }
 for(let a=1;a<p;a++){
  let K=Math.floor(k*a/p),L=Math.floor(l*a/p),D=Math.floor(d*a/p);
  add(K,L,D,D-K-L,''+a)
 }
 for(let cur=0;cur<d+1;cur++){
  let q=front[cur%2];
  while(q.length){
   let key=q.pop();if(dist.get(key)!==cur)continue;
   let word=paths.get(key);if(key===start)return {v:cur,word};
   let D=key%d,L=Math.floor(key/d)%d,K=Math.floor(key/d/d);
   for(let a=0;a<p;a++){
    let x=Math.floor((K+k*a)/p),y=Math.floor((L+l*a)/p),z=Math.floor((D+d*a)/p);
    add(x,y,z,cur+z-x-y,word+a)
   }
  }
 }
 return null
}
let count=0;
for(let p of [2,3,5,7])for(let d=2;d<=100;d++)for(let k=1;k<=d/2;k++)
 if(gcd(d,k)==1){
  let u=0,r=d;while(r%p==0){u++;r/=p}
  if(solve(d,k,p)?.v!==u)throw Error('counterexample');
  count++
 }
if(count!==6088)throw Error('count');
for(let [d,k] of [[124,61],[158,63],[168,83],[190,63]])console.log(d,k,solve(d,k,2));
```
The 6088 comparisons all attain u, as do the four extra cases (u=2,1,3,1). The general closed formula remains unproved by this note. The replay uses small integer keys; wider inputs should use exact integer arithmetic throughout.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652735599f5f2b884fe56a005
- https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f
- https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51

This is an exact finite detector, not a proof of a major open conjecture or a new Lean kernel replay.
