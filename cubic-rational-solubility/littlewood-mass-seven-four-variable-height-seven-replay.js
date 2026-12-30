const n=4,mons=[];
function rec(m,k){if(m.length===n){if(m.some(x=>x))mons.push(m);return}
 for(let i=0;i<=k;i++)rec([...m,i],k-i)}
rec([],3);
const idx=new Map(mons.map((m,i)=>[m.join(","),i]));
const marks=mons.map(m=>m.findIndex(x=>x>=2));
const groups=Array.from({length:n},(_,i)=>mons.map((m,j)=>marks[j]===i?j:null).filter(x=>x!==null));
const perms=[];function perm(a,b){if(!b.length){perms.push(a);return}for(let x of b)perm([...a,x],b.filter(y=>y!==x))}
perm([],Array.from({length:n},(_,i)=>i));
const pm=perms.map(p=>mons.map(m=>idx.get(p.map(i=>m[i]).join(","))));
const sm=Array.from({length:16},(_,z)=>mons.map(m=>m.reduce((s,e,i)=>s*((z>>i&1)&&e%2?-1:1),1)));
let base=[];
for(let i of groups[0])for(let j of groups[1])for(let k of groups[2])for(let l of groups[3])base.push([i,j,k,l].sort((a,b)=>a-b));
let five=new Map();
for(let m of base)for(let i=0;i<mons.length;i++)if(!m.includes(i)){
 let a=[...m,i].sort((a,b)=>a-b);five.set(a.join(","),a)}
let six=new Map();
for(let m of five.values())for(let i=0;i<mons.length;i++)if(!m.includes(i)){let a=[...m,i].sort((a,b)=>a-b);six.set(a.join(","),a)}
let unsigned=new Map();function add(C,mags){let best;for(let map of pm){let a=mags.map(([i,m])=>[map[i],m]).sort((x,y)=>x[0]-y[0]);let k=JSON.stringify([C,...a]);if(best===undefined||k<best)best=k}
 unsigned.set(best,(unsigned.get(best)||0)+1)}
for(let m of six.values())add(1,m.map(i=>[i,1]));
for(let m of five.values())for(let j=0;j<5;j++)add(1,m.map((x,k)=>[x,k===j?2:1]));
for(let m of base){for(let j=0;j<4;j++)add(1,m.map((x,k)=>[x,k===j?3:1]));for(let j=0;j<4;j++)for(let l=j+1;l<4;l++)add(1,m.map((x,k)=>[x,(k===j||k===l)?2:1]))}
for(let m of five.values())add(2,m.map(i=>[i,1]));
for(let m of base){add(3,m.map(i=>[i,1]));for(let j=0;j<4;j++)add(2,m.map((x,k)=>[x,k===j?2:1]))}
let cases=[];
for(let [k,um]of unsigned){let p=JSON.parse(k),C=p[0],a=p.slice(1),ak=JSON.stringify(a),stab=pm.filter(map=>JSON.stringify(a.map(([i,m])=>[map[i],m]).sort((x,y)=>x[0]-y[0]))===ak),signs=new Map();
 for(let z=0;z<(1<<a.length);z++){
 let v=a.map(([i,m],j)=>[i,z>>j&1?-m:m]),best;
 for(let map of stab)for(let s of sm){let g=v.map(([i,c])=>[map[i],c*s[i]]).sort((x,y)=>x[0]-y[0]),q=JSON.stringify([C,...g]);if(best===undefined||q<best)best=q}
 signs.set(best,(signs.get(best)||0)+1)}
 for(let [s,m]of signs)cases.push({p:JSON.parse(s),m:um*m,h:null,w:null})}

if(base.length!==625||five.size!==13750||six.size!==146875||unsigned.size!==10970||cases.length!==64540||cases.reduce((s,x)=>s+x.m,0)!==12190000)throw Error("support census");
function gcd(a,b){a=Math.abs(a);while(b)[a,b]=[b,a%b];return a}
function rats(H){let a=[];for(let x=-H;x<=H;x++)for(let b=1;b<=H;b++)if(gcd(x,b)===1)a.push({q:[x,b],h:Math.max(Math.abs(x),b),p:[b**3,x*b*b,x*x*b,x**3]});return a}
for(let H=1;H<=3;H++){let R=rats(H),pending=cases.filter(x=>x.h===null),features=[];
 for(let x of R)for(let y of R)for(let z of R)for(let w of R){let pt=[x,y,z,w];if(Math.max(...pt.map(a=>a.h))!==H)continue;let den=pt.reduce((p,a)=>p*a.p[0],1),v=mons.map(m=>m.reduce((s,e,i)=>s*pt[i].p[e],1));features.push({den,v,pt})}
 for(let a of pending){let p=a.p.slice(1);for(let f of features){let s=a.p[0]*f.den;for(let [j,c]of p)s+=c*f.v[j];if(s===0){a.h=H;a.w=f.pt.map(x=>x.q);break}}}
}
{let H=4,R=rats(H);
 for(let a of cases.filter(x=>x.h===null)){let T=a.p.slice(1).map(([j,c])=>[...mons[j],c]);
 outer:for(let x of R)for(let y of R)for(let z of R)for(let w of R){if(Math.max(x.h,y.h,z.h,w.h)!==H)continue;
  let s=a.p[0]*x.p[0]*y.p[0]*z.p[0]*w.p[0];for(let [i,j,k,l,c]of T)s+=c*x.p[i]*y.p[j]*z.p[k]*w.p[l];
  if(!s){a.h=H;a.w=[x.q,y.q,z.q,w.q];break outer}}
 }}
let late=[{"p":[1,[1,1],[4,-1],[6,1],[15,1],[26,-1],[29,1]],"best":5,"hit":[[-4,1],[-2,1],[2,1],[5,1]]},{"p":[1,[1,1],[6,1],[13,-1],[15,2],[29,1]],"best":5,"hit":[[0,1],[-3,1],[-5,1],[4,1]]},{"p":[1,[1,1],[6,1],[13,-2],[15,1],[29,1]],"best":5,"hit":[[2,1],[-3,1],[-3,2],[5,2]]},{"p":[1,[1,1],[6,1],[13,-1],[15,1],[29,2]],"best":7,"hit":[[5,3],[-6,1],[-6,1],[7,3]]}];
function exactValue(p,pt){let den=pt.reduce((a,q)=>a*BigInt(q[1])**3n,1n),r=BigInt(p[0])*den;
 for(let [j,c]of p.slice(1)){let v=BigInt(c);for(let i=0;i<4;i++)v*=BigInt(pt[i][0])**BigInt(mons[j][i])*BigInt(pt[i][1])**BigInt(3-mons[j][i]);r+=v}return r}
for(let x of late){let a=cases.find(a=>JSON.stringify(a.p)===JSON.stringify(x.p));
 if(!a||a.h!==null||exactValue(x.p,x.hit)!==0n||Math.max(...x.hit.flat().map(Math.abs))!==x.best)throw Error("late witness");
 a.h=x.best;a.w=x.hit;
}
let sharp=cases.filter(a=>a.h===7);
if(sharp.length!==1)throw Error("sharp count");let a=sharp[0],T=a.p.slice(1).map(([j,c])=>[...mons[j],BigInt(c)]);
let Q=rats(6).map(x=>{let n=BigInt(x.q[0]),d=BigInt(x.q[1]);return {n,d,p:[d*d,n*d,n*n]}});
function bgcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a}
function sq(n){if(n<0n)return null;let k=BigInt(Math.floor(Math.sqrt(Number(n))));while(k*k>n)k--;while((k+1n)**2n<=n)k++;return k*k===n?k:null}
let tests=0;
for(let y of Q)for(let z of Q)for(let w of Q){tests++;let P=[BigInt(a.p[0])*y.p[0]*z.p[0]*w.p[0],0n,0n];for(let [i,j,k,l,c]of T)P[i]+=c*y.p[j]*z.p[k]*w.p[l];let [c,b,A]=P,s=sq(b*b-4n*A*c);if(s===null)continue;for(let n of [-b-s,-b+s]){let d=2n*A,g=bgcd(n,d);n/=g;d/=g;if(d<0n){n=-n;d=-d}if(n>=-6n&&n<=6n&&d<=6n)throw Error("sharp counterexample")}}
if(tests!==103823)throw Error("sharp prefix count");
let hist={},un=[];
for(let a of cases){let deg=a.p.slice(1).some(([i])=>mons[i].reduce((s,x)=>s+x,0)===3)?3:2;let k=a.p[0]+":"+deg,g=hist[k]||{};g[a.h]=(g[a.h]||0)+a.m;hist[k]=g;if(a.h===null)un.push(a)}
if(un.length!==16||un.reduce((s,a)=>s+a.m,0)!==307||
 !un.every(a=>a.p.slice(1).every(([i,c])=>mons[i].reduce((s,x)=>s+x,0)<=2&&(mons[i].includes(2)?c>0:true)&&(mons[i].reduce((s,x)=>s+x,0)===1?Math.abs(c)<=1:true))))throw Error("positive classification");
const expected={"1:3":{"1":11576048,"2":117128,"3":1944,"4":152,"5":80,"7":8},"1:2":{"1":4358,"null":282},"2:2":{"1":276,"2":84,"null":24},"2:3":{"1":445952,"2":33184,"3":360,"4":120},"3:2":{"1":5,"2":10,"null":1},"3:3":{"1":6144,"2":3816,"3":24}};
for(let k of Object.keys(expected))if(JSON.stringify(hist[k])!==JSON.stringify(expected[k]))throw Error("height census");
console.log({hist,unsolved:un.length,sharp,tests});
