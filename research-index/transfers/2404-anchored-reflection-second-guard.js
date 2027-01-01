function profiles(k,P=7){let out=[];function rec(v,left){if(v.length===P-1){if(left>=0)out.push([...v,left]);return}for(let c=v.length?0:1;c<=left;c++)rec([...v,c],left-c)}rec([],k);return out}
function coeff(c,P=7){let e=Array(P).fill(0);e[0]=1;for(let r=0;r<P;r++)for(let j=0;j<c[r];j++)for(let d=P-1;d>=1;d--)e[d]=(e[d]-r*e[d-1]+P*P)%P;return e}

let profilesTotal=0,guard6=0,newGuard=0,remaining=0;
for(let C of profiles(12)){if(C[0]===12)continue;profilesTotal++;let e=coeff(C);if(e[6])guard6++;else if(e[5])newGuard++;else remaining++;}
function good(r,b,P=7){let g=0;for(let a=0;a<P;a++){let mask=0;for(let i=0;i<r.length;i++)mask|=1<<((b[i]+a*r[i])%P);if(mask===(1<<P)-1)g++;}return g;}
let tested=0,max=0,witness=null,random=0;
let seed=12345689;const rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed};
for(let P of [3,5,7,11])for(let t=0;t<10000;t++){let k=2*P-2,r=[0],b=[0];for(let i=1;i<k;i++){r.push(rand()%P);b.push(rand()%P)}let C=Array(P).fill(0);for(let v of r)C[v]++;let e=coeff(C,P);if(e[P-1]||!e[P-2])continue;let bp=b.map((x,i)=>i?P-1-x:0),g=good(r,b,P),h=good(r,bp,P);if(g+h>2*(P-1))throw Error([P,r,b,g,h]);random++;if(g+h===2*(P-1)&&!witness)witness={P,r,b,g,h};}
const gcd=(a,b)=>b?gcd(b,a%b):a;
let charts=0;
for(let mask=0;mask<1<<14;mask++){
let E=[0,...Array.from({length:14},(_,i)=>i+1).filter(e=>mask>>(e-1)&1)];if(E.length!==12)continue;let r=E.map(e=>e%7),C=Array(7).fill(0);for(let v of r)C[v]++;let c=coeff(C);if(c[6]||!c[5])continue;charts++;
let b=new Map([["0",[0,1]],["1/7",[1,7]]]);for(let e of E)if(e)for(let j=1;j<e;j++){let g=gcd(j,7*e);b.set(j/g+"/"+7*e/g,[j/g,7*e/g]);}
let q=[...b.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]);for(let i=0;i<q.length-1;i++){let [a,b]=q[i],[c,f]=q[i+1],x=a*f+c*b,y=2*b*f,lab=E.map(e=>Math.floor(7*(e*x%y)/y)),ref=lab.map((v,j)=>j?6-v:0),g=good(r,lab),h=good(r,ref);if(g+h>12)throw Error([E,lab,g,h]);tested++;max=Math.max(max,g+h);}}
console.log({profilesTotal,guard6,newGuard,remaining,charts,tested,max,random,witness});