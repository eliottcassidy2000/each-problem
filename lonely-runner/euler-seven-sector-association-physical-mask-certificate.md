# Physical mask branching reduces the seven-sector finite certificate nineteenfold

This independently checks the finite interval 11≤n≤27 of the [seven-sector association threshold](https://github.com/eliottcassidy2000/each-problem/commit/e77b165eb2e9b1e830c317dd4ed63209a514a50b). It does not construct or enumerate the list of 9633 upsets. Instead each event E is represented by a pair of mask sets I_E⊆E⊆U_E. Initially I_E contains only the top mask and U_E all nonbottom masks. A physical mask inside U_E−I_E can be required in the event (which includes all above it) or required out (which excludes all below it).

For two such ranges put c=P(I_E∩I_F), s=P(U_E∪U_F), u=P(U_E), v=P(U_F). At each node just three physical mass tests suffice: (i) events are forced nested by set containment; (ii) c>uv; (iii) 4c>(s+c)^2. For (iii), their actual intersection x≥c gives P(E)P(F)≤(s+x)^2/4. Since 0≤s,x≤1, the lower bound x−(s+x)^2/4 is nondecreasing. One may safely replace c by its lower approximation and s by its upper approximation in the final comparison: monotonicity is applied to the true mass s first. Floor all physical atom masses at 2^24; a conservative upper for any set adds 32. For the squared test the bound s_upper need not be ≤1 because it is only used after that monotonicity step.

A fixed order of physical masks gives just **5023 branch nodes total**, vs 97,596 rectangles in the earlier replay (and with a different node definition). At n=11 there are 1855 visits; n=18,19 need only six queried masks, n=20–25 only five, n=26,27 just **32,1,4,62**. The n=11 endpoint still uses 25 masks and real branching; this is a shorter finite certificate, not a single universal four-inequality proof. For the original physical ruler each weight is computed from exact rational phase windows between consecutive cuts j/(7i).

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
function hist(n){
 let D=1n; for(let i=1n;i<BigInt(n);i++)D=D*i/gcd(D,i);
 D*=7n; const C=new Set([0n,D]);const step=[];
 for(let i=1;i<n;i++){const h=D/(7n*BigInt(i));step[i]=h;for(let j=1;j<7*i;j++)C.add(BigInt(j)*h)}
 const a=[...C].sort((a,b)=>a<b?-1:a>b?1:0);
 const out=Array(64).fill(0n);
 for(let j=0;j+1<a.length;j++){const u=a[j]+a[j+1];let occ=1;for(let i=1;i<n;i++)occ|=1<<Number((u/(2n*step[i]))%7n);out[63^(occ>>1)]+=a[j+1]-a[j];}
 return [D,out];
}
const support=[0,1,2,3,4,7,8,9,10,15,16,20,21,25,27,31,32,33,34,36,37,40,42,48,50,51,53,56,59,60,62,63];
const up=support.map(a=>support.reduce((m,b,i)=>(a&b)===a?m|(1<<i):m,0)),dn=support.map(a=>support.reduce((m,b,i)=>(a&b)===b?m|(1<<i):m,0));
const mask=~1; const pop=x=>{x=x>>>0;x-=(x>>>1)&0x55555555;x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0xf0f0f0f)*0x1010101)>>>24};
const ord=[32,1,4,62,31,60,56,48,16,2,8,33,36,3,7,15,20,21,25,27,34,37,40,42,50,51,53,59,10,9].map(k=>support.indexOf(k));
const W=2**24;
function work(n,order){let [D,H]=hist(n),w=support.map(k=>Number(H[k]*BigInt(W)/D));let a=new Uint32Array(65536),b=new Uint32Array(65536);
for(let i=1;i<65536;i++){let j=i&-i,c=31-Math.clz32(j);a[i]=a[i^j]+w[c];b[i]=b[i^j]+w[c+16]}
const p=x=>a[x&65535]+b[x>>>16];let nodes=0,depth=0,used=new Set,bank=new Set();let fail=0;
function go(i,u,j,v,d){nodes++; depth=Math.max(depth,d); const x=p(i&j),y=p(u)+32,z=p(v)+32,s=p(u|v)+32;
if((u&j)===u||(v&i)===v)return;
if(W*x>y*z||4*W*x>(s+x)**2)return;
let ia=order.find(k=>(u&~i)&(1<<k)),ib=order.find(k=>(v&~j)&(1<<k));
if(ia===undefined&&ib===undefined){fail++;return}
if(ib===undefined||ia!==undefined&&order.indexOf(ia)<=order.indexOf(ib)){
 used.add(ia);bank.add([i,u]);go(i|up[ia],u,j,v,d+1);go(i,u&~dn[ia],j,v,d+1)
}else{used.add(ib);go(i,u,j|up[ib],v,d+1);go(i,u,j,v&~dn[ib],d+1)}}
go(1<<31,mask,1<<31,mask,0);return [n,nodes,depth,[...used].map(i=>support[i]),fail];}
let total=0; for(let n=11;n<=27;n++){const [,nodes,,marks,fail]=work(n,ord); if(fail || (n>=26&&marks.length>4)||(n>=20&&marks.length>5))throw Error(n); total+=nodes;}if(total!==5023)throw Error(total);
```

Archive parallels: [forbidden 2-path fibers](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-103-from-kind-pasteur-2026-03-09-kind-pasteur-s45-seesaw-deep.md), [source-perspective slice](https://github.com/eliottcassidy2000/math/blob/8d7e425689ea32750a64d6c2aa4737169bc9db28/05-knowledge/hypotheses/HYP-2120-lrc-perspectives-source-slice.md), and [interval-phase drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md) likewise keep physical marks before pooling counts. This does not imply FKG or general Lonely Runner.