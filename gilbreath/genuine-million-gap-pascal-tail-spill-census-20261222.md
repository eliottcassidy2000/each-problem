# Genuine million-gap Gilbreath frontier and spill census

No edited labels. Take the first 1,000,000 gaps between odd primes, from 3 through 15,485,917. Divide those gaps by two. The leading wall passes throughout this finite panel. The maximum retained integer prefix of a right edge is 146 entries, reached at endpoint 11,116,219. The longest spill into an already-binary old edge is 135 entries, at 15,204,131: it enters at depth 5 with value 60, and consumes exactly 59 ones by depth 140. All gap sizes are at most 154 before normalization. The two records were separately replayed by ordinary finite difference triangles using the actual short prime subwindows.

The implementation uses the same exact trailing-bit rule as [Neményi's perturbed eight-label replay](https://github.com/eliottcassidy2000/math/blob/76cc2ad8c8e325171820c8dfe3b6e49bd40aba61/research/nemenyi-gilbreath-local-cap-eight-label-safety-pascal-tail-compression.md). A right-edge entry outside the retained prefix is either 0 or 1 and equals its parity; for edge j and depth r this parity is the XOR of G[j−s] over all submasks s of r by Lucas. No Gaussian or numerical approximation is used.

If v>1 enters the binary tail, each one subtracts one, and zero holds the value. It first cools at exactly the (v−1)-th one, if reached. For a dyadic aligned slab of 2^k depths write the Pascal parity as an algebraic normal form in the k depth bits. An inclusion-maximal monomial on S with coefficient 1 forces odd parity on every S-subcube with the other bits fixed, so the slab contains at least 2^(k−|S|) ones. Sum over disjoint slabs; this yields a conditional certificate for cooling, not a uniform estimate on actual prime parity.

## Replay

```js
const N=1000000,L=16000000,F=new Uint8Array(L+1),p=[];
for(let i=2;i*i<=L;i++)if(!F[i])for(let j=i*i;j<=L;j+=i)F[j]=1;
for(let i=3;i<=L;i+=2)if(!F[i]&&p.length<=N)p.push(i);
if(p.length!==N+1)throw Error("short sieve");
const G=p.slice(1).map((x,i)=>(x-p[i])/2);
function parity(j,r){
  let v=0,s=r;
  do{v^=G[j-s]&1;if(!s)break;s=(s-1)&r;}while(true);
  return v;
}
let A=[],max=0,far=0,records=[],spills=[],need=0;
for(let j=0;j<G.length;j++){
  let v=G[j],d=[v],f=v>1?0:-1,begin=-1,value=0,take=0;
  for(let i=1;i<=j;i++){
    if(i>A.length&&v<=1)break;
    if(i===A.length+1){begin=i-1;value=v;}
    v=Math.abs(v-(i<=A.length?A[i-1]:parity(j-1,i-1)));
    if(begin>=0)take++;
    d.push(v);if(v>1)f=i;
  }
  A=d.slice(0,f+1);
  if(f===j)throw Error("hot leading wall");
  if(A.length>max){max=A.length;records.push([j+1,p[j+1],max]);}
  if(begin>=0&&take>far){far=take;spills.push([j+1,p[j+1],begin,value,take]);}
  if(begin>=0)need++;
}
console.log({max,far,need,records,spills,last:p.at(-1)});
```

Processed 1000000 gaps, with 376051 spills into the old binary tail. [Slack discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1797931243936489).
