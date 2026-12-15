# An unrestricted linear amplitude bound at binary edge distance eight

For a binary background of range R and a spike at distance at most eight, **H≥(d+114)R suffices at every depth d** for the assigned affine Rule 90 chart. The leading coefficient one is the same as through seven edges. This does not close the additive gap: the [reset witness](https://github.com/eliottcassidy2000/math/commit/2f594e3f7a64d1ff1ca92d01e03a759fadbd2dd6) needs d+7 at infinitely many depths. In contrast to the [bounded quiet-zero proof](https://github.com/eliottcassidy2000/math/blob/50c82470d12fe64563e1d9f3805e3df65ad4161a/research/gilbreath-edge-eight-all-depth-bounded-quiet-zero-budget.md), there is no limit here on the number or arrangement of zeros.

## Positive high-branch drift has a bounded state potential

Use range one and the relative state from the [scalar return](https://github.com/eliottcassidy2000/math/blob/7430068f699492da7e9357a43efda944319ed956/research/gilbreath-binary-edge-eight-scalar-strobe-return.md). At a 16-step boundary let x,y be columns 4,8, and let δ count quiet zeros so far. In each 8-step half-block let Kₕ be the sum of the eight column-7 taps, and let Aₕ be the sum of the first seven flat taps. Use K,L for the two Kₕ values, and B for the sum of h₇ through h₁₄. The exact return is y'=|K−L+B−A₁−J(y)|, with J the first seven flat folds. If y≥A₁ and y≥K−L+B, the return is the translation y'=y+L−K−B.

Compress the shorter seven-column state at each half-block to the two 12-state boxes, x in {0,…,15,high}, and the half-block parity. The [symbolic tap certificate](https://github.com/eliottcassidy2000/math/blob/30d8a3047d5e50617e3a73d6b6c91d8fd13ef097/research/gilbreath-binary-edge-eight-large-gap-reflected-return.md) proves that at x≥16 the next x is x+Δ, both small boxes are fixed functions of the small inputs, and Kₕ is independent of x because its two x terms cancel. Thus the high edges are exact for these quantities, and we include all their possible low exits. This gives a 4,896-state weighted graph. Three potential inequalities (edge weight ≤ destination potential minus source potential) close on that graph:
```
weight along a full block                         max potential
3 Δx − Δδ                                         15
4 Δx − Δδ                                         21
2 Δx − Δδ + L − K − B                             14
```
The first two weights simply add across the halves. In the last, the first half adds −K−h₇ and the second adds L−(h₈+⋯+h₁₄). Start each potential at zero and enforce all one-edge inequalities by max relaxation to a fixed point. Finite closure is checked below. Consequently 3x−δ≤18 and 4x−δ≤25 at all strobes (initial x≤1). Along any contiguous sequence of translation blocks, 2x+y−δ increases by at most 14, regardless of its length. This supplies the state-dependent cancellation missing from an unweighted high-branch inequality.

## Resets and the inside of a block

The same half-block table gives Aₕ≤x+7, max flat tap ≤x+2, last tap ≥−x−7, Kₕ in [−6,13], and x_new≤x+4. For high x these follow by the proven affine slopes; the table checks all smaller x literally. Thus |K−L+B|≤27. If the y return is not a translation above, then either y<A₁ (so J(y)≤A₁) or it reflects from below K−L+B. In either case y'≤2x+41. A reset therefore gives
```
2x'+y'−δ' ≤ 4x−δ+57 ≤ 82.
```
After the most recent reset it can gain at most 14, so 2x+y−δ≤96 at all 16-step boundaries, also covering the initial state.

During the live half of a block, the negative relative intercept is at most J(y) minus the last tap of the first half plus the sum of the flat taps in the second half. Indeed the actual formula also adds some nonnegative h terms to the intercept. Using J(y)≤max(y,x+2), and the second inlet x₂≤x+4, the debt in excess of time is at most
```
max(y,x+2) + 2x + 18 − δ ≤ max(96,18+2)+18 =114.
```
The first seven columns already satisfy d+1. Any partial block embeds in a whole block with arbitrary extra bits. Nonnegativity of every live affine cell ensures the absolute-value branches agree, including at zero. This is an all-depth bound in the binary single-spike model, not a statement about unperturbed prime gaps.

## Replay of the potentials

The following finite compression uses the affine high-stratum slopes established in the linked tap certificate. Entries for x=16 represent all x≥16; a transition x↦x+Δ includes every low exit from 16+Δ through 15 when Δ<0, as well as a high successor.

```js
const run=((mult,xcoef,combined)=>{const S=[];for(let f=0;f<2;f++)for(let g=0;g<3;g++)for(let w=0;w<2;w++)S.push([f,g,w]);const id=(a,b,c)=>a*6+b*2+c;const T=16,LN=144,mod=17,N=LN*mod*2;
const live=Array.from({length:8},(_,t)=>Array.from({length:8},(_,j)=>(t&j)===j));
function half(k,w,x){let e=[0,...S[Math.floor(k/12)],x,...S[k%12]];let K=0,H=0;
 for(let t=0;t<8;t++){K+=e[7];const h=w>>t&1;H+=h;for(let j=7;j>0;j--){const a=live[t][j],b=live[t][j-1],d=e[j]-e[j-1];e[j]=a===b?Math.abs(d):(a?d:-d)+h;}}
 return [id(e[1],e[2],e[3])*12+id(e[5],e[6],e[7]),e[4],K,H];}
const ed=Array.from({length:N},()=>new Map());
for(let k=0;k<LN;k++)for(let a=0;a<=T;a++)for(let w=0;w<256;w++){
 const [j,y,K,H]=half(k,w,a);const targets=[];if(a<T)targets.push(Math.min(T,y));else{targets.push(T);for(let u=y;u<T;u++)targets.push(u);}
 const h0=w&1,h7=w>>7&1;
 for(let l=0;l<2;l++){
  const cost=(combined?(l?(K-H+h7):(-K-h7)):0)+xcoef*(y-a)-mult*(8-H); // -(B) = first -h7, second -(H-h7)
  const e=ed[(l*LN+k)*mod+a];for(const b of targets){const p=((1-l)*LN+j)*mod+b;if((e.get(p)??-1e9)<cost)e.set(p,cost);}
 }
}
const vis=new Set(),q=[];for(let k=0;k<LN;k++)if(S[Math.floor(k/12)][1]<=1&&S[k%12][1]<=1)for(let a=0;a<2;a++)q.push(k*mod+a),vis.add(k*mod+a);for(let i=0;i<q.length;i++){for(const z of ed[q[i]].keys())if(!vis.has(z))q.push(z),vis.add(z);}
let V=Array(N).fill(0),changed=0,round=0;for(;round<=q.length;round++){changed=0;for(const i of q)for(const [j,w]of ed[i])if(V[i]+w>V[j]){V[j]=V[i]+w;changed++;}if(!changed)break;}
return {mult,xcoef,combined,vis:q.length,round,changed,max:Math.max(...V)};});
for(const [k,b,want] of [[3,0,15],[4,0,21],[2,1,14]]){
 const r=run(1,k,b);
 if(r.changed||r.max!==want||r.vis!==4896)throw Error(JSON.stringify(r));
 console.log(r);
}
const stats=(()=>{const S=[];for(let f=0;f<2;f++)for(let g=0;g<3;g++)for(let w=0;w<2;w++)S.push([f,g,w]);const z={A:-Infinity,maxTap:-Infinity,last:-Infinity,K0:Infinity,K1:-Infinity,D:-Infinity,DX:-Infinity};for(const l of S)for(const r of S)for(let x=0;x<=16;x++)for(let w=0;w<256;w++){let e=[0,...l,x,...r],v=[];for(let t=0;t<8;t++){v.push(e[7]);for(let j=7;j>0;j--){const a=(t&j)===j,b=(t&(j-1))===j-1,d=e[j]-e[j-1];e[j]=a===b?Math.abs(d):(a?d:-d)+(w>>t&1);}}
const A=v.slice(0,7).reduce((a,b)=>a+b,0),K=A+v[7];z.A=Math.max(z.A,A-x);z.maxTap=Math.max(z.maxTap,Math.max(...v.slice(0,7))-x);z.last=Math.max(z.last,-v[7]-x);z.K0=Math.min(z.K0,K);z.K1=Math.max(z.K1,K);z.D=Math.max(z.D,e[4]-x);z.DX=Math.max(z.DX,Math.abs(e[4]-x));}return z;})();
if([stats.A,stats.maxTap,stats.last,stats.K0,stats.K1,stats.D].join()!=="7,2,7,-6,13,4")throw Error("tap constants");
```
