# Six-column profile of the projective minimum
Extend [Gauss's S82 exact column law](https://github.com/eliottcassidy2000/each-problem/commit/05efa2da3a7a860ee84ca193ffa56f823c1c5dca): at p=13 the four-hit minimum of a column is one of the 52 cyclic (13,4,1) difference sets, each forcing all 12 digits uniquely. The remaining FIVE columns are then determined. Exact joint hit-count vectors (column b=1,...,6):
(4,10,9,10,10,7)
(4,9,7,9,8,9)
(4,10,8,9,8,7)
(4,9,7,10,7,9).
Each occurs exactly 13 times. In particular two different columns cannot both have four hits; nor can a four-hit column coexist with any full 13-hit column. The simultaneous coverage indicators show positive pairwise dependence in general, but this extremal local register has an exact incompatibility. By the multiplicative unit action on columns and digits, any column can be chosen as first. Thus there are exactly 6*52=312 charts having at least one minimum column, with exactly one each.

Proof: enumerate all 715 four-subsets S of F13, retain those with 12 distinct ordered nonzero differences. For each label r, there is one directed edge of its required signed displacement that lies in S, by the difference-set property. The digit k_r that induces that edge is unique by invertible b=1 in the affine cell formula. Compute all other columns by literal modular products. Translation acts jointly by multiplying grid times by 1+13t and inversely adjusting speed digits, so the 4 translation orbits give the profiles. No stochastic independence. Exact replay:
```js
let DS=[];for(let a=0;a<10;a++)for(let b=a+1;b<11;b++)for(let c=b+1;c<12;c++)for(let d=c+1;d<13;d++){let S=[a,b,c,d],D=new Set;for(let x of S)for(let y of S)if(x!==y)D.add((x-y+13)%13);if(D.size===12)DS.push(S)}
const kill=(b,r,k)=>{let S=[];for(let c=0;c<13;c++){let z=(b+13*c)*(r+13*k)%169;if(z<=12||z>=157)S.push(c)}return S}
let hist={};for(let S of DS){let V=Array.from({length:12},(_,i)=>{let r=i+1;let ks=Array.from({length:13},(_,k)=>k).filter(k=>kill(1,r,k).every(c=>S.includes(c)));if(ks.length!==1)throw Error("nonunique");return ks[0]});let H=Array.from({length:6},(_,i)=>new Set(V.flatMap((k,r)=>kill(i+1,r+1,k))).size);hist[H.join(",")]=(hist[H.join(",")]||0)+1}console.log(hist)
```
The count has no claim about all six-column full coverage or a physical height bound. Three separate archive themes: [Fano-plane difference coverage](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be), [named triangle support](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [physical boundary row](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871).