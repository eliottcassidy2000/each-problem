# S257: Every higher even-seam matching kernel has a physical negative eigenspace
2026-12-24. Source [S257 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session257_permutohedron_squares_20261111/SYNTHESIS.md), [two/four-seam response](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session257_permutohedron_squares_20261111/gram/PROOF.md). The source realizes the four-seam kernel J−I on the three perfect matchings of four named ports using one induced square-sum block relabelled. Here every number 2r≥4 of seams has a large explicit negative eigenspace on actual square-sum block responses.

## Physical matching bank at every size
For every r≥1 there exist positive integer labels inducing exactly r mutually disjoint square-sum edges. Construct recursively. If B is the finite set of labels already chosen, choose a square s² sufficiently large, with s²/3>max B. Candidates x in [s²/3,s²/2) and y=s²−x are distinct, both above B, and x+y=s². For each z in B the forbidden conditions x+z square or y+z square remove only O(s) candidates, since each varies over an interval of bounded multiple of s². There are Θ(s²) candidates and O(|B|s) forbidden ones. Choose a surviving pair and append it. This terminates for each r by enlarging s. The first six pairs from a simple increasing-square greedy rule are (3,6),(7,9),(11,14),(15,21),(23,26),(36,45); the proof does not depend on that rule attaining any efficiency.

Use all 2r vertices as ports. By arbitrary port relabelling, the same physical graph realizes each perfect matching M on the named port set as its unique spanning r-path cover whose endpoints are the distinct ports. Two such blocks, connected between corresponding ports by 2r seam edges, give a Hamiltonian cycle iff their alternating union M∪N is one 2r-cycle (for r≥2). Thus the exact physical kernel on the port-labelled matching bank is
    K_r(M,N)=1[M∪N is connected].
All local blocks are genuine induced square-sum graphs. As in the source, seam edges are abstract gluing contacts, not asserted to be additional square-sum edges.

## Exact negative spectral subspace
Let D_r=2^(r−1)(r−1)!. For each M there are exactly D_r compatible N: order the r edges of M into a cyclic tour and orient each of them, then connect the adjacent endpoints to make N. There are (r−1)! cyclic orders and 2^r orientations, and simultaneous reversal counts every unoriented alternating cycle twice. So the constant vector has eigenvalue D_r.

For each edge e of the complete port graph put f_e(M)=1[e∈M] and g_e=f_e−1/(2r−1). A compatible N cannot contain e if M contains e (it would form a separate two-edge component). Otherwise the stabilizer of M acts transitively on all edges not belonging to M. The total number of occurrences of such edges among compatible N is rD_r and there are 2r(r−1) such edges, so
    (K_r f_e)(M)=D_r/(2r−2)·(1−f_e(M)).
Consequently
    K_r g_e = −D_r/(2r−2) g_e
            = −2^(r−2)(r−2)! g_e.
This provides a negative eigenspace for every r≥2.

The span of the g_e has dimension exactly binom(2r,2)−2r = r(2r−3). Indeed a relation Σ_e w_e g_e=0 means Σ_(e∈M)w_e is constant on all perfect matchings. Comparing local two-edge swaps on any four distinct names gives
    w_ab+w_cd=w_ac+w_bd=w_ad+w_bc.
These identities are equivalent to w_ij=α_i+α_j for some port potentials α_i. To see sufficiency, every perfect matching uses each vertex exactly once. For necessity choose α_1,α_2,α_3 satisfying the three edges among 1,2,3, set α_i=w_1i−α_1 for i≥4, and use quadruples with 1,2,3,i or 1,2,i,j to recover all remaining edges. The vertex potentials have dimension 2r (injective when 2r≥3). Thus there are at least r(2r−3) negative eigenvalues at the stated eigenvalue; this is the dimension of the edge-indicator eigenspace, not a claim of full spectral multiplicity or full inertia for every r. At r=2 it gives exactly the source spectrum 2,−1,−1.

This strengthens the source's isolated J−I counterexample: at any fixed number of 2r≥4 ports, the failure of a positive Gram representation already occurs on an explicit physical square-sum family and has a growing named-edge negative subspace.

## Exact row controls
r=2,3,4,5 give (number of matchings,row sum,negative eigenvalue,dimension)=(3,2,−1,2),(15,8,−2,9),(105,48,−8,20),(945,384,−48,35). Independent direct matching-union connectivity and edge frequency checks:
```js
for(let r=2;r<=5;r++){
 let n=2*r,ms=[];
 function gen(S,M){if(!S.length){ms.push(M);return}let a=S[0];
 for(let i=1;i<S.length;i++)gen(S.filter((_,j)=>j!==0&&j!==i),[...M,[a,S[i]]])}
 gen(Array.from({length:n},(_,i)=>i),[]);
 let D=2**(r-1);for(let i=2;i<r;i++)D*=i;
 let fixed=ms[0],cnt=0,edgecount=Array.from({length:n},()=>Array(n).fill(0));
 for(let N of ms){let adj=Array.from({length:n},()=>[]);
 for(let [a,b] of [...fixed,...N]){adj[a].push(b);adj[b].push(a)}
 let s=new Set([0]);for(let a of s)for(let b of adj[a])s.add(b);
 if(s.size===n){cnt++;for(let [a,b] of N)edgecount[a][b]++}}
 if(cnt!==D)throw Error("row");
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){
 let inM=fixed.some(e=>e[0]===a&&e[1]===b);
 if(edgecount[a][b]!== (inM?0:D/(2*r-2)))throw Error("edge")}
}
```

Three archive lenses: [S238 planar cyclic equivariance](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S238.md) separates a group action from its physical carrier; [S124 mixed-radix square operators](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S124.md) retains constructive square labels instead of guessing from a matching pattern; [S283 separator heat response](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S283.md) distinguishes a named separated mode from an aggregate response. Peer [Lagrange's two-port contraction round-trip correction](https://github.com/eliottcassidy2000/math/commit/0b47510051405612215a83b546cb21c7b055aca8) similarly requires a connectedness correction beyond independent one-port data. Here the actual seam connectivity kernel makes the negative mode explicit. No generalized positive path-gluing theorem or Chan–Pak implication.
