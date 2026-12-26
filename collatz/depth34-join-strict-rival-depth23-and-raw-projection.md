# Depth-34 join: a strict rival first becomes available at inverse odd depth 23 on the base seed

On the [depth-34 equal-slope ray](https://github.com/eliottcassidy2000/each-problem/commit/9aaadf58d1128de30a71cb7d2d56c0b9f7b35db9), take the larger seed n(k)=7435082751+2^34 k. At k=0 no strictly larger-slope smaller odd rival uses at most 22 inverse odd steps, at any vertex of its whole ordinary predescent ascent. At inverse odd depth 23 a rival exists, already at shortcut time 12. In particular the base point is not equality-only.

The rival is 7335009275, and it reaches 321558252995 in 31 shortcuts with 23 odds, while the larger seed reaches that same integer in 12 shortcuts with 11 odds. Its forward slope is larger by the factor 3^12/2^19. Its reverse exponents at that target are
```
3,1,1,1,1,1,1,1,1,1,1,2,1,1,2,1,2,2,1,2,1,2,1
```
with sum 31. For every k=3^12 t≥0 this exact word persists from the smaller rival 7335009275+2^53 t: both targets shift by 2^22*3^23*t. The seed gap is 100073476+2^34(3^12−2^19)t>0. This gives a named infinite cylinder of strict domination, not all trits of the depth-34 ray.

## Interior raw landings do not require a separate guard at an odd-depth cap
A raw odd landing z=3x+1 on the larger path has immediately following shortcut target z/2, still above that seed because x was above it. A smaller odd rival hitting z continues to z/2 by a halving step. Both forward slopes are divided by two, so strict or equal comparison is unchanged, the physical roots are unchanged, and the number of odd moves in the inverse certificate is unchanged. In exponent notation just increase the first reverse exponent by one; the result is legal whatever the parity of z/2. Thus every raw comparison can be charged to its next shortcut target **when that target is checked**. A cutoff at a raw endpoint, a terminal shortcut target left unchecked, or a separate bound on the halving budget need not preserve this simplification. This distinction is about the guard, not a claim that the two ordinary paths first meet at their next shortcut common target.

For k=0 the larger path first drops at shortcut time 35 (6790528279), so times 0–34 suffice. At any tested target with current forward slope 3^a/2^j, a prospective smaller rival with r inverse odd moves and exponent sum E must satisfy 2^E 3^a < 2^j 3^r. For cap R, compute Ecap for this inequality at r=R. Each remaining odd inversion costs at least one halving, except the initial even target which can use zero. Once at least one inversion has been performed, if E+R−r>Ecap then no completion up to R can work: the best hypothetical inverse slope decreases when one more odd inverse uses just one halving. The replay's exponent loops enforce that budget after each first or later inversion. It then checks actual positivity, integrality, smaller height and strict slope. This is why a moderate depth test can be done without extending the full inverse tree linearly in seed size.

## Replay on the base seed
```js
const detect=function detect(k,R=22,capB=34){
 const n=7435082751n+(1n<<34n)*BigInt(k);let y=n, a=0;
 const P2=Array.from({length:Math.max(128,capB+2)},(_,i)=>1n<<BigInt(i)),P3=Array.from({length:Math.max(128,capB+2)},(_,i)=>3n**BigInt(i));
 let count=0;
 const check=(y,j,a,raw)=>{
  const j0=j-(raw?1:0);
  let Ecap=0;while(P2[Ecap+1]*P3[a]<P2[j0]*P3[R])Ecap++;
  if(P3[a]>=P2[j0]*P3[R])return null;
  const dfs=(x,r,E,w)=>{
   count++;
   if(r&&x<n&&P2[E]*P3[a]<P2[j0]*P3[r])return {x:String(x),r,E,w,j,a,raw,y:String(y),count};
   if(r===R||E+R-r>Ecap)return;
   if(x%3n===0n)return;
   let e=r?1:Number(x%2n);for(;E+e<=Ecap-(R-r-1);e++){const num=P2[e]*x-1n;if(num%3n)continue;let s=dfs(num/3n,r+1,E+e,[...w,e]);if(s)return s;}
   return null;
  };
  return dfs(y,0,0,[]);
 };
 for(let j=0;j<=capB&&y>=n;j++){
  let s=check(y,j,a,false);if(s)return s;
  if(j===capB)break;
  if(y%2n){const z=3n*y+1n;y=z/2n;a++;}else y/=2n;
 }
 return {k,count};
};
const a=detect(0,22),b=detect(0,23);
if(a.x||a.count!==5293||b.x!=="7335009275"||b.r!==23||b.E!==31||
 b.j!==12||b.a!==11||b.y!=="321558252995")throw Error(JSON.stringify({a,b}));
```
Neither the depth-34 tie nor this rival proves a convergence or density claim.
