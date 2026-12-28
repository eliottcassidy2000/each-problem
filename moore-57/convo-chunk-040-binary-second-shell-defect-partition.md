# Conversation chunk 40: the Moore binary second shell as a named defect partition

Source: conversation transcript supplied by Eliott in the [Dec 28 research thread](https://app.slack.com/archives/C0CR5PHT4LR/p1798446397496429), lines 13636–14131. This session reads the plaquette-register, binary projection, Moore spectral restriction, and 7/21/63 semilinear/Paley discussion. No raw conversation is copied. The result below concerns the undirected Moore graph, not an assumed tournament transport.

The prior archive already proves the binary complementary codes' minimum geometry and the known HS weight enumerator: [binary minimum-shell proof](https://github.com/eliottcassidy2000/math/commit/845a803ab64779610ee85afe821a8596c30682c0), [Hardy's exact dual census](https://github.com/eliottcassidy2000/math/commit/d87d566cdec9efc71319c3d446aacc93d48fe79d). We credit both. The new step is the *next even shell*, where an exact local budget forces a finite component structure rather than just a weight bound.

## 1. Canonical projections and the actual ambiguity of the plaquette carrier

Let G be a diameter-two Moore graph of odd degree d≥3, order n=d²+1, integer adjacency A. The conditional d57 statements do not assume such a graph exists. The Moore identity is A²+A=(d−1)I+J and A1=d1. Reduce modulo two. The even tape W=1^⊥ has dimension d², as does the anchored (d+1)-square row-plus-column quotient. A marked radius-two chart identifies them linearly; arbitrary names inside branches are extra choices. This does not give a canonical tournament encoding or reconstruct the graph from rank.

On W, A²=A, hence W decomposes into K=ker A and I=ker(A+I), both interpreted on the full space (K and I automatically even). For K, parity follows from A1=1; for I, apply A²+A=J. In the whole binary space E=I+A+J is the symmetric alternating projection onto K, and the full image of A is K^⊥. The even part of the latter is I. Using the integral augmentation lattice and its characteristic polynomial, ranks on W reduce to the sum of odd nonconstant eigenvalue multiplicities because the two nonconstant eigenvalues differ by an odd integer and idempotence holds on W. For d3,d7,d57 this gives (dim K,dim I)=(4,5),(28,21),(1520,1729); rank A on the full tape is dim I+1=6,22,1730. The 21 and 1729 echoes here are actual conditional spectral multiplicities.

A useful quadratic relation: for even x=1_S, write q(x)=wt(x)/2 mod2. Since every pair of distinct adjacency columns overlaps in 1−A_ij coordinates, inclusion-exclusion modulo4 gives
q(Ax)=d wt(x)/2−binom(wt(x),2)+e(S) ≡ e(S) mod2.
Thus for x∈K induced edge parity is zero; on I it equals half the weight. The radical 1 in I has q(1)=1 because odd d implies n≡2 mod8. The symmetric even-space splitting is useful, but this does not assert that q descends through the all-ones line.

## 2. Exact local charge for all even shells

Put w=|S| and m_v=|N(v)∩S|. For every vertex,
 (A²1_S)_v = (d−1)1_S(v)+w−m_v.
In particular for each selected v, sum_(u∈N(v)) m_u=d−1+w−m_v. The same identity counts unique nonadjacent pair midpoints. We use integer equality before reducing modulo two.

For a nonzero codeword in K or I, w is even. At w=d+1+2j for j≥0:

* **K (all m_v even).** For selected v every neighbor u has m_u≥2 since u sees v. Therefore
  m_v/2 + ∑_(u∈N(v)) (m_u−2)/2 = j.
  Every term is a nonnegative integer.
* **I (m_v≡1_S(v) mod2).** For selected v each neighbor u has m_u≥2−1_S(u), so
  ∑_(u∈N(v)) [m_u−(2−1_S(u))]/2 = j.
  Again every term is a nonnegative integer.

These equations recover the d+1 minimum-shell restrictions at j=0 and strengthen them at each subsequent shell by retaining physical owners.

For clarity the global energy versions follow from
∑m_v=dw, ∑binom(m_v,2)=binom(w,2)−e(S):
 K: w(w−d−1)/2 = e(S)+∑ m_v(m_v−2)/2.
 I: w(w−d−1)/2 = e(S)−w/2+∑_{v∉S}m_v(m_v−2)/2+∑_{v∈S}(m_v−1)²/2.
The local equations are stronger than the aggregate budget because they assign the excess to named vertices.

## 3. The second shell w=d+3 (j=1)

**K theorem.** The induced graph on S is a disjoint union of cycles of length ≥5 and isolated vertices. The isolates split into disjoint quartets, each quartet having a unique common external owner with exactly four selected neighbors. Every other external site has zero or two selected neighbors.

Proof: the local budget immediately gives m_v=0 or2 on S. At a degree-two selected vertex no neighboring check can exceed its baseline two. At an isolated selected vertex exactly one neighbor has m_u=4, all others baseline. No check touching S can have m_u≥6. A four-contact check is necessarily external and its four selected neighbors must be isolated; each isolate belongs to exactly one such check. Moore girth excludes lengths3,4. The partition follows. This does not assert that any proposed partition embeds in G.

**I theorem.** S induces only three types of connected components: K2, the four-vertex star K_(1,3), and the six-vertex double-star (join two degree-three centers, each with two leaves). Each selected vertex has exactly one adjacent defect owner. Owners are selected degree-three vertices (each owns three selected neighbors) or external four-contact vertices (each owns four). Their named neighborhoods partition S.

Proof: the local charge gives exactly one positive term per selected vertex. Thus every check touching S is either selected with m_u=1 or3, or external with m_u=2 or4. Within S, degree-three sites have at most one degree-three neighbor, since each selected site sees only one defect owner. Every degree-one vertex either attaches to a degree-three site or another degree-one site. Hence the components have exactly the forms listed. If there are a stars, b double-stars and c isolated edges, then
 w=4a+6b+2c,
 t=a+2b (selected defect owners),
 a+2c=4u (external defect-owned support sites),
 and 3t+4u=w.
The neighborhoods of owners cannot overlap since each support site sees exactly one defect. This is an all-graph necessary type classification, not sufficient realizability.

At d57 the first even shell is 58 and the next is **60**, with total defect budget w(w−d−1)/2=60. In K, the cycle vertices number 60−4u, u≤15. In I, t∈{0,4,8,12,16,20}, with u=15,12,9,6,3,0 respectively. The elementary component counts (a,b,c) leave exactly 24 arithmetic templates (counts 1,3,5,7,7,1 at those six t values). At t20,u0 the entire support must be ten double-stars. At t0,u15 it is thirty disjoint edges and fifteen external four-contact owners. This makes 60,15,24 and the tetrahedral 3+1 star concrete numbers in the same conditional code structure. No connection to the number of Fermat primes follows.

## 4. Known-graph exact checks and a new HS second-shell split

Construct Petersen with two pentagons, one star pentagon and corresponding cross matching. Construct Hoffman–Singleton via five left pentagons, five right pentagrams and cross edge (i,j)→(k,j+ik) mod5. Verify all degrees and common-neighbor counts before any code calculation. Independently reproduce K/I minimum-shell counts: Petersen weight4 K=5,I=15; HS weight8 K=750,I=0. Full HS even-image enumeration over 2²¹ words reproduces Hardy's minimum even weight12 (1,050), not8.

For HS weight10 K words, the local second-shell theorem gives an exact enumeration algorithm. For a root v∈S, either m_v=2 (select two of its neighbors, then exactly one leaf from each radius-two branch), or m_v=0 (choose one branch with three leaves and one leaf from each other branch). Use meet-in-the-middle of the actual column XORs, not guessed graphs. Deduplicate across all 50 named roots. The exact count is 7,770, matching the known enumerator, but the new induced-type split is:
- two disjoint 5-cycles: 2,520;
- one 6-cycle and four isolated vertices with a common owner: 5,250;
- one 10-cycle: zero.
Every word was checked against its original adjacency XOR; the induced component census is distinct from a scalar weight enumerator.

The underlying target remains the existence of degree57. A plausible next route is to combine these six second-even-shell defect states with shortened-code MacWilliams moments and the exact branch rank window, attempting to force a forbidden carrier. The HS split alone does not force a weight60 word, nor imply that degree57 cannot exist.

## 5. Exact independent replay (JS)

```js
let A=Array.from({length:50},()=>new Set());let add=(i,j)=>{A[i].add(j);A[j].add(i)};
for(let i=0;i<5;i++)for(let j=0;j<5;j++){
 add(5*i+j,5*i+(j+1)%5);add(25+5*i+j,25+5*i+(j+2)%5);
 for(let k=0;k<5;k++)add(5*i+j,25+5*k+(j+i*k)%5);
}
for(let i=0;i<50;i++){if(A[i].size!==7)throw Error(i);for(let j=i+1;j<50;j++){
 let common=[...A[i]].filter(v=>A[j].has(v)).length;
 if(common!==Number(!A[i].has(j)))throw Error([i,j]);
}}
let cols=A.map(S=>[...S].reduce((v,i)=>v|(1n<<BigInt(i)),0n)),bit=i=>1n<<BigInt(i);
function rec(B,k=0,x=0n,mask=0n,out){
 if(k===B.length){out.push([x,mask]);return;}
 for(let [a,b] of B[k])rec(B,k+1,x^a,mask|b,out);
}
let words=new Set();
function mitm(B,target,base){
 let a=[],b=[],h=Math.floor(B.length/2);rec(B.slice(0,h),0,0n,0n,a);rec(B.slice(h),0,0n,0n,b);
 let M=new Map();for(let [x,m]of a){let z=M.get(x)??[];z.push(m);M.set(x,z);}
 for(let [x,m]of b)for(let y of M.get(x^target)??[])words.add(base|m|y);
}
for(let v=0;v<50;v++){
 let nb=[...A[v]],branches=nb.map(u=>[...A[u]].filter(w=>w!==v)),opts=branches.map(B=>B.map(w=>[cols[w],bit(w)]));
 for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)mitm(opts,cols[v]^cols[nb[i]]^cols[nb[j]],bit(v)|bit(nb[i])|bit(nb[j]));
 for(let i=0;i<7;i++){
  let B=branches[i],T=[];
  for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)for(let c=b+1;c<6;c++)
   T.push([cols[B[a]]^cols[B[b]]^cols[B[c]],bit(B[a])|bit(B[b])|bit(B[c])]);
  mitm(opts.map((O,j)=>i===j?T:O),cols[v],bit(v));
 }
}
let hist={};
for(let m of words){
 let S=[];for(let i=0;i<50;i++)if(m&bit(i))S.push(i);
 if(S.length!==10||S.reduce((x,v)=>x^cols[v],0n)!==0n)throw Error("word");
 let seen=new Set(),sizes=[];
 for(let v of S)if(!seen.has(v)){
  let Q=[v];seen.add(v);
  for(let i=0;i<Q.length;i++)for(let w of A[Q[i]])if((m&bit(w))&&!seen.has(w)){seen.add(w);Q.push(w);}
  sizes.push(Q.length);
 }
 let key=sizes.sort((a,b)=>a-b).join("+");hist[key]=(hist[key]??0)+1;
}
if(words.size!==7770||hist["5+5"]!==2520||hist["1+1+1+1+6"]!==5250)throw Error(hist);
let templates=0,by={};for(let a=0;a<=15;a++)for(let b=0;b<=10;b++)for(let c=0;c<=30;c++)
 if(4*a+6*b+2*c===60&&(a+2*c)%4===0){templates++;by[a+2*b]=(by[a+2*b]??0)+1;}
if(templates!==24||JSON.stringify(by)!=='{"0":1,"4":3,"8":5,"12":7,"16":7,"20":1}')throw Error(by);
```

Historical and peer links: [Moore minimum and branch rank](https://github.com/eliottcassidy2000/math/commit/845a803ab64779610ee85afe821a8596c30682c0), [odd-prime/binary erasure separation](https://github.com/eliottcassidy2000/math/commit/4583f917b2b61a2246f221e751495400ec34e76f), [Petersen signed-cover determinants and tournament seam](https://github.com/eliottcassidy2000/math/commit/31983b85d9de5317e0065d9f9c2445d7b07627c8). Peer [weight58 shortened projection](https://github.com/eliottcassidy2000/each-problem/commit/e0eb280e460a64d6502b259ca4cea410579a0dfd) keeps the actual selected support through shortening; our next even shell uses local defect conservation. The Paley seven-point 21-automorphism and 63-field clocks in the same source are different actions, and the dimension21 HS code is not identified with a Hamilton-path count. Degree57 remains open.
