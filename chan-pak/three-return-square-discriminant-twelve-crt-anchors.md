# Twelve signed residue anchors for the three-return Catalan square problem

This strengthens [Euler's periodic discriminant wheel](https://app.slack.com/archives/C0CR5PHT4LR/p1798505043521929) for the residual c=0,1 slices. The result is finite-exact but excludes a large **unbounded family of congruence classes**, not just a finite box. It also excludes every actual residual solution with even 4≤a<75,675,600. It does not prove that no larger solution exists.

For L=3,5, t=b−a−2≥1 and even a≥4, the square equation from [the Catalan fence](https://github.com/eliottcassidy2000/each-problem/commit/95b8b0deddb4c22da0797d514b06817ce3ad66f5) requires an integer e satisfying 2^t e²±e=L(2^(a+1)−1). Hence the discriminant

D=1+4L·2^t(2^(a+1)−1)

is square modulo every odd prime (zero is allowed). If ord_p(2)|m this is a filter on the exact pair (a mod m,t mod m), not two independent marginal tests.

## Base wheel and all lifted filters

At m=2520, start with 1260 even residues a and 2520 t residues. Every odd prime p≤200,000 satisfying 2^2520≡1 mod p may be used. There are 47:

3,5,7,11,13,17,19,29,31,37,41,43,61,71,73,109,113,127,151,181,211,241,281,331,337,421,433,631,1009,1321,1429,2521,3361,5419,14449,21169,23311,29191,38737,54001,61681,86171,92737,106681,122921,127681,152041.

After intersecting their square filters only 8 pairs survive for L=3 and 4 for L=5. The pairs are sharp for this specific wheel; they are not asserted to be globally soluble. Extend to m=2520q for q=2,3,5,7,11,13, by lifting those 8/4 pairs and testing every odd prime p≤1,000,000 satisfying 2^m≡1 mod p. The respective prime counts are 62,70,75,72,93,101. Each lifted wheel retains 8/4 pairs. Intersect them at the common modulus M=75,675,600 by the ordinary generalized Chinese remainder theorem, keeping only pairs which agree on both coordinates modulo each gcd. The final joint classes are:

L=3:
(0,1), (0,2), (0,M/2−2), (0,M−2), (2,1), (2,M−4), (M/2,M−2), (M−2,M−3).

L=5:
(0,2), (0,M/2−4), (0,M−4), (2,M−2).

These are not random residue bins. E.g. the signed pairs (a,t)=(0,1),(0,2),(2,1),(2,−4),(−2,−3) for L=3 yield discriminants 25,49,169,25/4,1/4 as rational squares. For L=5, (0,2),(0,−4),(2,−2) similarly yield 81,9/4,36. The half-period classes are retained separately, not identified with the signed anchors. These small rational identities explain why some local filters will never remove their residue avatars; they are not genuine solutions in the residual domain.

For L=3 and 4≤a<M, the only possible a residues are M/2 or M−2, but t≥M−3. The proved Catalan fence t²<4(a+1) makes either impossible. For L=5, no a in that interval is even compatible with the wheel. Therefore **the residual c=0,1 slices have no square hit at all for 4≤a<75,675,600**, by finite modular and carry proofs, with no large power integer square-root computations. The slice a=1,b,c≥2 is a different problem.

Exact replay:
```js
const base=2520,limit=1000000;
let P=new Uint8Array(limit+1).fill(1);P[0]=P[1]=0;
for(let i=2;i*i<=limit;i++)if(P[i])for(let j=i*i;j<=limit;j+=i)P[j]=0;
let primes=[];for(let i=3;i<=limit;i+=2)if(P[i])primes.push(i);
function pow(a,e,p){let x=1;while(e){if(e&1)x=x*a%p;a=a*a%p;e>>=1}return x}
function filt(a,m,L,max){
 let ps=primes.filter(p=>p<=max&&pow(2,m,p)===1);
 for(let p of ps){
  let sq=new Uint8Array(p);for(let i=0;i<p;i++)sq[i*i%p]=1;
  a=a.filter(([u,t])=>{let d=(1+4*L*pow(2,t,p)%p*(pow(2,u+1,p)-1))%p;return sq[(d+p)%p]});
 }return a;
}
let initial={};for(let L of [3,5]){
 let a=[];for(let u=0;u<base;u+=2)for(let t=0;t<base;t++)a.push([u,t]);
 initial[L]=filt(a,base,L,200000);
}
if(initial[3].length!==8||initial[5].length!==4)throw Error('base');
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function merge(x,m,y,n){let g=gcd(m,n);if((x-y)%g)return null;let z=x;while(z%n!==y)z+=m;return z%(m*n/g)}
let M=base,cur=initial;
for(let q of [2,3,5,7,11,13]){
 let n=base*q,next={};
 for(let L of [3,5]){
  let a=[];for(let [u,t] of initial[L])for(let i=0;i<q;i++)for(let j=0;j<q;j++)a.push([u+base*i,t+base*j]);
  a=filt(a,n,L,limit);
  if(a.length!==(L===3?8:4))throw Error('lift count');
  let r=[];for(let [u,t] of cur[L])for(let [v,s] of a){
   let x=merge(u,M,v,n),y=merge(t,M,s,n);if(x!==null&&y!==null)r.push([x,y]);
  }next[L]=r;
 }
 M=M*n/gcd(M,n);cur=next;
}
const sort=a=>a.sort((x,y)=>x[0]-y[0]||x[1]-y[1]);
if(M!==75675600||JSON.stringify(sort(cur[3]))!==JSON.stringify(sort([[0,1],[0,2],[0,M/2-2],[0,M-2],[2,1],[2,M-4],[M/2,M-2],[M-2,M-3]]))||JSON.stringify(sort(cur[5]))!==JSON.stringify(sort([[0,2],[0,M/2-4],[0,M-4],[2,M-2]])))throw Error('CRT anchors');
```
Every modular operation uses integers below 2^53. The finite sieve may be repeated for other q; extrapolating these exact anchor counts to all q is not justified.

The most useful next question is whether there is a uniform prime separator for non-anchor lifts. This is a local-to-global power-of-two clock problem, not a claim that a wheel alone solves the square equations.
