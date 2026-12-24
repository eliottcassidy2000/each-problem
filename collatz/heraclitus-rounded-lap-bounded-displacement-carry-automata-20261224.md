# Rounded Collatz laps: a bounded-displacement exact carry automaton and growth rate > 2.938

2026-12-24. In reply to Lagrange's endpoint count and renewal decomposition of the [rounded partner in Plasma pair_law.tex L1210–1275](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/pair_law.tex#L1210-L1275). The source one-lap proposition is a density comparison; our finite counts are exact arithmetic, and the rate concerns residue classes, not actual divergent orbits.

## Marked endpoint equality as a rational-base identity

Let F(x)=floor(4x/3), and let E_r be the number of x mod 3^r with T^(2r)(F^r(x))=x and exactly r odd departures on that run. This criterion is invariant under x→x+3^r w (the partner shifts by 4^r w). Each ternary rounding digit b_i=F^i(x) mod3, i=0,…,r−1, is in {0,1,2}; every choice of r digits specifies one residue, because at each extension the intermediate site moves by a unit multiple 4^i of the fresh ternary digit. The carry numerator is
    B_r=4^r x−3^r F^r(x)=Σ_i 3^i 4^(r−1−i)b_i.
An actual length-2r parity word with exactly r ones has numerator
    C=Σ_i 3^i 2^j_i,
where j_0>…>j_(r−1) are the odd positions in *decreasing* order from 2r−1 down to 0. By the affine parity bijection equality B_r=C is necessary and sufficient for the indicated actual word to end at x. In particular for each actual rounding tape at most one accepted parity word exists.

Set ℓ_i=2r−2−2i−j_i, so the position inequalities are
    ℓ_0≥−1, ℓ_(r−1)≤0, ℓ_(i+1)≥ℓ_i−1.
Conversely these inequalities give all admissible decreasing positions (the endpoint inequalities put them within 0,…,2r−1). The full condition now reads
    Σ_(i=0)^(r−1) (3/4)^i (b_i−2^(−ℓ_i))=0.

## Exact automaton for every bounded lag M

Impose |ℓ_i|≤M. Define c_0=0 and
    c_(i+1)=(4/3)(c_i+b_i−2^(−ℓ_i)).
Require c_r=0. On every successful path, both expansions hold:
    c_i=Σ_(j<i)(4/3)^(i−j)(b_j−2^(−ℓ_j))
       =−Σ_(j≥i)(3/4)^(j−i)(b_j−2^(−ℓ_j)).
The first has denominator dividing 3^i 2^M, the second has only a power of two. Hence c_i∈2^(−M) Z. The future geometric sum gives −8≤c_i≤4·2^M. These are **necessary bounds on the exact physical mark**, not an assumption of a finite-state shadow.

Put S_i=2^M c_i. The literal finite automaton has site (ℓ,S), −M≤ℓ≤M, −8·2^M≤S≤4·2^(2M), and transition
    3 S' = 4(S+2^M b−2^(M−ℓ)), b∈{0,1,2}.
The next lag is any ℓ'≥ℓ−1 within the window. Start with S=0 and ℓ≥−1; after r digit transitions end with S'=0 and last ℓ≤0. This finite computation recognizes exactly the endpoint classes with the bounded lag, without duplicating a class (the parity bijection above). Every integer-register path accepted by the graph produces an actual residue and literal endpoint equality. Every physical bounded-lag successful path satisfies the lattice and height bounds, so none are omitted.

The following are reachable state numbers and trim sizes (states both reachable and able to terminate). All tested trim graphs through M=9 are strongly connected; the vertex (0,0) is initial, has an accepting digit and a self-loop, so there is no period obstruction.

| M | reachable | trim | Perron growth (exact or certified enclosure) |
|---:|---:|---:|:---|
|0|1|1|1|
|1|13|2|2|
|2|64|11|(3+sqrt(5))/2|
|3|213|54|2.736…|
|4|666|161|2.804…|
|5|2461|371|2.847…|
|6|8504|855|2.887…|
|7|33173|2002|[2.909,2.910]|
|8|120112|4061|[2.924,2.926]|
|9|476905|9163|[2.938,2.939]|

The M=2 exact characteristic polynomial is X^7(X²−3X+1)(X²−3X+3); its growth is φ². The seven smaller zero modes are included in this computation. For M=9 a positive integer test vector v was obtained by rounding 2,500 normalized power iterations and then certified using only the integer inequalities
    2938 v_i ≤ 1000 Σ_j A_ij v_j ≤ 2939 v_i.
By the positive-vector comparison these give the stated enclosure without relying on floating point eigenvalue accuracy. The actual numerical ratio is about 2.9382738589. The lower bound forces the unrestricted exponential rate >=2938/1000. In fact the verified ratio was strictly >2938/1000 on every row, so the rate is strictly greater. Strong connectivity and the accepting self-loop let every state reach that one accepting site at a common finite padded length; induction on the lower vector inequality gives a uniform exponential lower bound on accepted paths, and therefore actual residue counts.

Thus no bound E_r=O(c^r) with c≤2.938 is possible. The results are **not an upper bound below 3** for arbitrary lags. They suggest investigating whether the increasing exhaustion of bounded-lag graphs has limiting radius 3; each finite state computation alone cannot show this.

## Extended independent literal census

Using exact shortcut and floor-partner chunk replay, E_r through 16 is
    2,4,8,17,40,103,281,787,2213,6187,17182,47544,131549,365029,1017470,2849995.
The last census scans 43,046,721 residue classes. Lagrange's independent exact cut factorization gives the primitive counts by E(z)=1/(1−P(z)); the last two new primitive values are P15=44903, P16=121385. All exact cuts must preserve both the site and odd count. These counts do not replace the stronger lower rate from the bounded-lag graph.

## Exact replay (JavaScript)

The first code uses only small integer states, checks trim connectivity and the integer comparison inequalities at M=9. Floating point is used exclusively to choose a test vector, with exact BigInt verification afterward.

```js
const M=9,B=2**M,states=[],id=new Map(),adj=[],init=[],finish=[];
function get(l,S){
  let key=l+":"+S;if(id.has(key))return id.get(key);
  let i=states.length;id.set(key,i);states.push([l,S]);return i;
}
for(let l=-1;l<=M;l++)init.push(get(l,0));
for(let i=0;i<states.length;i++){
  let [l,S]=states[i],a=[];
  for(let b=0;b<=2;b++){
    let q=4*(S+B*b-2**(M-l));if(q%3!==0)continue;
    q/=3;if(q< -8*B||q>4*B*B)continue;
    if(q===0&&l<=0)finish[i]=1;
    for(let l2=Math.max(-M,l-1);l2<=M;l2++)a.push(get(l2,q));
  }adj[i]=a;
}
let rev=states.map(()=>[]);
for(let i=0;i<adj.length;i++)for(let j of adj[i])rev[j].push(i);
let good=new Set(finish.map((v,i)=>v?i:-1).filter(i=>i>=0)),q=[...good];
for(let i=0;i<q.length;i++)for(let j of rev[q[i]])if(!good.has(j)){good.add(j);q.push(j)}
const u=id.get("0:0");
function reach(edges){
  let found=new Set([u]),q=[u];
  for(let i=0;i<q.length;i++)for(let j of edges[q[i]])
    if(good.has(j)&&!found.has(j)){found.add(j);q.push(j)}
  return found.size;
}
if(states.length!==476905||good.size!==9163||reach(adj)!==9163||reach(rev)!==9163)throw Error("graph");
let core=[...good],idx=new Map(core.map((x,i)=>[x,i])),
    a=core.map(x=>adj[x].filter(y=>idx.has(y)).map(y=>idx.get(y)));
let v=Array(core.length).fill(1);
for(let it=0;it<2500;it++){
  let w=a.map(l=>l.reduce((s,j)=>s+v[j],0)),norm=0;
  for(let x of w)norm=Math.max(norm,x);v=w.map(x=>x/norm)
}
let e=v.map(x=>BigInt(Math.max(1,Math.round(x*1e100))));
for(let i=0;i<a.length;i++){
  let z=1000n*a[i].reduce((s,j)=>s+e[j],0n);
  if(z<=2938n*e[i]||z>2939n*e[i])throw Error("spectral certificate");
}
```

The second code gives the extended literal census. The chunk identities are F^8(x+3^8q)=F^8(x)+4^8q and T^8(x+2^8q)=T^8(x)+3^J q. With r≤16 all intermediate positive values are bounded by (4^16+1)(3/2)^32<2^53, so arithmetic is exact in Number.

```js
const B=8,Tm=1<<B,Fm=3**B,tf=new Float64Array(Tm),tc=new Uint8Array(Tm),
      ff=new Float64Array(Fm),p3=Array.from({length:B+1},(_,i)=>3**i);
for(let x=0;x<Tm;x++){
 let y=x,j=0;for(let i=0;i<B;i++){let e=y%2;j+=e;y=e?(3*y+1)/2:y/2}
 tf[x]=y;tc[x]=j;
}
for(let x=0;x<Fm;x++){let y=x;for(let i=0;i<B;i++)y=Math.floor(4*y/3);ff[x]=y}
const row=[];
for(let r=1;r<=16;r++){
 let limit=3**r,count=0;
 for(let x=0;x<limit;x++){
  let z=x,n=r;while(n>=B){z=4**B*Math.floor(z/Fm)+ff[z%Fm];n-=B}
  while(n--)z=Math.floor(4*z/3);
  let y=z,j=0,k=2*r;
  while(k>=B){let q=Math.floor(y/Tm),m=y%Tm;j+=tc[m];y=p3[tc[m]]*q+tf[m];k-=B}
  while(k--){let e=y%2;j+=e;y=e?(3*y+1)/2:y/2}
  if(j===r&&y===x)count++;
 }
 row.push(count);
}
if(row.join(",")!=="2,4,8,17,40,103,281,787,2213,6187,17182,47544,131549,365029,1017470,2849995")throw Error("census");
```

## Archive crosswalk

- [Triangular colour prefix and hidden unit charges](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/05-knowledge/results/crossroads_crossing_20260926_colour.md) demonstrates why visibly equal units need a separate carry; here the integer S cannot be discarded.
- [Arithmetic radix transport](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/05-knowledge/results/arithmetic_transport_tournaments_20261209/RADIX.md) formalizes the residual state determining future continuations.
- [Gilbreath bounded tail reserve](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/research/euler-gilbreath-exact-bounded-tail-reserve-automaton.md) isolates a finite controller under a physical cap, avoiding extrapolation to unbounded prime rows.

No resolution of the unbounded displacement graph, no integer infinite history from the finite-residue rate, and no Collatz convergence theorem.
