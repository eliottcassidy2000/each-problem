# S392: exact antipodal cross-tent budget and a primitive fan charge

Source: [S392 reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-n16-antipodal-fan-proof-search-s392.md), [stored audit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/lrc_n16_antipodal_fan_proof_search_s392.out). The source gives a half-turn quotient and an imprimitive nine-fan for high dyadic owners. We prove a sharp odd-pair overlap and an exact finite strengthening of that imprimitive-fan claim.

## Antipodal formula (every even N>=4)

Let odd speeds p,q, g=gcd(p,q), a=p/g,b=q/g. Let F_p={t mod 1:||pt||<1/N}. Then the exact full-circle measure C(p,q)=|F_p intersection (F_q-1/2)| equals
[
 \frac1{2Nab}\sum_{\substack{1\le r\le ab\\r\ odd}}(2-\mathbf1_{r=ab})
 \max(0,\min(4\min(a,b),\,2(a+b)-Nr)).
]
In particular positive antipodal overlap occurs iff a+b>N/2. The reduction by g is legitimate because g is odd, so gt sees the same half-turn. In the coprime a,b model the two center banks are i/a and (2j+1)/(2b). Their differences have odd numerators mod 2ab, each occurring exactly once as i,j range over their respective centers: equality mod 2ab forces i equal mod a and j equal mod b. The positive circular distance is r/(2ab), r odd, with two signed residues for r<ab and one at r=ab. For each pair of arcs the overlap length is zero if the distance exceeds sum of radii, otherwise the smaller of twice the smaller radius and sum minus distance. Within each bank arcs are disjoint at N>=4, so these lengths add. This is exactly the displayed sum. For N=16 the first positive primitive odd pairs have a+b=10, e.g. (1,9) gives 1/36 and (3,7) gives 1/84.

## Meaning of the quotient and a sufficient marked certificate

Let G be the original closed good set and P its image on the half-circle under reduction mod 1/2. The archived Boolean formula for P is exact: first both sides must pass the even speeds (their readings coincide); then at least one side must pass all odd speeds. A point of P is equivalent to at least one original good point. Thus as an *existence* test the antipodal quotient is equivalent, not weaker; it only forgets which lift survives and merges overlaps. Its measure satisfies
[
 |P|=|G|-\tfrac12|G\cap (G+1/2)|,
\qquad |G|/2\le |P|\le |G|.
]

Let E_safe be the full-circle safe domain of the even speeds alone. An antipodal pair outside the quotient good set but inside E_safe must be blocked by two distinct odd speeds, one on each side. For each unordered pair the sum of the measures of the two orientation events on the half-circle is exactly C(p,q), because the two events exchange under the half-turn. Hence
[
 |P|\ge |E_{safe}|/2-\sum_{p<q\text{ odd}} C(p,q).
]
If the right side is positive, the original has a positive good interval. A weaker purely numerical sufficient test with e even speeds is 1/2-e/N>sum C. The pair tents use actual reduced odd ratios, not just the speed count. They do not by themselves settle the comparable-speed or many-even gates.

Exact replay: 1183 combinations N=4,6,8,14,16,18,32 and odd speeds p,q<=25. Direct sample on every cell of the denominator N*a*b integer grid (all arc endpoints lie on that grid). Every midpoint measure agreed with the tent sum. 

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let N of [4,6,8,14,16,18,32])for(let p=1;p<=25;p+=2)for(let q=1;q<=25;q+=2){
 let g=gcd(p,q),a=p/g,b=q/g,D=N*a*b,direct=0;
 for(let j=0;j<D;j++){
  let t=2*j+1,x=a*t%(2*D),y=(b*t+D)%(2*D);
  if(N*Math.min(x,2*D-x)<2*D&&N*Math.min(y,2*D-y)<2*D)direct++;
 }
 let num=0;
 for(let r=1;r<=a*b;r+=2)num+=(r===a*b?1:2)*Math.max(0,Math.min(4*Math.min(a,b),2*(a+b)-N*r));
 if(num!==2*direct)throw Error("tent");
}
```

## The first imprimitive-optimal fan: owner 64

For N=16 and owner u=64, any lower-speed cover with nine protectors is imprimitive: none contains an odd speed. Thus the *primitive* lower cover minimum is exactly ten. Upper ten follows by adding 1 to the scaled S390 nine-cover 4*{1,3,5,7,8,9,11,13,15}. Lower: every primitive bank for this pure power-of-two owner must have an odd speed. Fix each lower odd p in turn, and ask whether eight further masks can cover the remaining plus endpoints. Exact set-cover search (choose uncovered site, test every mask containing it, prune by sum of the largest available uncovered contributions, memoize state and remaining budget) rejects every one. Dominated masks can be removed among the remaining choices since the chosen odd p is retained. A single exhaustive run rejected all choices, visiting 2545 search states. The lower budget nine is already proved for all dyadic u>=16 in [S390](https://github.com/eliottcassidy2000/each-problem/commit/84b799eed7470a62a9255d6fc08d5d827a41c29e). This finite strengthening does not assert that all higher dyadic optimal fans are imprimitive.

Additional finite structural test: whenever a nine-cover contains a high-valuation p with gcd(p,u)>u/16, the other eight must partition the odd-index plus endpoints (S390 capacity). An exact disjoint-cover scan containing any primitive odd p is successful at u=16,32, but impossible at u=64,128,256,512. This excludes primitive nine-banks with such a high gate in that range, not nine low-gate banks for all higher u. In particular the source's displayed scaled fan is not assumed to exhaust the possibilities.

Compact lower-replay for u=64:

```js
const N=16,u=64,all=(1n<<64n)-1n,M=[];
for(let p=1;p<u;p++){let m=0n;for(let j=0;j<u;j++){let x=p*(N*j+1)%(N*u);if(Math.min(x,N*u-x)<u)m|=1n<<BigInt(j)}M.push([p,m])}
let A=M.filter(([p,x],i)=>!M.some(([q,y],j)=>j!==i&&(x&y)===x&&(x!==y||q<p)));
let by=Array.from({length:u},(_,i)=>A.filter(x=>x[1]>>BigInt(i)&1n));
const pc=x=>{let n=0;while(x){x&=x-1n;n++}return n};
let seen=new Map,steps=0;
function go(st,left){
 steps++;if(st===all)return true;if(!left||seen.get(st)>=left)return false;seen.set(st,left);
 let c=null,un=all^st,top=[];
 for(let[p,m]of A){let k=pc(m&un);if(top.length<left||k>top[top.length-1]){
  top.push(k);top.sort((a,b)=>b-a);top.length=Math.min(top.length,left)
 }}
 if(top.reduce((a,b)=>a+b,0)<pc(un))return false;
 for(let i=0;i<u;i++)if(un>>BigInt(i)&1n){let t=by[i];if(!c||t.length<c.length)c=t}
 c=c.slice().sort((a,b)=>pc(b[1]&un)-pc(a[1]&un));
 for(let[p,m]of c)if(go(st|m,left-1))return true;return false;
}
for(let[p,m]of M.filter(x=>x[0]%2))if(go(m,8))throw Error("primitive nine-bank");
console.log(steps);
```

Archive ties: [S391 odd-payload seven-bank](https://github.com/eliottcassidy2000/each-problem/commit/27d0e49c739c986a81451206d1222507ee7173a2), [S389 dyadic debt ledger](https://github.com/eliottcassidy2000/each-problem/commit/542742884d815bbcce46983b1c6eb3b5e20b6e1c), [S388 arbitrary denominator-sieve obstruction](https://github.com/eliottcassidy2000/each-problem/commit/4fb4384a6f144b7f49a196c254e4d695afa57023). These are exact restrictions on the proof route, not a solution to n=16.
