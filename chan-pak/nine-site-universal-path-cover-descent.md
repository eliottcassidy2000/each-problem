# Universal module descent through nine sites

The [eight-site context-universal theorem](https://github.com/eliottcassidy2000/each-problem/commit/90a513825cd6294f03167ff5db3a5c7c5fdbf54f) extends through order nine. Complete vertex augmentation gives 191,536 isomorphism classes at nine sites. Of these, all 191,535 nontransitive classes admit an arc reversal that strictly reduces the Hamilton path count and weakly reduces every ordered nonempty path-cover count. This rules out a nontransitive module of order nine in an arbitrary weak local minimum, in addition to ruling out the bare nine-site local minimum.

The certificate uses the same exact least-vertex odd-cycle-packing recursion and ordered Stirling transform. At nine sites it includes the 9-cycles and the possible packing of three disjoint directed triangles. The complete arc mask now needs 36 bits: the replay uses exact powers of two and division for reading those bits, not an ECMAScript 32-bit shift. Vertex-neighborhood masks are still at most nine bits. There is no assumption that a minimum Hamilton flip happens to minimize each other cover count; the test only accepts a reversal after the full comparison.

```js
const notify = console.log;
const replay = function main(maxn){let prev=[0],prevE=[];
const ed=n=>{let e=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)e.push([i,j]);return e};
for(let n=2;n<=maxn;n++){let E=ed(n),N=1<<n,F=N-1;const pc=new Uint8Array(N);for(let i=1;i<N;i++)pc[i]=pc[i>>1]+(i&1);
function from(k){let b=new Uint16Array(n);E.forEach(([i,j],z)=>{if(Math.floor(k/2**z)&1)b[i]|=1<<j;else b[j]|=1<<i});return b}
function key(b){let gs=new Map();for(let i=0;i<n;i++){let s=pc[b[i]],oi=b[i],ii=F^oi^(1<<i),v=[...b].map((m,j)=>(oi>>j&1)?pc[m&oi]+1:(ii>>j&1)?10+pc[m&ii]:0).sort((a,b)=>a-b);let k=s+":"+v.join(",");gs.set(k,[...(gs.get(k)??[]),i])}
let groups=[...gs.keys()].sort().map(k=>gs.get(k)),best=Infinity,p=[];
function go(h){if(h===groups.length){let v=0;for(let i=0;i<E.length;i++)if(b[p[E[i][0]]]>>p[E[i][1]]&1)v+=2**i;best=Math.min(best,v);return}function sub(s){if(!s.length){go(h+1);return}for(let i=0;i<s.length;i++){p.push(s[i]);sub(s.filter((_,j)=>j!==i));p.pop()}}sub(groups[h]);}
go(0);return best}
let I=E.map(([i,j])=>j===n-1?-i-1:prevE.findIndex(([u,v])=>i===u&&j===v)), S=new Set();for(let k of prev)for(let c=0;c<1<<(n-1);c++){let x=0;for(let z=0;z<I.length;z++){let j=I[z];if((j>=0?k>>j:c>>(-j-1))&1)x+=2**z}S.add(key(from(x)))}prev=[...S];prevE=E;
if(n===maxn){const S2=Array.from({length:n+1},()=>new Int32Array(n+1));S2[0][0]=1;for(let m=1;m<=n;m++)for(let r=1;r<=m;r++)S2[m][r]=r*(S2[m-1][r]+S2[m-1][r-1]);
function bank(b){let cs=new Int32Array(N),outs=[];function go(s,v,o,l){if(l>=3&&(l&1)&&(b[v]>>o&1))cs[s]++;let m=b[v]&~s&~((1<<(o+1))-1);for(;m;m&=m-1){let i=31-Math.clz32(m&-m);go(s|1<<i,i,o,l+1)}}for(let i=0;i<n;i++)go(1<<i,i,i,1);
let P=new Int32Array(n+1),cnt=Array.from({length:N},()=>null);function g(m){if(cnt[m])return cnt[m];if(m===0)return cnt[m]=[1];let a=g(m&(m-1)).slice(),v=m&-m;for(let s=m;s;s=(s-1)&m)if((s&v)&&cs[s]){let b=g(m^s),d=(pc[s]-1)>>1;for(let i=0;i<b.length;i++)a[i+d]=(a[i+d]??0)+2*cs[s]*b[i]}return cnt[m]=a;}
let B=g(F);for(let r=1;r<=n;r++)for(let d=0;d<B.length;d++)P[r]+=B[d]*S2[n-2*d][r];return P}
let failures=[],ct=0;for(const k of prev){let b=from(k), p=bank(b);if(p[1]===1)continue;let ok=false;for(const [i,j] of E){b[i]^=1<<j;b[j]^=1<<i;const q=bank(b);b[i]^=1<<j;b[j]^=1<<i;if(q[1]<p[1]&&q.every((v,r)=>v<=p[r])){ok=true;break}}if(!ok)failures.push([k,[...p]]);ct++}
let o={n,classes:S.size,ct,failures:failures.slice(0,30),num:failures.length};notify(o);return o}
else notify({n,classes:S.size})
}};
const r = replay(9);
if (r.classes!==191536 || r.ct!==191535 || r.num!==0) throw Error("census");
```

This is a finite exhaustive result. No claim of universal Pareto descent, unrestricted Chan–Pak, or an all-order local-minimum classification follows.
