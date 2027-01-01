# S53 continuation — weighted prime-power rank and full Smith certificates

Source [KPS S53 engineering synthesis](https://github.com/eliottcassidy2000/math/commit/3bbf7192d577584fd881d032b546b7b609ae5392) proposed two-prime agreement as rank certification. Prior [S53 repair](https://github.com/eliottcassidy2000/each-problem/commit/8f91840b2361c7f62b31f1fe84f5d63953c900ef) and [portable exact certificate](https://github.com/eliottcassidy2000/each-problem/commit/71bc7671262a8af24e57e2cfbc664deb040c47c9) already refute it and use unweighted CRT/Hadamard. This note gives a stronger deterministic certificate from *the entire observed defect profile*, including when one can certify all integral Smith factors rather than rank alone.

Let A be an integer m×n matrix, K=min(m,n), actual rational rank R. At distinct primes p with positive integer precision T_p, observe the ordered truncated Smith valuations a_{p,1}≤...≤a_{p,K} in {0,...,T_p}, treating infinite valuations of zero factors as T_p. These can be computed directly modulo p^T_p by a minimum-valuation pivot, eliminating the lower column and then the right row. The pivot p^a times a unit divides every entry in the block; the remaining Schur block is computed by unit division after removing p^a. Repeat on the residual until zero; no unsafe division by p modulo p^T_p is used (divide the known multiples as integers, and invert the resulting unit modulo p^(T_p−a)). The residual valuation never falls below a, by the same divisibility. These operations are invertible row/column shears at the original precision; the choice of quotient modulo p^(T_p−a) does not change the entries of the Schur block because the pivot row is a multiple of p^a. Hence this is exactly the truncated Smith profile, not guessed ranks over Z/p^T.

For order k define
L_k=∏_p p^(Σ_{i≤k} a_{p,i}),
H_k²=min(product of k largest squared full column norms, product of k largest squared full row norms).
Whenever k≤R, L_k divides the positive gcd Δ_k of all k-minors by the integer Smith normal form, and Δ_k≤H_k by Hadamard. Therefore if L_k²>H_k² then R<k. Every a_{p,i}<T_p implies R≥i, so these two tests give an exact rank interval. At T_p=1 the improved divisibility is p^max(0,k−r_p), not just p once. A low-rank prime carries proportionally more upper-bound information, even if it does not supply the best lower rank. The prior unweighted criterion is the case k=r+1 and all observed r_p=r.

## Recovering the actual Smith factors

Once R is exact, if H_R<2L_R, then Δ_R=L_R since it is a nonzero multiple of L_R. More generally let q be the least prime not in the bank or a tested prime at which some of the first R valuations are capped; any undetected extra factor in Δ_R/L_R must have prime divisor ≥q. Thus H_R<qL_R suffices. A certified nonzero R-minor or the gcd of a bank of such minors can replace H_R by a smaller upper bound. Equality Δ_R=L_R forces ALL observed first R valuations to be exact, including any at their cap, and forbids undetected prime factors. The positive invariant factors are then d_i=∏_p p^a_{p,i}, i≤R. No other Smith factors or integral torsion assertions follow when this final test fails.

## Example separating the three certificate levels

Take the Sylvester 4×4 ±1 Hadamard matrix and duplicate its first row and column to form a 5×5 matrix A:
1 1 1 1 1
1 −1 1 −1 1
1 1 −1 −1 1
1 −1 −1 1 1
1 1 1 1 1

Its rank mod2,3,5 is 1,4,4. The naive prime-product test at k=5 uses 30²=900≤3125 and cannot certify upper rank4. The weighted test uses L_5=2^4·3·5=240, so L_5²>3125 and rank exactly4 follows. Better, the single 2-adic read at precision 3 gives list (0,1,1,2,3), so L_5=128 and H_5²=3125, again certifying rank4. At order4 the observed L_4=16 and H_4²=625, so H_4=25<32, proving Δ_4=16 and the entire Smith diagonal (1,2,2,4,0). No exact rational matrix computation or explicit duplicate-row argument is required for this certificate (the duplicates merely provide a known checkable founder). The nonzero exact minor gcd validates it independently.

## Replay

Exact modular prime-power elimination, full minor gcds by direct determinant enumeration, 2160 valuation checks on rectangular m,n≤4 signed integer matrices, plus the 5×5 witness:
```js
function abs(x){return x<0n?-x:x}function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}function mod(x,q){return (x%q+q)%q}function inv(a,q){let b=q,x=1n,y=0n;while(b){let z=a/b;[a,b]=[b,a-z*b];[x,y]=[y,x-z*y]}if(a!==1n)throw Error("nonunit");return mod(x,q)}function vp(x,p,T){if(!x)return T;let a=0;while(a<T&&x%p===0n)x/=p,a++;return a}
function profile(A,p,T){let m=A.length,n=A[0].length,q=p**BigInt(T),B=A.map(row=>row.map(x=>mod(x,q))),s=[],r=0;while(r<Math.min(m,n)){let v=T,ii=r,jj=r;for(let i=r;i<m;i++)for(let j=r;j<n;j++){let t=vp(B[i][j],p,T);if(t<v){v=t;ii=i;jj=j}}if(v===T){while(s.length<Math.min(m,n))s.push(T);break}
[B[r],B[ii]]=[B[ii],B[r]];for(let i=0;i<m;i++)[B[i][r],B[i][jj]]=[B[i][jj],B[i][r]];let d=p**BigInt(v),z=q/d,u=inv(B[r][r]/d,z);for(let i=r+1;i<m;i++){let f=mod((B[i][r]/d)*u,z);for(let j=r+1;j<n;j++)B[i][j]=mod(B[i][j]-f*B[r][j],q);B[i][r]=0n}s.push(v);r++}return s}
function normBound(A,k){let a=A.map(row=>row.reduce((s,x)=>s+x*x,0n)),b=A[0].map((_,j)=>A.reduce((s,row)=>s+row[j]*row[j],0n));let P=x=>x.sort((a,b)=>a>b?-1:a<b?1:0).slice(0,k).reduce((s,x)=>s*x,1n);let x=P(a),y=P(b);return x<y?x:y}
function delta(A,k){let combos=(n,k)=>{let a=[];function go(x,r){if(!r){a.push(x);return}for(let i=x.length?x.at(-1)+1:0;i<=n-r;i++)go([...x,i],r-1)}go([],k);return a};function det(B){if(!B.length)return 1n;return B[0].reduce((s,v,i)=>s+v*(i%2?-1n:1n)*det(B.slice(1).map(row=>row.filter((_,j)=>j!==i))),0n)}let g=0n;for(let I of combos(A.length,k))for(let J of combos(A[0].length,k))g=gcd(g,det(I.map(i=>J.map(j=>A[i][j]))));return g}
let H=[[1n,1n,1n,1n],[1n,-1n,1n,-1n],[1n,1n,-1n,-1n],[1n,-1n,-1n,1n]];H.push([...H[0]]);H.forEach(row=>row.push(row[0]));let check=0;for(let m=1;m<=4;m++)for(let n=1;n<=4;n++)for(let seed=0;seed<24;seed++){let A=Array.from({length:m},(_,i)=>Array.from({length:n},(_,j)=>BigInt((seed*19+i*7+j*13+i*j*seed*3+(i+j)**3)%9-4)));for(let p of [2n,3n,5n]){let T=4,s=profile(A,p,T),g=1n;for(let k=1;k<=Math.min(m,n);k++){let a=delta(A,k),e=s[k-1];if(a){let v=vp(a/g,p,T);if(v!==e)throw Error([m,n,seed,String(p),k,v,e]);g=a}else if(e!==T)throw Error("rank");check++}}}text({checks:check,H:H.map(r=>r.map(String)),profile:profile(H,2n,3),H4:String(normBound(H,4)),H5:String(normBound(H,5)),delta4:String(delta(H,4)),ranks:[2n,3n,5n].map(p=>profile(H,p,1).filter(x=>x===0).length)});
```

The prior [two-endpoint sparse certificate](https://github.com/eliottcassidy2000/each-problem/commit/6efb4216cb8655c20292a829d40697f544ec8a2d) means one may apply this independently to each Paley forbidden block; the resulting Smith proof, if successful, removes a finite-characteristic obstruction before computing actual differential ranks. It does not assert that all boundary or homology Smith factors are units. For path columns use actual row/column norms, including aggregated multiplicities. The new bound handles the literal local integer matrix rather than extrapolating between Fourier characters.

Three archive lenses: [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [adaptive dyadic precision](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [finite gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The peer's recent two-node integral Hermite tariff is the same kind of named valuation register, not an unweighted modulus check. This is integer linear algebra, not a new homology classification or a GPU benchmark.