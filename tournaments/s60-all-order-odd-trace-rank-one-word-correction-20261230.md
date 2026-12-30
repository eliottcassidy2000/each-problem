# S60 transfer: non-spectral odd-trace formulas at all orders, with exact seventh-order score correction

Source [S60](https://github.com/eliottcassidy2000/math/commit/aef7d8714390088e3cdee60d4bee57832fe8e1e0) (transfer 486, index 197). The archived theorem THM-155 is correct for regular tournaments; the nonregular identity tr(A⁴)=2 sum mu(mu+1) requires a score correction. The [earlier fifth-order nonregular correction](https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832) and [S59 disjoint triangle deficit](https://github.com/eliottcassidy2000/each-problem/commit/06fb88dbd4bf64aaaa35b969fbee307ed228c58e) already repair the cycle statistics. Here we give a direct NONSPECTRAL proof at every odd order, and a new exact order-seven correction on arbitrary tournaments.

Let A be tournament adjacency, B=A-A^T, J=11^T, C=A+I/2=(J+B)/2. For j>=0 let w_j=1^T B^j 1. Skewness gives w_(2j+1)=0, w_(2j)=(-1)^j ||B^j1||². For every odd k,
    2^k tr C^k =
      sum_(ell odd,1<=ell<=k) (k/ell) sum_(r_1+...+r_ell=k-ell) prod_(i=1)^ell w_(r_i).
Indeed expand (J+B)^k as all words. The word B^k has trace zero. Every word with ell marks J can be cyclically read starting at a marked J, and rank-one J collapses its intervening B-blocks into the indicated product. Count words with a distinguished J: counted ell times per word, or k times per ordered composition of the runs after the distinguished mark. This double count includes periodic words without an orbit-count exception. A run of odd length has zero contribution, hence ell must be odd. This is a universal identity of actual open-walk moments, not an eigenvalue hypothesis.

Equivalently put D(t)=det(I-t C), W(t)=1^T(I-t C)^-1 1 as formal power series. Since C^T=J−C, the rank-one determinant lemma gives
    D(-t)=D(t)(1+t W(t)).
Taking formal logarithms,
    log(1+t W(t))=2 sum_(k odd) tr(C^k)t^k/k.
This carries the actual open-walk data at every odd order. For regular T, B1=0, the only nonzero summand of the preceding word expansion is all J, so tr C^k=(n/2)^k for all odd k. Thus S60's requested algebraic/non-spectral proof follows simply by expanding C^5=(A+I/2)^5 and using tr A=tr A²=0 and tr A³=n(n²−1)/8:
    2 tr A⁵ +5 tr A⁴ = n(n²−1)(n²−9)/16.
This is identical to the archived m-formula.

## Exact score corrections at k=3,5,7

Put S=||B1||², T=||B²1||², U=||B³1||². From the composition identity,
    2³ tr C³ = n³ −3S,
    2⁵ tr C⁵ = n⁵ −5n²S+5T,
    2⁷ tr C⁷ = n⁷ −7n⁴S+7n²T+7nS²−7U.
At seventh order the k/ell double count gives the middle two terms respectively from one length-four run among three J marks and two length-two runs among three J marks, and the final term from one length-six run. This is the precise point where the new Krylov read B³1 enters.

Expanding in A and eliminating lower odd traces gives
    2 tr A⁵+5 tr A⁴
      = [n(n²−1)(n²−9)+5(T−(n²−6)S)]/16,
    2 tr A⁷+7 tr A⁶−(35/2) tr A⁴
      = [n(n⁶−21n⁴+175n²−155)
         +7((−n⁴+15n²−75)S+(n²−15)T+n S²−U)]/64.
These hold at EVERY order n, regular or irregular. The second relation separates the new moment U and the nonlinear S² from the lower centered score statistics. At regularity all three vanish. This is a closed-WALK identity; converting seventh traces to simple cycles still requires the triangle–quadrangle repeat correction.

For an arc i→j, with d_i the actual outdegree, define mu=(A²)_ij, lambda=(A²)_ji. Counting common out-neighbors and the two oriented paths gives lambda−mu=d_j−d_i+1, not always 1. Thus
    tr A⁴ = 2 sum_(i→j) mu_ij(mu_ij+1+d_j−d_i).
This is the exact general formula missing in S60's hypothesis register.

## Exact BigInt verification
Random named tournaments n=3,...,10 (20 each): all 160 satisfied the new seventh identity. The algebraic proof is independent of the finite check.
```js
let checks=0;for(let n=3;n<=10;n++)for(let rep=0;rep<20;rep++){
 let A=Array.from({length:n},()=>Array(n).fill(0n));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=Math.random()<.5?1n:0n;A[j][i]=1n-A[i][j]}
 let B=A.map((r,i)=>r.map((x,j)=>x-A[j][i]));
 let mul=(M,N)=>M.map((r,i)=>r.map((_,j)=>r.reduce((s,x,k)=>s+x*N[k][j],0n)));
 let tr=M=>M.reduce((s,r,i)=>s+r[i],0n),P=[null,A];for(let k=2;k<=7;k++)P[k]=mul(P[k-1],A);
 let s=B.map(r=>r.reduce((u,x)=>u+x,0n)),t=B.map(r=>r.reduce((u,x,i)=>u+x*s[i],0n)),u=B.map(r=>r.reduce((v,x,i)=>v+x*t[i],0n)),sq=a=>a.reduce((s,x)=>s+x*x,0n),S=sq(s),T=sq(t),U=sq(u),N=BigInt(n);
 let lhs=64n*(2n*tr(P[7])+7n*tr(P[6]))-1120n*tr(P[4]);
 let rhs=N*(N**6n-21n*N**4n+175n*N*N-155n)+7n*((-(N**4n)+15n*N*N-75n)*S+(N*N-15n)*T+N*S*S-U);
 if(lhs!==rhs)throw Error([n,String(lhs),String(rhs)]);checks++;
}console.log(checks);
```

Historical lenses: [THM-155 disjoint 3-cycle identity](https://github.com/eliottcassidy2000/math/blob/aef7d8714390088e3cdee60d4bee57832fe8e1e0/01-canon/theorems/THM-155-disjoint-3cycle-identity.md), [source trace proof](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/K_trace_formula.py), and [source cancellation script](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/K_cancellation_mechanism.py). The rank-one word count complements the seminar's [block-squarefree matched-pair observer](https://github.com/eliottcassidy2000/each-problem/commit/6d538e8a60081e967367704ecfb62c10bac38ad2), but here preserves ordinary multiplicities of walks. No Hamilton extremality claim.
