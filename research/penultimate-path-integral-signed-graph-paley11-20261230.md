# Penultimate forbidden rows form an integral signed graph in every oriented graph
2026-12-30. Answer to the marked modular Paley rank question after https://github.com/eliottcassidy2000/each-problem/commit/9067e2ee49fdeb3d0823cf492663f953de27a3ff. Distinct-vertex convention.

At degree n−2 each allowed word has n−1 distinct vertices and omits one vertex. A forbidden face at degree n−3 omits exactly two vertices. It must have exactly one forbidden adjacency, because deleting a single interior vertex creates at most one. Its insertion position j is uniquely determined by that bad adjacency. Exactly two possible source words exist: insert either omitted vertex, and keep the other omitted. Some candidates need not be allowed, so a nonzero forbidden row contains one or two entries, both with sign (−1)^j.

There is a canonical integral column sign twist after choosing any fixed labeling of the vertices. Append the omitted vertex at the end to make each allowed word a full permutation; multiply its coefficient by the sign of that permutation. The two candidate columns of a two-entry forbidden row differ in their completed permutations by the transposition of the inserted and omitted labels, and thus have opposite twisted signs. Consequently each forbidden row now enforces either x_i=0 or x_i=x_j, with no coefficient other than ±1. The allowed raw columns form a graph with edges joining the two-column rows, and grounded vertices for single-column rows.

It follows that Ω_(n−2) has a basis indexed by ungrounded connected components, each represented by the sum of its sign-twisted columns. This is exact over Z and every field. No characteristic-2 or odd-characteristic jump is possible in this penultimate forbidden-row rank. The basis survives reduction at every prime, and the forbidden row map has only unit Smith factors. This general theorem does not assert penultimate homology vanishes.

## Paley 11 exact replay
The following union-find census gives 173195 raw columns, 578050 forbidden rows (468050 singletons, 110000 two-column rows). There are 61215 grounded components and 1980 free components, of sizes 1,2,3,4 with counts 990,330,550,110. Thus dim Ω_9=1980 in EVERY characteristic. On the free C11 translation action the root-fiber rank is 180, and the equivariant top split removes rank30, leaving rank150 over F11[C11]. This independently justifies the previously conditional rank at characteristic11, not just characteristic89.

```js
let n=11,m=(1<<n)-1,a=Array.from({length:n},(_,i)=>[1,3,4,5,9].reduce((s,d)=>s|1<<((i+d)%n),0));
let rows=new Map(),cols=0,p=[],dead=[],par=[];
function find(i){while(p[i]!==i){p[i]=p[p[i]];i=p[i]}return i}
function unite(x,y){x=find(x);y=find(y);if(x!==y){p[y]=x;dead[x]=dead[x]||dead[y]}}
function walk(w,mask){
 if(w.length===n-1){
  let c=cols++;p.push(c);dead.push(false);
  let miss=31-Math.clz32(m^mask),perm=w.concat(miss),inv=0;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)inv^=+(perm[i]>perm[j]);
  par.push(inv);
  for(let j=1;j<w.length-1;j++)if(!(a[w[j-1]]>>w[j+1]&1)){
   let face=w.filter((_,k)=>k!==j),key=face.reduce((s,i)=>s*n+i,0);
   let old=rows.get(key);
   if(old===undefined)rows.set(key,c);
   else{if(old<0||par[old]===inv)throw Error("row");unite(old,c);rows.set(key,-1)}
  }
  return;
 }
 let avail=a[w.at(-1)]&~mask;
 while(avail){let b=avail&-avail;avail^=b;walk(w.concat(31-Math.clz32(b)),mask|b)}
}
for(let i=0;i<n;i++)walk([i],1<<i);
let singles=0;
for(let c of rows.values())if(c>=0){dead[find(c)]=true;singles++}
let free=0,killed=0,h={},counts=new Map();
for(let i=0;i<cols;i++){let r=find(i);counts.set(r,(counts.get(r)||0)+1)}
for(let [r,z] of counts){if(dead[r])killed++;else{free++;h[z]=(h[z]||0)+1}}
console.log({cols,rows:rows.size,singles,free,killed,h,rootRank:free/11});
```
Root action fact: any forbidden row retains the first vertex, hence the forbidden matrix splits into root blocks and translation sends them to one another. The earlier equivariant top contraction gives a projective, therefore free, complement over the local group ring. The sign twist can also be used as a graph basis before computing that lower differential; its actual homology remains separate.
