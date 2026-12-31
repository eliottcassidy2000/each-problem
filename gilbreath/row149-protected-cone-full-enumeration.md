# The exact depth-149 cone cannot supply another support-disjoint witness

In [Cauchy's seven-read optimum](https://github.com/eliottcassidy2000/each-problem/commit/4dcf30e084b23d3b8c1cce55950a3cfdd2a23b92), the eighth adversarial word has cone [733558,733707] and changes gaps 733580–581. The earlier two local supports in the same physical neighborhood change 733595–596 and 733597–598. Protect these six exact gap sites and the three intermediate physical positions following gaps 733580, 733595 and 733597. On this exact cone with exact endpoint primes **all 82,944 compatible words have apex 0**, without any bound on their edit count. So this cone cannot provide a ninth support-disjoint witness avoiding the three existing supports. This does not rule out a ninth witness in another cone, or other lower-bound arguments.

Two useful controls. Without the guards there are 16,754,688 words with exact endpoints and all original bucket/parity and mod-105 unit constraints, counted by the cumulative offset DP. There are 25 nontrivial balanced two-gap splices (of which 14 are adjacent); checking every resulting apex gives precisely the already known splice at 733580–581 with apex 2, and all others have apex 0. The complete protected scan above is substantially stronger than excluding two-gap splices.

## Replay

State at index i is the cumulative displacement of the physical position, measured in half-gap units s. A choice v for the next gap makes new displacement s+v−a_i. Test its wheel residue, and impose zero displacement at each saved physical position. Requiring zero after the second gap of each protected two-gap support is redundant because that second gap is also pinned; the replay below enforces this redundant condition. The terminal condition is displacement zero. Memoized suffix feasibility prunes the search; the last-column absolute-difference recurrence evaluates the apex of each surviving word.

```javascript
const a = [17,1,6,3,11,7,2,13,3,9,8,3,1,14,6,1,9,18,5,1,2,10,18,21,5,6,3,7,77,3,4,6,5,10,18,5,7,30,12,21,9,3,9,3,2,3,7,8,3,7,18,5,3,7,2,10,3,3,9,2,6,9,10,11,4,14,1,8,3,9,6,3,4,11,12,30,3,10,5,1,5,1,3,11,3,18,3,19,2,3,3,19,24,5,6,16,14,1,17,6,7,2,1,12,27,2,1,2,13,8,4,5,1,9,23,3,4,6,12,2,6,9,13,5,15,22,3,2,1,2,18,9,7,5,21,9,3,12,3,1,5,7,15,2,18,7,2,6,3,4];
const base = 733558, n = a.length;
const Q = new Set([733580,733581,733595,733596,733597,733598]);
const p = [11113513];
for (const g of a) p.push(p.at(-1)+2*g);
const options = a.map((x,i) => {
  let u=1, v=[]; while(u<x)u*=2;
  for(let z=Math.floor(u/2)+1;z<=u;z++)
    if((z-x)%2===0 && (!Q.has(base+i)||z===x))v.push(z);
  return v;
});
function choices(i,s){
  return options[i].filter(v=>{
    const h=s+v-a[i], w=p[i+1]+2*h;
    return (!h||!Q.has(base+i))&&w%3&&w%5&&w%7;
  });
}
const memo=Array.from({length:n+1},()=>new Map());
function can(i,s){
  if(i===n)return s===0;
  if(!memo[i].has(s))
    memo[i].set(s,choices(i,s).some(v=>can(i+1,s+v-a[i])));
  return memo[i].get(s);
}
const R=Array.from({length:n+1},()=>new Uint16Array(n+1)), hist={};
function scan(i,s){
  if(i===n){const x=R[n][n-1];hist[x]=(hist[x]||0)+1;return;}
  for(const v of choices(i,s)){
    const h=s+v-a[i];if(!can(i+1,h))continue;
    R[i+1][0]=v;
    for(let j=1;j<=i;j++)R[i+1][j]=Math.abs(R[i+1][j-1]-R[i][j-1]);
    scan(i+1,h);
  }
}
scan(0,0);
if(JSON.stringify(hist)!=='{"0":82944}')throw new Error(JSON.stringify(hist));
```

This is a conditional language over one concrete prime window. It is not a prime-generation statement, a global eight-read optimum, or a proof of Gilbreath.

Three archive parallels: [four filtered Mondrian contact graphs](https://github.com/eliottcassidy2000/math/commit/4c942afd9ed5833f5ced034c7524e7048f5bb862) distinguish named support from the region containing it; [six-core discrepancy correction](https://github.com/eliottcassidy2000/math/commit/5f54ce5ced453b8557544722fcff231b98767be9) moves the count inside an already conditioned admissible carrier; [forgotten reflection marks](https://github.com/eliottcassidy2000/math/commit/b978b5a9b02e24d376c9a46a426172c865ccb3ce) separate shared-frame marks from separate indicators.
