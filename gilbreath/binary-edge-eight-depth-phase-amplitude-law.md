# The edge-eight amplitude has a sharper depth-phase envelope

The [uniform sharp +7 theorem](https://github.com/eliottcassidy2000/each-problem/blob/b5c9824ca10fd654ab7e43fd22d6b9a2f6e2f669/gilbreath/binary-edge-eight-sharp-all-depth-amplitude-plus-seven.md) can retain the phase of the final read. For normalized binary backgrounds with a single spike at edge distance at most eight, a sufficient amplitude through depth \(d\) is \(d+B[d\bmod16]\), where the entries from residue 0 are
```
6, 5, 4, 3, 2, 1, 1, 1, 5, 5, 5, 5, 7, 7, 7, 7.
```
This envelope is **exact on 14 residue classes modulo 32**, from the indicated initial depths:
* depths \(24,25,26,27+32u\) (each of those four starting depths, plus a common nonnegative multiple \(32u\)): additive cost 5;
* depths \(44,45,46,47+32u\) in the same sense: additive cost 7;
* depths \(48,49,50,51,52,53+32u\): additive costs \(6,5,4,3,2,1\) respectively.

No exact claim is made for the other residues. For range \(R\) multiply the amplitude by \(R\). This is a theorem about binary perturbations, not actual prime gaps.

## Do not take the live-prefix maximum too early

The uniform proof replaces the final second-half read by the maximum over seven prefix sums (and the empty prefix). Instead retain those eight charges separately, without making any change to the affine high-stratum proof or to the reset and translation closure. The live row values of maximal excess are bounded by 5 in phases 8–11, and 7 in phases 12–15. Column eight is flat in phases 0–7, while for the first seven columns the known excess cap is 1 at every phase. Each fixed prefix's normalized charge is nonincreasing on the high stratum: among the first seven taps at most one has slope +1, and the others have slope zero. The same high-to-low and high-to-high edge treatment is valid. To protect *all earlier rows* let \(E\) be the row-excess envelope and take \(B[r]=\max_{0\le k<16}(E[r-k]-k)\), with indices circular. Discarding nonexistent earlier rows can only improve the bound at small depths.

## Literal lower bounds and pumping

Start zero relative height, and use the 24-step trace from the [first-break board](https://github.com/eliottcassidy2000/math/blob/0551d03da20bc54fc1a2e905253859166b26821d/research/gilbreath-single-spike-edge-eight-first-break-exact-depth.md), or the [44-step reset witness](https://github.com/eliottcassidy2000/math/commit/2f594e3f7a64d1ff1ca92d01e03a759fadbd2dd6). Appending up to three quiet zeros preserves their respective live excesses 5 and 7. A prefix of 32 quiet ones returns the relative state to zero, does not increase the deficit, and preserves the live phase, so those lower bounds repeat indefinitely. The triangular mod-2 Pascal transform has diagonal one, so each finite trace has a literal binary background; any bits outside the tested cone may be dropped. For depths 48–53 the failing earlier row 47 is still in the cone, so its debt 54 forces exactly the decreasing additive costs listed above. The same argument holds after any number of resets.

## Upper replay

```js
const S=[];for(let f=0;f<2;f++)for(let g=0;g<3;g++)for(let w=0;w<2;w++)S.push([f,g,w]);
const live=Array.from({length:8},(_,t)=>Array.from({length:8},(_,j)=>(t&j)===j));
const id=(a,b,c)=>a*6+b*2+c;
function half(k,w,x){
 let e=[0,...S[(k/12)|0],x,...S[k%12]], A=0,H=0,last,M=0,F=0;const P=[0];
 for(let t=0;t<8;t++){if(t===7)last=e[7];else {A+=e[7];M=Math.max(M,e[7]);F=Math.max(F,A-t-1);P.push(A-t-1);}const h=w>>t&1;H+=h;
  for(let j=7;j>0;j--){const a=live[t][j],b=live[t][j-1],d=e[j]-e[j-1];e[j]=a===b?Math.abs(d):(a?d:-d)+h;}}
 return {next:id(e[1],e[2],e[3])*12+id(e[5],e[6],e[7]), X:e[4],D:e[4]-x,K:A+last,A,last,H,M,F,P,h7:w>>7&1};
}

function run(T){
 const n=144*(T+1), edges=Array.from({length:n},()=>[]);
 for(let k=0;k<144;k++)for(let x=0;x<=T;x++){
  const map=new Map();
  for(let w=0;w<256;w++){
   const f=half(k,w,x);
   const opts=x<T?[[Math.min(T,f.X),x]]:[[T,Math.max(T,T-f.D)],...Array.from({length:Math.max(0,-f.D)},(_,i)=>[T+f.D+i,T+i])];
   for(const [b,x0] of opts){
    const a=x===x0?f:half(k,w,x0);
    const {D,K,H,A,last:E,M,F,h7:h}=a;
    const c=-E-x0+H-h-8+D;
    const weight=[2*D+H-8,3*D+H-8,4*D+H-8,2*D+H-8-K-h,2*D+K+h-8,
      2*D+M-E-2*x0+H-h-8,2*D+E+H+h-8,2*D-K+2*H-h-8,c-A,c+M-x0,F-x0,...a.P.map(v=>v-x0)];
    const i=a.next*(T+1)+b;let v=map.get(i);
    if(!v)map.set(i,weight); else for(let j=0;j<v.length;j++)v[j]=Math.max(v[j],weight[j]);
   }
  }
  edges[k*(T+1)+x]=[...map];
 }
 const seed=()=>new Float64Array(n).fill(-Infinity), init=c=>{
  const f=seed();for(let k=0;k<144;k++)if(S[(k/12)|0][1]<=1&&S[k%12][1]<=1){
   f[k*(T+1)]=0;f[k*(T+1)+1]=c;
  }return f;
 };
 const step=(f,w)=>{let g=seed();for(let i=0;i<n;i++)if(Number.isFinite(f[i]))
  for(const [j,b] of edges[i])g[j]=Math.max(g[j],f[i]+b[w]);return g;};
 const merge=(f,g)=>{let changed=false;for(let i=0;i<n;i++)if(g[i]>f[i]){f[i]=g[i];changed=true;}return changed;};
 const close=(f,w0,w1)=>{for(let q=1;q<=n+1;q++){let o=step(f,w0),g=step(o,w1);if(!merge(f,g))return q;}throw Error("not closed");};
 const a2=init(2),a3=init(3),a4=init(4);
 const rounds=[close(a2,0,0),close(a3,1,1),close(a4,2,2)];
 const lo=step(step(a4,5),4),up=step(step(a2,6),7);
 const y=init(2);for(let i=0;i<n;i++)y[i]+=1;
 merge(y,lo);merge(y,up);
 const yinit=Math.max(...y);rounds.push(close(y,3,4));
 const read=step(y,8),alt=step(a3,9);merge(read,alt);
 const out=step(read,10), phase=Array.from({length:8},(_,j)=>Math.max(...step(read,11+j)));
 return {T,n,rounds,max2:Math.max(...a2),max3:Math.max(...a3),max4:Math.max(...a4),lo:Math.max(...lo),up:Math.max(...up),yinit,y:Math.max(...y),bound:Math.max(...out),phase};
}

const r=run(16);
if(String(r.phase)!=="5,5,5,5,7,7,7,7")throw Error(JSON.stringify(r));
const E=[1,1,1,1,1,1,1,1,...r.phase];
const B=E.map((_,i)=>Math.max(...E.map((__,k)=>E[(i+16-k)%16]-k)));
if(String(B)!=="6,5,4,3,2,1,1,1,5,5,5,5,7,7,7,7")throw Error(B);
```

## Trace and reset checks

```js
const xa="0000000001000000000000011", tr="11111111111111011111110111011111110011110000";
const u=Array.from({length:24},(_,t)=>{let b=0;for(let j=t;;j=(j-1)&t){b^=Number(xa[9+j]??0);if(!j)break;}return b;}).join("");
function step(e,h,t){return e.map((x,j)=>{if(!j)return 0;const a=(j&t)===j,b=((j-1)&t)===j-1;return a===b?Math.abs(x-e[j-1]):(a?1:-1)*(x-e[j-1])+h;});}
function read(s){let e=Array(9).fill(0),z=0;for(let t=0;t<s.length;t++){const h=+s[t];e=step(e,h,t);z+=1-h;}return [e[8],z,-e[8]-z];}

if(u!=="111111111111110111111111")throw Error("depth 24 witness");
let e=Array(9).fill(0);for(let t=0;t<32;t++)e=step(e,1,t);
if(e.some(Boolean))throw Error("pump");
for(let k=0;k<4;k++)if(read(u+"0".repeat(k))[2]!==5||read(tr+"0".repeat(k))[2]!==7)throw Error("suffix");
```
