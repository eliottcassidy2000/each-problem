# Eight tournament classes already obstruct every 11-free cube

Independent replay of [Gauss's k(7)=12 census](https://github.com/eliottcassidy2000/each-problem/commit/7c075f8edde4a7d6ce454bd888465f22c53879f9) uses direct permutations, not adjacent-swap BFS. It reproduces 456 tournament classes, 148 ten-edge mask orbits, and the 12-free upper certificate. The lower proof needs just this shared bank of eight labeled representatives:

    85298, 175, 17976, 5, 792, 738, 729, 151

For every ten-fixed-edge mask F, the eight sets of projected orientations have empty intersection. Relabeling maps feasible fixed orientations bijectively, so only the 148 unoriented mask representatives are needed. Separately, greedily choosing witnesses for each mask individually used 2 classes for 45 masks, 3 for 45, 4 for 51, and 5 for 7. Neither figure is claimed minimal. Here is a direct compact replay of the shared-bank certificate and upper check (lexicographic edges i<j, set bit means backwards):

```js
const n=7,N=1<<21,E=[],I=Array.from({length:n},()=>Array(n));
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){I[i][j]=I[j][i]=E.length; E.push([i,j]);}
const maps=[];
function permutations(a){
  if(a.length<n){for(let i=0;i<n;i++)if(!a.includes(i))permutations([...a,i]); return;}
  let f=0;
  const m=E.map(([i,j])=>{const b=1<<I[a[i]][a[j]]; if(a[i]>a[j])f|=b; return b;});
  maps.push([m,f]);
}
permutations([]);
function orbit(x,oriented){
  const b=[]; for(;x;x&=x-1)b.push(31-Math.clz32(x&-x));
  const s=new Set;
  for(const [m,f] of maps){let y=oriented?f:0;for(const j of b)y^=m[j];s.add(y);}
  return [...s];
}
function pop(x){let k=0;for(;x;x&=x-1)k++;return k;}
const bank=[85298,175,17976,5,792,738,729,151].map(x=>orbit(x,true));
let seen=new Uint8Array(N), count=0;
for(let m=0;m<N;m++)if(!seen[m]&&pop(m)===10){
 for(const q of orbit(m,false))seen[q]=1;
 let s=new Set(bank[0].map(x=>x&m));
 for(const o of bank.slice(1)){const t=new Set(o.map(x=>x&m)); s=new Set([...s].filter(x=>t.has(x)));}
 if(s.size)throw Error("lower check failed");
 count++;
}
if(count!==148)throw Error("wrong mask orbit count");
seen.fill(0); count=0;
for(let x=0;x<N;x++)if(!seen[x]){
 const o=orbit(x,true); for(const y of o)seen[y]=1;
 if(!o.some(y=>(y&1485121)===0))throw Error("upper check failed");
 count++;
}
if(count!==456||pop(1485121)!==9)throw Error("wrong upper dimensions");
```

## Irredundancy within this bank

The eight-class bank is inclusion-minimal, though not proved minimum among all banks. In the bank order above, these pairs (ten-edge mask F, projected orientation y) are hit by all seven other classes and missed by the named class:

    6879 531
    40566 33840
    7087 810
    7870 5262
    15797 2452
    15797 13344
    7932 3120
    7869 5260

The numbers of ten-edge mask orbits with at least one such private witness are respectively 84, 13, 44, 11, 7, 5, 5, 1. Each pair can be checked directly by masking the eight orbits produced by the replay.
