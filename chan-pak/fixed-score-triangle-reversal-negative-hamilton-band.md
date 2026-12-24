# A negative band for a natural fixed-score tournament walk

Start uniformly on the 2640 labelled regular seven-vertex tournaments and reverse a uniformly chosen directed triangle at each step. Such moves preserve all seven named scores. There are exactly 14 triangles available at every state, since the number of transitive triples is Σ_v binom(outdeg(v),2). The walk is symmetric and stationary under the uniform measure.

The Hamilton-path count itself is an exact three-state Markov chain: in order 171,175,189 its transition matrix is

    1/14 [[9,3,2],[7,7,0],[14,0,0]].

The replay certifies this *row by row*, not just on average: it generates all score-prescribed labelled orientations, computes H by endpoint subset DP, and checks the triangle-reversal transition rows. Its stationary vector is (7,3,1)/11. Lag-one covariance is −636/121. The complete sign law is negative exactly at lags 1,3,5,7, and positive at all other nonnegative lags. Indeed the two centered eigenvalues are (1±√15)/14. Both are nonzero; by reversibility covariance is a sum of their powers with nonnegative coefficients. Even lags are positive; at odd lags the positive term grows relative to the absolute negative term, since the positive eigenvalue is larger in magnitude. The exact integer tests at odd lags 7 and 9 therefore give the entire sign list.

There is an all-order extension on explicit full named-score classes. Join k regular seven-vertex blocks in ordinal order, optionally with a transitive suffix of r singletons. The prescribed labelled score sum on the first block saturates the all-outgoing cross-arc upper bound, and induction forces the same ordinal cuts, so the entire named-score class consists of these joins. Its uniform measure factors. Every Hamilton path concatenates its restrictions in block order. Independently reversing one uniformly chosen directed triangle in **every** block makes the lag-one mixed moment the k-th power of the positive base mixed moment, which is strictly smaller than the 2k-th power of the base mean. Thus the fixed score class has strictly negative lag-one covariance at the literal Hamming distance 3k. This does not assume the same sign for the one-triangle-at-a-time walk on this product class, nor for large regular tournaments.

```js
function census(n,target){
const pairs=[];let at=Array.from({length:n},()=>Array(n));
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){at[i][j]=at[j][i]=pairs.length;pairs.push([i,j]);}
const M=pairs.length, states=new Map();
function go(mask,i,sc){if(i===M){states.set(mask,0);return}const [a,b]=pairs[i];if(sc[a]<target[a]){sc[a]++;go(mask+(1<<i),i+1,sc);sc[a]--}if(sc[b]<target[b]){sc[b]++;go(mask,i+1,sc);sc[b]--}}
go(0,0,Array(n).fill(0));
function arc(m,a,b){return ((m>>at[a][b]&1)===+(a<b));}
for(const [mask] of states){const dp=Array.from({length:1<<n},()=>new Int32Array(n));for(let v=0;v<n;v++)dp[1<<v][v]=1;
for(let S=1;S<1<<n;S++)for(let b=0;b<n;b++)if(!(S>>b&1))for(let a=0;a<n;a++)if((S>>a&1)&&arc(mask,a,b)) dp[S|1<<b][b]+=dp[S][a];
states.set(mask,dp[(1<<n)-1].reduce((x,y)=>x+y,0));}
let sum=0,sumSq=0,J=0,d=-1,trans=new Map(),rows=new Map();
for(const [m,h] of states){let row={};sum+=h;sumSq+=h*h;let c=0;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let z=b+1;z<n;z++)if(arc(m,a,b)===arc(m,b,z)&&arc(m,a,b)===arc(m,z,a)){const v=states.get(m^(1<<at[a][b])^(1<<at[b][z])^(1<<at[z][a]));if(v===undefined)throw Error("not fixed");row[v]=(row[v]??0)+1;J+=h*v;c++;let key=h+","+v;trans.set(key,(trans.get(key)||0)+1)}let key=JSON.stringify(row);if(rows.has(h)&&rows.get(h)!==key)throw Error('not lumpable');rows.set(h,key);if(d<0)d=c;else if(d!==c)throw Error("degree");}
return {N:states.size,d,sum,sumSq,J,CovNumerator:J*states.size-d*sum*sum,trans:[...trans].sort(),rows:[...rows].sort()};}
const R=census(7,[3,3,3,3,3,3,3]);
if(R.N!==2640||R.d!==14||R.CovNumerator!==-512870400||
JSON.stringify(R.rows)!==JSON.stringify([[171,'{"171":9,"175":3,"189":2}'],[175,'{"171":7,"175":7}'],[189,'{"171":14}']]))throw Error('census');
const v=[-30n,14n,168n];let x=v;
for(let k=0;k<=9;k++){
  const q=7n*v[0]*x[0]+3n*v[1]*x[1]+v[2]*x[2];
  if((k===7&&q!==-31416000n)||(k===9&&q!==123328128n))throw Error('lag');
  x=[9n*x[0]+3n*x[1]+2n*x[2],7n*x[0]+7n*x[1],14n*x[0]];
}
```

This answers the existence of a fixed-score negative band asked after [the physical fixed-distance theorem](https://github.com/eliottcassidy2000/each-problem/commit/4637f43f57076524789b92f04f3332f73e417b37), with a different kernel. Three archive lenses: [S142 legal Boolean lifts](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S142.md) require an actual score-preserving move; [S184's component-ordered grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S184.md) suggests concatenation only across forced ordinal shores; [S226's fixed-length association](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S226.md) motivates keeping the precise stationary conditioning rather than asserting a sign from an unconstrained kernel. The edit-cube atlas distinction is that the score chamber removes available single-arc axes and replaces them with literal three-arc switches.
