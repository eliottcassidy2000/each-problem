# S143 transfer 746: sharp conditioned orbit tariff and full four-top grid obstruction

Source logical index 3028, [Klein S143 actual script and correction](https://github.com/eliottcassidy2000/math/commit/b670bfed02b4f03e43889316b735cb54eabe4496). The purported uniform 4/25 unsafe fraction on the dilated AP argmax bank is false. The sampled 263 failures include some whole-modulus blockers, and the source script does not check duplicate tops; its "just assembly" conclusion for the residual is unproved. We replace the heuristic by an exact conditional orbit tariff, a finite list of potentially expensive orders, and a complete nontrivial grid-failure classification for 1–4 tops in the target 12-speed problem.

## Conditional single-row law and finite exceptions

Let b=k+1 in {7,...,12}, c>=1, Q=bc, core c{1,...,b-1}, and l=13-b outsiders w_i. Base argmax phases are a/Q with gcd(a,b)=1. Work at h=2/25. Define r=Q/gcd(w,Q) and d=gcd(b,r) for one outsider. Its reduced unit multiplier is u=w/gcd(w,Q). When a is uniform among residues modulo Q coprime to b, u a mod r is uniform among residues modulo r coprime to d. Indeed projection modulo r imposes exactly the common prime conditions of b,r and each allowed residue has the same number of lifts by CRT; multiplication by u preserves them. This applies even if gcd(b,c)>1. The exact bad proportion is

    f_b(r) = C_d(r)/(r phi(d)/d),
    C_d(r)=1_{d=1}+2 sum_{j=1}^{floor((2r-1)/25)} 1_{gcd(j,d)=1}.

The zero residue contributes only for d=1. Strict danger is used, so closed threshold-boundary phases survive. A sufficient positive grid certificate is sum_i f_b(r_i)<1.

The exact finite exceptional order bank E(b,l)={r>=1:l f_b(r)>=1} is
- b7,l6: 50 orders, maximum 252 (listed in replay);
- b8,l5: 1,3,5,13,14,15,16,18,20,38,40;
- b9,l4: 1,2,4;
- b10,l3: 1,3;
- b11,l2: 1,2;
- b12,l1: 1.
An auxiliary b18,l3 row has only 1,18.

These are exhaustive at unbounded r: as r increases by 25b, d stays fixed, C gains 4(b/d)phi(d) and the denominator gains 25(b/d)phi(d). Thus the integer excess l C-denominator drops by (25-4l)(b/d)phi(d)>0. It suffices to start each lane 1<=r<=25b and enumerate until the excess becomes negative; no asymptotic approximation.

## Complete nontrivial grid cover for b>=9

Exclude r=1 (the trivial whole-modulus blocker Q|w); if any such top occurs the grid necessarily fails. Then:

- b=10,11,12: the argmax grid ALWAYS has a simultaneous safe point. Indeed outside the listed exceptional order all individual bad rates are strictly below 1/l. The exceptional nontrivial order is respectively 3 or 2 (none for b12), with rate exactly 1/l; if every row has that order they all have the SAME zero-only forbidden mask, so still cannot cover.
- b=9: the grid fails **iff** precisely one row has order 2 and the other three have order 18 with reduced multiplier classes +/-1,+/-5,+/-7 all represented. To prove it, if no order2 row, only r4 may reach 1/4 and all r4 zero-only masks are identical. If order2 occurs, its forbidden set is the even a. Restrict to odd a (equivalently gcd(a,18)=1, since 18|Q). On that bank each of the other at most three rows has bad proportion <1/3 except r18, which has exactly 1/3. Thus full cover forces exactly three order18 rows, with distinct forbidden antipodal unit pairs mod18. This is equivalent to those three reduced multiplier classes. Conversely they cover the odd bank and the order2 row covers the even bank.

In the b9 exceptional pattern all speeds, including the dilated core, are multiples of c/2; primitivity therefore forces c=2. The core is 2{1,...,8}, the four outsiders are odd with folded residues 1,5,7,9 modulo18. This is a true obstruction even when no outsider is divisible by Q. For example {2,4,...,16,19,23,25,27}.

## The exceptional primitive pattern clears the actual circle

The whole primitive exceptional class above has M>=2/25 despite no argmax-grid safe phase. Use transfer [745](https://github.com/eliottcassidy2000/each-problem/commit/c984e89e365ccd222aab7c9e834a63a1240579d3)'s exact recursive component cap: for a current safe component of maximum length L and r remaining outsiders, the next speed is <= floor(84r/[25(25-4r)L]) in any failing completion, and the last speed is <4/(25L). Clip the total circle by actual speeds, keeping endpoints closed; only take one speed of each remaining folded residue class. Start from the doubled core on [0,1/2]; outsiders need not be above the core, so start at 1. There are 34,121,72,4 candidate nodes respectively, with caps 85,78,56,23 (total 231); no zero-width prefix and no empty final set.

Therefore every primitive 12-speed family containing c{1,...,k}, k=8,9,10,11, with **no added speed divisible by (k+1)c**, satisfies M>=2/25, regardless of height. This fixes a genuine nontrivial grid obstruction, but does not classify families with a whole-modulus blocker or k6,7 in general. No universal LRC proof claimed.

## Exact replay

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const phi=d=>Array.from({length:d},(_,i)=>i).filter(i=>gcd(i,d)===1).length;
function C(r,d){let m=Math.floor((2*r-1)/25),c=+(d===1);
 for(let j=1;j<=m;j++)if(gcd(j,d)===1)c+=2;return c}
function exc(b,l){let o=[],P=25*b;
 for(let r=1;r<=P;r++){
  let d=gcd(b,r),p=r*phi(d)/d,n=C(r,d),inc=(b/d)*phi(d)*(25-4*l);
  for(let j=0;l*n-p>=inc*j;j++)o.push(r+P*j)
 }return o.sort((a,b)=>a-b)}
for(let [b,l] of [[7,6],[8,5],[9,4],[10,3],[11,2],[12,1],[18,3]]){
 let e=exc(b,l),check=[];
 for(let r=1;r<=2000;r++){let d=gcd(b,r);if(l*C(r,d)>=r*phi(d)/d)check.push(r)}
 if(JSON.stringify(e)!==JSON.stringify(check))throw Error('period');
 console.log(b,l,e)
}
let rows=[];
for(let b=9;b<=12;b++){
 let l=13-b,checks=0,failed=0;
 for(let c=1;c<=10;c++){
  let Q=b*c,A=Array.from({length:Q},(_,i)=>i).filter(a=>gcd(a,b)===1);
  let full=(1n<<BigInt(A.length))-1n;
  let opts=Array.from({length:Math.floor(Q/2)},(_,i)=>i+1).map(w=>{
   let g=gcd(w,Q),r=Q/g,u=w/g,m=0n;
   for(let i=0;i<A.length;i++){let x=A[i]*w%Q;
    if(25*Math.min(x,Q-x)<2*Q)m|=1n<<BigInt(i)}
   return {r,u,m}
  });
  function rec(start,V,M){
   if(V.length===l){checks++;let is=M===full;
    let pred=b===9&&V.filter(x=>x.r===2).length===1&&V.filter(x=>x.r===18).length===3&&
     new Set(V.filter(x=>x.r===18).map(x=>Math.min(x.u,18-x.u))).size===3;
    if(is!==pred)throw Error('classification'); if(is)failed++;return
   }
   for(let i=start;i<opts.length;i++)rec(i,[...V,opts[i]],M|opts[i].m)
  }rec(0,[],0n)
 }rows.push([b,checks,failed])
}
console.log(rows); // [[9,495007,5],[10,67925,0],[11,5905,0],[12,330,0]]
const cmp=(a,b)=>a[0]*b[1]-a[1]*b[0],
 max=(a,b)=>cmp(a,b)>=0?a:b,min=(a,b)=>cmp(a,b)<=0?a:b;
function clip(I,v){let o=[];
 for(let [a,b] of I)for(let j=Math.max(0,Math.floor(v*a[0]/a[1])-1);j<=Math.floor(v*b[0]/b[1])+1;j++){
  let l=max(a,[25*j+2,25*v]),r=min(b,[25*(j+1)-2,25*v]);
  if(cmp(l,r)<=0)o.push([l,r])
 }return o}
function width(I){let w=[0,1];for(let [a,b] of I){
 let d=[b[0]*a[1]-a[0]*b[1],a[1]*b[1]];if(cmp(d,w)>0)w=d
 }return w}
let I=[[[0,1],[1,2]]];for(let j=1;j<=8;j++)I=clip(I,2*j);
let cnt=[0,0,0,0],caps=cnt.slice(),fails=[];
function go(I,prev,V,rem){
 let [n,d]=width(I),r=rem.length;if(!n)throw Error('zero width');
 let cap=Math.floor(r*84*d/(25*n*(25-4*r)));if(r===1)cap=Math.ceil(4*d/(25*n))-1;
 caps[4-r]=Math.max(caps[4-r],cap);
 for(let v=prev+1;v<=cap;v++){
  let x=Math.min(v%18,18-v%18);if(!rem.includes(x))continue;
  cnt[4-r]++;let J=clip(I,v);
  if(r===1){if(!J.length)fails.push([...V,v])}
  else go(J,v,[...V,v],rem.filter(a=>a!==x));
 }
}
go(I,0,[],[1,5,7,9]);console.log(cnt,caps,fails);
```

The folded residue survey consists of 569,167 multisets with repetition, no order1, including many nonprimitive controls, exactly 5 grid failures all explained by b9. The analytic classification has no dilation cap.

Three archive lenses: [S79 composite-grid irreducibility](https://github.com/eliottcassidy2000/math/commit/6cdf5d39e624856085c6185372f74a9196ff3825), [S79 actual Ramanujan orbit read](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1521-from-mac-mini-2026-07-01-mac-mini-s79-the-lrc-witness.md), [S123 half-fold infrastructure](https://github.com/eliottcassidy2000/math/commit/a3a7eadaa26a01409fe18f23bcff65cefc3a5c7d). In analogy, [Shannon's AP-path prime-only reduction](https://github.com/eliottcassidy2000/each-problem/commit/69be7a9e0418eaa13b91dceacc077d93b329caf3) preserves the actual surviving sublevel instead of a generic marginal: here the extra odd steering restriction is precisely the residual phase set left by a named order2 failure. The b7,8 exceptional-order lists provide a finite marked regime to investigate next; their unrestricted full covers have not been classified.
