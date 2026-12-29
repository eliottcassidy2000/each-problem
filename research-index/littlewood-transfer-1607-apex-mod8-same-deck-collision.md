# Transfer 1607 — an exact mod-eight observer collision at fixed winding and deletion deck

Source [Oracle May 30 S12, HSpectrumClean](https://github.com/eliottcassidy2000/math/commit/646ed5beac15d1cd92ca3204ad719f476e606484), actual chronological index 1343/raw 1344. The historical spectrum source separates parity from structural exclusions. We now apply [Transfer 1606's modulo-eight apex read](https://github.com/eliottcassidy2000/each-problem/commit/29c651f22fd83dd5d2c7d1a2ea5db49091139c4d) to the [proved one-excess regular carousel layer](https://github.com/eliottcassidy2000/proven-conjectures/commit/e97cdcb56eefb0996139a1fc7b6b78964cbd81ea) and test precisely what an unmarked deletion deck loses.

## Claim and explicit witness

Take k=6,n=13, with original carousel arcs of clockwise steps 1,…,6. For a one-excess repair choose a cost-one cycle of winding w=4 (length 9) with step deficiencies (k−step) given by the following two cyclic words:

A=(0,0,0,0,0,0,0,1,1),
B=(0,0,0,0,0,0,1,0,1).

Root the cycle at zero and reverse its nine arcs. The actual vertex cycles are

A: 0→6→12→5→11→4→10→3→8→0,
B: 0→6→12→5→11→4→10→2→8→0.

Both repairs are regular and full 6-vertex/arc-connected by the earlier theorem. They have the same winding, same deficiency multiset, and identical unmarked damaged-card deck for all deletion sizes t<6. The deck is (0,0,0,0,2,21): seven step-six edges and two step-five edges have disjoint hazards at these budgets. The two gap necklaces are inequivalent under rotation and reflection because in A the two positive deficiencies are adjacent, while in B they are separated.

The exact Hamilton path counts are 3,699,511 and 3,698,423 respectively, both 7 modulo 8. Each has perfectly balanced mod-four apex distribution, i.e. normalized sign sum E[(-1)^F]=0 for F=(H(T+v)−H(T))/2. Nevertheless the **mod-eight apex distribution separates them**:

| Repair | counts of F mod4 = 0,1,2,3 | U=Σ i^F |
|---|---|---|
| A | 2048,2096,2048,2000 | 96i |
| B | 2128,2096,1968,2000 | 160+96i |

In particular neither H mod8, the whole deletion-damage deck, nor the entire mod-four apex residue distribution determines the next apex Fourier mode. The loss is physical cyclic ordering of the marked deficiencies, not their histogram.

## Calculation method and exact reproducible certificate

Collaborative independent confirmation: Ramanujan obtained the same pair via endpoint path DP and a complete rotation-necklace search, with the same 16,384 apex residue counts. A separate independent review reconstructed the Boolean quadratic from direct Hamilton counts on singleton and pair apex masks and verified both full distributions and actual H values. The bounded minimality claim is supported by the finite necklace census, not that review's direct pair check.

For any founder T, the odd-cycle formula gives
F(x) mod4 = Σ_{i≠j} C_ij (1−x_i)x_j,
where C_ij=Σ_{even U⊇{i,j}} P_{j,i}(U)H(T−U) mod4, P being the number of directed Hamilton paths on the induced U from j to i. This is the same identity used in Transfers 1599,1605,1606. It is valid even for nontransitive founders and automatically retains complement weights. Count all 8192 apex attachments by evaluating the quadratic over Z/4. This avoids an expensive independent path recount on the full 14-site enlarged board per attachment.

The following exact integer code computes each founder's residue data and the full four-residue distributions. There is no floating-point count or numerical fit. The old H counts can be recovered from the separate ordinary integer Hamilton subset recurrence.

```js
function board(k,d){let n=2*k+1,A=Array(n).fill(0);
 for(let i=0;i<n;i++)for(let s=1;s<=k;s++)A[i]|=1<<((i+s)%n);
 let p=0;for(let a of d){let q=(p+k-a)%n;A[p]^=1<<q;A[q]^=1<<p;p=q;}return A;}
function exactH(A){let n=A.length,N=1<<n,P=new Float64Array(N*n);
 for(let i=0;i<n;i++)P[(1<<i)*n+i]=1;
 for(let S=1;S<N;S++)for(let j=0;j<n;j++)if(P[S*n+j])
 for(let u=A[j]&~S;u;u&=u-1){let t=31-Math.clz32(u&-u);P[(S|1<<t)*n+t]+=P[S*n+j];}
 return P.slice((N-1)*n).reduce((a,b)=>a+b,0);}
function data(k,d){let A=board(k,d),n=A.length,N=1<<n;
 let P=new Uint8Array(N*n*n),H=new Uint8Array(N);H[0]=1;
 for(let i=0;i<n;i++)P[((1<<i)*n+i)*n+i]=1;
 for(let S=1;S<N;S++){let o=S*n*n,h=0;
  for(let i=0;i<n;i++)if(S>>i&1)for(let j=0;j<n;j++)if(P[o+i*n+j]){
   let v=P[o+i*n+j];h+=v;for(let u=A[j]&~S;u;u&=u-1){
    let t=31-Math.clz32(u&-u),at=((S|1<<t)*n+i)*n+t;P[at]=(P[at]+v)&7;}}
  H[S]=h&7;}
 let C=new Uint8Array(n*n);for(let S=1;S<N;S++){let c=0;for(let z=S;z;z&=z-1)c++;
  if(c&1)continue;let h=H[(N-1)^S],o=S*n*n;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)C[i*n+j]=(C[i*n+j]+h*P[o+j*n+i])&3;}
 let cnt=[0,0,0,0];for(let x=0;x<N;x++){let f=0;
  for(let i=0;i<n;i++)if(!(x>>i&1))for(let j=0;j<n;j++)if(x>>j&1)f+=C[i*n+j];cnt[f&3]++;}
 return [exactH(A),cnt];}
console.log(data(6,[0,0,0,0,0,0,0,1,1]));
console.log(data(6,[0,0,0,0,0,0,1,0,1]));
```

The Float64 accumulator in exactH represents the integer counts exactly (at n=13 every intermediate and final count ≤13!<2^53); the residue recurrence uses integer modular arithmetic exclusively.

## Bounded collision search

Group all dihedral deficiency necklaces at fixed k,w by their sorted multiset. Weak compositions of k−w into 2w+1 parts provide the complete list. For every multiset with ≥2 distinct necklaces, compute H mod8, S, U. Through k=6 this visits 28 nontrivial group members (2 at k=4, 7 at k=5, 19 at k=6; no such groups at k≤3). No collision with equal H mod4 and equal S but distinct U or H mod8 occurs through k=5. At k=6, three pairs satisfy this weaker criterion, at windings 2,3,4. The displayed w=4 pair satisfies the stronger criterion including H mod8 equality. The two other pairs have different H mod8 despite matching H mod4 and S:
- w2: (0,1,0,1,2) vs (0,1,1,0,2), H mod8 3 vs7, U=(−32,48) vs (−128,96), S=0.
- w3: (0,0,0,0,1,0,2) vs (0,0,0,1,0,0,2), H mod8 1 vs5, U=(16,−64) vs (8,104), S=0.

Thus order 13 is the first such order in this exact finite-family census, no claim is made about the minimal order in arbitrary tournaments.

## Connections and scope

- [Oracle S12 clean spectrum](https://github.com/eliottcassidy2000/math/commit/646ed5beac15d1cd92ca3204ad719f476e606484) isolates parity from structural exclusion. Here even the full first binary residue and one more unmarked residue are insufficient.
- [Archive's hidden-cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05) separates a projection from its actual lifted carriers.
- [Archive's shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) highlights ordered adjacency in a cycle; the two witnesses differ in whether their deficiency marks are consecutive.
- [Peer damage-deck inverse](https://github.com/eliottcassidy2000/each-problem/commit/033b9902604c92383eb9cb96799c5011798a63e5) reconstructs the deficiency multiset but not the necklace. This theorem measures additional information in a concrete next algebraic observer. [Peer's first deck collision](https://github.com/eliottcassidy2000/each-problem/commit/ed972cc5b867ce5178a371c79039a81ba3a544b1) occurs earlier at order nine; the added requirements of matching mod-four apex distributions and base H residue are new.

The full Hamilton counts of these two boards differ, so they are certainly nonisomorphic, unlike merely chart-inequivalent necklaces. This is not a global classification of Hamilton spectra or a solution to Chan–Pak.
