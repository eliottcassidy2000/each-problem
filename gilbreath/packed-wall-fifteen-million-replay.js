
function run(G=[8000000,10000000,12000000,15000000],lim=284000000){
 const n=G.at(-1),S=new Uint8Array((lim>>1)+1),P=new Uint32Array(n),len0=n-2,
   a=new Uint8Array(4*(Math.ceil(len0/4)+1)),W=new Uint32Array(a.buffer);
 if(new Uint32Array(Uint8Array.of(1,0,0,0).buffer)[0]!==1)throw Error("endian");
 for(let p=3;p*p<=lim;p+=2)if(!S[p>>1])for(let k=p*p;k<=lim;k+=2*p)S[k>>1]=1;
 P[0]=2;P[1]=3;let count=2,last=3,max=0;
 for(let p=5;p<=lim&&count<n;p+=2)if(!S[p>>1]){P[count]=p;const v=(p-last)>>1;a[count-2]=v;max=Math.max(v,max);last=p;count++;}
 if(count!==n||max>127)throw Error("input "+count+" "+max);
 function f(x,y){
  const d=((x|0x80808080)-y)^0x80808080;
  const neg=(d&0x80808080)>>>7;return (d^Math.imul(255,neg))+neg;
 }
 let state=123;for(let k=0;k<30000;k++){
  state=(Math.imul(state,1664525)+1013904223)>>>0;const x=state&0x7f7f7f7f;
  state=(Math.imul(state,1664525)+1013904223)>>>0;const y=state&0x7f7f7f7f,z=f(x,y);
  for(let i=0;i<32;i+=8)if(((z>>>i)&255)!==Math.abs(((x>>>i)&255)-((y>>>i)&255)))throw Error("packed");
 }
 const o=G.map(k=>({k,last:P[k-1]}));let h=1,L=len0;const frontier=[];
 for(let d=1;!o.every(v=>v.cap4!==undefined);d++){
  if(h!==1)throw Error("wall "+d);
  // Find the first offender to each cap only once for the maximal array.
  let j0=-1,j1=-1,j2=-1;
  for(let j=0;j<L;j++){
   const v=a[j];if(v>2&&j0<0)j0=j;
   if(v>3&&j1<0)j1=j;
   if(v>4){j2=j;break;}
  }
  if(d>=168)frontier.push([d,...[j0,j1,j2].map(j=>j<0?null:[j+d+2,P[j+d+1],2*a[j]])]);
  for(const v of o){
   const M=v.k-d-1;
   for(const [H,j] of [[4,j0],[6,j1],[8,j2]])if((j<0||j>=M)&&v["cap"+H]===undefined){
    v["cap"+H]=d;
    if(H===4){let k=0;while(k<M&&!a[k])k++;if(k<M&&a[k]!==1)throw Error("not certified "+v.k);
     v.firstNonzero=k<M?[k,2*a[k]]:null;
    }
   }
  }
  h=Math.abs(h-2*a[0]);
  for(let j=0,k=Math.ceil((L-1)/4);j<k;j++){const x=W[j],y=(x>>>8)|(W[j+1]<<24);W[j]=f(x,y);}
  L--;
 }
 return {max,o,frontier};}

console.log(JSON.stringify(run(),null,2));
