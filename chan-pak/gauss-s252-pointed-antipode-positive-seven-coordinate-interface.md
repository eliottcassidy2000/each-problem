# S252: Matrix-valued pointed antipode and positive-coordinate recovery
2026-12-24. Exact identities for every actual tournament, extending [S252](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session252_fivefold_bridges_20261111/algebra/PROOF.md)'s scalar odd antipode and seven-coordinate interface. Not a proof of arbitrary Hamilton-value coverage.

Let C have adjacency matrix A and named squarefree variables x_v, X=diag(x), over Q[x]/(x_v²). Let P(x) be the matrix of all nonempty directed path generating polynomials indexed by start and end, including singleton paths on the diagonal:
    P(x)=X(I−AX)^−1.
The inverse is a finite nilpotent sum; any repeated vertex vanishes. Define s=P1 (start-rooted vector), t=P^T1 (end-rooted vector), and h=1+1^T P1 (the induced-subtournament Hamilton generating function). The inherited odd-cycle formula gives h(x)h(−x)=1.

## Full pointed antipode
The following identities hold coefficientwise in the squarefree algebra:
    t(x)=−h(x)s(−x),
    s(x)=−h(x)t(−x),
    h(x)[P(x)^T+P(−x)] = t(x)s(x)^T.                (1)

Proof. The tournament identity A+A^T=J−I gives
    I−(A^T+I)X=I+AX−1x^T.
The additional diagonal loops do not affect X times its inverse in the squarefree algebra, because every self-loop repeats its starting named variable. Thus P(x)^T=X(I+AX−1x^T)^−1. Rank-one inversion with B=I+AX gives
    P(x)^T= X B^−1 + (X B^−1 1)(x^T B^−1)/(1−x^T B^−1 1)
           = −P(−x)+ s(−x)t(−x)^T/h(−x).
Indeed −P(−x)=XB^−1 and the denominator is h(−x). Multiplying the last equality by 1 yields t(x)=−s(−x)+s(−x)(h(−x)−1)/h(−x)=−h(x)s(−x). Transposing the role of the tournament gives the other vector identity. Substitute both into the rank-one term and use h(x)h(−x)=1 to obtain (1). This is formal polynomial arithmetic; there is no convergence argument or division by zero.

## Consequences for the actual cut compiler
For each named p,q write
    K_pq(±)=Σ_{directed simple paths p→q P} (±1)^|P| H(C−V(P)).
Let D_pq count ordered two path covers of all vertices, first path ends at p and second path starts at q. Extract the full vertex monomial in the last equation of (1):
    K_pq(−)+K_qp(+)=D_pq.
Likewise the first two equations give
    Σ_q K_pq(−)=−H_paths_ending_at_p(C),
    Σ_p K_pq(−)=−H_paths_starting_at_q(C).
Note the reversal of the named endpoint: the signed start-path sum reads the *opposite* intact endpoint, not the start count.

For the cut O (apex beats O), I=complement, retain positive-channel u=O(1),v=I(1),e=d+K(1) and q=J(1)+J(−1) in the source notation. The negative ones are simply
    u'=O(−1)=−E_O,   v'=I(−1)=−S_I,
where E_O counts intact Hamilton paths ending in O and S_I counts intact Hamilton paths starting in I. Put D=Σ_(p in O,q in I) D_pq, the nonnegative two-path cover count with the specified contact ends. Since J(−1)+J_reverse(1)=D and J(1)−J_reverse(1)=u+v−K(1), obtain
    q=u+v−e+d+D.

Thus the source's minimal seven-coordinate *linear* observer is equivalent via an integral invertible change of coordinates to
    (d,e,u,E_O,v,S_I,D),
all nonnegative integer quantities on actual colored cores. No new compression below seven is claimed. Substituting in its two-flank formula gives the exact positive-channel expression with constant subtraction
    F(A,B)=d(g(A)+g(B)) + e(AB−1)
          +u(B+1)+v(A+1)+E_O(B mod2)+S_I(A mod2)+D.
This version has no alternating signed endpoint computation. In particular any proposed seven-tuple must have nonpositive original u',v', with |u'|,|v'|≤d; it must satisfy q−u−v+e−d≥0. The endpoint and two-cover constraints are physical, not a sufficiency criterion for arbitrary seven-tuples. The earlier source's linear dimension remains unchanged.

## Replay
All labelled tournaments on 1,...,5 vertices (1099), and all 26,705 ordered named endpoint pairs across them, check the full extracted matrix relation exactly. The following code computes each path polynomial by its support and literal endpoints:
```js
for(let n=1;n<=5;n++)for(let m=0;m<2**(n*(n-1)/2);m++){
 let a=Array(n).fill(0),bit=0,all=(1<<n)-1;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,bit++)if(m>>bit&1)a[i]|=1<<j;else a[j]|=1<<i;
 let P=Array.from({length:1<<n},()=>Array.from({length:n},()=>Array(n).fill(0)));
 function go(mask,s,t){P[mask][s][t]++;let x=a[t]&~mask;for(let i=0;i<n;i++)if(x>>i&1)go(mask|1<<i,s,i)}
 for(let i=0;i<n;i++)go(1<<i,i,i);
 let h=P.map((M,k)=>k===0?1:M.flat().reduce((s,x)=>s+x,0)),
 st=P.map(M=>M.map(r=>r.reduce((s,x)=>s+x,0))),end=P.map(M=>M.map((_,i)=>M.reduce((s,r)=>s+r[i],0)));
 for(let p=0;p<n;p++)for(let q=0;q<n;q++){
  let x=0,y=0;for(let S=all;;S=(S-1)&all){
   let sign=(-1)**S.toString(2).replaceAll("0","").length;
   x+=h[all^S]*(sign*P[S][p][q]+P[S][q][p]);y+=end[S][p]*st[all^S][q];if(!S)break
  }if(x!==y)throw Error("pointed antipode");
 }
}
```

Three archive lenses: [S132 literal FRACTRAN readouts versus recurrence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S132.md), [S53 Cooper coefficient clocks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S53.md), [S153 rooted ordinal ear composition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session153_gadgets_20261103/cuts/README.md). The transfer from the signed antipode is not a numeral coincidence: integrating the inverted path matrix isolates exactly one ordered two-path product. Peer [Lagrange's actual contact-rank-two factorization](https://github.com/eliottcassidy2000/math/commit/334e2d31a7efeb4da1de82d94e513c6d39976d51) likewise needs an intact endpoint channel and a two-piece endpoint channel. Here these are precisely the positive coordinates replacing the signed ones. Neither identity solves a target-uniform selector.
