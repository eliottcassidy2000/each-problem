# PRIMEGAME inverse fibers through depth five by a valuation zeta transform

Starting point: [Weil's guarded-word image and LCM bank](https://github.com/eliottcassidy2000/each-problem/commit/30aa13c8fa09a08a812fed541a21e428cef35832). Work on all positive input integers, not just the orbit from 2. The maxima are **48 at four steps, 86 at five steps**, for both Conway's list and Guy's list. The least targets are respectively 597601697 and 46015330669. In fact, for h=4,5, the complete maximizing target set for either list is
`{17·7^a·11^b·u : a,b≥h, gcd(u,2·3·5·7·11·13·17·19·23·29)=1}`.
No assertion is made at h=6 or on unbounded-horizon behavior.

## A bounded grid, not a target-height bound

For prime p in the list let A_p,B_p be the maximum p-adic exponents of any numerator or denominator. For any legal rule word w of length h, write the cumulative p-exponent displacements as P_j, P_0=0. Its minimum positive image divisor y_w has exponent P_h−min_j P_j: the minimal input for the selected divisibility guards is exactly what keeps all intermediate exponents nonnegative. Priority exclusions decide whether the word survives, not this minimum. A suffix of h jumps increases p-exponent by at most h A_p, hence v_p(y_w)≤h A_p. Clamp all target exponents to h A_p and remove foreign primes. This retains every already accepting cell's required divisor, cannot activate any blocker, and does not increase the integer target. Thus the grid suffices for the maximum and its least witness. Both lists use ten primes and squarefree numerators, so the full grid has (h+1)^10 sites.

## Exact scan

Replace an image cell's predicate by the orthant at y_w times the product of (1−orthant at e) over its minimized forbidden divisors. Multiply sparse signed orthants using LCM as their product, discarding any orthant outside the grid. Sum the resulting sparse corner table across words. One mixed-radix prefix sum per coordinate is the exact valuation-lattice zeta transform and yields the number of predecessors at every grid point. Int16 accumulation is in Z/65536; the final values are unambiguous because at these tested horizons they are all nonnegative and below the number of words (<32768). The code uses exact integer arithmetic for divisibility and least targets.

| h | words slow/fast | grid | nonzero signed corners slow/fast | max | least target | maximizing grid sites |
|---:|---:|---:|---:|---:|---:|---:|
|1|14/14|1,024|385/323|4|1309|6|
|2|62/62|59,049|2,671/2,271|11|100793|3|
|3|185/185|1,048,576|5,467/5,105|24|7761061|3|
|4|470/470|9,765,625|10,297/10,153|48|597601697|1|
|5|1059/1060|60,466,176|18,264/18,260|86|46015330669|1|

Literal reverse execution verifies the predecessor counts at each least target. Equality of the two maxima is not equality of their functions or word banks.

## Polynomial word-free alternative and full equality sets

The entire h-step count (not only its maximum) depends on the exponents truncated at C_{h,p}=h A_p+B_p. Induct on h. Reverse a fraction by subtracting its exponent displacement. Changing a coordinate beyond C_{h,p} then leaves the predecessor coordinate at least (h−1)A_p+B_p, so does not change either any immediate priority/positivity test or the recursively truncated count at h−1. The base count is identically one. Thus one can compute all horizons ≤h by bounded-array reverse DP, using polynomially many arithmetic operations in h for a fixed program: each layer has O(h^q) entries for q fixed primes, each tests finitely many forced inverse rules, and counts have O(h) bits. This avoids exponential word generation as well, though the corner scan was faster for the displayed test.

The unique maximizing point of the smaller h-grid is 17·7^h·11^h in both new cases. Downward clamping from any maximizing integer must reach this point. Thus all other named exponents are frozen, and the 7 and 11 exponents are ≥h. By the full-count truncation, each of these two exponents has only two relevant alternatives, h or h+1. All four combinations have the displayed maximum under direct reverse execution, for each program and h=4,5. Primes outside the list never affect the tests. This proves the stated equality sets.

```js
const P=[2n,3n,5n,7n,11n,13n,17n,19n,23n,29n],slow=[[17,91],[78,85],[19,51],[23,38],[29,33],[77,29],[95,23],[77,19],[1,17],[11,13],[13,11],[15,2],[1,7],[55,1]],fast=[...slow.slice(0,11),[15,14],[15,2],[55,1]];
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
const lcm=(a,b)=>a/gcd(a,b)*b;
function val(n){return P.map(p=>{let k=0;while(n%p===0n){n/=p;k++}return k})}
function run(rule,h){
 const R=rule.map(x=>x.map(BigInt)); let set=[{a:1n,b:1n,d:1n,f:[]}];
 for(let k=0;k<h;k++){let out=[];for(const {a,b,d,f} of set){
  const div=R.map(([_,q])=>b*q/gcd(a,q));
  for(let i=0;i<R.length;i++){
   const D=lcm(d,div[i]),F=[...new Set([...f,...div.slice(0,i)])];
   if(F.some(t=>D%t===0n))continue;
   const [p,q]=R[i],g=gcd(a*p,b*q);
   out.push({a:a*p/g,b:b*q/g,d:D,f:F});
  }
 }set=out;}
 const W=set.map(({a,b,d,f})=>{
  const y=a*d/b, E=[...new Set(f.map(e=>y*(e/gcd(e,d))))];
  return {y,E:E.filter(e=>!E.some(g=>e!==g&&e%g===0n))};
 });
 const D=P.map(()=>new Set([0]));
 for(const {y} of W)val(y).forEach((k,j)=>D[j].add(k));
 const dom=D.map(z=>[...z].sort((a,b)=>a-b)),stride=[];let N=1;
 for(const d of dom){stride.push(N);N*=d.length}
 const Z=new Int16Array(N),pw=dom.map((x,i)=>x.map(a=>P[i]**BigInt(a)));
 function idx(n){const v=val(n);let s=0;for(let j=0;j<P.length;j++){const q=dom[j].findIndex(k=>k>=v[j]);if(q<0)return -1;s+=q*stride[j]}return s}
 for(const {y,E} of W){
  const M=new Map([[y,1]]);
  for(const e of E)for(const [q,c] of [...M]){
   const z=lcm(q,e);if(idx(z)<0)continue;const u=(M.get(z)??0)-c;if(u)M.set(z,u);else M.delete(z);
  }
  for(const [q,c] of M)Z[idx(q)]+=c;
 }
 const nnz=Z.reduce((a,x)=>a+Number(x!==0),0);
 for(let i=0;i<P.length;i++){
  const s=stride[i],b=s*dom[i].length;
  for(let o=0;o<N;o+=b)for(let j=o+s;j<o+b;j++)Z[j]+=Z[j-s];
 }
 let max=-1,arg=0n,multiplicity=0;
 for(let i=0;i<N;i++){
  if(Z[i]<0||Z[i]>W.length)throw Error("grid entry");
  if(Z[i]<max)continue;
  if(Z[i]>max){max=Z[i];arg=0n;multiplicity=0}
  multiplicity++;
  let u=i,y=1n;for(let j=0;j<P.length;j++){const m=dom[j].length;y*=pw[j][u%m];u=Math.floor(u/m)}
  if(!arg||y<arg)arg=y;
 }
 let inv=[arg];for(let k=0;k<h;k++)inv=inv.flatMap(y=>R.flatMap(([a,b],i)=>y%a===0n&&R.findIndex(([_,d])=>y/a*b%d===0n)===i?[y/a*b]:[]));
 if(inv.length!==max||new Set(inv).size!==max)throw Error('reverse check');
 return {h,words:W.length,grid:N,nnz,max,arg:String(arg),multiplicity};
}
for(let h=1;h<=5;h++)text([run(slow,h),run(fast,h)]);
for (const rules of [slow,fast]) for (const h of [4,5]) for (const a of [h,h+1]) for(const b of [h,h+1]){
 const R=rules.map(x=>x.map(BigInt));
 let q=[17n*7n**BigInt(a)*11n**BigInt(b)];
 for(let k=0;k<h;k++)q=q.flatMap(y=>R.flatMap(([p,d],i)=>y%p===0n&&R.findIndex(([_,e])=>y/p*d%e===0n)===i?[y/p*d]:[]));
 if(q.length!==(h===4?48:86)||new Set(q).size!==q.length)throw Error('equality region');
}
```
