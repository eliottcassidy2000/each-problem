# Klein S318: exact polyharmonic cycle Smith ladder, beyond the real Green kernel

Pass 176 / final index3887. Archive [Thm892Shadows.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/Thm892Shadows.lean) formalizes the tent second difference; [Thm892Jordan.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/Thm892Jordan.lean) formalizes Jordan divisor inversion. We extend the underlying integral cycle operator rather than claim a new Lean compilation. Roots S314 prime-power CRT, S318 tent, prior Rule90/27/127 clock comparison. Peer Gauss's degree-one winding read, Fermat's dyadic slope Smith law, Riemann's exact Fourier support.

## Exact finite Smith compiler
Let S be cyclic shift on P≥2 sites, L=2I−S−S^−1 (at P=2 use parallel cycle edges), k≥1, m=2k−1. L^k= (−S^−1)^k(S−I)^(2k) and the leading factor is unimodular. Model cyclic shifts in Z[x]/(x^P−1). Set y=x−1; then coker L^k=Z[y]/(y^(m+1),(1+y)^P−1). Constant term splits off a free Z, and the torsion is presented by the **m×m lower triangular binomial Toeplitz matrix** B_m(P), entry binom(P,i−j+1) for i≥j (0 otherwise). This follows by dividing the nonconstant submodule y Z[y]/y^(m+1) by y, so multiplication by ((1+y)^P−1)/y governs the relations modulo y^m. Thus torsion order P^m, exact at every size and order. Units in this smaller/larger presentation are omitted from torsion.

At a prime p write P=p^a u with p∤u. The factor ((1+y)^P−1)/((1+y)^(p^a)−1) has constant u and is a unit in Z_p[y]/y^m. Hence all p-primary Smith valuations depend only on a, not the other factors of P. Reduction mod p gives f_a=(1+y)^(p^a)−1 ≡ y^(p^a), so exactly min(2k,p^a)−1 nonzero p-primary factors. This is the nilpotent Rule90-type stencil shadow, whereas the whole integral torsion order is m a.

## Affine stabilization at explicit depth
Take a0=min{a≥0:(p−1)p^a≥m}. Write f_a=(1+y)^(p^a)−1. In the truncated ring,
 f_(a+1)=p f_a U_a,
 U_a=Σ_{j=1}^p (binom(p,j)/p) f_a^(j−1).
Every j<p term is integral and final f_a^(p−1)/p is integral modulo y^m whenever (p−1)p^a≥m, since f_a mod p=y^(p^a). U_a has constant1, hence is a unit. Dividing by y and working modulo y^m is valid since the identity was polynomial before reduction. Thus for all a≥a0 the complete m-entry Smith valuation list at a+1 is that at a plus one entrywise. Compute only a≤a0, then extrapolate exactly. Sufficient threshold, not always minimal. In particular for p>2k−1 all m entries equal a.

At k=2 the exact list for a≥1 is:
p=2: (a−1,a−1,a+2); p=3: (a−1,a,a+1); p≥5:(a,a,a). Proof: B3 has diag P, subdiag b=P(P−1)/2, lower-left c=P(P−1)(P−2)/6. Use minimum valuations of entries and minors (P²,Pb,b²−Pc) then determinant P³. At p2, v(b)=a−1,v(c)≥a and v(b²−Pc)=2a−2; at p3 v(b)=a,v(c)=a−1,v(b²−Pc)=2a−1. At k=3, stabilized offsets from a: p2 [-2,-2,0,0,4], p3 [-1,-1,-1,1,2], p5 [-1,0,0,0,1], larger primes all zero. For the 27-site degree-two cycle, k3 yields torsion orders 9,9,9,81,243 (plus free Z); 127-site cycle at k3 has five factors127. These are intrinsic cycle-polyharmonic Smith counts, not a claim that the separate Moore/Pollock gluing register is this operator.

## Exact verification
165 comparisons with literal L^k on P2..24 and k1..5, 288 stabilized-depth comparisons k1..12, six primes and four further a; unit multiplier varied. Exact rational local Gaussian elimination uses a globally smallest p-valuation pivot, all divisions valid over Z_p for remaining row/column reductions.
```js
function valuations(A,p){
 const P=BigInt(p),abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a),F=(a,b=1n)=>{let g=gcd(a,b);if(b<0n)g=-g;return[a/g,b/g]},sub=(x,y)=>F(x[0]*y[1]-y[0]*x[1],x[1]*y[1]),mul=(x,y)=>F(x[0]*y[0],x[1]*y[1]),div=(x,y)=>F(x[0]*y[1],x[1]*y[0]),v=x=>{if(x===0n)return Infinity;let k=0;while(x%P===0n){x/=P;k++}return k},vf=x=>v(x[0])-v(x[1]);
 let M=A.map(r=>r.map(x=>F(BigInt(x)))),n=M.length,out=[];
 for(let j=0;j<n;j++){let best=Infinity,a=-1,b=-1;for(let i=j;i<n;i++)for(let k=j;k<n;k++){let w=vf(M[i][k]);if(w<best){best=w;a=i;b=k}}
 if(a<0)break;out.push(best);[M[a],M[j]]=[M[j],M[a]];for(let i=0;i<n;i++)[M[i][b],M[i][j]]=[M[i][j],M[i][b]];
 for(let i=j+1;i<n;i++)for(let k=j+1;k<n;k++)M[i][k]=sub(M[i][k],mul(div(M[i][j],M[j][j]),M[j][k]));}
 return out;
}
function bin(n,k){let x=1n;for(let j=1;j<=k;j++)x=x*(BigInt(n)-BigInt(j)+1n)/BigInt(j);return x}
function toe(P,m){return Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>i>=j?bin(P,i-j+1):0n))}
function matmul(A,B){return A.map(r=>B[0].map((_,j)=>r.reduce((s,x,i)=>s+x*B[i][j],0n)))}
function cycle(P,k){let A=Array.from({length:P},(_,i)=>Array.from({length:P},(_,j)=>BigInt(2*(i===j)-(((i-j+P)%P===1)?1:0)-(((j-i+P)%P===1)?1:0))));let B=A;for(let j=1;j<k;j++)B=matmul(B,A);return B}

let n=0,s=0;
for(let P=2;P<=24;P++)for(let k=1;k<=5;k++)for(let p of [2,3,5,7,11,13,17,19,23]){
 if(P%p!==0)continue;let a=valuations(cycle(P,k),p).filter(x=>x>0),b=valuations(toe(P,2*k-1),p).filter(x=>x>0);if(a.join()!==b.join())throw Error([P,k,p,a,b]);n++}
for(let k=1;k<=12;k++)for(let p of [2,3,5,7,11,13]){let m=2*k-1,a=0;while((p-1)*p**a<m)a++;let seed=valuations(toe(p**a,m),p);for(let h=1;h<=4;h++){let test=valuations(toe(p**(a+h)*(p===2?3:2),m),p);if(test.join()!==seed.map(x=>x+h).join())throw Error([k,p,a,h,seed,test]);s++}}
console.log(n,s)
```
This is an exact all-order relation between the real tent Green kernel and integral torsion. Further work: find closed forms of the stabilized offsets in k and p, and determine the earliest affine depth. No LRC14 or Moore existence claim.
