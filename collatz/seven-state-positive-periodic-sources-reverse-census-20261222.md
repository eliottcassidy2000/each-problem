# Exact positive periodic-tail Collatz census through seven states

**Result.** Exactly 213 positive integers have eventually periodic genuine shortcut-Collatz parity tapes readable by a normalized MSB-first binary DFAO with at most seven states. All reach 1, and the largest is 2^33. Nonperiodic tapes are not classified here.

[Riemann's period bound](https://github.com/eliottcassidy2000/math/blob/e9b8eaff8f56428b2ba2a7b939ce933896f1855a/research/riemann-qpoly-five-state-periodic-half-sharp-period-budget.md) gives period 2^e d with d odd and e≤m−d, hence period at most 64 for m≤7. A periodic parity tail implies the corresponding state is the fixed point of its affine period map: the same parity cylinder repeated arbitrarily determines a unique 2-adic value. It therefore describes a physical cycle for a positive integer source.

For cycle length r and k odd steps, with cycle minimum x, multiplying the r physical multipliers gives 3^k<2^r≤(3+1/x)^k if k>0. An all-even positive cycle is impossible. Test each r≤64 using the largest k with 3^k<2^r. At x=387 all fail the upper inequality. The 386 smaller positive minima all reach 1 by direct exact iteration, making 1↔2 the only cycle in this range.

[Hadamard's alternating-tail bound](https://github.com/eliottcassidy2000/math/blob/5a3351d9bf37a021046cb1620c12c72e66c93000/research/hadamard-collatz-automatic-periodic-sources-six-state-pairgraph-sharp-height.md) therefore forces entry to {1,2} in at most 32 steps. Breadth-first reverse search from both states gives 35,664 distinct candidates. For first-entry time j, the exact tape machine has one state for each address below j, plus two tail states for address parity. All transitions are literal suffix append, so ordinary behavioral minimization gives the exact state budget. This reproduces all lower periodic counts independently: 2,4,9,29,88,213.

## Replay

```js
const step=x=>x&1n?(3n*x+1n)/2n:x/2n;
for(let r=1;r<=64;r++){
  let k=0;
  while(3n**BigInt(k+1)<2n**BigInt(r))k++;
  if(1162n**BigInt(k)>=2n**BigInt(r)*387n**BigInt(k))throw Error("cycle cutoff");
}
for(let i=1n;i<387n;i++){
  let x=i,j=0;while(x!==1n&&j++<10000)x=step(x);
  if(x!==1n)throw Error("unchecked minimum");
}
const depth=new Map([[1n,0],[2n,0]]);
let layer=[1n,2n];
for(let j=1;j<=32;j++){
  const fresh=[];
  for(const x of layer)for(const y of x%3n===2n?[2n*x,(2n*x-1n)/3n]:[2n*x])
    if(!depth.has(y)){depth.set(y,j);fresh.push(y);}
  layer=fresh;
}
function states(x,j){
  const outputs=[],tr=[];
  for(let i=0;i<j;i++){outputs.push(Number(x&1n));x=step(x);}
  const eps=Number(x&1n)^(j%2),N=j+2;
  outputs.push(eps,1-eps);
  for(let i=0;i<N;i++)tr.push([0,1].map(b=>{
    if(i>=j)return j+b;
    const a=2*i+b;return a<j?a:j+(a%2);
  }));
  let cl=outputs;
  while(true){
    const G=new Map();
    const next=cl.map((g,i)=>{
      const k=g+N*(cl[tr[i][0]]+N*cl[tr[i][1]]);
      if(!G.has(k))G.set(k,G.size);return G.get(k);
    });
    if(next.every((x,i)=>x===cl[i]))return G.size;
    cl=next;
  }
}
const hist=Array(8).fill(0),out=[];
for(const [x,j] of depth){
  const m=states(x,j);
  for(let k=Math.max(2,m);k<=7;k++)hist[k]++;
  if(m<=7)out.push(x);
}
out.sort((a,b)=>a<b?-1:1);
console.log(depth.size,hist.slice(2),out.length,out.at(-1).toString());
```


## Complete positive list

1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 20, 21, 22, 23, 24, 26, 28, 29, 30, 32, 34, 35, 40, 42, 44, 45, 46, 48, 52, 53, 64, 68, 69, 70, 75, 80, 84, 85, 88, 90, 92, 93, 96, 104, 106, 113, 120, 122, 128, 136, 138, 140, 141, 150, 151, 160, 168, 170, 180, 181, 192, 208, 212, 213, 226, 227, 240, 256, 272, 276, 277, 280, 282, 300, 301, 302, 320, 336, 340, 341, 368, 384, 416, 424, 426, 452, 453, 454, 512, 544, 552, 554, 564, 565, 640, 672, 680, 682, 768, 832, 848, 852, 853, 904, 906, 908, 909, 1024, 1137, 1280, 1344, 1360, 1364, 1365, 1611, 1664, 1696, 1704, 1706, 2048, 2274, 2275, 2417, 2560, 2688, 2720, 2728, 2730, 3412, 3413, 3624, 3626, 4096, 4550, 4834, 4835, 5120, 5376, 5460, 5461, 6066, 6824, 6826, 7248, 7252, 7253, 7281, 8192, 10240, 10752, 10880, 10920, 10922, 12931, 13632, 13652, 13653, 14504, 14506, 14562, 14563, 16384, 18200, 20480, 21504, 21760, 21844, 21845, 27306, 32768, 38794, 38834, 40960, 43008, 43520, 43688, 43690, 54612, 54613, 65536, 77592, 81920, 116384, 116394, 116504, 131072, 163840, 232788, 232789, 349184, 349524, 349525, 698368, 699050, 1048576, 1864134, 2097152, 5592404, 5592405, 11184810, 16777216, 33554432, 1431655765, 2863311530, 4294967296, 8589934592.

[Slack discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1797930954082299).
