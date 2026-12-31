// Exact Z/2^16 branch certificate. Run node cauchy-g2-six-read-lift.mjs.
// All matrix products here are reduced modulo 65536 using Math.imul.
const ps=[[1,0],[0,1],[-1,-1]], W=[];
for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j)for(const s of [1,-1])
  W.push([s*ps[i][0],s*ps[i][1],s*ps[j][0],s*ps[j][1]]);
const qs=[[1,1],[1,2],[1,3],[2,1]],mask=65535;
function val(x){return x?31-Math.clz32(x&-x):16}
function inv(x){let y=1;for(let i=0;i<4;i++)y=Math.imul(y,2-Math.imul(x,y))&mask;return y}
function snf(ap){
  const A=Int32Array.from(ap,x=>x&mask),
    V=Int32Array.from([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]),e=[];
  for(let k=0;k<4;k++){
    let best=16,pi=-1,pj=-1;
    for(let i=k;i<8;i++)for(let j=k;j<4;j++){
      let v=val(A[4*i+j]);if(v<best){best=v;pi=i;pj=j;if(!best)break}
      if(!best)break;
    }
    if(best===16)break;
    if(pi!==k)for(let j=0;j<4;j++){
      let z=A[4*k+j];A[4*k+j]=A[4*pi+j];A[4*pi+j]=z;
    }
    if(pj!==k){
      for(let i=0;i<8;i++){let z=A[4*i+k];A[4*i+k]=A[4*i+pj];A[4*i+pj]=z}
      for(let i=0;i<4;i++){let z=V[4*i+k];V[4*i+k]=V[4*i+pj];V[4*i+pj]=z}
    }
    let u=inv(A[4*k+k]>>>best);
    for(let j=k;j<4;j++)A[4*k+j]=Math.imul(A[4*k+j],u)&mask;
    if(A[4*k+k]!==1<<best)throw Error("pivot");
    for(let i=k+1;i<8;i++){
      let q=A[4*i+k]>>>best;
      if(q)for(let j=k;j<4;j++)A[4*i+j]=(A[4*i+j]-Math.imul(q,A[4*k+j]))&mask;
      if(A[4*i+k])throw Error("row");
    }
    for(let j=k+1;j<4;j++){
      let q=A[4*k+j]>>>best;
      if(q){
        for(let i=k;i<8;i++)A[4*i+j]=(A[4*i+j]-Math.imul(q,A[4*i+k]))&mask;
        for(let i=0;i<4;i++)V[4*i+j]=(V[4*i+j]-Math.imul(q,V[4*i+k]))&mask;
      }
      if(A[4*k+j])throw Error("column");
    }
    e.push(best);
  }
  for(let i=0;i<8;i++)for(let j=0;j<4;j++)
    if(A[4*i+j]!==((i===j&&i<e.length)?1<<e[i]:0))throw Error("not diagonal");
  return {V,e};
}
let checked=0,hist={},maxsum=0,maxa=0,maxTorsion=0,tests=0;
for(let wi=0;wi<12;wi++){
  const w=W[wi];
  const Bs=W.map(v=>[v[0]-1,v[1],0,0,v[2],v[3]-1,0,0,0,0,v[0]-w[0],v[1]-w[1],0,0,v[2]-w[2],v[3]-w[3]]);
  const bank=qs.map(([l,m])=>W.map(v=>[
    l*(1-v[0]),-l*v[1],m*(w[0]-v[0]),m*(w[1]-v[1]),
    -l*v[2],l*(1-v[3]),m*(w[2]-v[2]),m*(w[3]-v[3])]));
  for(let ai=0;ai<12;ai++)for(let bi=0;bi<12;bi++)
  for(let ci=0;ci<12;ci++)for(let di=0;di<12;di++){
    const raw=[...bank[0][ai],...bank[1][bi],...bank[2][ci],...bank[3][di]];
    const {V,e}=snf(raw),rank=e.length,a=rank?Math.max(...e):0,ss=e.reduce((s,v)=>s+v,0);
    maxsum=Math.max(maxsum,ss);maxa=Math.max(maxa,a);maxTorsion=Math.max(maxTorsion,2**ss);
    hist[rank]=(hist[rank]??0)+1;
    const candidates=[];
    for(const B of Bs){
      let C=new Int32Array(16),ok=true;
      for(let i=0;i<4;i++)for(let j=0;j<4;j++){
        let z=0;for(let h=0;h<4;h++)z+=B[4*i+h]*V[4*h+j];
        C[4*i+j]=z&mask;
        if(j>=rank&&C[4*i+j])ok=false;
      }
      if(ok)candidates.push(C);
    }
    if(!candidates.length)throw Error("no kernel-compatible conjugator");
    const torsions=2**ss,modmask=(1<<a)-1;
    for(let ix=0;ix<torsions;ix++){
      tests++;let t=ix,y=new Int32Array(4);
      for(let j=0;j<rank;j++){let z=t&((1<<e[j])-1);t>>>=e[j];y[j]=z<<(a-e[j])}
      const ok=candidates.some(C=>{
        for(let i=0;i<4;i++){let z=0;for(let j=0;j<rank;j++)z+=Math.imul(C[4*i+j],y[j]);if(z&modmask)return false}
        return true;
      });
      if(!ok)throw Error(JSON.stringify({wi,ai,bi,ci,di,rank,e,y:[...y]}));
    }
    checked++;
  }
}
const result={checked,hist,maxsum,maxa,maxTorsion,tests};
const expected={checked:248832,hist:{0:1,1:36,2:630,3:7188,4:240977},maxsum:6,maxa:4,maxTorsion:64,tests:359529};
if(JSON.stringify(result)!==JSON.stringify(expected))throw Error("unexpected counts");
console.log(JSON.stringify(result,null,2));
