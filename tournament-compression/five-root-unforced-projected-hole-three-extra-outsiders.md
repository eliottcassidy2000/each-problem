# An unforced five-root projected ballot hole: three extra outsiders are sharp for this founder

Start with the [four-bank unforced hole](https://github.com/eliottcassidy2000/each-problem/commit/adc201aa2b23cec68a3cb315732148827ac899af). Root orders are ABCDE, ADEBC, BEADC, DCABE. Keep K as champion of all four ballots, and do not observe outsider-to-outsider comparisons. In lex order AB,AC,AD,AE,BC,BD,BE,CD,CE,DE prescribe root-pair counts (3,3,3,3,3,2,3,1,2,3). J has the original target (3,3,1,3,1). Three *additional* nonchampion outsiders, L,M,N, have targets and fixed slots as follows:
 
| outsider | targets in ABCDE order | prefix lengths in founder order |
|---|---|---|
| L | (4,2,3,4,1) | (4,2,5,3) |
| M | (4,4,1,2,3) | (2,4,3,5) |
| N | (2,3,2,1,0) | (3,0,1,4) |

Use those fixed slots in the founder and give J the half mixture of the two prefix-length vectors (2,2,1,1) and (4,4,4,4). Set K above everyone; coincident slots can be ordered arbitrarily. This is a fractional realization on ten names and four ballots. The comparisons involving K are tautologically satisfied.

Exact pair-sum enumeration leaves 374 possible integral root inventories with those pair counts. Of them 372 realize J. Among these the L,M,N masks have 49,49,74 inventories, pairwise intersections 15,1,1 respectively, and empty triple intersection. In particular L and N leave the single alternative ABCDE/ADCBE/ADEBC/BEDCA, excluded by M. Since no outsider-to-outsider ordering is observed, feasibility of all named outsiders for the same inventory is exactly intersection of their inventory masks.

**Sharp pin budget for this founder.** Even allowing any rationally attainable integral targets for the additional outsiders *on this fixed founder*, no two suffice with J. The integer points of the real founder sum of prefix simplices number 356; its 355 integral slot vectors and J exhaust them. The 1250-direction exact supporting bank from the founder proof certifies this assertion. The minimum intersection over two masks of those 356 points is one (computed after compressing duplicate masks, including coincident pairs). This is not a universal lower bound over other fractional founder mixtures, other margins, or constraints that observe outsider comparisons. Contrasts with the [champion-forced projection](https://github.com/eliottcassidy2000/each-problem/commit/b28603fbce3f849dfd4a9a55a92ae51272abe111), which needed only one additional nonchampion outsider in its different system.

The pair-sum lookup is exhaustive: sort every four-order multiset i≤j≤k≤l, index all pairs by the sum of their pair-margin codes, then find the complementary pair for each i,j. Base 5 prevents carries in all equalities here. Prefix sumsets use the same no-carry encoding. To certify the rational pool the program uses cofactor normals of four independent nonzero binary directions, in both signs. These suffice because every face-edge direction of a Minkowski sum of prefix simplices is binary up to overall sign and each facet has four independent directions.

```js
const d=5,n=4,base=n+1,E=Array.from({length:d},(_,i)=>base**i),N=base**d;
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a}
function det(A){if(A.length===1)return A[0][0];let s=0;for(let j=0;j<A.length;j++)if(A[0][j])s+=(-1)**j*A[0][j]*det(A.slice(1).map(r=>r.filter((_,i)=>i!==j)));return s}
const binVec=Array.from({length:1<<d},(_,a)=>E.map((_,i)=>(a>>i)&1));
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const W=new Map;
for(let a=1;a<32;a++)for(let b=a+1;b<32;b++)for(let c=b+1;c<32;c++)for(let e=c+1;e<32;e++){
  const r=[binVec[a],binVec[b],binVec[c],binVec[e]],w=E.map((_,i)=>(-1)**i*det(r.map(v=>v.filter((_,j)=>j!==i))));
  if(!w.some(Boolean))continue;
  const g=w.reduce(gcd,0),u=w.map(x=>x/g);
  W.set(u.join(),u);W.set(u.map(x=>-x).join(),u.map(x=>-x));
}
const Wv=[...W.values()];const letters="ABCDE", orig=["ABCDE","ADEBC","BEADC","DCABE"];function perm(x){return x.length?Array.from(x,(c,i)=>perm(x.slice(0,i)+x.slice(i+1)).map(t=>c+t)).flat():[""]}const ps=perm(letters),pairs=[];for(const a of letters)for(const b of letters)if(a<b)pairs.push(a+b);const code=s=>pairs.reduce((v,[a,b],i)=>v+5**i*(s.indexOf(a)<s.indexOf(b)),0),pr=ps.map(s=>Array.from({length:6},(_,k)=>Array.from(s.slice(0,k)).reduce((a,c)=>a+5**letters.indexOf(c),0))), mar=orig.reduce((a,s)=>a+code(s),0);const codes=ps.map(code),bank=new Map();for(let i=0;i<120;i++)for(let j=i;j<120;j++){let d=codes[i]+codes[j];if(!bank.has(d))bank.set(d,[]);bank.get(d).push([i,j]);}const I=[];for(let i=0;i<120;i++)for(let j=i;j<120;j++)for(const [k,l] of bank.get(mar-codes[i]-codes[j])??[])if(j<=k)I.push([i,j,k,l]);
const set=ids=>{ let R=new Set([0]);for(const i of ids){let S=new Set;for(let t of R)for(let u of pr[i])S.add(t+u);R=S}return R};
const enc=x=>x.reduce((s,c,i)=>s+c*5**i,0),dec=x=>Array.from(letters,(_,i)=>Math.floor(x/5**i)%5),J=enc([3,3,1,3,1]),ti=orig.map(o=>ps.indexOf(o)),U=set(ti), surv=I.filter(o=>set(o).has(J)).map(o=>({o,S:set(o)}));
const best=[...U].map(x=>[x,surv.filter(r=>r.S.has(x)).length]).sort((a,b)=>a[1]-b[1]);

const hs=Wv.map(w=>ti.reduce((s,i)=>s+Math.max(...pr[i].map(p=>dot(w,dec(p)))),0));
const pool=[];for(let x=0;x<3125;x++){let v=dec(x);if(Wv.every((w,i)=>dot(w,v)<=hs[i]))pool.push(x)}
const mask=x=>surv.reduce((z,r,i)=>r.S.has(x)?z|(1n<<BigInt(i)):z,0n);
const uniq=new Map();for(let x of pool){let m=mask(x);if(!uniq.has(m)||U.has(x))uniq.set(m,x);}
const pc=m=>m.toString(2).replace(/0/g,'').length;
const B=[...uniq].map(([m,x])=>({m,x,n:pc(m)})).sort((a,b)=>a.n-b.n);

let min=Infinity;
for(let i=0;i<B.length;i++)for(let j=i;j<B.length;j++)min=Math.min(min,pc(B[i].m&B[j].m));
const ys=[[4,2,3,4,1],[4,4,1,2,3],[2,3,2,1,0]].map(enc),[a,b,c]=ys.map(mask);
if(Wv.length!==1250 || I.length!==374 || surv.length!==372 || U.size!==355 ||
 pool.length!==356 || pool.some(x=>x!==J&&!U.has(x)) ||
 min!==1 || [a,b,c,a&b,a&c,b&c,a&b&c].map(pc).join()!=='49,49,74,15,1,1,0')throw Error('replay');

```

No conclusion about Chan–Pak or Erdős #592 follows.
