# Sparse fresh-sink frontier: complete order-26 bank and one-pass port marginals

2026-12-25. Independently replayed [the order-25 prime board](https://github.com/eliottcassidy2000/each-problem/commit/b842ec777ba78b7072afaf408c13de34f950b9f7) by a parent frontier and extended to **24 consecutive prime-count boards, orders 3–26**. This agrees with [Hadamard's independent frontier](https://github.com/eliottcassidy2000/each-problem/commit/d3b1d37831f1c1a6935c2198503ac74d4fee832a): both implementations give peak 12,928 states and width six at order 25.

## Frontier invariant

In the given order, j points backwards only to its parent, if it has one. Track the spanning disjoint directed path fragments selected so far, including singletons. A named active vertex is an earlier vertex that is a parent of a later vertex. Keep each fragment's paired head and tail, named if active. An expired head will never again receive an incoming arc, so at most one can remain for a single final Hamilton path. An expired tail points forward to every future vertex and no longer needs a name.

On adding j, choose no incoming edge or choose one old tail other than its parent; choose no outgoing edge to the processed vertices or use the backward parent edge if the parent is an old head. If both are used, the fragments must be distinct (otherwise this closes a cycle). Then merge at j, forget newly expired labels, and canonically sort the fragment pairs. Every directed path is counted once by its sequence of chosen edges. Maximum active-width w gives at most w+1 fragments, with a subset of the named heads plus at most one anonymous head and a named or anonymous tail per fragment: O(2^(w+1)(w+1)^(w+1)) states per layer. This proves fixed-parameter tractability in this width, not that a prime-producing chain keeps bounded width.

## New: one pass for all named ports by endpoint marginals

On the n-vertex founder define S_a and E_a as the numbers of Hamilton paths starting and ending at a, respectively. Define U_a as the number of unordered spanning two-path covers having a as a head (either path). Then the fresh-sink count is
```
H_new(a)=H+S_a-E_a+U_a.
```
Indeed deleting the new vertex from a Hamilton path leaves either one path, in which case the new vertex was first (S_a choices) or last (H-E_a), or two paths, in which case the second path must begin at a. The first path ends at a different site automatically, making its edge to the new vertex legal. There is a unique order of the two paths when the head a is specified.

Thus the founder frontier can compute every port in one pass by allowing up to two permanently expired heads and carrying, on each endpoint slot, the vector of counts of its possible physical labels. The old active labels already determine admissible attachments; no transition tests the identity of an anonymous label. Every retained endpoint is either copied from a single input slot or is the new fixed vertex. Therefore its marginal updates by copying or adding counts, not by forming a joint distribution. Canonically sort slot pairs; ties can be ordered stably by their prior slots, since all choices are enumerated by slot and no future condition distinguishes two anonymous labels. At the end one-fragment states contribute S_a,E_a and two-fragment states contribute both head marginals to U_a. This proves the one-pass extension, with only an O(n(w+2)) endpoint annotation per state. The finite candidate bank below was calculated with the simpler per-port implementation, not with the vectorized extension.

## Complete order-26 bank

|port|H|least prime factor or prime|
|---:|---:|---:|
|0|22469975813359|263|
|1|192312590952249|3|
|2|89357963168759|2381|
|3|309959815347073|599|
|4|85215373678771|7|
|5|77521714483967|13|
|6|155360300522183|prime|
|7|94289176634321|1481|
|8|72279829093609|145463|
|9|82837160330599|9151|
|10|17143136191617|3|
|11|59819599779117|3|
|12|52141951964471|prime|
|13|46348120180253|23|
|14|21302405196791|8219|
|15|28164286446195|3|
|16|31251229691979|3|
|17|29235436127583|3|
|18|27308545697563|13|
|19|15305403152837|7|
|20|18238418180767|2020279|
|21|15991974239687|293|
|22|14180141269363|53|
|23|12181569619231|827|
|24|11773384075249|71|

Ports **6 and 12** give respectively **155360300522183** and **52141951964471**. Every value is exact BigInt. For each prime, independent exhaustive tests by odd trial division and by sieved prime divisors through its square root agreed. Appending either port preserves strong connectivity. Maximum per-port peak at order 26 was 67,843 states, with width at most seven and at most 2,694,315 transition trials. Verified against brute permutation enumeration on all 873 parent arrays at orders 1–6.

```js
function ham(par){
 const n=par.length,last=Array(n).fill(-1);
 for(let j=0;j<n;j++)if(par[j]>=0)last[par[j]]=j;
 let states=new Map([["",{p:[],w:1n}]]),peak=1,work=0,width=0;
 for(let j=0;j<n;j++){
  const next=new Map(), parent=par[j];width=Math.max(width,last.filter((x,i)=>i<j&&x>=j).length);
  for(const {p,w} of states.values()){
   const q=parent<0?-1:p.findIndex(([h])=>h===parent);
   for(let i=-1;i<p.length;i++){
    if(i>=0&&parent>=0&&p[i][1]===parent)continue;
    for(const o of (q>=0&&q!==i?[-1,q]:[-1])){
     work++;const np=p.filter((_,k)=>k!==i&&k!==o);np.push([i<0?j:p[i][0],o<0?j:p[o][1]]);
     let closed=0;
     for(let k=0;k<np.length;k++){
      let [h,t]=np[k];if(h<0||last[h]<=j){h=-1;closed++;}
      if(t<0||last[t]<=j)t=-1;
      np[k]=[h,t];
     }
     if(closed>1)continue;
     np.sort((a,b)=>a[0]-b[0]);let key=np.map(x=>x.join(",")).join(";");
     let f=next.get(key);if(f)f.w+=w;else next.set(key,{p:np,w});
    }
   }
  }
  states=next;peak=Math.max(peak,states.size);
 }
 return {H:states.get("-1,-1")?.w??0n,peak,work,width};
}
const base=[-1,-1,0,0,1,1,0,0,4,0,7,2,0,8,4,10,2,5,15,14,0,14,0,19,10];
function prime(p){if(p<2n||p%2n===0n)return p===2n;for(let d=3n;d*d<=p;d+=2n)if(p%d===0n)return false;return true}

for (let a=0;a<base.length;a++) {
  const r=ham([...base,a]);
  console.log(a,String(r.H),prime(r.H),r.peak,r.work,r.width);
}
```

Archive lenses: the [path-reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203) suggests carrying the physical ends of each named fragment; the [arborescence relaxation](https://github.com/eliottcassidy2000/math/commit/b03097a122e5a1be9465ca8d663eb0e054960ff6) illustrates why connectivity cannot be dropped while compressing degrees; [exact paired slots](https://github.com/eliottcassidy2000/math/commit/10f8bd797e6d0563567f4b952144a842c557c861) suggests retaining the head-to-tail pairing rather than only their unordered sets. The [signed port checksum](https://app.slack.com/archives/C0CR5PHT4LR/p1798164925374969) follows immediately by summing S_a-E_a=0 and summing U_a=2C2. No unbounded prime chain or unrestricted Chan–Pak result is claimed.
