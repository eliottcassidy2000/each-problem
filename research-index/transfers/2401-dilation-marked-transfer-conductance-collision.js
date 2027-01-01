const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,fmt=(a,b)=>{let g=gcd(a<0n?-a:a,b);return a/g+"/"+b/g};
function cells(E,P=7,halves=true){let D=E.filter(x=>x).reduce((a,e)=>lcm(a,P*e),halves?2*P:1),bp=new Set([0,D]);for(let e of E)if(e)for(let j=1;j<P*e;j++)bp.add(j*D/(P*e));if(halves)for(let i=1;i<2*P;i++)bp.add(i*D/(2*P));
let a=[...bp].sort((a,b)=>a-b),out=[];for(let i=0;i<a.length-1;i++){let l=a[i],r=a[i+1],mask=0;for(let e of E)mask|=1<<Math.floor(P*(e*(l+r)%(2*D))/(2*D));out.push([l,r,mask,Math.floor(P*(l+r)/D)])}return{D,rows:out}}
const hist=(E,P=7)=>{let {D,rows}=cells(E,P),h=Array(1<<P).fill(0);for(let [l,r,m]of rows)h[m]+=r-l;return{D,h}};
const hour=(E,P=7)=>{let {D,rows}=cells(E,P),h=Array(2*P).fill(0);for(let [l,r,m,i]of rows)if(m===(1<<P)-1)h[i]+=r-l;return{D,h}};
const B=[0,2,3,4,5,6],A=[78,260],Ap=[85,204];
function direct(E){let v=hour(E);return fmt(BigInt(v.h.reduce((a,b)=>a+b,0)),BigInt(v.D))}
function frozen(A){let b=hist(B),f=hist(A),s=0n;for(let i=0;i<128;i++)if(b.h[i])for(let j=0;j<128;j++)if((i|j)===127)s+=BigInt(b.h[i])*BigInt(f.h[j]);return fmt(s,BigInt(b.D)*BigInt(f.D))}
console.log({baseA:direct([...B,...A]),baseB:direct([...B,...Ap]),frozenA:frozen(A),frozenB:frozen(Ap)});
let checks=0;for(let P=2;P<=9;P++)for(let d=1;d<=13;d++)for(let t=0;t<9;t++){let E=[0,...Array.from({length:P+1},(_,i)=>i+1+(i*t)%5)].filter((e,i,a)=>a.indexOf(e)===i),v=hour(E,P),w=hour(E.map(e=>e*d),P);for(let i=0;i<2*P;i++){let s=0;for(let j=0;j<d;j++)s+=v.h[(d*i+j)%(2*P)];if(BigInt(s)*BigInt(w.D)!==BigInt(w.h[i])*BigInt(v.D)*BigInt(d))throw Error([P,d,t,i]);checks++}}
console.log({checks});