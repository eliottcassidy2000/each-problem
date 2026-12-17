function build(){
 const W=15015, P=[3,5,7,11,13], D=[0,2,6,8,30,32,36,38], N=D.map((d,i)=>d+(i<4?60:-60));
 const E=Array.from({length:81},(_,t)=>{let e=0;for(let i=0;i<4;i++){let u=t%3;t=(t-u)/3;if(u)e|=1<<(i+4*(u-1));}return e});
 const G=E.map((_,i)=>E.map((__,j)=>j).filter(j=>{let a=i,b=j,d=0;for(let k=0;k<4;k++,a=Math.floor(a/3),b=Math.floor(b/3))d+=Math.abs(a%3-b%3);return d===1}));
 const rows=[];
 for(let s=0;s<W;s++){if(!D.every(d=>P.some(p=>(s+d)%p===0)))continue;
  let A=0,B=0;for(let i=0;i<8;i++){if(P.slice(0,4).some(p=>(s+D[i])%p===0))A|=1<<i;if(P.some(p=>(s+N[i])%p===0))B|=1<<i;}
  rows.push([s,E.map((e,i)=>(A&(255^e))===(255^e)&&(B&e)===e?i:-1).filter(i=>i>=0)]);
 }
 if(rows.length!==224)throw Error("row count");
 return {E,G,rows};
}
const data=build();
const periods=(()=>{const {rows,E,G}=data,W=15015;const hot=Array.from({length:W},()=>[]);for(let j=0;j<W;j++){let v=((j*j%W)**2+3*j)%W;for(let z=0;z<rows.length;z++)hot[(rows[z][0]-v+W)%W].push(j*256+z);}const M=(1n<<81n)-1n;const X=rows.map(r=>M^r[1].reduce((m,i)=>m|1n<<BigInt(i),0n));const moves=G.map((v,i)=>v.reduce((m,j)=>m|1n<<BigInt(j),1n<<BigInt(i)));let res=[];for(let n of [13,26,39]){let g=n===39?39:13;let pass=0,bad=null;for(let b=0;b<W;b++){const A=Array(g).fill(M);for(let a of hot[b])A[(a>>8)%g]&=X[a&255];if(A.includes(0n)){bad??=b;continue;}let k=A.reduce((i,a,j)=>a!==M?j:i,0);let exists=false;for(let s=0;s<81&&!exists;s++){let x=1n<<BigInt(s);if(!(x&A[k]))continue;let q=x;for(let j=1;j<=n&&q;j++){let m=0n;for(let i=0;i<81;i++)if(q&(1n<<BigInt(i)))m|=moves[i];q=m&A[(k+j)%g];}if(q&x)exists=true;}if(exists)pass++;else bad??=b;}res.push({n,pass,bad});if(pass===W||n>=77)break;}return res;})();
if (periods.map(x=>x.pass).join()!=="13629,13629,15015") throw Error("period census");
const lower=(()=>{const {rows,E,G}=data,W=15015;const D=new Uint8Array(81*81).fill(99); for(let i=0;i<81;i++){D[i*81+i]=0;for(let j of G[i])D[i*81+j]=1;}const candidate=[45,75,105,120,150,180,225,240].map(e=>E.indexOf(e)); let sets=new Set(E.map((_,i)=>""+i));for(let k=1;k<6;k++){let T=new Set();for(let key of sets){let a=key.split(",").map(Number);for(let i of a)for(let j of G[i])if(!a.includes(j))T.add([...a,j].sort((x,y)=>x-y).join());}sets=T;}
const H=rows.map(([,a])=>new Set(a)), hot=Array.from({length:W},()=>[]);for(let j=0;j<W;j++){let v=((j*j%W)**2+3*j)%W;for(let z=0;z<rows.length;z++)hot[(rows[z][0]-v+W)%W].push(j*256+z);}
const run=(S,b)=>{const h=hot[b];let k=0,dia=S.length-1;while(k<h.length&&(((h[k]>>8)-(h[(k+h.length-1)%h.length]>>8)+W)%W)<dia)k++;if(k===h.length)throw Error("no break");let prev=-1,m=(1<<S.length)-1;for(let i=0;i<h.length;i++){const a=h[(i+k)%h.length],j=a>>8;let gap=Math.min(dia,(j-prev+W)%W);m=(i===0?(1<<S.length)-1:T[gap][m])&X[a&255];if(!m)return j;prev=j;}return -1;};let T,X;
let ctr=0, pass=[],fail={};{const S=candidate; X=H.map(a=>S.reduce((m,i,j)=>m|(!a.has(i)?1<<j:0),0));const z=S.map(i=>S.reduce((m,j,k)=>m|((i===j||G[i].includes(j))?1<<k:0),0));T=[Array.from({length:1<<S.length},(_,i)=>i)];for(let d=1;d<S.length;d++)T.push(T[d-1].map(m=>z.reduce((n,v,i)=>m>>i&1?n|v:n,0)));for(let b=0;b<W;b++)if(run(S,b)>=0)throw Error('eight-state witness');}for(let key of sets){const S=key.split(",").map(Number);if(H.some(a=>S.every(i=>a.has(i))))continue;ctr++; X=H.map(a=>S.reduce((m,i,j)=>m|(!a.has(i)?1<<j:0),0));const z=S.map(i=>S.reduce((m,j,k)=>m|((i===j||G[i].includes(j))?1<<k:0),0));T=[Array.from({length:(1<<S.length)},(_,i)=>i)];for(let d=1;d<S.length;d++)T.push(T[d-1].map(m=>z.reduce((n,v,i)=>m>>i&1?n|v:n,0)));let bad=-1;for(let b of [15,9,45,60,23,29,0,30,54,135,84,114,75,57,58,14437,...Array.from({length:W},(_,i)=>i)])if(run(S,b)>=0){bad=b;break;}if(bad<0){pass.push(S.map(i=>E[i]));break;}else fail[bad]=(fail[bad]??0)+1;}return {ctr,pass,fail};})();
if(lower.ctr!==8640||lower.pass.length) throw Error("menu lower bound");
console.log(periods,lower);