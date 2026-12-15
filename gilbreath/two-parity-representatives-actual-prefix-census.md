# The two parity representatives on genuine prefixes

[Prospective right-edge ceilings](https://github.com/eliottcassidy2000/math/blob/351f6f312fad05c05af4482846b35a7abd77f9aa/research/gilbreath-genuine-prospective-reset-ceilings.md) and [same-parity reentry](https://github.com/eliottcassidy2000/math/blob/286b1e99df4938d686fc611cb3121afedb207c71/research/gilbreath-64-fold-split-parity-reentry-through-ten-million.md) determine when the genuine next gap merges with a canonical trial gap. This does not say where the trial goes. Test the distinct obligation: for a prefix ending at an odd prime p≥5, append p (gap zero) or p+2 (gap two, not assumed prime) and compute the full leading apex.

**Finite result:** both trials give apex 1 at every one of 25,994 tested endpoints, keeping the next genuine prime below 300,000. This checks both synthetic values, not just the branch chosen by the true gap. It does not establish an infinite result.

The prefix-good hypothesis is not enough even if all supplied entries are prime. The nonconsecutive list 2,3,5,7,11,19,29 has all previous leading apices equal to one. Its right edge excluding the 29 itself, ordered shallow to deep, is (10,2,2,0,0,1). The two trial gaps give 5 and 3, respectively. Thus observing the prior leading wall and knowing every supplied entry is prime is insufficient; using consecutiveness is essential to this possible approach. Already for an arbitrary positive even gap tape with good wall, the seed 1 followed by gaps 2,4,6 has right edge (6,2,0,1), and the zero trial gives 3.

**No fixed merger depth will suffice even if the two representative apices are controlled.** Use [Weil's bounded cluster with a genuine long gap](https://github.com/eliottcassidy2000/math/blob/f73a4a3318847b9cf7a3f238d5c62d3ab1d7abe0/research/weil-gilbreath-unbounded-hot-columns-and-modular-rectangles.md) with D+1 primes in the cluster. The preceding D centers in half-gap units are bounded by some A, while the next actual half-gap g is arbitrarily large. At depth D the true orbit is still ≥g−DA if g>DA, whereas the 0 and 1 trial registers stay in [0,max(1,A)] throughout. This supplies infinitely many true gaps that have not merged with *either* representative by any prescribed fixed depth, including gaps which a same-parity reentry test cannot rescue there. It does not preclude eventual merger or leading apex 1. The missing infinite proof has two genuinely separate obligations: certify the representative values and control moving-depth transport of the actual gap.

## Replay

```js
function scan(N){
let s=new Uint8Array(N+1),P=[];for(let p=2;p*p<=N;p++)if(!s[p])for(let k=p*p;k<=N;k+=p)s[k]=1;for(let p=2;p<=N;p++)if(!s[p])P.push(p);
let row=new Uint32Array(P.length), C={}, fail=[], conditioned={},near=[];
for(let i=0;i<P.length-1;i++){
let v=P[i];for(let j=0;j<=i;j++){let old=row[j];row[j]=v;v=Math.abs(v-old)}
if(i<2)continue;
let g=P[i+1]-P[i],p=P[i], x=0,y=2;
for(let j=1;j<=i;j++){x=Math.abs(x-row[j]);y=Math.abs(y-row[j]);}
const key=x+","+y;C[key]=(C[key]??0)+1;
const clas=g%4===0?x:y;if(clas!==1&&fail.length<8)fail.push({p,g,x,y,clas}); 
if((x!==1||y!==1)&&near.length<20)near.push({p,g,x,y});
if((x!==1||y!==1)&&i>=65){
let l=0,u=g/2;for(let j=1;j<=64;j++){let a=row[j]/2,L=Math.abs(l-a),U=Math.abs(u-a);l=l<=a&&a<=u?0:Math.min(L,U);u=Math.max(L,U);}let k=(u-l===1?"collapsed64":"not64")+"/"+key;conditioned[k]=(conditioned[k]??0)+1;
}
}return {n:P.length-3,C,near,fail,conditioned};
}
console.log(scan(300000));
```
