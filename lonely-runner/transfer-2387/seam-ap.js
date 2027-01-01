const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const gcdB=(a,b)=>b?gcdB(b,a%b):a,norm=(n,d)=>{let g=gcdB(n<0n?-n:n,d);return [n/g,d/g]},str=x=>x[0]+"/"+x[1],cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
const mod=(a,b)=>(a%b+b)%b;
const D=7*Array.from({length:14},(_,i)=>i+1).reduce(lcm,1),Z=2*D,sector=Z/7,Fden=BigInt(2*D*D);
let grid=new Set([0,D]);for(let e=1;e<=14;e++){let step=D/(7*e);for(let t=step;t<D;t+=step)grid.add(t)}
let bp=[...grid].sort((a,b)=>a-b);
function seam(B,A){
 let phi=0,terms=new Map(),segments=0;
 function push(a,j,t,c){let key=a+","+j+","+t;terms.set(key,(terms.get(key)||0)+c)}
 for(let ci=0;ci<bp.length-1;ci++){let u=bp[ci],v=bp[ci+1],x=u+v,base=0;for(let b of B)base|=1<<Math.floor(mod(b*x,Z)/sector);
 let ev=[];for(let a of A)for(let j=0;j<7;j++)ev.push({a,j,y:mod(j*sector-a*x,Z)});
 ev.sort((x,y)=>x.y-y.y);ev.push({a:0,j:0,y:Z});
 if(ev[0].y!==0)throw Error("anchor");
 for(let z=0;z<ev.length-1;z++){let L=ev[z],R=ev[z+1];if(R.y===L.y)continue;let y=L.y+R.y,mask=base;
 for(let a of A)mask|=1<<Math.floor(mod(2*a*x+y,2*Z)/(2*sector));
 if(mask!==127)continue;
 phi+=(v-u)*(R.y-L.y);segments++;
 push(R.a,R.j,v,1);push(R.a,R.j,u,-1);push(L.a,L.j,v,-1);push(L.a,L.j,u,1);
 }}
 let rows=[...terms].filter(([_,c])=>c).map(([key,c])=>[...key.split(",").map(Number),c]),L1=rows.reduce((s,x)=>s+Math.abs(x[3]),0);
 for(let a of A)if(rows.filter(x=>x[0]===a).reduce((s,x)=>s+x[3],0)!==0)throw Error("not balanced");
 if(phi<0||BigInt(phi)>Fden)throw Error("measure");
 function actual(M){
 let coeff=new Map(A.map(a=>[a,0]));
 for(let [a,j,t,c] of rows){let r=mod((M+a)*t-j*(D/7),D);let term=c*r*(r-D),z=coeff.get(a)+term;if(!Number.isSafeInteger(term)||!Number.isSafeInteger(z))throw Error('integer overflow');coeff.set(a,z)}
 let N=BigInt(phi),den=1n;
 for(let [a,c]of coeff){if(!c)continue;
 let m=BigInt(M+a);N=N*m+BigInt(c)*den;den*=m;let g=gcdB(N<0n?-N:N,den);N/=g;den/=g}
 return norm(N,Fden*den)
 }
 return {phi:norm(BigInt(phi),Fden),L1,segments,terms:rows.length,actual};
}
function direct(E){let dots=new Map([["0/1",[0,1]],["1/1",[1,1]]]);for(let e of E)if(e)for(let j=1;j<7*e;j++){let g=gcd(j,7*e),a=j/g,b=7*e/g;dots.set(a+"/"+b,[a,b])}let pts=[...dots.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]);let den=pts.reduce((L,[a,b])=>L/gcdB(L,BigInt(b))*BigInt(b),1n),mass=0n;for(let i=0;i<pts.length-1;i++){let [a,b]=pts[i],[c,d]=pts[i+1],X=a*d+c*b,Y=2*b*d,mask=0;for(let e of E)mask|=1<<Math.floor(7*mod(e*X,Y)/Y);if(mask===127)mass+=den/BigInt(d)*BigInt(c)-den/BigInt(b)*BigInt(a)}return norm(mass,den)}
let caps={8:[2243n,5880n],9:[1979n,4004n],10:[55n,91n],11:[66n,91n],12:[6n,7n],13:[1n,1n]};
let result=[],checks=0,termCount=0;
for(let k=8;k<=13;k++)for(let r=7;r<k;r++){
 let B=Array.from({length:k-r},(_,i)=>i),A=Array.from({length:r},(_,i)=>i),s=seam(B,A),cap=caps[k];
 let margin=norm(cap[0]*s.phi[1]-s.phi[0]*cap[1],cap[1]*s.phi[1]);if(margin[0]<=0n)throw Error("bad frozen");
 let cut=Number(BigInt(s.L1)*margin[1]/(16n*margin[0]))+1, max=s.phi,maxM=0;
 for(let M=15;M<cut;M++){let v=s.actual(M);if(cmp(v,cap)>=0)throw Error("cap failure "+JSON.stringify({k,r,M,v:str(v)}));if(cmp(v,max)>0){max=v;maxM=M}checks++;termCount+=s.terms}
 let capCut=cut,gap=norm(max[0]*s.phi[1]-s.phi[0]*max[1],max[1]*s.phi[1]);if(gap[0]<=0n)throw Error("plateau not beaten");let globalCut=Number(BigInt(s.L1)*gap[1]/(16n*gap[0]))+1;
 for(let M=Math.max(15,cut);M<globalCut;M++){let v=s.actual(M);if(cmp(v,max)>0){max=v;maxM=M}checks++;termCount+=s.terms;}
 cut=globalCut;
 for(let M of [15,16,23,37,100]){let actual=s.actual(M),v=direct(B.concat(A.map(a=>a+M)));if(cmp(actual,v)!==0)throw Error("direct mismatch "+JSON.stringify({B,A,M,actual:str(actual),direct:str(v)}))}
 result.push({k,r,B,A,phi:str(s.phi),L1:s.L1,terms:s.terms,capCut,cut,max:str(max),maxM})
}
if(checks!==153010||termCount!==218482589)throw Error("AP count");console.log(JSON.stringify({checks,termCount,result}));
{
let seed=20270101;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function randomShape(n){let a=[0];while(a.length<n){let e=1+rand(14);if(!a.includes(e))a.push(e)}return a.sort((a,b)=>a-b)}
let checks=0;
for(let t=0;t<75;t++){let k=8+t%6,r=7+rand(k-7),A=randomShape(r),B=randomShape(k-r),s=seam(B,A);for(let M of [15,37,61]){let a=s.actual(M),b=direct(B.concat(A.map(x=>M+x)));if(cmp(a,b)!==0)throw Error("random seam failure");checks++}}
if(checks!==225)throw Error("random count");console.log(JSON.stringify({checks}));
}
