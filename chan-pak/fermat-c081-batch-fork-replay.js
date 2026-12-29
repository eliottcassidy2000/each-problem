function H(r){const n=r.length,N=1<<n,dp=new Int32Array(N*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(dp[m*n+i]){let j=r[i]&~m;while(j){let z=j&-j;dp[(m|z)*n+31-Math.clz32(z)]+=dp[m*n+i];j-=z;}}let t=0;for(let i=0;i<n;i++)t+=dp[(N-1)*n+i];return t}
function ext(r,mask){let n=r.length,z=[...r,mask];for(let i=0;i<n;i++)if(!(mask>>i&1))z[i]|=1<<n;return z}
function strong(r){let n=r.length,full=(1<<n)-1,f=1,b=1;for(let j=0;j<n;j++)for(let i=0;i<n;i++){if(f>>i&1)f|=r[i];if(r[i]&b)b|=1<<i;}return f===full&&b===full}
function canon(r){const n=r.length,pc=x=>x.toString(2).replace(/0/g,"").length,out=r.map(pc),keys=out.map((a,i)=>a+":"+out.reduce((acc,v,j)=>acc+((r[i]>>j)&1?(n+1)**v:0),0)),order=Array.from({length:n},(_,i)=>i).sort((i,j)=>keys[i].localeCompare(keys[j]));let best=Infinity;function go(l){if(l===n){let code=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)code=2*code+((r[order[i]]>>order[j])&1);if(code<best)best=code;return;}for(let k=l;k<n&&keys[order[k]]===keys[order[l]];k++){[order[k],order[l]]=[order[l],order[k]];go(l+1);[order[k],order[l]]=[order[l],order[k]];}}go(0);return best}
function kids(r,h){let out=[[],[]];for(let z=0;z<(1<<r.length);z++){let t=ext(r,z),H2=H(t);if(H2===2*h-1||H2===2*h+1)if(strong(t))out[+(H2===2*h+1)].push(t)}return out}
function transitive(r,mask){let n=r.length;for(let i=0;i<n;i++)if(mask>>i&1)for(let j=i+1;j<n;j++)if(mask>>j&1)for(let k=j+1;k<n;k++)if(mask>>k&1){let ij=r[i]>>j&1,jk=r[j]>>k&1,ik=r[i]>>k&1;if(ij===jk&&ij!==ik)return false}return true}
function is2apex(r){let n=r.length;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(transitive(r,((1<<n)-1)^(1<<i)^(1<<j)))return true;return false}
const assert = (b,m)=>{if(!b)throw Error(m)};
let bank=[[0]],result=[],parents={23:[],45:[],47:[]},checks=0;
for(let n=2;n<=8;n++){let next=new Map;
 for(let p of bank)for(let z=0;z<1<<(n-1);z++){let t=ext(p,z),h=H(t);checks++;if(h>47)continue;let c=canon(t);if(!next.has(c))next.set(c,t)}
 bank=[...next.values()];let row={n,classes:bank.length,counts:{}};
 for(let t of bank){let h=H(t);if(h in parents&&strong(t)){parents[h].push(t);row.counts[h]=(row.counts[h]||0)+1}}
 result.push(row)
}
assert(JSON.stringify(result.map(x=>x.classes))===JSON.stringify([1,2,4,12,56,134,233]),"class widths");
assert(parents[23].length===4&&parents[45].length===12&&parents[47].length===2,"parent counts");
let summary={};
for(let h of [45,47]){let rs=[],checks=0;for(let root of parents[h]){let bank=[root],found=[null,null],W=[];
 for(let n=root.length+1;n<=9;n++){let map=new Map;
 for(let p of bank)for(let z=0;z<1<<(n-1);z++){let t=ext(p,z),tH=H(t);checks++;if(tH>2*h+1)continue;if(tH===2*h-1&&!found[0]&&strong(t))found[0]=t;if(tH===2*h+1&&!found[1]&&strong(t))found[1]=t;let c=canon(t);if(!map.has(c))map.set(c,t)}
 bank=[...map.values()];W.push(bank.length)}
 rs.push({root,found,W})}
 summary[h]={checks,rs,minus:rs.filter(x=>x.found[0]).length,plus:rs.filter(x=>x.found[1]).length,both:rs.filter(x=>x.found.every(Boolean)).length}
}
assert(summary[45].minus===2&&summary[45].plus===2&&summary[45].both===0,"45 fork");
assert(summary[47].minus===0&&summary[47].plus===2,"47 obstruction");
console.log(JSON.stringify({result,checks,summary},null,2));
