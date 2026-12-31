# Universal endpoint-star coupling and a valid spectral dichromatic bound (oracle S683c/d)

[Actual session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55562-L55569). Actual [Hessian script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/H_delta_field_structure_s683d.py) and [spectral script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/char_ratio_vs_dichromatic_s683c.py). These had sampled the endpoint-star lower bound and asserted a universal ratio bound. The first is true with exact defect formula; the second inference is false.

## Exact adjacent-flip Hessian

For a directed tournament T write H(T) for its directed Hamilton path count, and T^e for reversal of unordered pair e. For distinct e,f define M_{ef}=H(T^{ef})−H(T^e)−H(T^f)+H(T). Take e={a,b}, f={b,c}. In the four-board signed expansion, Hamilton paths not using both marked edges cancel. The remaining paths use a contiguous chain a,b,c or c,b,a. Each chain occurs only in the board with its appropriate marked directions; these two boards have the same mixed sign. Therefore M has positive sign if the original edges form a directed chain through b, negative if they both enter or both leave b. Its absolute value is the number of insertions of either chain into exterior permutations of T−{a,b,c}.

Let P=x_1,…,x_m be an exterior Hamilton path; m=n−3 includes m=0 with the empty path counted once. Define A_i=1[x_i→a], C_i=1[x_i→c], extend by A_0=C_0=1 and A_{m+1}=C_{m+1}=0. At gap i the count of admissible two chain orientations is
`F_i=A_i(1−C_{i+1})+C_i(1−A_{i+1})`.
Define backward defect B_i=(1−A_i)C_{i+1}+(1−C_i)A_{i+1}. Then F_i−B_i=A_i+C_i−A_{i+1}−C_{i+1}; telescoping gives two plus the nonnegative defect sum.

**Crucial correction:** an exterior order obtained by deleting a contiguous chain need NOT itself be Hamiltonian: the former insertion gap can be backward. Let E_break be the sum of F_i over all exterior permutations with exactly one backward adjacency, at their forced gap i. Such orders contribute valid insertions precisely at that gap; orders with more backward adjacencies never contribute. Start/end insertions always have Hamiltonian exteriors. The exact identity is therefore
`|M_{ef}| = 2 H(T−{a,b,c}) + Σ_{P exterior HP} Σ_i B_i + E_break`.
No cancellation among these defect counts. This both proves the universal lower bound (at least 2 by Hamilton path existence) and characterizes equality with 2H of the exterior: both the marked backward-defect sum on actual exterior Hamilton paths and the broken-gap insertions must vanish. The broken-gap term cannot be dropped; e.g. n=5 mask64 (ascending pair bits, lex order, zero means descending), chain (1,0,2), exterior [4,3] gives 3 and non-Hamilton [3,4] adds 1, with M=-4. The exact replay found positive E_break in 1,165,440 of 1,997,592 adjacent-pair controls.

Hence every arc flip changes at least 2(n−2)=2n−4 OTHER deltas. This floor is attained at every n≥3: in a transitive tournament reverse a consecutive-rank arc e. That flip merely swaps adjacent labels. For any disjoint f this relabeling fixes f and maps both corresponding pairs of tournaments isomorphically. Thus M_{ef}=0 on every disjoint f, and all incident f are nonzero by the theorem. The archive's endpoint-star floor is exact, not just observed.

The adjacent sign is also an incidence gauge. Let B_{b,e}=±1 indicate whether e leaves or enters its endpoint b, using the original orientations. Then sign(M_{ef})=−B_{b,e}B_{b,f}. In particular a star triangle of three incident edges has mixed-sign product −1, independently of the tournament. There is no global sign reorientation making all incident mixed couplings positive when n≥4. This is a signed line-graph constraint, not an identification of all couplings with odd cycle co-occurrence.

## Exact checks

The following direct implementation computes H for all masks by enumerating compatible path constraints then compares the exact adjacent formula, including the broken-gap term, over all boards n=3..6. All 1,997,592 adjacent comparisons and 45 disjoint sharp-star controls pass.
```js
function perms(a){if(!a.length)return [[]];return a.flatMap((v,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[v,...p]))}
for(let n=3;n<=6;n++){
 let arcs=[],ix=Array.from({length:n},()=>Array(n));
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){ix[a][b]=ix[b][a]=arcs.length;arcs.push([a,b])}
 let N=1<<arcs.length,H=new Int32Array(N);
 for(let p of perms([...Array(n).keys()])){
  let s=0,f=0;
  for(let j=0;j<n-1;j++){let a=p[j],b=p[j+1],e=1<<ix[a][b];f|=e;if(a<b)s|=e}
  let free=(N-1)^f;for(let m=free;;m=(m-1)&free){H[s|m]++;if(!m)break}
 }
 for(let b=0;b<n;b++)for(let a=0;a<n;a++)if(a!==b)for(let c=a+1;c<n;c++)if(c!==b){
  let E=1<<ix[a][b],F=1<<ix[b][c],outs=[...Array(n).keys()].filter(v=>v!==a&&v!==b&&v!==c),P=perms(outs);
  for(let mask=0;mask<N;mask++){
   let D=(u,v)=>(mask>>ix[u][v]&1)===(u<v?1:0),exact=0,broken=0;
   for(let p of P){
    let errs=[];for(let j=0;j+1<p.length;j++)if(!D(p[j],p[j+1]))errs.push(j);
    if(!errs.length){exact+=2;for(let j=0;j+1<p.length;j++)exact+=Number(D(a,p[j])&&D(p[j+1],c))+Number(D(c,p[j])&&D(p[j+1],a))}
    if(errs.length===1){let j=errs[0];broken+=Number(D(p[j],a)&&D(c,p[j+1]))+Number(D(p[j],c)&&D(a,p[j+1]))}
   }
   let M=H[mask^E^F]-H[mask^E]-H[mask^F]+H[mask],sign=D(a,b)===D(b,c)?1:-1;
   if(M!==sign*(exact+broken)||exact===0)throw Error([n,mask,a,b,c]);
  }
 }
 for(let i=0;i<n-1;i++){
  let E=1<<ix[i][i+1],mask=N-1;
  for(let f=0;f<arcs.length;f++){
   let [a,b]=arcs[f];if([a,b].includes(i)||[a,b].includes(i+1))continue;
   let F=1<<f;if(H[mask^E^F]-H[mask^E]-H[mask^F]+H[mask])throw Error("sharp");
  }
 }
}
```

## A valid spectral lower bound for dichromatic number

For any nontrivial tournament skew adjacency S=A−Aᵀ, iS has real spectrum symmetric about zero. Its ordinary Hoffman **ratio** is always 2, but this is **not a valid dichromatic lower bound**: a transitive tournament has dichromatic number one. A proper dichromatic class is acyclic, not independent in the underlying graph; the Hoffman hypotheses do not give that claim.

A legitimate bound uses principal submatrices. If k vertices form a transitive tournament, order them topologically and let S_k have +1 above diagonal and −1 below. Its eigenvectors have entries proportional to successive powers of z, with z^k=−1. Indeed differencing consecutive rows gives the recurrence, first/last boundary condition gives z^k=−1, and the eigenvalue is (1+z)/(1−z)=i cot(arg(z)/2). Therefore largest eigenvalue of iS_k is cot(π/(2k)). Hermitian interlacing yields
`λ_max(iS_T) ≥ cot(π/(2α_trans(T)))`.
Since cot is increasing in k here, α_trans≤floor(π/(2 arctan(1/λ_max))) (interpret λ=0 by limit). Every acyclic tournament class is transitive, so
`χ_d(T) ≥ ceil(n / floor(π/(2 arctan(1/λ_max))))`.
Unlike the archive ratio, this bound varies with the actual spectral scale and is valid for transitive boards as well (the latter attains class size n). For prime p≡3 mod4 the Paley skew adjacency satisfies S Sᵀ=pI−J by the quadratic-character sum (for distinct a,b, summing χ((x−a)(x−b)) over x gives −1 via the ratio (x−a)/(x−b), which bijects the field excluding b to the field excluding 1). Hence λ_max=√p and the bound grows asymptotically at least 2√p/π. This is a valid spectral lower bound; it does not assert the exact Paley dichromatic number or that the full spectrum determines it.

Three archive lenses: [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [signed skew-residue chart](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa), [two-root registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa). The [arc-flip transporter orbit criterion](https://github.com/eliottcassidy2000/proven-conjectures/commit/c034c5a81a4fd4aac8016d290d0c49a812dd67d1) likewise depends on the actual path contact, not a scalar spectral read. Here the missing broken exterior gap is the residual that contraction alone loses. No general Chan–Pak or Hamilton extremality proof follows.
