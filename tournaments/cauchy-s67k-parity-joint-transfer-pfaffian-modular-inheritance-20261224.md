# S67k transfer: named parity transfer and Pfaffian modular inheritance

Historical source: [opus 2026-03-13 S67k](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13). The archived determinant identity is correct with the odd border, but its H-versus-Pfaffian question was not proved in that source. Two extensions distinguish a literal recurrence state from its scalar evaluation.

## 1. Two-step joint histogram on a skew set (exact for all odd abelian groups)

This answers the [peer's named-difference histogram and joint d,2d question](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a). Let G be odd abelian of order n, d nonzero of order l=2h+1, and S contain exactly one member from each nonzero antipodal pair. Write I_j=|S intersect (S+jd)|, b=(n/l-1)/2. The *unnormalized* generating polynomial is

F(x,y) = sum_S x^I_1 y^I_2 = C_h(x,y) P_l(x,y)^b.

Use bit indices a,b in {0,1} and the two-state transfer
M(z)_{a,b}=z^b x^(1-b) y^(1-(a xor b)).
Then
P_l=tr(M(1)^l)+tr(M(-1)^l).
For h>=2, with v_b=x^(1-b), w_b=y^b (v row, w column),
C_h=2 v M(1)^(h-2) w.
For h=1, C_1=2.

Proof: cosets of <d> split under negation into the central coset and b pairs. In each paired coset choose a cyclic binary word of length l; its negative is reversed complement. Thus for each step j the two cosets together contribute the number of equal j-step bit pairs in the chosen word. Its consecutive transition bits t_i form a cyclic word with even total 1-count, and exactly two initial-bit choices realize every such word. Hence I_1=l-sum(t_i), I_2=l-sum(t_i xor t_(i+1)); trace and parity projection give precisely P_l. For the central coset the arbitrary positive-half bits a_1,...,a_h give transition bits t_i=a_i xor a_(i+1) of length h-1. Mirror pairs contribute I_1=h-1-sum(t_i). At step two the only extra nonzero mirror pair straddles the antipodal seam, contributing t_(h-1). The pair through -d and d cannot contribute and the two pairs involving zero cannot contribute. Therefore I_2=h-2-sum(t_i xor t_(i+1))+t_(h-1). The first bit is free. This is exactly the stated open transfer including its terminal mark. When l=3 both I reads coincide and the central factor is constant.

Setting y=1 gives the old law 2(1+x)^(h-1)[(1+x)^l-(1-x)^l]^b. The transfer handles dependence without independent-step approximations. For generators, I_1=0 iff the central half alternates, so I_2=h-1 with exactly two skew sets. For a paired orbit, the count at I_1=l-k, I_2=l-2r, with 0<k<l even, is 2l/r binom(k-1,r-1) binom(l-k-1,r-1): partition the k ones and l-k zeroes into r positive cyclic runs and choose a starting point, correcting the r possible marks. The k=0 exceptional atom is (l,l) of mass 2. Thus an explicit run-count form is also available. These formulas count actual skew-set choices, not just independent parity shadows.

For n=9, d a generator, the exact polynomial has terms 2x^3y^2+2x^2y+4xy+2x^2+2xy^2+2y^3+2x^2y^2. If d has order 3, it is 12xy+4x^3y^3. The order-three degeneration is structural, not an approximate scaling.

Exact replay (36 named cyclic difference cases, 3586 skew-choice comparisons, orders 3 through 17):
```js
function compute(n,d){let m=(n-1)/2,out={};for(let mask=0;mask<2**m;mask++){let S=Array(n).fill(0);for(let j=1;j<=m;j++){S[j]=(mask>>(j-1))&1;S[n-j]=1-S[j]}let I=k=>S.reduce((s,v,i)=>s+v*S[(i+k)%n],0);let key=I(d)+","+I((2*d)%n);out[key]=(out[key]||0)+1}return out}
function predict(n,d){let gcd=(a,b)=>b?gcd(b,a%b):a;let l=n/gcd(n,d),h=(l-1)/2,P={},C={};let add=(o,a,b,w)=>{let k=a+","+b;o[k]=(o[k]||0)+w};if(h===1)add(C,0,0,2);else for(let mask=0;mask<2**(h-1);mask++){let t=Array.from({length:h-1},(_,i)=>(mask>>i)&1),ones=t.reduce((s,x)=>s+x,0),changes=t.slice(1).reduce((s,x,i)=>s+(x^t[i]),0);add(C,h-1-ones,h-2-changes+t.at(-1),2)}
for(let mask=0;mask<2**l;mask++){let t=Array.from({length:l},(_,i)=>(mask>>i)&1),ones=t.reduce((s,x)=>s+x,0);if(ones%2)continue;let changes=t.reduce((s,x,i)=>s+(x^t[(i+1)%l]),0);add(P,l-ones,l-changes,2)}
function mult(A,B){let R={};for(let [ka,a] of Object.entries(A))for(let [kb,b] of Object.entries(B)){let [i,j]=ka.split(",").map(Number),[k,l]=kb.split(",").map(Number);add(R,i+k,j+l,a*b)}return R}for(let k=0;k<(n/l-1)/2;k++)C=mult(C,P);return C}

let cases=0,sets=0;for(let n=3;n<=17;n+=2)for(let d=1;d<=(n-1)/2;d++){let A=compute(n,d),B=predict(n,d);if(JSON.stringify(Object.entries(A).sort())!==JSON.stringify(Object.entries(B).sort()))throw [n,d,A,B];cases++;sets+=2**((n-1)/2)}console.log({cases,sets})
```

## 2. The Pfaffian-H inequality reduces to prime tournaments

Use S_T=A-A^t for a tournament T. Define signed P(T)=Pf(S_T) for even order, and Pf([[S_T,1],[-1^t,0]]) for odd order, including P(empty)=1. Let Q be any tournament and T=Q[T_1,...,T_q] the ordered lexicographic substitution by nonempty tournaments; let O={i: |T_i| odd}. Then exactly
P(T) = P(Q[O]) product_i P(T_i).
Here each sign uses the displayed consecutive fiber order and the last border; absolute values are independent of labeling.

Proof in exterior algebra over Q. Each fiber V_i has volume form vol_i, internal bivector omega_i and u_i=sum of its coordinate vectors. The global bivector is sum omega_i + sum_(i<j) s_ij u_i wedge u_j. Expand its exponential (finite exterior algebra, with divided powers). Each external term uses a particular u_i at most once: two such terms vanish because u_i wedge u_i=0. For a top-volume contribution the external degree on fiber i must have the parity of |T_i|, hence zero for even fibers and one for odd fibers. The interior even-degree forms commute without sign; even blocks supply P(T_i) vol_i, odd blocks supply the coefficient of exp(omega_i) wedge u_i, also P(T_i). The remaining external matching signed coefficient is exactly Pf(S_Q[O]). If total order is odd, add a singleton final sink as the border; its external vector is used once, producing the bordered Pfaffian on O. This proves the signed equality, even for singular local bivectors. Squares recover the determinant factorization without a regularity assumption.

Every Hamilton path of Q, with independent Hamilton paths of each fiber concatenated in its order, produces a distinct Hamilton path of T, so H(T)>=H(Q) product H(T_i). Also H(Q)>=H(Q[O]): insert missing vertices one at a time in fixed order using the first legal insertion position (always exists in a tournament); the original subsequence distinguishes the paths. Consequently if H>=|P| holds for all fibers and for Q[O], it holds for T. Any minimum-order counterexample is nontrivial-module-free (prime under tournament modular decomposition), since collapsing a proper nonsingleton module makes both quotient and fiber strictly smaller. This is a reduction, not the unrestricted inequality.

Check 2422 deterministic mixed-parity small substitution instances (total order <=10), with exact recursive Pfaffian and subset Hamilton DP:
```js
function tournament(n,mask){let A=Array.from({length:n},()=>Array(n).fill(0)),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=(mask>>k++)&1?1:-1;A[j][i]=-A[i][j]}return A}
function pf(S,ids){if(!ids.length)return 1;return ids.slice(1).reduce((z,j,k)=>z+(-1)**k*S[ids[0]][j]*pf(S,ids.filter(v=>v!==ids[0]&&v!==j)),0)}
function P(S){let n=S.length,B=S.map(r=>r.slice());if(n%2){for(let r of B)r.push(1);B.push([...Array(n).fill(-1),0])}return pf(B,Array.from({length:B.length},(_,i)=>i))}
function H(S){let n=S.length;if(!n)return 1;let dp=Array.from({length:1<<n},()=>Array(n).fill(0));for(let i=0;i<n;i++)dp[1<<i][i]=1;for(let m=1;m<1<<n;m++)for(let i=0;i<n;i++)if(dp[m][i])for(let j=0;j<n;j++)if(!(m>>j&1)&&S[i][j]===1)dp[m|1<<j][j]+=dp[m][i];return dp.at(-1).reduce((s,x)=>s+x,0)}
function inflate(Q,F){let loc=F.flatMap((T,i)=>T.map((_,j)=>[i,j]));return loc.map(([i,a])=>loc.map(([j,b])=>i===j?F[i][a][b]:Q[i][j]))}
let seed=12345;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let checks=0;for(let w=0;w<2500;w++){let q=2+rand(4),F=Array.from({length:q},()=>tournament(1+rand(3),rand(8))),Q=tournament(q,rand(1<<(q*(q-1)/2)));if(F.reduce((a,f)=>a+f.length,0)>10)continue;let O=F.map((f,i)=>f.length%2?i:-1).filter(i=>i>=0),R=O.map(i=>O.map(j=>Q[i][j])),S=inflate(Q,F);if(P(S)!==P(R)*F.reduce((a,f)=>a*P(f),1))throw Error("Pf");if(H(S)<H(Q)*F.reduce((a,f)=>a*H(f),1))throw Error("H");checks++}console.log(checks);
```

## Cross-archive roots and limits

- [S67k recurrence taxonomy](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13): distinguishes cyclic trace from open Jacobsthal path transfer; here the reflected seam supplies a terminal multiplier that cannot be dropped.
- [Pfaffian-path Hopf coproduct S25f](https://github.com/eliottcassidy2000/math/commit/0746e3e5c12d852e4a4790a9b3a6df6f16fcf918): the named block top-volume condition gives a separate exact factorization, not a mere score moment.
- [Single mixed direction atlas source](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e6b6be84154a300d83fd): the separate marginals lose joint adjacency data; the parity projection and terminal mark recover them here.

The next joint step is (d,2d,3d), where a transfer must remember two consecutive transition bits; arbitrary d and e need a genuine joint orbit chart. Neither this recurrence nor the Pfaffian reduction resolves Gilbreath, Chan–Pak or the unrestricted H>=|P| conjecture.
