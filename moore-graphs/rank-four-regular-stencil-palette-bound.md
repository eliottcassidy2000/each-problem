# The largest regular rank-four XOR-stencil palette has ten labels

Use the [missing-label inverse](https://github.com/eliottcassidy2000/each-problem/commit/581396397a051e9a51d2eae46c6ead66eed092da). A nonzero regular graph of binary adjacency rank four with A^2+A=(degree mod 2)J uses at most **10** of the 15 nonzero symplectic labels. Equality is attained by the line graph of K5. This is a bound on distinct labels, not number of vertices.

## Finite real-slice certificate

Normalize d=1 and write E for the missing labels. In symplectic coordinates (1,2),(4,8), use H(v,w)=(-1)^omega(v,w). Solve H[E,E] delta = 1 and H[v,E]delta < 1 for every v not in E, v nonzero. For |E|<=4 the complete result, up to symplectic symmetry, is:

| Missing | Orbits | Positive slices | Representatives of positive slices |
|---:|---:|---:|---|
|0|1|1|empty|
|1|1|0| |
|2|2|0| |
|3|5|1|1,4,5|
|4|9|1|1,2,4,8|

The executable certificate below enumerates all 720 choices of symplectic basis and uses integer Fourier–Motzkin elimination with strict inequalities. The arithmetic stays in exact safe integer range in this bank.

## Why none of these slices passes the binary stencil

The empty palette-defect case was excluded by the original inverse. For the isotropic plane defect E={1,4,5}, weights are constant on each of the three nonzero cosets of this plane, each of size 4. The ordinary degree d is even: if the three weights are m1,m2,m3 then d=2(m1+m2+m3), by summing the three missing-degree variables in the inverse. More explicitly, for every nonzero v in the support the restrictions omega(v,-) are nontrivial on the plane, and therefore each coset contributes two neighbors. For any binary linear forms f,g, the sum of f(x)g(x) over a coset of a fixed two-plane is independent of its translation, and equals f(a)g(b)+f(b)g(a) for a basis a,b of the plane. The common-neighbor bilinear form is therefore rank at most two. A^2=A on spanning labels would require the rank-four symplectic form.

For the symplectic-basis defect each delta=d/2. The present labels of coordinate Hamming weights 2,3,4 have multiplicities d/8,d/4,3d/8, respectively. Thus d is even and the odd multiplicity labels, if any, are the nonzero vectors of the three-dimensional even coordinate subspace. Every product of two linear forms sums to zero on a binary three-dimensional subspace, so A^2=0, not A.

Finally the ten edge labels of K5, in the even six-coordinate space modulo the all-one vector, span the rank-four quotient. The line graph is 6-regular; adjacent pairs have three common neighbors and nonadjacent pairs have four. Its adjacency is idempotent over F2, as required.

## Replay (JavaScript)

```js
const par=x=>{x^=x>>2;x^=x>>1;return x&1}, f=(x,y)=>par(x&(((y&5)<<1)|((y&10)>>1))),H=(x,y)=>1-2*f(x,y);
let G=[];for(let a=1;a<=15;a++)for(let b=1;b<=15;b++)if(f(a,b))for(let c=1;c<=15;c++)if(!f(a,c)&&!f(b,c))for(let d=1;d<=15;d++)if(f(c,d)&&!f(a,d)&&!f(b,d))G.push(Array.from({length:16},(_,i)=>(i&1?a:0)^(i&2?b:0)^(i&4?c:0)^(i&8?d:0)));
let gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);const OR=[];
for(let k=0;k<=4;k++){let count=0, poss=0,ans=[];
for(let mask=0;mask<1<<15;mask++){
let E=Array.from({length:15},(_,i)=>i+1).filter(x=>mask>>(x-1)&1);if(E.length!==k||G.some(p=>E.reduce((v,z)=>v|(1<<(p[z]-1)),0)<mask))continue;
count++;let S=Array.from({length:15},(_,i)=>i+1).filter(x=>!E.includes(x)),r=E.flatMap(x=>[[...E.map(y=>H(x,y)),-1,0],[...E.map(y=>-H(x,y)),1,0]]).concat(S.map(x=>[...E.map(y=>H(x,y)),-1,1]));
for(let i=0;i<k;i++){const plus=r.filter(a=>a[0]>0),minus=r.filter(a=>a[0]<0),next=r.filter(a=>a[0]===0).map(a=>a.slice(1)),n=k-i;for(const a of plus)for(const b of minus){const v=a.slice(1,-1).map((x,j)=>-b[0]*x+a[0]*b[j+1]),g=v.reduce(gcd,0)||1;next.push([...v.map(x=>x/g),a.at(-1)|b.at(-1)]);}const m=new Map();for(const a of next){const key=a.slice(0,-1).join();if(!m.has(key)||a.at(-1))m.set(key,a)}r=[...m.values()];}
if(r.some(a=>a[0]>0||a[0]===0&&a[1]))continue;poss++;

ans.push(E);
}
OR.push({k,count,poss,ans});
}
const expected = [
 {k:0,count:1,poss:1,ans:[[]]},
 {k:1,count:1,poss:0,ans:[]},
 {k:2,count:2,poss:0,ans:[]},
 {k:3,count:5,poss:1,ans:[[1,4,5]]},
 {k:4,count:9,poss:1,ans:[[1,2,4,8]]}
];
if (G.length !== 720 || JSON.stringify(OR) !== JSON.stringify(expected))
  throw Error(JSON.stringify(OR));
```
