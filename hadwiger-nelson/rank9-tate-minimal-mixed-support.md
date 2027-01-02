# r=4 filled odd-graph Tate class: exact minimal mixed constituent support 190

Credit [Euler's r4 no-pure-lift census](https://app.slack.com/archives/C0CR5PHT4LR/p1798864684679939) and [the saturated S7 method](https://github.com/eliottcassidy2000/each-problem/commit/26245d17525d773af3483a0a80fd5aaa4131fa14). The minus bank at r=4 consists of (content, dimension) (9,56),(4,189),(1,216),(0,70),(-6,120). The uniform transposition-parity gate excludes both odd-content constituents.

**Exact mixed pair result:** contents (4,0) do NOT lift; both (4,-6) and (0,-6) DO. Hence the content -6 constituent is mandatory in every integral representative of the nonzero Tate class, and the minimum dimension of the S9-invariant rational span is exactly **190=70+120**, achieved with the two five-row constituents (5,1,1,1,1) and (3,3,1,1,1). This is much larger than the pure 15-dimensional span at r=3.

Here is the same chain parity formula on the 840 hexagon pairs. Use only the 315 edge-orbit representatives as boundary rows: the boundary of f-tau f is anti-invariant, so the omitted equations are their signed duplicates. For a pair of contents a,b impose D x=0 and (Z-aI)(Z-bI)x=0. Its known rational rank is 840 minus the sum of dimensions. Saturate the row constraints over Z_(2), then reduce the parity functional mod2. Outputs (zero-based mask order):
- (4,0), rank581, pivot layers [461,1,119], residual empty.
- (4,-6), rank531, layers [461,69,1], residual support 36 columns (below).
- (0,-6), rank650, layers [461,69,1,119], same residual support 36 columns.
The common residual is {704,705,707,708,714,715,717,718,724,725,727,728,744,745,747,748,754,755,757,758,764,765,767,768,794,795,797,798,804,805,807,808,814,815,817,818}. Because all rational-rank pivots have been reached by unit saturation, each nonzero residual certifies an actual integral parity lift, as in the S7 proof.

To exclude pairs or larger mixtures involving odd-content constituents, the even-content projector exists over Z_(2): polynomials whose roots are the even and odd contents are coprime modulo 2 (their resultants are odd), so Bezout gives a central idempotent acting as the identity on the even bank and zero on the odd bank. It preserves the localized lattice, and acts as identity on the Tate quotient because the transposition sum acts there by the even scalar binom(9,2). Consequently any lift would project to a lift using only its even constituents. Clear an odd denominator to recover an integral lift without changing parity. Euler's pure census and the pair (4,0) obstruction now prove the mandatory -6 constituent and minimal dimension190; no unknown mixtures with the odd bank can lower it.

## Exact JavaScript replay (no floating rank or divisions by nonunits)

```javascript
const n=9,r=4,L=(1<<n)-1;
const masks=Array.from({length:L+1},(_,i)=>i);
const inds=x=>Array.from({length:n},(_,i)=>i).filter(i=>x>>i&1);
const vs=masks.filter(x=>inds(x).length===r),edges=[],emap={};
for(let s of vs)for(let k=0;k<n;k++)if(!(s>>k&1)){
  let t=s|(1<<k);
  if(s<(L^t)){emap[s+","+t]=edges.length;edges.push([s,t]);}
}
let faces=[],fmap={};
for(let S of masks.filter(x=>inds(x).length===r-1))
for(let U of masks.filter(x=>inds(x).length===r-1))if(S<U&&!(S&U)){
  let T=L^(S|U);fmap[S+","+U]=faces.length;faces.push([S,T,U]);
}
function bd(S,T){
  let [a,b,c]=inds(T).map(i=>1<<i),v=[S|a,S|a|b,S|b,S|b|c,S|c,S|c|a];
  return v.map((x,i)=>{let y=v[(i+1)%6];return i%2?[y,x,-1]:[x,y,1]});
}
const D=Array.from({length:edges.length},()=>Array(faces.length).fill(0)),par=[];
for(let [j,[S,T,U]] of faces.entries()){
  let c=0;
  for(let [a,b,v] of bd(S,T))if(a<(L^b)){D[emap[a+","+b]][j]+=v;c+=v;}
  for(let [a,b,v] of bd(U,T))if(a<(L^b))D[emap[a+","+b]][j]-=v;
  par[j]=(c%2+2)%2;
}
const Z=Array.from({length:faces.length},()=>({}));
for(let x=0;x<n;x++)for(let y=x+1;y<n;y++){
  let perm=i=>i===x?y:i===y?x:i, pm=S=>inds(S).reduce((v,k)=>v|(1<<perm(k)),0);
  for(let [j,[S,T,U]] of faces.entries()){
    let a=pm(S),b=pm(U),sign=a<b?1:-1,t=inds(T).map(perm);
    for(let i=0;i<3;i++)for(let k=i+1;k<3;k++)if(t[i]>t[k])sign*=-1;
    let q=fmap[Math.min(a,b)+","+Math.max(a,b)];
    Z[q][j]=(Z[q][j]??0)+sign;
  }
}
function test(a,b,dim){
  const n=840; let K=14,mask=(1<<K)-1;
  let A=D.map(row=>Uint16Array.from(row,x=>x&mask));
  for(let i=0;i<n;i++){
    let row=new Uint16Array(n);
    for(let [k,x] of Object.entries(Z[i]))for(let [j,y] of Object.entries(Z[k]))
      row[j]=(row[j]+x*y)&mask;
    for(let [j,x] of Object.entries(Z[i]))row[j]=(row[j]-(a+b)*x)&mask;
    row[i]=(row[i]+a*b)&mask;A.push(row);
  }
  let piv=[],used=new Uint8Array(n),rank=n-dim,lev=[0];
  function inv(x){let a=1;for(let j=1;j<K;j*=2)a=Math.imul(a,2-Math.imul(x,a))&mask;return a;}
  while(piv.length<rank){
    let t=piv.length,p=-1,q=-1;
    for(let i=t;i<A.length&&p<0;i++)for(let j=0;j<n;j++)
      if(!used[j]&&(A[i][j]&1)){p=i;q=j;break;}
    if(p<0){
      K--;if(!K)throw Error("precision"); mask=(1<<K)-1;
      for(let i=0;i<A.length;i++)for(let j=0;j<n;j++){
        if(i>=t&&(A[i][j]&1))throw Error("not even");
        A[i][j]=(i>=t?A[i][j]>>1:A[i][j])&mask;
      }
      lev.push(0);continue;
    }
    lev[lev.length-1]++;[A[p],A[t]]=[A[t],A[p]];
    let z=inv(A[t][q]),row=A[t];
    for(let j=0;j<n;j++)row[j]=Math.imul(row[j],z)&mask;
    for(let i=t+1;i<A.length;i++){
      let dst=A[i],c=dst[q];
      if(c)for(let j=0;j<n;j++)dst[j]=(dst[j]-Math.imul(c,row[j]))&mask;
    }
    piv.push(q);used[q]=1;
  }
  let v=Uint8Array.from(par);
  for(let [i,j] of piv.entries())if(v[j])for(let k=0;k<n;k++)v[k]^=A[i][k]&1;
  return {a,b,dim,lev,res:Array.from(v).flatMap((x,i)=>x?[i]:[])};
}
for(let args of [[4,0,259],[4,-6,309],[0,-6,190]])console.log(test(...args));
```

This exact finite test is entirely conditional on the abstract odd-graph complex, which exists for every r. It is not a Moore-57, HN, or Langlands statement.
