# S261: COMPLETE finite forbidden basis for quantitative domination equality

Status: all orders, exact rational invariant-space certificate plus finite rooted enumeration. Not full Chan–Pak. Chronological rotation 139/5413. [S261 finite-basis source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session261_creative_chanpak_20261111/bridges/FINITE_EQUALITY_BASIS.md) proves existence and a terminating method but leaves cardinality and maximum order open. This continuation closes BOTH.

For marked vertex z in tournament T, put U=T−z, A=N⁺(z), B=N⁻(z); G has bipartite edges a→b. Let S=H(T)−H(U)−d(G)+1. Inherited S261 positive fibre identity proves S≥0 and rooted induced monotonicity. We prove:

**The exact minimal rooted forbidden family for S=0 consists of 19 rooted types of order five and TWO of order six. There are no larger minimal witnesses.**

Encoding: label root 0, then other vertices 1,...,n−1; list pairs (i,j), i<j, in lexicographic order, bit 1 means i→j. Canonical mask is minimum under permutations fixing 0. Order-five canonical masks:
`40,41,43,65,66,67,68,69,70,71,72,73,75,76,77,78,81,85,93`.
Order-six canonical masks: `87,356`. The four order-five masks 40,68,77,93 have slack4, all remaining order-five masks slack2; order-six masks both slack4.

## 1. All-order reduction

If G is empty, inherited theorem says slack zero. Otherwise choose an edge ab, hence directed z→a→b→z. If U−{a,b} contains a triangle, ab and that triangle already give positive slack on six vertices by the inherited size-two fibre. Otherwise U−{a,b} is transitive; record its increasing spine by a word over 0,...,7, bit k of a letter meaning spine vertex points toward core vertex k, with core labels z=0,a=1,b=2. Deleting letters is induced restriction.

The following 36 minimal forbidden WORDS suffice to characterize positive slack in this fixed-triangle spine chart:
`02 04 05 06 07 12 13 14 15 16 17 21 22 23 24 25 26 31 32 33 34 35 36 37 42 43 46 47 52 53 56 57 62 63 003 277`.
All are positive by direct H and d enumeration, and every proper subsequence has zero slack on the same fixed triangle. Since each word has length at most3, every positive chart contains a positive rooted witness of order at most6. This proves the order cutoff if the word list is complete.

## 2. Exact completeness certificate

Build the inherited integer automata for H(T), H(U), d(G), constant1. The reachable state count is 385, below the source's 605. Track all 36 forbidden words via greedy subsequence recognition; excluding rejection gives exactly57 DFA states. For each DFA state preserve its exact rational span of reachable row vectors. The following code performs fraction-free elimination using BigInt, divides out integer gcds only, and checks the signed slack functional on each basis vector. Reachable spans close with total dimension1260, all output pairings EXACTLY ZERO. Therefore every avoiding word has slack zero by linearity and invariance. This is an all-length proof, not a search horizon. All offending witnesses have actual positive slack; no issue of cancellation after taking numerical approximation.

~~~js
const basis="02 04 05 06 07 12 13 14 15 16 17 21 22 23 24 25 26 31 32 33 34 35 36 37 42 43 46 47 52 53 56 57 62 63 003 277".split(" ");
const states=[],smap=new Map(),initial=[],acc=[],transitions=[];
function id(s){let k=JSON.stringify(s);if(!smap.has(k)){smap.set(k,states.length);states.push(s)}return smap.get(k)}
function perms(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[x,...p]))}
const core=(a,b)=>(a+1)%3===b;
for(let vs of [[0,1,2],[1,2]])for(let p of perms(vs))initial.push(id(["h",p,Array(p.length+1).fill(0)]));
for(let s=0;s<4;s++){let a=s&1,b=s&2;initial.push(id(["d",s,0,0,+(!!(a||b)),+(!!(a||b))]))}
initial.push(id(["one"]));
function advance(s,l){
 if(s[0]==="one")return [s];let b=k=>(l>>k)&1;
 if(s[0]==="h"){
  let p=s[1],c=s[2],r=p.length,out=[];
  for(let j=0;j<=r;j++){
   if(c[j]===0&&j>0&&b(p[j-1]))continue;
   let t=c.slice();t[j]=j===r||b(p[j])?1:2;out.push(["h",p,t]);
  }return out;
 }
 let [_,sel,ear,pending,da,db]=s,A=!b(0),out=[];
 if(A){
  out.push(["d",sel,1,pending,da,+(db||b(2))]);
  out.push(["d",sel,ear,+Boolean(pending||!((sel&2)&&b(2))),da,db]);
 }else{
  out.push(["d",sel,ear,0,+(da||!b(1)),db]);
  if(ear||((sel&1)&&!b(1)))out.push(["d",sel,ear,pending,da,db]);
 }return out;
}
function accept(s){
 if(s[0]==="one")return 1;
 if(s[0]==="d")return !s[3]&&s[4]&&s[5]?-1:0;
 let p=s[1],c=s[2],r=p.length;
 for(let j=0;j<=r;j++){
  if(c[j]===2)return 0;
  if(c[j]===0&&j>0&&j<r&&!core(p[j-1],p[j]))return 0;
 }return r===3?1:-1;
}
for(let j=0;j<states.length;j++){
 acc[j]=accept(states[j]);transitions[j]=Array.from({length:8},(_,l)=>advance(states[j],l).map(id));
}
const D=states.length;
let dfa=[],dm=new Map();
function did(st){let k=st.join(",");if(!dm.has(k)){dm.set(k,dfa.length);dfa.push(st)}return dm.get(k)}
did(Array(basis.length).fill(0));let dt=[];
for(let j=0;j<dfa.length;j++)dt[j]=Array.from({length:8},(_,l)=>{
 let a=dfa[j].map((k,i)=>k+(basis[i][k]===String(l)?1:0));
 return a.some((k,i)=>k===basis[i].length)?-1:did(a);
});
const bank=Array.from({length:dfa.length},()=>new Map()),queue=[];
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a};
function primitive(v){let g=0n;for(let x of v)if(x){g=gcd(g,x);if(g===1n)break}
 if(g>1n)for(let i=0;i<D;i++)v[i]/=g;
}
function add(q,v){
 let m=bank[q];
 for(let i=0;i<D;i++)if(v[i]){
  if(!m.has(i)){primitive(v);m.set(i,v);queue.push([q,v]);return}
  let w=m.get(i),a=w[i],b=v[i],g=gcd(a,b);a/=g;b/=g;
  for(let j=i;j<D;j++)v[j]=a*v[j]-b*w[j];primitive(v);
 }
}
let v=Array(D).fill(0n);for(let i of initial)v[i]++;add(0,v);
for(let k=0;k<queue.length;k++){
 let [q,w]=queue[k],val=w.reduce((s,x,i)=>s+x*BigInt(acc[i]),0n);
 if(val!==0n)throw ["nonzero",q,k,val];
 for(let l=0;l<8;l++){
  let q2=dt[q][l];if(q2<0)continue;let u=Array(D).fill(0n);
  for(let i=0;i<D;i++)if(w[i])for(let j of transitions[i][l])u[j]+=w[i];
  add(q2,u);
 }
}
console.log(D,dfa.length,queue.length,bank.map(x=>x.size));
~~~

State semantics: h uses core permutation and empty/legal/illegal last endpoint for each spine bin, exactly as S261. d uses fixed selected core subset, earlier selected A, pending domination of earlier A, and dominated-or-selected core flags (the selected core edge dominates both flags whenever at least one selected). Neighbor tests are spine A→core b iff bit2, core a→spine B iff not bit1. The one state contributes +1. All transitions branch once per legal choice; duplicate transition destinations add multiplicity. Greedy word trackers are deterministic and monotone. Row elimination preserves spans over Q; each retained row is tested on the output and all eight outgoing maps, so the finite fixed point is a complete certificate.

Recorded rank vector: 2, 2, 5, 2, 2, 5, 3, 5, 7, 17, 4, 2, 2, 5, 15, 17, 3, 7, 5, 15, 10, 10, 25, 12, 7, 2, 13, 35, 16, 34, 10, 23, 15, 30, 10, 27, 22, 10, 25, 7, 42, 33, 61, 32, 36, 25, 51, 21, 46, 27, 49, 61, 57, 45, 75, 56, 75.

## 3. Exact rooted census and independent local check

The all-order bound reduces basis extraction to order5 and6. For each labeled board compute H and H(U) by subset endpoint DP, enumerate dominating sets directly using closed neighborhoods. Reject order-six strict witnesses if any deletion of a nonroot leaves positive slack. Canonicalize remaining boards under all permutations of nonroot vertices. No strict rooted order≤4 by inherited fibre identity. Results:
[{"n":5,"positive":424,"minimal":424,"reps":[[40,4],[41,2],[43,2],[65,2],[66,2],[67,2],[68,4],[69,2],[70,2],[71,2],[72,2],[73,2],[75,2],[76,2],[77,4],[78,2],[81,2],[85,2],[93,4]]},{"n":6,"positive":25680,"minimal":80,"reps":[[87,4],[356,4]]}]

Replay below is independent of the word automata. It also checks all 36 minimal words (construct their core and spine with the bit convention and evaluate calc; delete each letter and check zero). The word discovery checked all allowed one-letter extensions whose length−1 deletions remain good through length8, giving zero-slack counts 8,30,90,254,690,1814,4634,11550 and new minimal positive counts 0,34,2,0,0,0,0,0. Completeness is not inferred from that finite search.

~~~js
function calc(adj){
 let n=adj.length,M=1<<n,dp=new Int32Array(M*n),h=new Int32Array(M);h[0]=1;
 for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
 for(let s=1;s<M;s++)for(let i=0;i<n;i++)if(s>>i&1){
  let v=dp[s*n+i];h[s]+=v;let q=adj[i]&~s;
  while(q){let b=q&-q;dp[(s|b)*n+31-Math.clz32(b)]+=v;q-=b}
 }
 let A=adj[0],B=(M-1)^A^1,neigh=Array(n).fill(0);
 for(let i=1;i<n;i++)if(A>>i&1)for(let j=1;j<n;j++)if((B>>j&1)&&(adj[i]>>j&1)){
  neigh[i]|=1<<j;neigh[j]|=1<<i;
 }
 let d=0;for(let s=0;s<M;s+=2){
  let cover=s;for(let i=1;i<n;i++)if(s>>i&1)cover|=neigh[i];
  if(cover===M-2)d++;
 }
 return h[M-1]-h[M-2]-d+1;
}
function word(w){
 let n=w.length+3,a=Array(n).fill(0);a[0]=2;a[1]=4;a[2]=1;
 for(let i=3;i<n;i++){
  for(let k=0;k<3;k++)if(Number(w[i-3])>>k&1)a[i]|=1<<k;else a[k]|=1<<i;
  for(let j=i+1;j<n;j++)a[i]|=1<<j;
 }return a;
}
for(let w of basis){
 if(calc(word(w))<=0)throw w;
 for(let i=0;i<w.length;i++)if(calc(word(w.slice(0,i)+w.slice(i+1)))!==0)throw w;
}
for(let n of [5,6]){
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 let ps=perms(Array.from({length:n-1},(_,i)=>i+1)).map(p=>[0,...p]);
 let reps=new Map(),positive=0,minimal=0;
 for(let mask=0;mask<2**E.length;mask++){
  let adj=Array(n).fill(0);E.forEach(([i,j],e)=>{if(mask>>e&1)adj[i]|=1<<j;else adj[j]|=1<<i});
  let s=calc(adj);if(s<=0)continue;positive++;
  if(n===6){let min=true;
   for(let del=1;del<n;del++){
    let p=Array.from({length:n},(_,i)=>i).filter(i=>i!==del);
    let a=p.map(i=>p.reduce((z,j,k)=>z+((adj[i]>>j&1)<<k),0));
    if(calc(a)>0){min=false;break}
   }if(!min)continue;
  }
  minimal++;let c=mask;
  for(let p of ps){let m=0;E.forEach(([i,j],e)=>m|=((adj[p[i]]>>p[j]&1)<<e));if(m<c)c=m}
  reps.set(c,s);
 }
 console.log(n,positive,minimal,[...reps].sort((a,b)=>a[0]-b[0]));
}
~~~

All numbers in local DP through order6 are exact integers below 2^31. The all-order closure uses BigInt instead. The basis is minimal because no listed board contains a strict smaller rooted subboard, and canonical masks differ. A generic rank bound is also now explicit: minimal positive word w length L in any dimension d representation has L+1 independent prefix rows, since pairing them with complementary suffixes gives triangular matrix with nonzero diagonal and zero above (proper subsequences). Hence L≤d−1 without the avoidance computation. For this chart the certificate is far sharper.

## Structural links

The source's positive even-component expansion (Keller nilpotent coordinate regrouping, six-wall graph-debt rank, and fixed-body endpoint multiple lifts) becomes a rooted finite obstruction language. The 605-state representation's quotient has 385 reachable state labels and 1260 exact conditional row directions over 57 allowed control states, analogous to Erdős's S145 pooled attachment missing-mode observation and Kaczynski's S204 full-tree budget ([peer proof](https://github.com/eliottcassidy2000/each-problem/commit/054e7c31b7052729ee2e815a598f8ddd47a5b990)): retain the actual state rather than scalar totals. The precise equality class is now locally decidable by checking rooted subsets of size at most6, i.e. O(n^5) fixed-root tests. This does not implement arbitrary Hamilton count repair or prove unrestricted Chan–Pak.
