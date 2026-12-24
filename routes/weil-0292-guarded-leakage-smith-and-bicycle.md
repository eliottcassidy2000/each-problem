# S91 transfer 292: integral boundary Smith and mod-two bicycle correction

Source [S91 guarded flip leakage](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session91_packing_golden_carriers_20261029/operators/GUARDED_FLIP_LEAKAGE.md) proves real rank of D=LLᵀ on independent sets. The source distinguishes L, the feasible-to-forbidden boundary, from its Gram D. We give the complete integral cokernel of L and the extra mod-two loss of D.

Let H have c connected components and b bipartite components (isolates included), I independent-set states. As in S91 each nonzero column of L is either e_S+e_T for an exchange edge, or e_S for a pin (forbidden support with unique feasible predecessor). Multiple pin columns are allowed. Ignore zero columns.

**Integral boundary law:**
 coker_Z L ≅ Z^(2^b) ⊕ (Z/2)^(2^c−2^b).
Thus the Smith form has I−2^c unit factors, 2^c−2^b factors equal to 2, and 2^b zero rows; all other free source columns are irrelevant to the quotient. Over any odd field the rank equals I−2^b, whereas over F2 it equals I−2^c.

Proof: in each connected exchange component, impose relations e_S=−e_T along its edges. A spanning tree expresses every generator as ± one chosen root, integrally. If any pin exists the root vanishes; if no pin and the component is bipartite, the root is free; if no pin but an odd cycle exists, the exact remaining relation is twice the root, giving Z/2. No other possible invariant factors. In each connected constraint component of H, independent sets of size≥2 belong to pinned exchange components: move a closest occupied pair one step nearer until distance two, as proved in S91. The unpinned components are empty and singleton states (one of each). For disconnected H the exchange components are Cartesian products of such components, and a pin occurs iff a factor has a pin. Thus exactly 2^c exchange components are unpinned; exactly 2^b among them are bipartite, since a Cartesian product is bipartite iff every factor is. The displayed cokernel follows. This needs no Gram positivity or real eigenvalue argument.

**Characteristic-two Gram law:** form an ordinary multigraph G* on the I feasible states together with a ground vertex, with an edge for every exchange column and an edge to ground for each pin. Over F2 the boundary L is its vertex-edge incidence matrix with ground row deleted. Deleting that row preserves the row space, since the sum of rows in a connected component of a graph incidence matrix is zero. Let Z be the binary cycle space of G*, and C=Z^⊥ its cut space. Their intersection is the bicycle space B. Then
 nullity_F2 D = 2^c + dim B.
Indeed map ker(LLᵀ) onto im Lᵀ∩ker L by Lᵀ. Its kernel is ker Lᵀ (dimension 2^c), and its image is the bicycle space. The first loss is the original signless Smith factors; the second is a genuinely new Gram defect. D may lose rank at odd primes too, but no such additional rank loss is present in L. In particular do not infer a mod-two Gram nullity just from the real leakage theorem.

## Small exact witness and exhaustive replay

Already H=P4 gives I=8, c=b=1, L rank6 over F2 while D rank5. Thus even a bipartite tree with torsion-free boundary cokernel has extra Gram nullity. A disconnected witness is two disjoint edges, with I=9, L rank5, D rank4. These are minimal in vertex order; through n≤3 all binary bicycle dimensions vanish. Census over all labelled simple constraints through n=5 (bicycle dimension: number of boards):
[{"n":0,"hist":{"0":1},"checks":1},{"n":1,"hist":{"0":1},"checks":1},{"n":2,"hist":{"0":2},"checks":2},{"n":3,"hist":{"0":8},"checks":8},{"n":4,"hist":{"0":39,"1":15,"2":7,"3":3},"checks":64},{"n":5,"hist":{"0":499,"2":315,"4":175,"6":35},"checks":1024}]
The path example was found with named constraint edges [[0,1],[0,3],[1,2]] and independent-set masks [0,1,2,4,5,8,10,12]. The census counts 1,100 labelled constraints across n=0..5, including the empty graph. It independently confirms I−rank_F2 L=2^c in every case.

Replay (JavaScript):
```js
function rank(rows){let B=new Map();for(let row of rows){let x=row;while(x){let j=x.toString(2).length-1;if(B.has(j))x^=B.get(j);else{B.set(j,x);break}}}return B.size}
for(let n=0;n<=5;n++){
 let edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push((1<<i)|(1<<j));
 let hist={};
 for(let H=0;H<1<<edges.length;H++){
  let E=edges.filter((e,i)=>H>>i&1),S=Array.from({length:1<<n},(_,i)=>i).filter(s=>E.every(e=>(s&e)!==e)),idx=new Map(S.map((s,i)=>[s,i])),L=[];
  for(let Y=0;Y<1<<n;Y++)if(!idx.has(Y)){
   let col=0n;for(let i=0;i<n;i++)if(Y>>i&1){let j=idx.get(Y^(1<<i));if(j!==undefined)col|=1n<<BigInt(j)}
   if(col)L.push(col)
  }
  let D=S.map((_,i)=>L.reduce((z,c)=>c>>BigInt(i)&1n?z^c:z,0n)),b=rank(L)-rank(D);
  hist[b]=(hist[b]||0)+1
 }
 console.log(n,hist)
}
```

Three archive lenses: [guarded Gram rank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session91_packing_golden_carriers_20261029/operators/GUARDED_FLIP_LEAKAGE.md), [binary cut/cycle chart](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [dyadic Smith inspection](https://github.com/eliottcassidy2000/math/commit/f0f26dbbf6e16399003b2cf333a91079144892a3). The [peer's odd-cycle pack Smith ladder](https://github.com/eliottcassidy2000/each-problem/commit/1c461b53af0ae15e9a9d84ee06cca8391a0046c8) distinguishes actual integral image from a scalar observer, while this boundary image has only units and twos but the Gram may gain other primes. No PXP spectrum classification, quantum simulation, or arithmetic conjecture proof is claimed.
