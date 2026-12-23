# One high square color repairs the entire odd-scale square-sum ladder

Rotation 17 / base 1250. [Archive package](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/logarithmic_repairs_covers_20261116), especially SQUARE.md. The archive excludes a minimum-bridge repair using low colors 2s<B at odd scales k>=9. The excluded range is genuinely not an all-color obstruction.

**Theorem.** For every odd k>=3, set d=k², A=64d, B=225d, C=289d, N=B-1 and r=(d-1)/2. On 1,...,N start with all square-sum edges of colors A,B,C. For every integer s with 161d<s<289d and gcd(s,d)=1, permitting edges of sum s gives a Hamilton path using exactly r new edges. In particular a single new **square** color s=(13k+1)² suffices for every k, or (13k-1)² for odd k>=5; a second convenient square is (16k+1)². These are sufficient colors, not a minimum-color theorem. The number r of new edges is globally minimal.

The archived reflection-orbit calculation gives one old path with endpoints A/2 and A and r cycles, indexed by nonzero residues modulo d up to sign. The old path has residue zero. Any path joining these r+1 pieces has to spend at least r new edges.

Start the path at A/2, traverse it to exit x=A. A new edge takes exit x to arrival y=s-x. For any intermediate old cycle one can cut at an edge joining y to x'=c-y for an old color c, traverse all other edges of the cycle from y to x', and then use a new edge to y'=s-c+y. This realizes the following bounded modular rotations as actual path segments.

* If 161d<s<B, use the interval [1,161d]. First arrival y=s-A belongs to it. Put delta=s-A, with 0<delta<161d. Pick c=A if y+delta<=161d, otherwise c=B. This is exactly the rotation y'=1+((y-1+delta) mod 161d). In the A branch y<=B-s<A, hence 1<=A-y<=N; in the B branch 1<=B-y<=N. Each selected edge is available in the old graph.
* If B<s<C, use [161d,B-1], of length 64d. First arrival y=s-A belongs to it. Put delta=s-B; pick c=B if y+delta<B, otherwise c=C. This is rotation by delta modulo 64d. Both old partners are legal: B-y is in [1,64d] and C-y in [64d+1,128d]. (The forbidden equality s=B cannot have gcd(s,d)=1.)

At step j the arrival satisfies y_j=j s mod d, because every old color and the first exit are multiples of d. For j=1,...,r these are exactly the nonzero residues up to sign, without repetitions: gcd(s,d)=1 and no two such j have either equal or opposite residues. Thus every old cycle is visited once. At the last arrival delete either incident old cycle edge and traverse the remainder; no further new edge is needed. All segments join to a genuine Hamilton path, not merely a connected quotient. Every new edge joins distinct pieces and is not a loop. All square choices claimed above lie in the intervals and are coprime to d since 13k±1 and 16k+1 are coprime to k. For (13k-1)², 169-26/k+1/k²>161 when k>=5.

## Replay
For each k in {3,5,7,9,11,15,25,51}, test colors 161d+1,B-1,B+1,C-1,(13k+1)²,(16k+1)² and, for k>=5, (13k-1)². 55 literal adjacency replays, 5,882,120 visited vertices in total; each had all N vertices once and exactly r new edges.
```js
for(const k of [3,5,7,9,11,15,25,51]){
 let d=k*k,A=64*d,B=225*d,C=289*d,N=B-1,r=(d-1)/2;
 for(const s of [161*d+1,B-1,B+1,C-1,(13*k+1)**2,(16*k+1)**2,...(k>=5?[(13*k-1)**2]:[])]){
  let G=Array.from({length:N+1},()=>[]);
  for(let x=1;x<=N;x++)for(const a of [A,B,C]){
   let y=a-x;if(y>=1&&y<=N&&y!==x)G[x].push(y)
  }
  const erase=(x,y)=>{if(!G[x].includes(y)||!G[y].includes(x))throw Error('cut');G[x]=G[x].filter(z=>z!==y);G[y]=G[y].filter(z=>z!==x)};
  let x=A,seen=new Set;
  const [lo,hi,c0,c1]=s<B?[1,161*d,A,B]:[161*d,B-1,B,C];
  for(let j=1;j<=r;j++){
   let y=s-x,rho=y%d,rr=Math.min(rho,d-rho);
   if(!rr||seen.has(rr)||y<lo||y>hi||x===y||G[x].includes(y))throw Error('join');
   seen.add(rr);G[x].push(y);G[y].push(x);
   if(j===r)erase(y,G[y].find(z=>z!==x));
   else{let c=y+s-c0<=hi?c0:c1;x=c-y;erase(y,x)}
  }
  let cur=A/2,prev=0,vis=new Uint8Array(N+1),num=0;
  while(cur){if(vis[cur]||G[cur].length>2)throw Error('path');vis[cur]=1;num++;let nxt=G[cur].find(z=>z!==prev)||0;prev=cur;cur=nxt}
  if(num!==N)throw Error('coverage')
 }
}
```

## Three source bridges
* Primitive coalescing cylinders 27 and 63 (COALESCENCE.md): an equality of outputs is a physical common vertex only when both exact trajectories are compatible; here the residue sequence plus the bounded lift gives precisely such compatibility.
* The 24-clock Riesel wheel's two translated phase patterns (CLOCKS.md): one CRT unit selects all quotient classes, but coverage of classes alone cannot select lifts. The new two-color rotation supplies the lift, with a bounded interval as an independent constraint.
* Ramanujan tau's missing partner -tau(4)=1472 at square sum 1024 (SQUARE.md): the low-color failure was a literal seam obstruction, not numerical noise; here the difference B-A=161d or C-B=64d is the alternate actual-color tariff. No modular-form conjecture is implied.
* Euclid's [Klein S299 finite shadow reduction](https://github.com/eliottcassidy2000/each-problem/commit/3abf94ee004c5f112c770e78deef867cbc29d8ad) likewise separates a bounded center from an actual rational witness. Here the invariant interval is explicitly closed under the chosen modular rotation, and every point admits its legal lifting edge. This is a completed restricted construction rather than a general square-sum or graceful-tree proof.

Open: sharp least square for arbitrary odd k, the intermediate colors between the archived low-color fence and this interval, and transfer to less regular component structures.
