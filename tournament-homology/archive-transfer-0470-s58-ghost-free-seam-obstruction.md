# Transfer 470 (S58): ghost-free homology can still have an invisible child

[S58](https://github.com/eliottcassidy2000/math/commit/a738ca1d696da2bc8bd27d575454a6bd577b93b9) identifies the pure-through-v cycle gap with the codimension of projected boundaries. It reports the ghost property failing rarely at n=8. We refine it by splitting the two genuinely distinct obstructions and give an integral counterexample to the tempting general inference that ghost-free plus equal positive Betti groups implies injectivity.

Use any field, or Z with modules in place of vector spaces. In the raw allowed-path space for T at degree k, let P keep the coordinates not containing v. Let U=T−v. Write Z=ker raw boundary D_k, B=im legal boundary in degree k (boundaries whose forbidden rows cancel), and let H=Z/B. Define:
    I = image of H_k(U) in H_k(T);
    G = image in H of pure-through-v cycles in Z∩ker P.
The raw restriction P is not a chain map. Nevertheless it has an induced **seam quotient map**
    H → ∂P(Z)/∂P(B),
well-defined since changing by a parent boundary changes the numerator by ∂P(B). Here ∂ is the raw child boundary, including forbidden faces, not a projected allowed-row differential. Its kernel is precisely I+G. Indeed if ∂P(z)=∂P(b) for b∈B, then P(z−b) is an allowed raw child chain with zero full boundary, hence a child cycle. The difference z−b−P(z−b) is a parent cycle supported through v only. Conversely both actual child cycles and pure-through-v cycles map to zero. This proves the exact all-order identity
    H/(I+G) ≅ ∂P(Z)/∂P(B).
So there are two different ways to miss a class: a pure through-v ghost, or a nonzero seam even after old-support projection. The latter cannot be found by just measuring H or the ghost space. Also the quotient projection H→P(Z)/P(B) has kernel G, giving S58's identity at any dimension.

## Raw-rank ghost formula
Let A_tv be allowed degree-k count containing v, and D_k(tv) the full boundary on just those columns. In raw degree k+1 split the rows into forbidden F, old allowed O, and through-v allowed N. Then
    dim G = A_tv − rank D_k(tv) − rank D_(k+1) + rank [F;O].
Indeed dim pure-through-v cycles is the first difference; old-free parent boundaries are N(ker[F;O]), of rank rank D_(k+1)−rank[F;O]. This is the complementary stack to the [four-rank child-inclusion kernel](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece).

## Exactly ghost-free invisible card
For the same eight-vertex board with outneighbor masks [62,164,88,98,202,212,131,13], degree3 parent H=Z. The positive child cards are exactly v=0,4,5, all Z. At v0 inclusion=0; at v4,v5 inclusion is integral isomorphism by the [transfer 467 unit-pivot deck](https://github.com/eliottcassidy2000/each-problem/commit/4a7196829164f368bc062613eba6988047796b33). Every ghost dimension is zero, over every field, by signed unit-pivot elimination:
v=0: A_tv=129, rank D3(tv)=126, rank D4=512, rank[F;O]=509, dim G=0
v=1: A_tv=129, rank D3(tv)=124, rank D4=512, rank[F;O]=507, dim G=0
v=2: A_tv=129, rank D3(tv)=124, rank D4=512, rank[F;O]=507, dim G=0
v=3: A_tv=129, rank D3(tv)=124, rank D4=512, rank[F;O]=507, dim G=0
v=4: A_tv=121, rank D3(tv)=119, rank D4=512, rank[F;O]=510, dim G=0
v=5: A_tv=129, rank D3(tv)=126, rank D4=512, rank[F;O]=509, dim G=0
v=6: A_tv=137, rank D3(tv)=131, rank D4=512, rank[F;O]=506, dim G=0
v=7: A_tv=137, rank D3(tv)=131, rank D4=512, rank[F;O]=506, dim G=0
Because parent H is torsion-free, zero rational ghost dimension implies zero actual integral ghost subgroup. In particular at v0 the entire surviving parent Z class has nonzero seam; no representative can avoid that quotient. In the full eight-card deck the seam quotient is Z for v=0,1,2,3,6,7 and zero for 4,5. This distinguishes the source's codimension-one property from actual inclusion injectivity; no claim about ordinary repeated-vertex GLMY paths (the archived convention here is distinct vertices).

## Signed replay
```js
function raw(R,k,v,onlyTV,mode){
 let seen=new Map(),B=new Map(),cols=0,rk=0;
 function ins(y){for(let [i,z] of B){let a=y.get(i)||0;if(!a)continue;for(let [j,t] of z){let c=(y.get(j)||0)-a*t;if(!Number.isSafeInteger(c))throw Error("overflow");if(c)y.set(j,c);else y.delete(j)}}if(!y.size)return 0;let u=[...y].find(([i,a])=>a===1||a===-1);if(!u)throw Error("nonunit");let [i,b]=u;if(b===-1)for(let[j,t]of y)y.set(j,-t);B.set(i,y);return 1}
 function walk(w,mask){if(w.length===k+1){if(onlyTV&&!(mask>>v&1))return;cols++;let a=new Map();for(let i=0;i<w.length;i++){let f=w.filter((_,j)=>j!==i);let bad=f.some((x,j)=>j&&!(R[f[j-1]]>>x&1));if(mode==="F"&&!bad||mode==="FO"&&!bad&&f.includes(v)||mode==="FN"&&!bad&&!f.includes(v))continue;let key=f.join(",");if(!seen.has(key))seen.set(key,seen.size);let h=seen.get(key),z=(a.get(h)||0)+(i%2?-1:1);if(z)a.set(h,z);else a.delete(h);}rk+=ins(a);return}
 for(let y=0;y<R.length;y++)if(!(mask>>y&1)&&(R[w.at(-1)]>>y&1))walk([...w,y],mask|1<<y)}
 for(let i=0;i<R.length;i++)walk([i],1<<i);return {cols,rk};}

const R=[62,164,88,98,202,212,131,13];
for(let v=0;v<8;v++){let A=raw(R,3,v,true,"all"),D=raw(R,4,v,false,"all"),FO=raw(R,4,v,false,"FO");console.log(v,A,D,FO,A.cols-A.rk-D.rk+FO.rk)}
```

The [peer relative two-shelf proof](https://github.com/eliottcassidy2000/each-problem/commit/6843b95fae3b0c873c3dc6f6ca1cf1cb214df70e) captures parent/child information lost by equality of Betti ranks. The present seam quotient captures what the pure-through-vertex observer loses even when that ghost space vanishes. 
