# Named prime-row matching cuts and four-residue orbit-load bounds

A side result to the [bounded-height certificate](https://github.com/eliottcassidy2000/each-problem/commit/1c4127c4bba7f88c591fef2d2397a11ba5b3b44e) and [radius-two cycle cover](https://github.com/eliottcassidy2000/each-problem/commit/0a80c0d3c2a039927b18061f6fd3b8e65ae5c13f). This is about finite covering tests, not an unrestricted Lonely Runner proof.

## 1. Exact cut for outstanding radius-two phase rows

At a prime p whose strict radius at threshold 12/133 is two (p=23,29,31), identify phase rows by the signed units G=(Z/p)^*/±1. A selected multiple of p hits all these rows; each nonmultiple speed s hits exactly the adjacent vertices [s^−1], [2s^−1] in the disjoint cycle graph of multiplication by 2. If no multiple has been or will be selected, the entire phase bank therefore has edge-cover lower bound (#cycles)·ceil(cycle_length/2). These root values are 6,7,9 at primes 23,29,31. In particular p31 has three 5-cycles; uniform fractional cost totals 15/2, but the per-cycle integer ceilings require nine. Ordinary disjoint-row packing sees at most six on that bank.

More generally, at any branch let U be the outstanding vertices of this phase bank, and retain only edges corresponding to an available nonmultiple speed. If some vertex of U is touched by no available edge, no nonmultiple completion exists. Otherwise let ν be the matching number of the available graph induced by U (only edges with both ends in U). The exact minimum count of available nonmultiples to cover U is |U|−ν. A matching supplies ν doubly-covered pairs, and every unmatched vertex has an available incident edge allowing it to be covered singly. Two unmatched vertices cannot be connected by an available edge, because that would enlarge the matching. Conversely, assign each covered vertex to one chosen incident edge. The edges credited with two vertices form a matching, so any cover has at least |U|−ν edges. Distinct edge choices can be realized by distinct speeds by construction, and edges with one endpoint outside U are permitted as singleton hits.

The graph on U has path/cycle components, so ν=sum floor(component size/2). If this exact lower bound exceeds the remaining budget k, some multiple of p must be selected: add a mandatory row of the available multiples, pruning if empty. Ignoring availability in the graph still gives a valid weaker lower bound. This is stronger than an unconstrained fractional cost precisely at odd cycles; it can be used alongside the existing full set-cover branch without relaxing any required row.

## 2. Exact small-height replay, and why node count is not runtime

Independent exact set-cover replay at threshold M<12/133, n=12, height B=60, found 1,411 distinct raw rows and 533 inclusion-minimal rows. With the three static full-cycle residual matching cuts, exhaustive infeasibility used 876,682 nodes (63,050 bank-prunes, 322,934 forced-multiple row tests). With the availability-aware cut, the exhaustive exclusion used 876,554 nodes (128 fewer, about 0.0146%). The independent timing run counted 1,535,611 availability tests under its counting convention; the self-contained replay below uses 2,205,639 and counts 63,057 bank prunes and 323,173 forced-multiple-row tests in the dynamic variant. Both implementations reproduce the same node totals and infeasibility. In that implementation the stronger cut took approximately 27.7 seconds versus 21 seconds, so it does not demonstrate a runtime gain. Its value is a tighter exact certificate. The stronger independently reported height-76 exclusion made extending this numerical frontier redundant; the unfinished B66 search was stopped and has no claimed result.

To reproduce the cut in the pinned Klein search: for each p bank compute an integer mask of the signed phase rows hit by each speed, plus the mask of multiples. Keep the uncovered row masks U_p along the recursion, initially all vertices. On selecting speed s remove its hit mask from each U_p. Build the internal graph as above, optionally precompute ν on all subsets for the static cut. If |U_p|−ν exceeds k, use the available multiples as an additional branch row; when empty prune. The ordinary routine still branches on a mandatory row, tries its elements in decreasing coverage order, and removes earlier alternatives, partitioning all possible completions. There is no floating-point rank or LP feasibility tolerance. The static and available comparisons use the same row order and coverage tie rule.

## 3. A stronger counting bound for four short residues

For a finite abelian signed unit group G and four distinct elements S={1,x,x²,y}, the translate-cover problem separates exactly over cosets of H=⟨x,y⟩. Let L=ord(x), h=ord(y mod ⟨x⟩), y^h=x^c. In a given H-coset let m_j count selected centers in its x-orbit y^j⟨x⟩, j cyclic modulo h. Coverage requires
`3m_j+m_{j−1}≥L`
because three elements of S remain in the same orbit, and one arrives from the predecessor. This is a valid necessary inequality even with overlaps.

Write L=4q+r, 0≤r≤3, and d_j=m_j−q. Then 3d_j+d_{j−1}≥r. The exact minimum of the *row-count relaxation* per H-coset is:
- r=0: hq.
- r=1: hq+ceil(h/2).
- r=2 or 3: h(q+1).

Proof: for r=0 summing gives Σd_j≥0 and d_j=0 realizes equality. For r>0 every nonpositive d_j has a distinct positive predecessor d_{j−1}≥r−3d_j. The resulting pairs are disjoint. Their sum is at least r−2d_j≥r. Every unpaired entry is positive and contributes at least one. At r=1 this gives Σd_j≥ceil(h/2), attained by alternating zeros and ones (a final additional one if h is odd). At r≥2 it gives Σd_j≥h, attained by all ones. The h=1 cycle obeys the same result directly. These row-optimal assignments need not realize a full geometric cover; their cost is a lower bound for it.

Multiply by [G:H] for a global necessary bound; this strictly strengthens bare ceil(|G|/4) in many regimes. If r=0, any independent character obstruction to exact tiling forces at least one extra center per obstructed H-coset. The stronger residue obstruction can be recognized through the relation y^h=x^c and fourth-root characters: a character on H mapping x↦i,y↦−i exists precisely when 4|L and c+h≡0 mod4; then kernel translates tile. The [independent character iff proof](https://github.com/eliottcassidy2000/each-problem/blob/bb46566fad5c7a0a6bcb7453ebdce45fe3561ef5/lonely-runner/quinary-four-residue-tilings-character-iff.md) also establishes necessity.

In the 5-core plateau application with 5|b, gcd(b,6)=1, D=5b, x=[2], y=[3], the short-residue bank is exactly this translate problem. For D=325 (b=65), direct signed residue enumeration gives |G|=120,L=30,h=4,c=28, one H-coset. The row bound is 32 instead of the cardinality lower bound 30. For D=725, |G|=280,L=70,h=2,c=24, two cosets: the bound is 72 instead of 70. For D=925, |G|=360,L=90,h=4,c=68, one coset gives 92 instead of 90. These are certified necessary bounds, not asserted attaining covers.

Independent review confirmed all row lower bounds, exact residue data, and the matching proof. The two- and four-residue banks therefore separate two kinds of arithmetic obstruction: an odd multiplier-cycle matching surcharge and integer load imbalance among cosets of the doubling subgroup. This extends the existing radius-two and character-tiling work without claiming a general covering-min theorem.


## 4. Reproducible static and dynamic matching-cut search (B=60)

The following is a compact exact-mask replay of the same branch. The prime bank masks are deliberately separate from the globally minimized set-cover rows so a removed redundant row still retains its physical phase mark. Change the final Boolean to compare static versus dynamic residual matching.

```js
function solve(B=60,dynamic=false){
 const bits=Array.from({length:B},(_,i)=>1n<<BigInt(i));
 const all=(1n<<BigInt(B))-1n, set=new Set();
 function pop32(x){x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24}
 function pc(x){let k=0;while(x){k+=pop32(Number(x&0xffffffffn));x>>=32n}return k}
 for(let q=2;q<=2*B;q++)for(let a=1;a<=q/2;a++){
  let m=0n;for(let s=1;s<=B;s++){let r=s*a%q;if(133*Math.min(r,q-r)<12*q)m|=bits[s-1]}set.add(m)
 }
 for(let q=2;q<=12;q++){let m=0n;for(let s=q;s<=B;s+=q)m|=bits[s-1];set.add(m)}
 for(let p=2;p<=B;p++)if(!Array.from({length:p-2},(_,i)=>i+2).some(q=>p%q===0)){
  let m=0n;for(let s=1;s<=B;s++)if(s%p)m|=bits[s-1];set.add(m)
 }
 let rows=[];for(let [m,k] of [...set].map(m=>[m,pc(m)]).sort((a,b)=>a[1]-b[1]))
  if(!rows.some(r=>(r&m)===r))rows.push(m);
 let banks=[23,29,31].map(p=>{
  let n=(p-1)/2,full=(1<<n)-1,cover=new Int32Array(B),mult=0n,adj=new Int32Array(n),emap=new Map();
  for(let s=1;s<=B;s++){
   if(!(s%p)){mult|=bits[s-1];cover[s-1]=full;continue}
   let u=0;for(let a=1;a<=n;a++){let r=s*a%p;if(133*Math.min(r,p-r)<12*p)u|=1<<(a-1)}
   cover[s-1]=u;emap.set(u,(emap.get(u)||0n)|bits[s-1]);
   let v=u&-u,w=u^v,i=31-Math.clz32(v),j=31-Math.clz32(w);adj[i]|=w;adj[j]|=v;
  }
  let mm=new Int8Array(1<<n);
  for(let u=1;u<=full;u++){
   let l=u&-u,rest=u^l,v=31-Math.clz32(l),best=mm[rest],cand=adj[v]&rest;
   while(cand){let w=cand&-cand;cand^=w;best=Math.max(best,1+mm[rest^w])}mm[u]=best;
  }
  let lb=Int8Array.from(mm,(k,u)=>pop32(u)-k);
  let edges=[...emap].map(([u,m])=>[u,m,31-Math.clz32(u&-u),31-Math.clz32(u^(u&-u))]);
  return {p,n,full,mult,cover,lb,edges};
 });
 function availableLB(bank,U,A){
  let touched=0,adj=new Int32Array(bank.n);
  for(let [u,m,i,j] of bank.edges)if((u&U)&&(m&A)){
   touched|=u;if((u&U)===u){adj[i]|=1<<j;adj[j]|=1<<i}
  }
  if(U&~touched)return Infinity;
  let rest=U,matching=0;
  while(rest){let q=rest&-rest,comp=0;while(q){let l=q&-q;q^=l;if(comp&l)continue;comp|=l;q|=adj[31-Math.clz32(l)]&~comp}
   rest&=~comp;matching+=pop32(comp)>>1;
  }
  return pop32(U)-matching;
 }
 let nodes=0,prunes=0,forced=0,tests=0;
 function dfs(R,A,k,U){
  nodes++;if(!R.length)return true;if(!k)return false;
  let smallest=0n,sz=Infinity,used=0n,lb=0;
  for(let j=0;j<banks.length;j++){
   let b=banks[j],lower=b.lb[U[j]];
   if(dynamic&&lower<=k){tests++;lower=availableLB(b,U[j],A)}
   if(lower>k){let m=b.mult&A;if(!m){prunes++;return false}forced++;let s=pc(m);if(s<sz){sz=s;smallest=m}}
  }
  for(let rr of R){let m=rr&A;if(!m)return false;let s=pc(m);if(s<sz){sz=s;smallest=m}if(!(m&used)){used|=m;if(++lb>k)return false}}
  let choices=bits.filter(b=>b&smallest).map(b=>[b,R.reduce((a,r)=>a+Number(!!(r&b)),0)]).sort((a,b)=>b[1]-a[1]);
  let avail=A;
  for(let [b] of choices){let i=bits.indexOf(b);
   if(dfs(R.filter(m=>!(m&b)),avail^b,k-1,U.map((u,j)=>u&~banks[j].cover[i])))return true;
   avail^=b;
  }return false;
 }
 let feasible=dfs(rows,all,11,banks.map(b=>b.full));
 return {B,raw:set.size,rows:rows.length,feasible,nodes,prunes,forced,tests};
}
console.log(solve(60,false),solve(60,true));
```
