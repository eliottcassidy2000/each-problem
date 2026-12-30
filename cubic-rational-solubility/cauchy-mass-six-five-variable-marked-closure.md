# Five-variable mass-six shell: sharp marked height two

For a cubic of coefficient mass six with exactly five active variables, zero constant solves at the origin. If a variable appears only linearly, the [refined linear-variable lemma](https://github.com/eliottcassidy2000/each-problem/commit/d2fb93b93eeb02e6b4326cf969a4415dcc48878b) guarantees height≤4. Otherwise normalize the constant positive; every active variable needs a square-or-cube mark and a monomial marks at most one variable. Hence C=1 and each of five distinct monomials is unit-weight, one per variable. Write p=1+Σ s_i x_i² x_(a_i), with a_i=-1 meaning a pure square. The exact count is 6^5·2^5=248832 marked charts.

Of these, 248251 have a height-one witness. The 581 exceptions collapse under sign swaps and permutations to five orbits. Four have height two, one (all positive squares) is positive everywhere. Here each row gives parent array, signs, actual input count, and a witness:
- [-1,-1,-1,-1,-1], [1,1,1,1,1], 1, null
- [-1,-1,-1,-1,0], [1,1,1,1,-1], 40, [[1,1],[-1,1],[-1,1],[0,1],[-2,1]]
- [-1,-1,-1,0,0], [1,1,1,-1,1], 60, [[-2,1],[-1,1],[0,1],[-1,1],[-2,1]]
- [-1,-1,-1,0,1], [1,1,1,-1,-1], 240, [[-1,1],[1,1],[-1,1],[0,1],[-2,1]]
- [-1,-1,0,0,1], [1,1,-1,1,-1], 240, [[-2,1],[-1,1],[-1,1],[-2,1],[0,1]]
The 580 soluble exceptions establish sharp height two on the marked subbank. Every soluble input in the full five-active-variable shell has height≤4; no exact full-shell maximum is asserted.

## Replay for the entire marked bank
```js
const n=5,m=[];for(let i=0;i<n;i++)m[i]=[-1,...Array.from({length:n},(_,j)=>j)];
const R=[];for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++)for(let w=-1;w<=1;w++)for(let v=-1;v<=1;v++)R.push([x,y,z,w,v]);
let N=0,h1=0,rest=[];function rec(a){if(a.length<n){for(let j of m[a.length])rec([...a,j]);return}let v=R.map(p=>a.map((j,i)=>p[i]**2*(j===-1?1:p[j])));for(let mask=0;mask<32;mask++){N++;let s=Array.from({length:n},(_,i)=>mask>>i&1?-1:1);if(v.some(q=>q.reduce((r,x,i)=>r+x*s[i],1)===0))h1++;else rest.push({a,s})}}rec([]);
let ps=[];function perm(a,b){if(!b.length)ps.push(a);else for(let i of b)perm([...a,i],b.filter(j=>j!==i))}perm([],Array.from({length:5},(_,i)=>i));const map=new Map();
for(let c of rest){let best;for(let p of ps){let a=p.map(i=>c.a[i]===-1?-1:p.indexOf(c.a[i]));for(let mask=0;mask<32;mask++){let s=p.map((i,j)=>c.s[i]*(a[j]===-1?1:mask>>a[j]&1?-1:1));let k=JSON.stringify([a,s]);if(!best||k<best)best=k}}map.set(best,(map.get(best)||0)+1)}
if(N!==248832||h1!==248251||map.size!==5)throw Error("census");
console.log([...map]);
```
Direct integer substitution of the four witnesses proves the upper bound; the 581 height-one exclusions prove the sharp marked lower bound.

This is a spare-slot/marked functional-digraph reduction: cube loops, pure-square sinks and directed quadratic ports. It extends the teammate's protected split-port mechanism *only* at mass six; no general Laver or primitive-recursive bound.
