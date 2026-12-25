# Paley square-neighborhood defects: exact modular rank and prime-field zero components

2026-12-25. Extend [Ramanujan's marked-moment bound](https://github.com/eliottcassidy2000/math/commit/d40e1c36a35af4e9d7eda189afbe7e7d8a3b19cf) and [Cauchy's local obstruction](https://github.com/eliottcassidy2000/each-problem/commit/33e2c23cb6ae359cb473d7b8e493b1dbc366b412). The class-number count is a direct transfer of Hadamard's [centered elliptic lag result](https://github.com/eliottcassidy2000/math/blob/b45f87da1d0cf7a2bf1b3870fa910d7c333d7d6e/research/hadamard-elliptic-tournament-zero-lags-class-number-and-descent.md), not a new class-number theorem. The new information is the exact rank/spectrum of the named co-degree defect matrix over characteristic p.

Let Q=p^e≡3 mod4, d=(Q−1)/2, R the nonzero squares. Let B be the adjacency matrix of the Paley tournament induced on R (x→y if y−x square). It is regular outdegree (Q−3)/4. Put
    D = 8 B B^T − (Q−7) J_d.
For distinct x,y in R, D_xy=−a_(y/x), where a_h is the Legendre trace of E_h. D_xx=Q+1. Extend the trace to h=1 by the same character sum (value 1). Then over F_p,
    (D−2I)_xy = H_d(y/x)
with H_d(t)=Σ_(i=0)^d binom(d,i)^2 t^i.
Indeed sum f(z)^d over F_Q for f=z(z−1)(z−h). Only degree Q−1 survives (f^d has degree 3d<2(Q−1)); its coefficient is (−1)^d H_d(h)=−H_d(h). Since a_h=−Σχ(f(z)), this gives a_h ≡ −H_d(h). At h=1 the singular character sum is 1, and the diagonal D−2I≡−1 as required.

## Full spectrum and exact rank

The multiplicative group R has d elements, p∤d. Its monomial-character basis x↦x^i, 0≤i<d, is invertible over F_Q. Thus a matrix with entries H_d(y/x) has eigenvalues d times the coefficients of H_d reduced modulo t^d−1 (up to frequency inversion). Both extreme coefficients are 1, so the constant is 2. For 0<i<d every coefficient is nonzero precisely when each base-p digit of i is ≤(p−1)/2, by Lucas. The number of supported indices before merging the two extreme modes is ((p+1)/2)^e. Field extension preserves rank, hence
    rank_Fp(D−2I) = ((p+1)/2)^e−1.
At e=1 the shifted defect has full rank, while at e=3, p=7 it has rank 63 of order 171. For fixed p its relative rank tends to zero. This is a literal Lucas/Sierpiński support count on the square-group spectrum, not a conclusion about the real rank or Moore-57.

The unshifted D also has an exact rank. Since d≡−1/2 mod p and shifting adds 2 to all eigenvalues, only interior modes with coefficient 4 mod p vanish; the merged endpoint coefficient 2 instead gives eigenvalue 1. Let M_p on F_p^× count a digit i∈[0,(p−1)/2] by the value binom((p−1)/2,i)^2. Then
    nullity_Fp(D) = M_p^{*e}(4 mod p) − 2·1[p=3],
where * is multiplicative convolution. The subtraction is needed because both extreme digit words have value 1 and 4=1 only at p=3. For p=3,e odd, all supported coefficients are 1 so this gives nullity 2^e−2. This determines all multiplicities of the nonconstant eigenvalues by a small cyclic-convolution bank.

## Exact zero exceptions and graph transfer

By [Auer–Top, Propositions 2.2 and 3.2](https://pure.rug.nl/ws/portalfiles/portal/14410242/2002JNumberThAuer.pdf#page=7), supersingular Legendre parameters lie in F_(p²), and for p>3≡3 mod4 there are 3h(−p) of them in F_p. Since e is odd, a parameter in F_Q which is supersingular belongs to F_p. Conversely base-field supersingular trace zero persists over odd extensions; square membership also persists. Thus *even modulo p* off-diagonal D is zero iff its multiplier is a prime-field supersingular square (for p=3 there is only the nonsquare parameter −1). By the sign-orbit argument in Hadamard's note, the fraction among 3h(−p) rational parameters that are squares is 2/3 for p≡7 mod8: generic six-element j-fibers have four squares; the exceptional j=1728 fiber has two squares of three; j=0 has no rational supersingular parameters for p>3. For p≡3 mod8 none are squares, since rational order four plus full rational 2-torsion makes curve order divisible by eight, inconsistent with q+1. Consequently Z(Q)=2h(−p) in the 7 mod8 case, else 0. This is exactly one half of the earlier lag count, alternatively by swapping lambda to 1−lambda and taking its two inverse square roots. The class-number formula strengthens the earlier O(Q^(3/4)) exceptional cap to O(sqrt(p) log p), independent of extension degree.

The graph of zero off-diagonal defects on R is the Cayley graph with these named multipliers. It splits into (Q−1)/(p−1) disjoint copies of its prime-field zero graph (which itself may disconnect). All cross-coset defects are p-adic units: their Legendre traces are not even divisible by p. This exact modular separation is stronger than merely nonzero co-degree deviation. It coexists with the severe global rank deficiency just computed.

## Replay

Independently constructed F_p and degree-three finite fields by an irreducible monic cubic; literal square membership, common out-neighbor counts, Legendre character sums, and both modular ranks by elimination. Cases (Q,rank shifted,rank unshifted):
* 3: 1, 1; Z=0; 1 entries checked
* 7: 3, 3; Z=2; 9 entries checked
* 11: 5, 5; Z=0; 25 entries checked
* 19: 9, 7; Z=0; 81 entries checked
* 23: 11, 9; Z=6; 121 entries checked
* 31: 15, 15; Z=6; 225 entries checked
* 47: 23, 23; Z=10; 529 entries checked
* 27: 7, 7; Z=0; 169 entries checked
* 343: 63, 147; Z=2; 29241 entries checked
All formulas checked. Source code below uses only small tested primes; exact proof is general.

```js
function field(p,e){let q=p**e,mod=x=>(x%p+p)%p;let f=e===1?[0,1]:null;if(e===3)outer:for(let a=1;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++){if(Array.from({length:p},(_,x)=>mod(x*x*x+c*x*x+b*x+a)).every(x=>x)){f=[a,b,c,1];break outer}} if(!f)throw Error("field");let ds=Array.from({length:q},(_,x)=>Array.from({length:e},(_,i)=>Math.floor(x/p**i)%p));let sub=(x,y)=>ds[x].reduce((s,z,i)=>s+mod(z-ds[y][i])*p**i,0);let mt=Array.from({length:q},()=>new Uint16Array(q));for(let x=0;x<q;x++)for(let y=0;y<q;y++){let a=Array(2*e-1).fill(0);for(let i=0;i<e;i++)for(let j=0;j<e;j++)a[i+j]+=ds[x][i]*ds[y][j];for(let k=2*e-2;k>=e;k--)for(let j=0;j<e;j++)a[k-e+j]-=a[k]*f[j];mt[x][y]=a.slice(0,e).reduce((s,z,i)=>s+mod(z)*p**i,0)}let R=[...new Set(Array.from({length:q-1},(_,i)=>mt[i+1][i+1]))].sort((a,b)=>a-b);let chi=Array(q).fill(-1);chi[0]=0;for(let x of R)chi[x]=1;let inv=Array(q).fill(0);for(let x=1;x<q;x++)inv[x]=mt[x].indexOf(1);return{q,R,chi,sub,mt,inv}}
function rank(A,p){A=A.map(x=>x.slice());let k=0,n=A.length,mod=x=>(x%p+p)%p;for(let j=0;j<n;j++){let i=k;while(i<n&&!A[i][j])i++;if(i===n)continue;[A[i],A[k]]=[A[k],A[i]];let v=1;while(mod(A[k][j]*v)!==1)v++;for(let l=j;l<n;l++)A[k][l]=mod(A[k][l]*v);for(let i=k+1;i<n;i++){let c=A[i][j];if(c)for(let l=j;l<n;l++)A[i][l]=mod(A[i][l]-c*A[k][l])}k++}return k}
let results=[];for(const [p,e] of [[3,1],[7,1],[11,1],[19,1],[23,1],[31,1],[47,1],[3,3],[7,3]]){let {q,R,chi,sub,mt,inv}=field(p,e),d=R.length,A=[],K=[],checks=0,as=R.map(h=>-Array.from({length:q},(_,x)=>chi[mt[mt[x][sub(x,1)]][sub(x,h)]]).reduce((a,b)=>a+b,0));for(let x of R){let row=[],kr=[];for(let y of R){let c=R.filter(z=>chi[sub(z,x)]===1&&chi[sub(z,y)]===1).length,h=mt[y][inv[x]],a=as[R.indexOf(h)];if(x!==y&&8*c!==q-7-a)throw Error("formula "+p+" "+e+" "+x+" "+y+": "+c+" "+a);let v=8*c-(q-7);row.push(((v-2*(x===y))%p+p)%p);kr.push((v%p+p)%p);checks++}A.push(row);K.push(kr)}let ra=rank(A,p),rk=rank(K,p),expected=((p+1)/2)**e-1;if(ra!==expected)throw Error("rank");let cs=Array((p+1)/2).fill(1);for(let i=1;i<cs.length;i++){let bin=1;for(let j=1;j<=i;j++)bin=bin*(cs.length-j)/j;cs[i]=Math.round(bin)**2%p}let coeff=[1];for(let j=0;j<e;j++)coeff=coeff.flatMap(x=>cs.map(y=>x*y%p));let zeros=coeff.slice(1,-1).filter(x=>x===4%p).length;if(rk!==d-zeros)throw Error(p+", "+e+": "+rk+","+(d-zeros));results.push({p,e,q,d,ra,rk,zeros,checks,Z:as.filter(a=>a===0).length})}text(results);store("paleyRank822",results);
```

## Archive bridges

* [Prime-power Pascal rank polynomial](https://github.com/eliottcassidy2000/math/blob/b45f87da1d0cf7a2bf1b3870fa910d7c333d7d6e/research/pascal_prime_power_all_rank_polynomial_three_chart_selection_boundary_20261215.md) gives exact row-rank via digit stratification; here Lucas digit support counts Fourier character channels.
* [First-round Fermat square-class rank](https://github.com/eliottcassidy2000/math/blob/b45f87da1d0cf7a2bf1b3870fa910d7c333d7d6e/research/fermat-first-round-rank.md) likewise separates a physical matrix from its Fourier modes; different matrix and characteristic, no new Fermat inference.
* [Many-center Hasse Smith jet histogram](https://github.com/eliottcassidy2000/math/blob/b45f87da1d0cf7a2bf1b3870fa910d7c333d7d6e/research/witt-many-center-tame-hasse-smith-by-jet-histogram.md) keeps the valuation side of rank, motivating a possible p-adic Smith lift beyond the present residue-field result.
No global BSD, Chan–Pak, or Moore proof.
