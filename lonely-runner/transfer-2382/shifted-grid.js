const gcd=(a,b)=>b?gcd(b,a%b):a;
const gcdB=(a,b)=>b?gcdB(b,a%b):a;
const lcmB=(a,b)=>a/gcdB(a,b)*b;
const frac=(a,b)=>{let g=gcdB(a,b);return (a/g)+"/"+(b/g)};
const bank=[[0,1,2],[0,1,2,3],[0,1,2,3,4],[0,1,2,3,4,5],[0,1,2,3,4,5,6],[0,1,2,3,4,5,6,7],[0,1,2,3,4,5,6,7,8],[0,2,3,4,5,6,8],[0,1,3,7,12],[0,1,2,40,41,42],[0,5,11,18,27]];
const cases=bank.map(E=>({E,P:[]})).concat([{E:bank[5],P:[1,2,3,4,5]},{E:bank[6],P:[1,10,11,12]},{E:bank[7],P:[1,2,3,6,12,13]}]);
let checks=0, out=[];
for(let {E,P} of cases)for(let r of [1,2,4,8]){
 let diffs=[...new Set(E.flatMap(a=>E.map(b=>a-b)).filter(a=>a>0))];
 let B=new Map(); function add(a,b){if(a<0||a>b)return;let g=gcd(a,b);a/=g;b/=g;B.set(a+"/"+b,[a,b])}
 add(0,1);add(1,1);let q=7;
 for(let e of E.filter(e=>e>0))for(let j=0;j<=q*r*e;j++)add(j,q*r*e);
 for(let p of P)for(let j=0;j<=p;j++)for(let u of [-1,1])add(14*j+u,14*p);
 for(let d of diffs)for(let j=0;j<=d;j++)for(let s of [0,r,2*r,r+1,2*r+1])for(let sign of [-1,1])add(q*r*j+sign*s,q*r*d);
 let bp=[...B.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]);let den=bp.reduce((L,[a,b])=>lcmB(L,BigInt(b)),1n);
 let sums=Array.from({length:2},()=>[0n,0n,0n]), hit=0n;
 for(let i=0;i<bp.length-1;i++){let [a,b]=bp[i],[c,d]=bp[i+1], n=a*d+c*b,D=2*b*d, w=den/BigInt(d)*BigInt(c)-den/BigInt(b)*BigInt(a);
 let ph=E.map(e=>e*n%D).sort((a,b)=>a-b);
 if(P.some(p=>{let v=p*n%D;return 14*Math.min(v,D-v)<D}))continue;hit+=w;
 let gap=Math.max(D+ph[0]-ph.at(-1),...ph.slice(1).map((v,i)=>v-ph[i]));
 for(let j=1;j<=2;j++){
 let U=false;for(let t=0;t<r;t++){let mask=0;for(let v of ph){let z=(q*r*v-t*D)%(q*r*D);if(z<0)z+=q*r*D;mask|=1<<Math.floor(z/(r*D));}
 for(let s=0;s<q;s++){let ok=true;for(let l=0;l<j;l++)if(mask&(1<<((s+l)%q)))ok=false;if(ok)U=true;}
 }
 let high=q*r*gap>(j*r+1)*D, low=q*gap>j*D;
 if(high&&!U||U&&!low)throw Error("containment "+JSON.stringify({E,P,r,j,ph,gap,D,U}));
 sums[j-1][0]+=high?w:0n;sums[j-1][1]+=U?w:0n;sums[j-1][2]+=low?w:0n;checks++;
 }
 }
 for(let j=1;j<=2;j++){let [H,U,L]=sums[j-1];if((L-U)*BigInt(q*r)>2n*BigInt(diffs.length)*den)throw Error("error");}
 out.push({E,P,r,rows:sums.map(row=>row.map(v=>frac(v,den))),mass:frac(hit,den)})
}
if(checks!==73176)throw Error("check count"); console.log(JSON.stringify({checks,out},null,2));