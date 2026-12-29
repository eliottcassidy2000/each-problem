# Exact induced Hamilton gain eight and a stronger local cutoff

H denotes the number of Hamilton paths, with H(empty)=1. This continues [gain six](https://github.com/eliottcassidy2000/each-problem/commit/1ac66887fafdd4fae5c1bc11cb56e4fe964d11df), not a proof of unrestricted Chan–Pak.

**Theorem.** For induced A⊆T with H(T)−H(A)=8 the exact endpoint set is (1,9),(3,11),(5,13),(9,17),(11,19). The nonsingleton SCC core of T has order at most six, sharply. More generally, if deleting x from a strong component C of order m changes H by 2K, K≥3, then m≤2K.

## Proof of the new cutoff
Use the odd-cycle deletion identity K=Σ_D H(C−V(D)), over odd simple cycles through x, and vertex-pancyclicity of strong tournaments, as in the gain-six reference. The previous bound is m≤2K+2. If m∈{2K+1,2K+2}, exactly one rooted odd cycle of each length 3,5,...,2K+1 exists and every complement has H=1. Write O=N⁺(x), I=N⁻(x). The unique rooted triangle means there is a sole O→I arc o→i. Strongness implies each O vertex reaches o inside O, and i reaches every I vertex inside I. By the ordered SCC decomposition and a Hamilton cycle in the terminal or initial nontrivial SCC there is a Hamilton path of O ending o and one of I starting i. Suffixes/prefixes give at least one rooted odd cycle for each same-parity pair of path lengths 1≤l≤|O|,1≤k≤|I|. If both shores have size≥2, at least |O|+|I|−2≥2K−2>K such pairs occur (K≥3). Contradiction.

Hence, after taking the converse if needed, O={o}. Set U=N⁺_I(i), W=I\({i}∪U). The unique rooted 5-cycle translates to exactly one 3-vertex path starting i, so binom(|U|,2)+#(U→W)=1. Since i reaches all I and |I|≥5, W cannot be empty and there is a U→W arc. Thus U={u}, and u has exactly one outneighbor v in I−i. The complement of the rooted triangle has H=1, hence is transitive (by the same odd-cycle identity or Redei plus monotonic insertion of any triangle). In this transitive I−i, v must be sink. Every rooted path of length≥3 starts i,u,v and cannot extend, contradicting existence of the rooted 7-cycle. This proves the cutoff.

## Gain 8
For a single positive insertion, unaffected SCC Hamilton product a divides K=4 and is odd, hence a=1. The affected strong order is ≤8 by the new cutoff. Enumerating all anchored Hamilton-cycle presentations, using the gain-six method with cycle cap4, gives the following independent exact census:
```json
[{"n":3,"total":1,"surv":0,"pairs":{}},{"n":4,"total":4,"surv":0,"pairs":{}},{"n":5,"total":32,"surv":9,"pairs":{"5,13":{"count":6,"witness":[10,4,9,18,7]},"1,9":{"count":3,"witness":[10,28,25,16,1]}}},{"n":6,"total":512,"surv":8,"pairs":{"9,17":{"count":6,"witness":[2,4,9,19,39,15]},"11,19":{"count":2,"witness":[30,12,24,16,34,15]}}},{"n":7,"total":16384,"surv":0,"pairs":{}},{"n":8,"total":1048576,"surv":0,"pairs":{}}]
```
Every marked strong tournament admits an anchored Hamilton cycle. The replay counts all presentations, not classes, and checks the independent path DP gain as well. No m≥7 survivors. Thus the four single-insertion endpoints are (1,9),(5,13),(9,17),(11,19); their witnesses are given above as outgoing masks.

For arbitrary induced extensions insert one vertex at a time. Zero gains preserve the nonsingleton SCC core, as in gain-six. The earlier gain 2,4,6 endpoint lists are respectively {(1,3),(3,5)}, {(1,5),(5,9)}, {(3,9),(5,11),(9,15)}. Composing positive gains of total eight adds only (3,11). This occurs inside the strong five-site H=11 board [6,12,8,17,7], deleting 0 gives H5, and subset mask26 gives a directed triangle H3. For multiple positive steps the terminal gain6 can only reach H9 or H11, and terminal gain4 only H9; other compositions are checked from the displayed lists. H9 has core order at most6 (either two triangles, or one strong component, for which Busch’s bound at order seven excludes H9); prime H11 likewise has strong core order at most6. Single-step core order6 is attained by the displayed H17 witness. QED.

## Replay
```js
for(let n=3;n<=8;n++){
 let all=(1<<n)-1,A=new Int32Array(n),free=[];
 for(let i=0;i<n;i++)A[i]|=1<<((i+1)%n);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)
   if(!(A[i]>>j&1)&&!(A[j]>>i&1))free.push([i,j]);
 let pairs={},surv=0,total=2**free.length;
 let idx=new Int32Array(1<<n);
 for(let i=0;i<n;i++)idx[1<<i]=i;
 for(let z=0;z<total;z++){
   if(z===0) for(let [i,j] of free)A[j]|=1<<i;
   else { // consecutive Gray masks: flip the least significant 1 of z
     let [i,j]=free[31-Math.clz32(z&-z)];
     A[i]^=1<<j; A[j]^=1<<i;
   }
   let cycles=[];
   function dfs(v,used,len){
     if(cycles.length>4)return;
     if(len>=3&&len%2&&(A[v]&1))cycles.push(used);
     if(cycles.length>4||len>=7)return;
     for(let m=A[v]&~used;m;){
       let b=m&-m;m^=b;dfs(idx[b],used|b,len+1);
       if(cycles.length>4)return;
     }
   }
   for(let m=A[0];m&&cycles.length<=4;){
     let b=m&-m;m^=b;dfs(idx[b],1|b,2);
   }
   if(cycles.length>4)continue;
   let memo=new Map([[0,1]]),endMemo=new Map;
   function P(s,v) {
     let k=s*n+v;if(endMemo.has(k))return endMemo.get(k);
     if(s===(1<<v))return 1;
     let sum=0;
     for(let m=s^(1<<v);m;){
       let b=m&-m;m^=b;let u=idx[b];
       if(A[u]>>v&1)sum+=P(s^(1<<v),u);
     }
     endMemo.set(k,sum);return sum;
   }
   function H(s){
     if(memo.has(s))return memo.get(s);
     let h=0;for(let m=s;m;){let b=m&-m;m^=b;h+=P(s,idx[b])}
     memo.set(s,h);return h;
   }
   if(cycles.reduce((s,m)=>s+H(all^m),0)!==4)continue;
   let h=H(all^1),F=H(all);
   if(F-h!==8)throw Error("deletion mismatch");
   surv++;let key=h+","+F;
   pairs[key]??={count:0,witness:Array.from(A)};
   pairs[key].count++;
 }
 console.log(JSON.stringify({n,total,surv,pairs}));
}

```

Independent combinatorial proof and independent Gray-mask census agreed. The bound attacks induced positive increments, not coverage of arbitrary odd Hamilton counts. Related roots: [rooted cycles versus Hamilton quotient](https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd), [physical disjoint-pair onset](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md). The peer's [factorial rooted-triangle fence](https://github.com/eliottcassidy2000/each-problem/commit/38471caaf92678193bdf9d8a0f9685692bbf79ca) uses many rooted pairs; this exclusion instead extracts the unique crossing from a maximally sparse rooted bank.