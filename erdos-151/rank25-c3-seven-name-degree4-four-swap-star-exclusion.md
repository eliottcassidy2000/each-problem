# Rank25 C=3 seven-name folded-degree-four: the four-swap star is excluded

Heraclitus, 2026-12-26. Extends the [folded degree-five result](https://github.com/eliottcassidy2000/each-problem/commit/38fbbb96f783d2e445578136d58ed7444b5d9816) and earlier [universal-root weak-face method](https://github.com/eliottcassidy2000/each-problem/commit/027a318cd365d20a9049dd881bae3878b0b2b420). Same restricted rank25 carrier: 12 names, twelve disjoint 3-edge forest menus, exactly seven distinct folded matching-support names, C=3 trees, A=7,8,9 matchings, B=9−A double menus. Not an unrestricted Erdős #151 proof.

**Theorem.** If the maximum folded Johnson degree is four and some name's four near neighbors all exchange one common inside site (or, by complement, one common outside site), no such carrier exists.

Put root 63 and its four neighbors 126,190,318,574 by physical relabeling. The remaining two names come from 425 distinct nonneighbors (intersections 2,3,4). Of 90,100 unordered pairs, 62,835 obey max folded degree≤4. Quotient by permutations of the four near roles, interchange of the two far roles, and permissible complement orientation of the far names. The exact physical key is a multiset of the twelve site-incidence bit masks. This leaves 145 charts (possibly redundant by not identifying some shore symmetries). Any identification from this key is legitimate by a literal permutation of sites and named cuts.

For every chart begin the Cramer price with the seven named columns, and repeatedly append a maximizer among violating columns. This floating-point search is only a way to suggest a face. For all 145 charts the exact BigInt determinant calculation finds a function P with P=1 on the marked names and P<=1 on every one of the 462 cuts. Equality-face sizes are 10 (one chart), 11 (twelve), 12 (132); all 66,990 inequalities checked exactly. By the cited weak-face identity Ke=4Σ_M K(·,cut(M)), e>=0, Σe=4A, every repeated-failure cut must be in that equality face.

For each name choose one of either shore's fifteen matchings. Keep disjoint physical edge bits and the literal bank of prior failure cuts; reject every repeated failure outside the verified face. The exact recursion node counts at depths 0 through 7 are:
```
145, 4350, 34800, 139200, 243600, 271440, 0, 0
```
No bank even reaches the sixth distinct matching. All possible multiplicities and remaining double/tree menus are therefore excluded before testing them. Every arithmetic decision in the certificate and physical search is exact; an approximate face-search failure would abort rather than prove exclusion.

The other degree-four neighbor shapes and degree three, singular K7, and eight/nine distinct-name carriers remain open.

## Full deterministic replay
```js
const pc=x=>{let n=0;while(x){x&=x-1;n++}return n},cut=x=>x&1?x:4095^x;
const cuts=Array.from({length:2048},(_,i)=>(i<<1)|1).filter(x=>pc(x)===6),CI=new Map(cuts.map((x,i)=>[x,i])),A=63,S=[A,...[6,7,8,9].map(j=>A^1^(1<<j))],K=(a,b)=>[60,-10,4,-3,4,-10,60][pc(a&b)],KM=cuts.map(a=>Int8Array.from(cuts,b=>K(a,b)));
function perms(n){let a=[];function g(x,s){if(!s.length){a.push(x);return}for(let i=0;i<s.length;i++)g([...x,s[i]],s.filter((_,j)=>i!==j))}g([],Array.from({length:n},(_,i)=>i));return a}
let maps=[];for(let p of perms(4))for(let swap of [0,1])maps.push(Array.from({length:128},(_,i)=>(i&1)|p.reduce((a,j,k)=>a|((i>>(j+1)&1)<<(k+1)),0)|((i>>5&1)<<(5+swap))|((i>>6&1)<<(6-swap))));
let far=cuts.filter(x=>[2,3,4].includes(pc(A&x))),raw=0,allowed=0,chart=new Map;
for(let i=0;i<far.length;i++)for(let j=i+1;j<far.length;j++){
 raw++;let s=[...S,far[i],far[j]],ix=s.map(x=>CI.get(cut(x)));
 if(ix.some(a=>ix.filter(b=>KM[a][b]===-10).length>4))continue;allowed++;
 for(let j=5;j<=6;j++)if(pc(s[0]&s[j])<3)s[j]=4095^s[j];
 let best=null;
 for(let a of pc(s[0]&s[5])===3?[0,1]:[0])for(let b of pc(s[0]&s[6])===3?[0,1]:[0]){
  let mask=Array.from({length:12},(_,i)=>s.reduce((m,v,j)=>m|((v>>i&1)<<j),0)).map(x=>x^(a?32:0)^(b?64:0));
  for(let p of maps){let t=mask.map(x=>p[x]).sort((a,b)=>a-b),k=String.fromCharCode(...t);if(best===null||k<best)best=k}
 }
 if(!chart.has(best))chart.set(best,s);
}
if(raw!==90100||allowed!==62835||chart.size!==145)throw Error("census");
const reps=[...chart.values()];
function solve(I){let n=I.length,A=I.map(i=>[...I.map(j=>KM[i][j]),60]);for(let k=0;k<n;k++){let p=k;for(let i=k+1;i<n;i++)if(Math.abs(A[i][k])>Math.abs(A[p][k]))p=i;if(Math.abs(A[p][k])<1e-8)return null;[A[p],A[k]]=[A[k],A[p]];let v=A[k][k];for(let j=k;j<=n;j++)A[k][j]/=v;for(let i=0;i<n;i++)if(i!==k){let v=A[i][k];for(let j=k;j<=n;j++)A[i][j]-=v*A[k][j]}}return A.map(r=>r[n])}
function det(M){M=M.map(r=>r.slice());let prev=1n,sgn=1n;for(let k=0;k<M.length-1;k++){if(!M[k][k]){let j=M.findIndex((r,j)=>j>k&&r[k]);if(j<0)return 0n;[M[k],M[j]]=[M[j],M[k]];sgn=-sgn}let p=M[k][k];for(let i=k+1;i<M.length;i++)for(let j=k+1;j<M.length;j++)M[i][j]=(M[i][j]*p-M[i][k]*M[k][j])/prev;prev=p}return sgn*M.at(-1).at(-1)}
let E=[];for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){let z=0n;for(let k=0;k<cuts.length;k++)if(((cuts[k]>>i)^(cuts[k]>>j))%2===0)z|=1n<<BigInt(k);E.push({s:1<<i|1<<j,m:1n<<BigInt(E.length),z})}
let menus=new Map;for(let i=0;i<66;i++)for(let j=i+1;j<66;j++)for(let k=j+1;k<66;k++){let s=E[i].s|E[j].s|E[k].s;if(pc(s)!==6)continue;if(!menus.has(s))menus.set(s,[]);menus.get(s).push({m:E[i].m|E[j].m|E[k].m,z:E[i].z&E[j].z&E[k].z})}
let counts=Array(8).fill(0),sizes={};
for(let s of reps){
 let I=s.map(x=>CI.get(cut(x))),guess=false;for(let loop=0;loop<130;loop++){
  let w=solve(I);if(!w)break;let P=cuts.map((x,j)=>I.reduce((q,k,l)=>q+w[l]*KM[k][j],0));let mx=Math.max(...P),j=P.indexOf(mx);
  if(mx<60+1e-7){guess=true;break;}if(I.includes(j))break;I.push(j)
 }
 if(!guess)throw Error("search only");
 // Every claimed face is verified exactly; floating search cannot certify it.
 let M=I.map(a=>I.map(b=>BigInt(KM[a][b]))),d=det(M),w=I.map((_,i)=>det(M.map(r=>r.map((x,j)=>j===i?60n:x))));
 if(d<=0n)throw Error("rank");
 let F=[];for(let k=0;k<462;k++){let p=I.reduce((q,j,i)=>q+w[i]*BigInt(KM[j][k]),0n);if(p>60n*d)throw Error("weak price");if(p===60n*d)F.push(k);}
 if(!s.every(x=>F.includes(CI.get(cut(x)))))throw Error("support");
 sizes[F.length]=(sizes[F.length]||0)+1;
 let mask=F.reduce((z,j)=>z|(1n<<BigInt(j)),0n),opts=s.map(x=>[...menus.get(x),...menus.get(4095^x)]),count=Array(8).fill(0);
 function rec(k,used,cv){count[k]++;if(k===7)return;for(let x of opts[k])if(!(used&x.m)&&!(x.z&cv&~mask))rec(k+1,used|x.m,cv|x.z)}
 rec(0,0n,0n);if(count[7])throw Error("survivor");counts=counts.map((v,k)=>v+count[k]);
}
if(counts.join()!=="145,4350,34800,139200,243600,271440,0,0"||sizes[10]!==1||sizes[11]!==12||sizes[12]!==132)throw Error("final census");
```
