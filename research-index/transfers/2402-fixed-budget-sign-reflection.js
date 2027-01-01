const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,frac=(a,b)=>{let g=gcd(a,b);return a/g+"/"+b/g};
function chart(E,P){let D=P*E.reduce(lcm,1),bp=new Set([0,D]);for(let e of E)for(let j=1;j<P*e;j++)bp.add(j*D/(P*e));let a=[...bp].sort((a,b)=>a-b),rows=[];for(let i=0;i<a.length-1;i++){let l=a[i],r=a[i+1],x=l+r,labels=E.map(e=>Math.floor(P*(e*x%(2*D))/(2*D)));rows.push([r-l,labels]);}return{D,rows}}
function avg(E,P=7,brute=false){let n=E.length,m=(P-1)/2,c=chart(E,P),N=0,feas=0,cap=0,br=0;
let s=n-(P-1),q=Math.floor(s/m),t=s%m,capnum=0;
if(s>=0)capnum=(2**(q+1)-1)**(m-t)*(2**(q+2)-1)**t*2**(n-(m+s));
for(let [len,labels]of c.rows){let C=Array(m+1).fill(0);for(let j of labels)C[Math.min(j,P-1-j)]++;let v=0;
if(C[m]>0&&C[0]>0&&C.slice(1,m).every(x=>x>=2)){v=(2**C[0]-1)*2**C[m];for(let j=1;j<m;j++)v*=2**C[j]-2;feas+=len;if(v===capnum)cap+=len}
N+=len*v;
if(brute){let u=0;for(let mask=0;mask<2**n;mask++){let hit=1;for(let i=0;i<n;i++)hit|=1<<(mask>>i&1?P-1-labels[i]:labels[i]);if(hit===(1<<P)-1)u++}if(u!==v)throw Error([E,labels,u,v]);br++}}
return{N,D:c.D*2**n,feas,cap,den:c.D,br,capnum}}
let out=[];for(let k=8;k<=13;k++){let best=null,rows=0,ties=0;let AP=avg(Array.from({length:k-1},(_,i)=>i+1));
for(let mask=0;mask<1<<14;mask++){let E=Array.from({length:14},(_,i)=>i+1).filter(e=>mask>>(e-1)&1);if(E.length!==k-1||E.reduce(gcd)!==1)continue;let v=avg(E);rows++;if(!best||BigInt(v.N)*BigInt(best.D)>BigInt(best.N)*BigInt(v.D)){best={...v,E};ties=1}else if(BigInt(v.N)*BigInt(best.D)===BigInt(best.N)*BigInt(v.D))ties++}
out.push({k,rows,max:frac(best.N,best.D),E:best.E,ties,AP:frac(AP.N,AP.D),cap:frac(best.capnum,2**(k-1)),feasible:frac(best.feas,best.den),capmass:frac(best.cap,best.den)})}
let checks=0;for(let P of [3,5,7,9])for(let s=0;s<=2;s++)for(let a=0;a<5;a++){let E=Array.from({length:P-1+s},(_,i)=>i+1+a);checks+=avg(E,P,true).br}
console.log({out,checks});
let pairChecks=0;
for(let P of [3,5,7,9]){let m=(P-1)/2,n=P;for(let t=0;t<20;t++){let lab=Array.from({length:n},(_,i)=>(i*i+t*i+3*t)%P),C=Array(m+1).fill(0);for(let j of lab)C[Math.min(j,P-1-j)]++;
for(let flip=0;flip<2**n;flip+=Math.max(1,Math.floor(2**n/17))){let b=Array(m+1).fill(0);for(let i=0;i<n;i++)if(flip>>i&1)b[Math.min(lab[i],P-1-lab[i])]++;
let pred=0;if(C[m]>0&&C[0]>0&&C.slice(1,m).every(x=>x>=2)){pred=(2**C[0]-(b[0]?2:1))*2**C[m];for(let j=1;j<m;j++)pred*=2**C[j]-(b[j]&&b[j]!==C[j]?4:2)}
let actual=0;for(let s=0;s<2**n;s++){let h=1,g=1;for(let i=0;i<n;i++){h|=1<<(s>>i&1?P-1-lab[i]:lab[i]);g|=1<<((s^flip)>>i&1?P-1-lab[i]:lab[i]);}if(h===(1<<P)-1&&g===h)actual++}
if(pred!==actual)throw Error([P,t,flip,pred,actual]);pairChecks++}}}
console.log({pairChecks});