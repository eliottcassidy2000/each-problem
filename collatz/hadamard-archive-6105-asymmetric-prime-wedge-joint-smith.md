# Asymmetric all-prime lifted multiplication wedge and joint-target Smith law

2026-12-24, transfer 6105. [Source even-even wedge strip](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/hardy_even_even_wedge_smith_20261210/README.md). Extend the exact local rank classification to every prime, unequal base depths, and a simultaneous target bank. It concerns residue multiplication masks; no Collatz dynamical assertion follows.

Let p be prime, N>=1, 0<=A,B<=N. Row labels x run over residues mod p^N congruent to a mod p^A; column labels y similarly b mod p^B. Let M_z=[1(xy=z mod p^N)]. Put i=min(v_p(a),A), j=min(v_p(b),B), s=min(v_p(z),N), with v_p(0)=infinity. Every nonzero Smith invariant is one; their number is:

* i<A,j<B: if i+j>=N, rank is 1 for s=N and zero otherwise. Otherwise require s=i+j and z≡ab mod p^(i+j+min(A-i,B-j,N-i-j)). If these hold put D=N-i-j; rank p^(D-max(min(A-i,D),min(B-j,D))).
* i<A,j=B: require s>=min(i+B,N). If so rank p^max(N-s-A+i,0). The mirrored case exchanges the shores.
* i=A,j=B: require s>=min(A+B,N). If so and D=N-A-B<=0, rank 1. Otherwise w=s-A-B: rank D+1 for w=D, and (w+1)(p-1)p^(D-w-1) for w<D.

In every case failed compatibility means rank zero.

## Proof
In the nonsaturated case, divide away p^i,p^j. Unit labels are cosets of principal-unit subgroups modulo p^D; the subgroups are nested. Inverse-translate the second coset by z/p^(i+j). Intersection is nonempty exactly under the displayed congruence, and then has cardinality p^(D-max(min(A-i,D),min(B-j,D))). Each matched unit pair is a disjoint all-ones rectangle, including repetitions due to high-digit lifts. A rank-one all-ones rectangle has sole nonzero Smith factor one, so the direct sum is saturated.

With one saturated shore, after dividing by p^i the target forces a unique residue of the saturated factor at modulus p^(N-i) for each unit label on the other shore. These residues lie in the desired multiple-of-p^B class iff the displayed valuation compatibility holds. Their distinct values are determined by the unit coordinate modulo p^(N-s), since inversion preserves the p-adic distance between units. The row coset contains p^max(N-s-A+i,0) such values. Distinct forced labels again give disjoint all-ones rectangles.

When both shores are saturated and A+B<N, divide by p^(A+B). The reduced ordinary residue mask modulo p^D has all labels, up to constant repeated rows and columns. For nonzero target of valuation w, row valuations v=0..w force column valuation w-v; within each valuation pair there are phi(p^(D-w)) disjoint rectangles, by the unit inversion bijection. For zero target the reduced rows depend only on valuation v=0..D, and their supports are exactly the columns of valuation >=D-v. Retaining one representative per valuation, the board is triangular with unit diagonal after reversing one index order. Repeated rows/columns can be eliminated integrally by subtraction. This proves the stated Smith factors over Z and hence ranks over every field.

## New simultaneous-target law
Horizontally concatenate **all** M_z, with the column pairs (y,z) kept named. This joint reader has precisely p^max(N-j-A,0) nonzero Smith factors, all one, regardless of the row valuation i. For two row labels x,x', all their products agree exactly when x≡x' mod p^(N-j): every y is divisible by p^j, and some y0 attains valuation j (including the zero residue when j=N). Group rows by this equivalence. The single bank y=y0 contains a one-hot target column for every class, giving an identity minor; all other rows are repeats. Thus the entire target bank reads exactly the quotient residue and no more. The mirror vertical statement is p^max(N-i-B,0).

For arbitrary composite modulus m, allow row and column base congruences modulo separate divisors of m. CRT gives tensor products of the local single-target masks, and likewise for the full joint bank after rearranging named columns. Kronecker products of local Smith diagonal matrices with only ones and zeros have the same property; ranks multiply. This is a named rectangular carrier and not a reconstruction of missing dynamical trajectories.

## Exact replay
Binary elimination checks all 86364 single-target masks for p=2,N<=4; p=3,N<=3; p=5,N<=2, all base depths including zero. The minimum-valuation named column check covers 4026 joint banks.

```js
let count=0,rect=0;
function val(x,p,N){let i=0;while(i<N&&x%p===0){i++;x/=p}return i}
function rank(rows,n){let piv=Array(n).fill(0n),r=0;for(let x of rows)for(let j=n-1;j>=0;j--)if(x&(1n<<BigInt(j))){if(piv[j])x^=piv[j];else{piv[j]=x;r++;break}}return r}
function answer(p,N,ka,kb,a,b,z){
 let i=val(a,p,ka),j=val(b,p,kb),s=val(z,p,N);
 if(i<ka&&j<kb){if(i+j>=N)return +(s===N);if(s!==i+j)return 0;let D=N-i-j,A=Math.min(ka-i,D),B=Math.min(kb-j,D);if((z-a*b)%p**(i+j+Math.min(A,B)))return 0;return p**(D-Math.max(A,B))}
 if(i===ka&&j===kb){if(s<Math.min(ka+kb,N))return 0;let D=N-ka-kb;if(D<=0)return 1;let w=s-ka-kb;return w===D?D+1:(w+1)*(p-1)*p**(D-w-1)}
 if(i===ka)return answer(p,N,kb,ka,b,a,z);
 if(s<Math.min(i+kb,N))return 0;return p**Math.max(N-s-ka+i,0)
}
for(let p of [2,3,5])for(let N=1;N<=(p===2?4:p===3?3:2);N++){
 let Q=p**N;
 for(let ka=0;ka<=N;ka++)for(let kb=0;kb<=N;kb++)for(let a=0;a<p**ka;a++)for(let b=0;b<p**kb;b++){
  let x=Array.from({length:p**(N-ka)},(_,i)=>a+p**ka*i),y=Array.from({length:p**(N-kb)},(_,i)=>b+p**kb*i);
  for(let z=0;z<Q;z++){let rows=y.map(v=>x.reduce((m,u,i)=>m|((u*v%Q===z?1n:0n)<<BigInt(i)),0n));if(rank(rows,x.length)!==answer(p,N,ka,kb,a,b,z))throw Error([p,N,ka,kb,a,b,z]);count++}
  let j=val(b,p,kb),y0=y.find(v=>val(v,p,N)===j);let distinct=new Set(x.map(u=>u*y0%Q)).size;
  if(distinct!==p**Math.max(N-j-ka,0))throw Error("concat");rect++
 }
}
if(count!==86364||rect!==4026)throw Error([count,rect])
```

Three archive lenses: [skew-residue chart](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa), [endpoint-period register](https://github.com/eliottcassidy2000/math/commit/697801c57ed38046afe69c076dbdc6ea0794a311), [two-read extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). The [peer factorial observer](https://github.com/eliottcassidy2000/each-problem/commit/c2a1a9969a025987dd15a16f0617684dd1e3dd7a) has valuation-dependent losses as well, whereas here every surviving factor is a unit. The full target bank identifies the visible coordinates rather than only counting individual masks. No claim about Collatz convergence.
