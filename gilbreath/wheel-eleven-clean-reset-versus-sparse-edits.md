# The clean-label cost of sparse resets on wheel eleven

In the [sparse wheel reset model](https://github.com/eliottcassidy2000/each-problem/blob/798182b4386329ce31d676a7c78a1dc8d8a11ec3/gilbreath/odd-wheel-one-period-four-sign-reset.md), use a unit scale and normalized states (g,a) modulo 11. At step i use phase c+i, update g by ±(c+i), then add the new g to a. A flip chooses + instead of the all-minus baseline. A bad label is an intermediate a=0. Start and terminal labels are nonzero.

One period, phase c=0, start (0,3), end (8,1): one flip at i=4 suffices without a label cap, but **six** are required to keep every intermediate label nonzero. The one-edit word is 00010000000, with label zero only at i=8. A six-edit clean word is 10100101110, yielding labels 4,3,5,3,7,6,9,9,7,4,1. For flip counts 0 through 11 the minimum number of bad labels is
```
unreachable,1,1,1,1,1,0,0,1,unreachable,unreachable,unreachable.
```
The zero phase at step 11 changes the reported flip count but not a state. Removing that redundant choice changes none of the optima.

The full one-period census has 133,100 ordered phase/start/end triples with nonzero entrance and exit labels. Every endpoint is reachable without the cap. Exactly 19,302 cannot be reached with the cap, including c=0, start (0,1), end (1,1). Among the rest, the additional clean flip cost has histogram
```
cost       0      1      2      3     4     5    6    10
count  59307  20976  15777  12326  2876  1794  662   80
```
The 10-cost maximum occurs, for example, at c=0 with start and end (8,1): the all-minus return has no flips, whereas the clean return requires flipping all ten nonzero phases.

## Exact replay

Both the local frontier and the census are computed by enumerating every sign word. This is the finite clock model, not a result about consecutive primes or the infinite leading-one wall.

```js
const D=11,I=127,mod=x=>(x%D+D)%D;
const hist=new Map(),local=Array(12).fill(I);
let missing=0;
for(let c=0;c<D;c++)for(let g=0;g<D;g++)for(let a=1;a<D;a++){
  const free=new Int8Array(121).fill(I),clean=new Int8Array(121).fill(I);
  for(let w=0;w<1<<D;w++){
    let h=g,v=a,k=0,z=0;
    for(let i=1;i<=D;i++){
      const b=w>>(i-1)&1;
      h=mod(h+(2*b-1)*(c+i));v=mod(v+h);k+=b;z+=v===0;
    }
    if(!v)continue;
    const j=D*h+v; free[j]=Math.min(free[j],k);
    if(!z)clean[j]=Math.min(clean[j],k);
    if(c===0&&g===0&&a===3&&h===8&&v===1)local[k]=Math.min(local[k],z);
  }
  for(let h=0;h<D;h++)for(let v=1;v<D;v++){
    const j=D*h+v;
    if(free[j]===I)throw Error("unreachable without cap");
    if(clean[j]===I)missing++;
    else{
      const t=clean[j]-free[j];
      hist.set(t,(hist.get(t)||0)+1);
    }
  }
  if(c===0&&g===0&&a===1&&clean[D+1]!==I)throw Error("missing");
  if(c===0&&g===8&&a===1&&(free[89]!==0||clean[89]!==10))throw Error("sharp");
}
if(missing!==19302||String(local)!=="127,1,1,1,1,1,0,0,1,127,127,127"||
 String([...hist].sort((a,b)=>a[0]-b[0]))!==
 "0,59307,1,20976,2,15777,3,12326,4,2876,5,1794,6,662,10,80")throw Error("census");
```
