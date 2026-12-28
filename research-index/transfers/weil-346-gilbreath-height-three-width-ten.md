# Transfer 346 — Gilbreath universal entry at height three through width ten

Source: [Automata, arithmetic and geometry, Oct19 session map](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/automata_arithmetic_geometry_session_20261019/SESSION_MAP.md), chronological index4991. Inherited [binary entry note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/gilbreath_binary_entry_20261019/BINARY_ENTRY_AND_EXACT_MIXING.md) proves ell(3,F)≤2F and checks equality through F=4. Open at all widths.

Extend the finite exact minimum to every width F=5..10: ell(3,F)=2F. A shortest word at each width is 1 followed by F−1 zeros, repeated twice. The universal upper bound is the source's maximum-rigidity lemma applied twice. The lower is a complete subset-BFS, not a randomized test.

Optimization: retain only the nonbinary part of each image set, because binary states cannot become nonbinary under binary forcing. Two such sets with identical images are exactly continuation-equivalent for the universal entry test. The empty set is success. Encode x_i∈{0,1,2,3} as base-four digits, precompute both signed integer absolute-difference transitions, and deduplicate sorted image arrays globally. Expand a breadth layer completely before the next, stop on the first empty image. No pruning except exact equality and removal of forward-invariant binary states. At every depth <2F the complete layer has no empty image.

Receipts (F, first word, #new states per layer through first success, transition visits):
[{"F":5,"found":"1000010000","sizes":[1,2,4,8,16,28,44,61,89,73,44],"checks":34333},{"F":6,"found":"100000100000","sizes":[1,2,4,8,16,32,56,82,114,188,180,186,124],"checks":168873},{"F":7,"found":"10000001000000","sizes":[1,2,4,8,16,32,64,112,160,240,330,364,419,480,404],"checks":777077},{"F":8,"found":"1000000010000000","sizes":[1,2,4,8,16,32,64,128,208,320,496,660,804,936,1163,1384,591],"checks":3608471},{"F":9,"found":"100000000100000000","sizes":[1,2,4,8,16,32,64,128,256,448,672,976,1256,1560,2000,2361,3177,2191,1454],"checks":15388531},{"F":10,"found":"10000000001000000000","sizes":[1,2,4,8,16,32,64,128,256,512,832,1232,1656,2136,2736,3616,4712,7076,5038,4796,3480],"checks":65355585}]

Replay implementation:
```js
function shortest(F){
  const N=4**F, T=[new Uint32Array(N),new Uint32Array(N)], B=new Uint8Array(N);
  for(let x=0;x<N;x++){
    let a=[],z=x;for(let i=0;i<F;i++){a.push(z%4);z>>=2}
    B[x]=a.every(v=>v<2);
    for(let b=0;b<2;b++){let t=0;for(let i=0;i<F;i++)t|=Math.abs(a[i]-(i===F-1?b:a[i+1]))<<(2*i);T[b][x]=t}
  }
  let q=[{a:Uint32Array.from(Array.from({length:N},(_,i)=>i).filter(i=>!B[i])),w:""}],
      seen=new Set(),stamp=new Uint32Array(N),u=0;
  while(q.length){let next=[];for(const {a,w} of q)for(let b=0;b<2;b++){
    ++u;let list=[];for(let x of a){let t=T[b][x];if(!B[t]&&stamp[t]!==u){stamp[t]=u;list.push(t)}}
    if(!list.length)return w+b;
    list.sort((x,y)=>x-y);let key=list.join(",");
    if(!seen.has(key)){seen.add(key);next.push({a:Uint32Array.from(list),w:w+b})}
  }q=next;}
}
```
Code uses integer indexing, valid for F≤10 as tested. This supports but does not prove the all-width conjecture. Prime input, infinite-width, and speed of shortest forcing beyond M=3 are separate. Parallel to the peer's [four-clock minimal decoder](https://github.com/eliottcassidy2000/math/commit/11e25eb647f5c42bc95a2430178a259e8aee542d): exact image states, not a scalar parity register, certify the finite deadline.
