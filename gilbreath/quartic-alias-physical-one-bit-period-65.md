# The physical one-bit wheel first closes universally at period 65

A physical step keeps the palette or changes one request bit, not two. Across the 81 legal maximal palettes that is precisely the product of four paths left–empty–right. This corrects the move graph in the [period-39 comparison](https://github.com/eliottcassidy2000/each-problem/blob/68858d5d4d73e98e50b1cc1a8fd1caf2cec96d51/gilbreath/quartic-alias-universal-one-move-period-39.md), after [Shannon’s seam](https://github.com/eliottcassidy2000/math/blob/2524baa3e771556fb320dce823096fa0c82aa0a8/research/gilbreath-quartic-period-39-one-bit-versus-ternary-move.md).

**Exact result:** every intercept has a legal 65-period schedule; no smaller period works for all intercepts. No extra overlap guard is imposed.

For a putative period L let g=gcd(L,15015). Let A_i(b) be the intersection of sets of safe palettes for all wheel checkpoints congruent to i mod g. A schedule must stay within A_i and make the physical moves. At intercept b=3, gcd values 1,3,5,7,11,15,21,33,35,55 have an empty A_i. The two remaining gcd values below 65 have explicit adjacent nonempty seams without a physical edge: phases 0→1 mod 13 and 13→14 mod 39. These obstructions rule out all multiples with the same gcd, so the lower bound does not require longer return tests. This is the precise first-hit analogue: having a safe state just before, and a safe state just after, does not supply the crossing.

At 65 the replay tests all 15,015 intercepts. On the cyclic 65-layer graph use the actual adjacency defined by mask XOR having weight at most one, add the allowed phase sets, and test a closed walk. A return in this graph directly yields a repeating schedule in the original wheel. Result is universal over intercepts, not a fixed schedule independent of the intercept. This is only a modular wheel statement.

```js
function build(){
 const W=15015, P=[3,5,7,11,13], D=[0,2,6,8,30,32,36,38], N=D.map((d,i)=>d+(i<4?60:-60));
 const E=Array.from({length:81},(_,t)=>{let e=0;for(let i=0;i<4;i++){let u=t%3;t=(t-u)/3;if(u)e|=1<<(i+4*(u-1));}return e});
 const G=E.map((_,i)=>E.map((__,j)=>j).filter(j=>{let a=i,b=j,d=0;for(let k=0;k<4;k++,a=Math.floor(a/3),b=Math.floor(b/3))d+=Math.abs(a%3-b%3);return d===1}));
 const rows=[];
 for(let s=0;s<W;s++){if(!D.every(d=>P.some(p=>(s+d)%p===0)))continue;
  let A=0,B=0;for(let i=0;i<8;i++){if(P.slice(0,4).some(p=>(s+D[i])%p===0))A|=1<<i;if(P.some(p=>(s+N[i])%p===0))B|=1<<i;}
  rows.push([s,E.map((e,i)=>(A&(255^e))===(255^e)&&(B&e)===e?i:-1).filter(i=>i>=0)]);
 }
 if(rows.length!==224)throw Error("row count");
 return {E,G,rows};
}
const data=build();
const result=(()=>{
const {rows,E}=data,W=15015,M=(1n<<81n)-1n;
const X=rows.map(r=>M^r[1].reduce((m,i)=>m|1n<<BigInt(i),0n));
const hot=Array.from({length:W},()=>[]);for(let j=0;j<W;j++){let v=((j*j%W)**2+3*j)%W;for(let z=0;z<rows.length;z++)hot[(rows[z][0]-v+W)%W].push(j*256+z);}
const move=E.map(e=>E.reduce((m,f,i)=>{let d=e^f;return !d||!(d&(d-1))?m|1n<<BigInt(i):m},0n));
const t=Array.from({length:11},(_,i)=>Array.from({length:256},(_,b)=>{let m=0n;for(let j=0;j<8&&i*8+j<81;j++)if(b>>j&1)m|=move[i*8+j];return m;}));
const spread=q=>{let m=0n;for(let i=0;q;i++,q>>=8n)m|=t[i][Number(q&255n)];return m;};
const B=[3,0,15,...Array.from({length:W},(_,i)=>i).filter(i=>i!==0&&i!==3&&i!==15)];
const dead=new Map();const R=[];
for(let n=1;n<=W;n++){let a=n,g=W;while(a){let r=g%a;g=a;a=r;}if(dead.has(g)&&dead.get(g).dead)continue;
let bad=null;
for(const b of B){
 const A=Array(g).fill(M);for(const a of hot[b])A[(a>>8)%g]&=X[a&255];
 if(A.includes(0n)){bad={b,dead:true};break;}
 const k=A.findIndex((a,i)=>(spread(a)&A[(i+1)%g])===0n);if(k>=0){bad={b,dead:true,k};break;}
 let i0=0,w=82;for(let i=0;i<g;i++){let c=A[i].toString(2).replace(/0/g,"").length;if(c<w){w=c;i0=i;}}
 let found=false;for(let i=0;i<81&&!found;i++){const x=1n<<BigInt(i);if(!(x&A[i0]))continue;let q=x;for(let j=1;q&&j<=n;j++)q=spread(q)&A[(i0+j)%g];if(q&x)found=true;}
 if(!found){bad={b,dead:false};break;}
}
R.push({n,g,bad});if(bad?.dead)dead.set(g,bad);if(!bad)break;
}
return R;})();
const want=[1,3,5,7,11,13,15,21,33,35,39,55,65];
if(result.map(x=>x.n).join()!==want.join()||result.at(-1).bad||result.slice(0,-1).some(x=>x.bad.b!==3||!x.bad.dead))throw Error("physical period");
console.log(result);
```
