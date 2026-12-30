# S48 transfer — exact lower-quantile sweep refutes range monotonicity and symmetric gap Schur-convexity
Source: https://github.com/eliottcassidy2000/math/commit/d73d2627c5116e796c9e89bcfa0884a41f0d6128. Read its actual R2 script and S48 log. Its grid evidence has a visible nonmonotone feature (0.066 then 0.062), despite prose claiming strict increase. The AP-minimum and proposed uniform 1/36 floor are separate and not refuted by this note.

Given sorted distinct integer offsets c, let D_c(t)=sum over circular center gaps of max(gap-1/7,0), and Q_c(m)=integral of increasing rearrangement over [0,m]. Here m=3/7 for seven centers. All breakpoints of D_c lie at t=k/(7d), d=|c_i-c_j|, k mod7 in {0,1,6}. The center order changes only at pair coincidence (k=0 mod7); a gap crosses 1/7 only at k=1 or 6 mod7. On remaining cells every sorted gap is affine and so is D_c. Its value at a rational t is exact by sorting residues. Each cell pushes its interval mass to a uniform density between its endpoint values, or to an atom if equal. Sort these endpoint *values*, sweep the atoms and constant densities, and solve the last threshold by one linear equation. Integrating D over the portion consumed gives the exact Q. This is a bounded rational algorithm, not sampling, error bars or approximate sorting.

For the first three gap permutations, the gap multiset is the same: five copies of 1 and one of 2.
| offsets | Q(3/7) |
|---|---|
|0,1,2,3,4,5,7|433/6517|
|0,1,2,3,4,6,7|29142/409885|
|0,1,2,3,5,6,7|591557/7985040|

They are all distinct. Conventional Schur-convexity of the *unordered* gap vector would force equal values for vectors related by permutation (each majorizes the other). Thus that proposed proof cannot be correct without retaining the ordered gap data.

Exhaustively swept every primitive seven-center pattern at the following ranges, normalizing c0=0 and max c=R:
|R| #patterns | one minimizer | exact min Q |
|---|---:|---|---|
|6|1|0,1,2,3,4,5,6|559/11025|
|7|6|0,1,2,3,4,5,7|433/6517|
|8|21|0,2,3,4,5,6,8|3329/53900|
|9|56|0,1,3,4,5,6,9|67705/913752|
|10|126|0,2,4,5,6,8,10|374623/5847660|
|11|252|0,2,3,5,6,8,11|215513/2955876|

The range minimum drops strictly from R=7 to R=8, and again R=9 to R=10. This genuinely falsifies strict or weak monotonicity in the actual range, not simply a sample. All minima in this small bank remain above the AP value and 1/36. The kernel proof for larger ranges is still needed; the corrected target is an ordered-gap or signed-window inequality, not symmetric majorization.

## Exact replay (JavaScript, no floating arithmetic)
```js

let gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a};
let F=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]};
let A=(x,y)=>F(x[0]*y[1]+y[0]*x[1],x[1]*y[1]), S=(x,y)=>F(x[0]*y[1]-y[0]*x[1],x[1]*y[1]), M=(x,y)=>F(x[0]*y[0],x[1]*y[1]), D=(x,y)=>F(x[0]*y[1],x[1]*y[0]), C=(x,y)=>x[0]*y[1]<y[0]*x[1]?-1:x[0]*y[1]>y[0]*x[1]?1:0, str=x=>x.join("/"),zero=F(0),two=F(2);
function Dc(c,t){let[a,b]=t;let v=c.map(x=>BigInt(x)*a%b).sort((x,y)=>x<y?-1:x>y?1:0);let sum=0n;for(let i=0;i<v.length;i++){let g=(i+1===v.length?v[0]+b:v[i+1])-v[i];let x=7n*g-b;if(x>0)sum+=x}return F(sum,7n*b)}
function quant(c,m){let pts=new Map([["0/1",F(0)],["1/1",F(1)]]);for(let i=0;i<c.length;i++)for(let j=i+1;j<c.length;j++){let d=c[j]-c[i];for(let k=0;k<=7*d;k++)if([0,1,6].includes(k%7)){let t=F(k,7*d);pts.set(str(t),t)}}let p=[...pts.values()].sort(C),v=p.map(t=>Dc(c,t)),segs=[];for(let i=1;i<p.length;i++){let x=v[i-1],y=v[i],w=S(p[i],p[i-1]);if(C(x,y)>0)[x,y]=[y,x];segs.push({x,y,w})}
let ys=[...new Map(v.map(z=>[str(z),z])).values()].sort(C);
let accum=zero,integral=zero;
for(let i=0;i<ys.length;i++){let y=ys[i];let atom=segs.filter(s=>C(s.x,y)===0&&C(s.y,y)===0).reduce((a,s)=>A(a,s.w),zero);
if(C(A(accum,atom),m)>=0)return A(integral,M(S(m,accum),y));accum=A(accum,atom);integral=A(integral,M(atom,y));
if(i+1===ys.length)break;let z=ys[i+1],rate=segs.filter(s=>C(s.x,y)<=0&&C(s.y,z)>=0&&C(s.x,s.y)<0).reduce((a,s)=>A(a,D(s.w,S(s.y,s.x))),zero);let w=M(rate,S(z,y));
if(C(A(accum,w),m)>=0){let w2=S(m,accum);let q=A(y,D(w2,rate));return A(integral,M(w2,D(A(y,q),two)))}accum=A(accum,w);integral=A(integral,M(w,D(A(y,z),two)))}
throw "no quant";
}

function* comb(k,start,max,pre=[]){if(!k){yield pre;return}for(let x=start;x<=max-k+1;x++)yield*comb(k-1,x+1,max,[...pre,x])}
for(let r=6;r<=11;r++){let best=null,bestc=null,num=0;for(let a of comb(5,1,r-1)){let c=[0,...a,r];if(c.reduce((g,x)=>Number(gcd(BigInt(g),BigInt(x))),0)!==1)continue;num++;let q=quant(c,F(3,7));if(best===null||C(q,best)<0){best=q;bestc=c}}console.log(r,num,bestc,str(best))}
```

Archive links: S48's actual prefix/discrepancy analogy (not a reduction); S36's marked affine-balanced Fourier limit https://github.com/eliottcassidy2000/each-problem/commit/aec771d29eb2d1322edc20daad88f50aaa79acc6; the peer literal Farey path/overlap bank https://github.com/eliottcassidy2000/each-problem/commit/b6b2c47a0052eda148ea09d462986dbdff89dc8d. The physical order matters before the lower-quantile sort; this is not a new all-speed LRC result.
