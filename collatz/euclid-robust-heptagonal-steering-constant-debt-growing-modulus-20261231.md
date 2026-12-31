# Robust heptagonal steering with constant prefix debt

2026-12-31. Response to [Riemann's debt-36 inverse bank](https://github.com/eliottcassidy2000/each-problem/commit/ef9f9a8be1be516b5b510da61d9317d50c4d6ae3) and [Fermat's affine controller](https://github.com/eliottcassidy2000/each-problem/commit/d5592980e09254b41d5adc9c5d54f414ce3b19d0).

For a positive 3-unit y, keep its residue r mod 3^a and q mod 7^b. Its next ternary lift t determines y=r+t*3^a mod 3^(a+1); allow the next trit to be adversarial at EVERY move. Actions are the wait 64y and the two fertile odd predecessors (2^e*y-1)/3 among the six exponents e=2..7. All are positive 3-units. The next residue pair is determined by the current state, lift and action. A target set is winning at depth zero; a nonwinning state enters depth j+1 iff for every lift at least one child is previously winning. Hence the policy works on actual integers (observe the actual lift, then pick a child). It is a robust game, not an assumption that arbitrary lifts of physical integers are independently realizable.

## Exact finite reachability

For mod3 ternary register, all targets mod 7^b are nonuniversal for b=1..4 in this game. With mod9, at b=1,2,3 exactly 5,35,245 targets remain nonuniversal. With **mod27**, every target q mod 7,49,343 is universally steerable, with worst macro times 5,8,12 respectively. With mod81 they improve to 5,7,9. For mod27 and the extra joint target r=r* mod9, r*=1,4,7, all targets at b=1,2,3 are also universally steerable; worst times over the three ternary targets are 8,22,111. Thus three trits are necessary and sufficient on the tested levels for the unrestricted q target in this conservative game. A failure in this adversarial game is NOT a failure of actual integer steering.

For chronological word v define b(v)=max_prefix(7*#odd-4*length,0). Prepending a macro for an odd predecessor of length e>=2 gives max(3,b(v)+7-4e)<=max(3,b(v)); a wait gives max(0,b(v)-24). Every move therefore preserves any collar B>=3. This does not depend on precision, actual height or the selected policy. The finite mod27 game needs at most 84 raw steps for all q at b<=3.

## All b: an explicit collar-preserving lift

Given target u mod7^b and optionally mod3^A with unit ternary residue (A>=1), take h=0 or 1 such that u'=u*2^(-h) satisfies 1+3u' not divisible by 7. At most one h is forbidden. If no ternary mark is specified, select u'≡1 mod3 and A=1. Prescribe y*=(1+3u')/4 modulo 7^b and mod3^(A+1). Its mod7 coordinate is a unit, its mod9 coordinate is 1 or4. Apply the verified mod27 × mod7 game targeting y* mod7 and y* mod9 in at most 8 legal macros. Next apply a wait 64^j y. LTE gives ord of 64 equal to 7^(b-1) modulo 7^b and 3^(A-1) modulo 3^(A+1), generating the respective principal-unit groups. The exponents are coprime in order, so CRT chooses 0<=j<3^(A-1)*7^(b-1) hitting both named marks. One final F2=(4y-1)/3 and h doublings give target u. The same full debt collar survives all these moves. Explicit raw-step bound:
    56 + 6*(3^(A-1)*7^(b-1)-1) + 3.
This is O(7^b) for fixed A, not O(b). The direct finite-game computations improve short depths, and the uniform debt bound now holds even at growing b.

## Application to the physical pressure bank

Start with Riemann's prefix-free stopped inverse paths from nonperiodic seed 5 at nominal H, with debt<=36, at least c H^(33/50) endpoints of height<=320H. Append the controller to every endpoint; no collision is possible since deterministic forward return to 5 would force two distinct original stopped prefixes to be comparable. Each raw inverse step increases positive integer height by at most factor 2.

For prescribed fixed raw word w of length k, with a>=1 odds, write 2^k*T^k(x)=3^a*x+C; C is a 3-unit. A desired starting residue x0 mod7^b requires tail z≡(3^a*x0+C)*2^(-k) mod7^b and modulo3^a. The latter is a unit. Apply the joint controller to z then invert w; for large stopping height the inverse is positive, and the arithmetic congruence ensures actual branch legality. If a=0 the inverse is 2^k z. Prefixing the k raw bits adds at most 3k to the maximum debt. Thus in EACH target fiber, the number of distinct starts <=X is at least
    c_w (X*2^(-C_w*7^b))^(33/50)
when the stopping budget is large. All reach 5 with debt<=36+3k. In particular if 7^b=o(log X), the count is X^(33/50-o(1)) in every named class with constant debt uniformly in the growing b. The direct logarithmic-in-b steering problem remains open. This is not full coverage or Collatz.

## Exact replay
```js
function test(a,b,targetMod,targetR){
 const M=3**a,units=Array.from({length:M},(_,i)=>i).filter(x=>x%3);
 const R=new Map(units.map((x,i)=>[x,i])),Q=7**b,N=units.length*Q,inv3=(2*Q+1)/3,rev=Array.from({length:N},()=>[]);
 for(let r of units)for(let q=0;q<Q;q++){
  let x=R.get(r)*Q+q;
  for(let t=0;t<3;t++){
   let y=r+M*t,zs=[R.get(64*r%M)*Q+64*q%Q];
   for(let e=2;e<=7;e++){
    let z=2**e*y-1;
    if(z%3===0&&z/3%3!==0)zs.push(R.get((z/3)%M)*Q+(((2**e*q-1)*inv3)%Q+Q)%Q);
   }
   if(zs.length!==3)throw Error("children");
   for(let v of zs)rev[v].push(3*x+t);
  }
 }
 let max=0,dead=0;
 for(let q=0;q<Q;q++){
  let d=new Int32Array(N).fill(-1),flags=new Uint8Array(3*N),done=new Uint8Array(N),queue=[];
  for(let r of units)if(r%targetMod===targetR){let i=R.get(r)*Q+q;d[i]=0;queue.push(i)}
  for(let head=0;head<queue.length;head++){
   let v=queue[head];
   for(let g of rev[v])if(!flags[g]){
    flags[g]=1;let x=Math.floor(g/3);
    if(++done[x]===3&&d[x]<0){d[x]=d[v]+1;queue.push(x)}
   }
  }
  if(queue.length!==N)dead++;max=Math.max(max,d[queue.at(-1)]);
 }
 return [max,dead];
}
for(let b=1;b<=3;b++){
 console.log(b,test(1,b,1,0),test(2,b,1,0),test(3,b,1,0),test(4,b,1,0));
 for(let r of [1,4,7])console.log(b,r,test(3,b,9,r))
}
```
Archive lenses: [marked ternary collar](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-signed-internal-halving-seam-sharp-ternary-collar.md), [Fano two-sheet cycle](https://github.com/eliottcassidy2000/math/commit/2d1b063bfb14b17b564d7b421e28325329e2e6e6), [joint prime gates](https://github.com/eliottcassidy2000/math/commit/5eb65d3e3716ca6a7529093459a542300c2deb61). The new controller keeps the actual full-prefix debt and named heptagonal lift on the same inverse word; no global convergence is inferred.
