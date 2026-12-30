# Exact Hamilton observer on norm-one moves of the 32×32 tournament field

For the five-vertex pentagon/pentagram register, use F32=F2[t]/(t^5+t^2+1), normal basis (3,5,17,12,26), and F1024=F32[omega], omega²+omega+1=0. The norm-one coordinate action (x,y)->(xu+yv,xv+yu+yv) for u²+uv+v²=1 preserves the norm but **no nonidentity multiplier preserves Hamilton count on all 1024 masks**.

Classification by multiplier order, equal-H, increase-H, decrease-H, multiplicity:
```
1  1024   0   0  1
3   169 430 425  1
3   169 425 430  1
11  168 427 429  5
11  168 429 427  5
33  175 417 432  5
33  175 432 417  5
33  163 435 426  5
33  163 426 435  5
```
Inverse pairs exchange the increase/decrease counts. Each 5-element group is a Frobenius orbit. None is a universal insertion or improvement. The following exact replay uses the orientation bit i of x for i->i+1, of y for i->i+2 (indices modulo 5); field coordinates are converted back to masks before counting.

```js
const basis=[3,5,17,12,26];
function mul(a,b){let c=0;while(b){if(b&1)c^=a;b>>=1;a<<=1;if(a&32)a^=37}return c}
function f(m){let a=0;for(let i=0;i<5;i++)if(m>>i&1)a^=basis[i];return a}
const un=Array(32);for(let i=0;i<32;i++)un[f(i)]=i;
if(new Set(un).size!==32)throw Error("basis");
function H(x,y){let A=Array.from({length:5},()=>Array(5).fill(0));
for(let i=0;i<5;i++)for(let k=1;k<=2;k++){
let j=(i+k)%5,b=((k===1?x:y)>>i)&1;A[i][j]=b;A[j][i]=1-b}
let h=0;function rec(s,i){if(s===31){h++;return}for(let j=0;j<5;j++)if(!(s>>j&1)&&A[i][j])rec(s|1<<j,j)}
for(let i=0;i<5;i++)rec(1<<i,i);return h}
function norm(x,y){return mul(x,x)^mul(x,y)^mul(y,y)}
function M(x,y,u,v){return [mul(x,u)^mul(y,v),mul(x,v)^mul(y,u)^mul(y,v)]}
let HH=Array.from({length:32},(_,x)=>Array.from({length:32},(_,y)=>H(un[x],un[y]))),rows={};
for(let u=0;u<32;u++)for(let v=0;v<32;v++)if(norm(u,v)===1){
let t=0,inc=0,dec=0;
for(let x=0;x<32;x++)for(let y=0;y<32;y++){
let [a,b]=M(x,y,u,v),h=HH[x][y],g=HH[a][b];
if(g===h)t++;else if(g>h)inc++;else dec++}
let order=1,[a,b]=[u,v];while(a!==1||b!==0){[a,b]=M(a,b,u,v);order++}
let key=[order,t,inc,dec].join(",");rows[key]=(rows[key]||0)+1;
}
console.log(rows);
```

Archive connections: [difference-set coverage versus topology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be), [score/triangle identity](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d), and [flip-rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6). An algebraic symmetry may preserve projected data without preserving the physical observer. This is a finite exact obstruction, not a general Chan–Pak proof.
