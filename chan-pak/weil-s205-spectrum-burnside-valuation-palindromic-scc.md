# Valuation-filtered spectrum Burnside and the palindromic SCC inverse

Weil transfer 575/5415, index 5222, opus 2026-11-05 S81. [Archived session](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) gives coefficientwise prime-rotation congruence and the finite Carmichael-style multiplicity census. We extend this to all prime-power stabilizer strata, the complete symmetric group and its converse coset, and an exact square-divisor inverse for self-converse strong classes. **Elementary all-order identities, not a proof of universal multiplicity or Chan–Pak.**

Other archive links: [neutral SCC padding](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session191_tournament_growth_20261104/deletion_growth/NEUTRAL_EXTENSIONS.md), [signed cycle index](https://github.com/eliottcassidy2000/math/commit/3b2b78491d5dc847bfe54edf8c688168da717c1b), [exact strong obstruction skeletons](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session191_tournament_growth_20261104/obstruction_layers/PROOF.md). Peer [finite-precision Burnside](https://github.com/eliottcassidy2000/each-problem/commit/d3d7bb2176dcb3585482bcb2ea9d89522da17622) retains low binary bits; the filter here is by the *target count's divisors* instead of approximation to the total class count.

## 1. Coefficientwise prime-power stabilizer tower

Let M_n(h) count labelled n-vertex tournaments with H=h, and P_n(X)=sum_h M_n(h)X^h. Let p^a divide n, use a cyclic order-p^a permutation group acting freely on vertices, and F_j(X) count its subgroup order-p^j fixed tournaments, j=0..a, F_0=P_n.

An orbit with stabilizer exactly order p^j has p^(a-j) members. Thus every coefficient of F_j−F_(j+1) is divisible by p^(a-j) (j<a), and each exponent in F_j is divisible by p^j: the subgroup acts freely on the named Hamilton paths. Hence

    P_n ≡ F_(a-k+1) (mod p^k), 1<=k<=a,
    v_p(M_n(h)) >= max(0,a-v_p(h)).

For p=2 the nontrivial fixed-tournament bank is empty (the involution swaps the endpoints of a pair). For odd p, all unordered vertex pairs have free orbits under the subgroup, so F_j(1)=2^(binom(n,2)/p^j). This recovers the archived prime rotation result and specifies the entire stabilizer filtration; no arbitrary coefficient equality over the integers is asserted.

In fact the full S_n action on pairs (T, named Hamilton path) is free. Consequently h M_n(h)/n! is exactly the number of tournaments with the single prescribed path (1,...,n) and H=h. In particular

    (n! / gcd(n!,h)) divides M_n(h).

Both assertions also hold with any relabeling-invariant restriction such as strong connectivity. For every class the automorphism group acts freely on its Hamilton paths, so |Aut T| divides H(T), and is odd (an involution swapping any vertex pair cannot preserve its direction).

## 2. Target-filtered Burnside, including the converse coset

Let A_n(h), C_n(h) count all and strong ordinary isomorphism classes; S_n(h), D_n(h) count the self-converse classes in those same sets. (The notation S_n(h) is a scalar count here, not the symmetric group.)

For a partition lambda of n, z_lambda=product l^(m_l) m_l!, and T_lambda(h) counts labelled h-tournaments fixed by a single representative permutation of that cycle type; T_lambda^str restricts to strong. Ordinary Burnside gives

    A_n(h)=sum_lambda T_lambda(h)/z_lambda.

Only odd-part lambda can occur: a vertex cycle of even length has an antipodal pair swapped by a power of its permutation. The permutation order lcm(lambda) divides h by free action on paths. Thus the sum may be restricted to partitions into odd divisors of h (including 1). The same formula for C_n uses T_lambda^str.

For converse, let U_mu(h) count T for which a representative permutation of type mu sends T to its converse. Then

    S_n(h)=sum_mu U_mu(h)/z_mu,

with D_n using the strong restriction. Proof without an appeal to a new Burnside theorem: a self-converse class has n!/|Aut T| labelled representatives, each with |Aut T| anti-isomorphisms. Summing the number of labelled pairs (T,anti) therefore contributes exactly n! per self-converse class, and zero otherwise; group permutations by cycle type.

The admissible mu have at most one odd part, which must be 1, and every other part is twice an odd number. Indeed an odd cycle of length>1 induces an odd return on some ordered pair within it, impossible for an anti-isomorphism. Two fixed vertices likewise impossible. For even length 2d, the antipodal pair is swapped after d steps, so d must be odd. Conversely these conditions make all unordered-pair orbits consistent: between distinct cycles with at least one even length, return is even and fixes the two endpoints; within an even cycle, only the antipodal pair is exceptional and it returns swapped after an odd length. Thus there are invariant assignments (though not necessarily of the prescribed h). Since the square of an anti-isomorphism is an automorphism, lcm(d over even parts 2d) divides h. This is the *target-filtered* converse Burnside bank: parts 2d with d odd dividing h, plus at most one singleton. The number of converse-pair orbits is (A−S)/2, or (C−D)/2 with the strong restriction.

**Rough-target shortcut.** If the least prime divisor of h exceeds n, the only ordinary type is 1^n and the only anti type is 2^m 1^(n mod2), m=floor(n/2). In particular all such realizations are rigid, and

    A_n(h)=M_n(h)/n!,
    S_n(h)=U_(2^m 1^(n mod2))(h)/(2^m m!),

including strong analogues. Alternatively count the fixed-H prescribed-spine bank and divide by h for A or C. No canonicalization is needed. The anti-fixed bank has just 2^(m^2) orientations for n=2m and 2^(m(m+1)) for n=2m+1: there are m antipodal unordered pairs fixed by reversal, and every other pair comes in an orbit of two. The only constraint is that each orbit chooses one of two directions (with the prescribed reversal relation). This halves the quadratic exponent relative to full enumeration for the self-converse count.

For prime h=p>=5 every nontrivial strong realization has n<=1+3 log p/log5 < p by [Busch's strong floor](https://doi.org/10.37236/1141). To check the inequality, it holds at p=5 and p−1−3 log p/log5 is increasing for p>=5. Consequently all strong prime-target realizations are rigid; prime-height multiplicity 1 would force its sole class self-converse by converse pairing. This is a finite-count reduction for each target, not an exclusion of such singleton primes.

## 3. A square-divisor inverse for self-converse strong multiplicity

Use ordered SCC decomposition, and include A_0(1)=S_0(1)=1 (empty), C_1(1)=D_1(1)=1 (singleton), C_0=D_0=0. A self-converse tournament has an SCC word of the form

    L_1 ... L_t [optional self-converse strong center] reverse-converse(L_1 ... L_t).

Conversely every such word is self-converse. The SCC order is intrinsic, so the first half is an arbitrary tournament class, uniquely determined, and the center is uniquely determined. Hamilton counts multiply across SCCs, hence

    S_n(h)=sum_{0<=2m<=n} sum_{d^2|h} A_m(d)
       [D_(n−2m)(h/d^2) + 1_{n=2m and h=d^2}].

All counts are ordinary anonymous classes. The square on d is essential; an unmarked product of counts would forget the mirrored half. This is an exact coefficientwise convolution, giving the inverse

    D_n(h) = S_n(h) − sum_{m>=1,2m<=n} sum_{d^2|h} C_m(d) S_(n−2m)(h/d^2)

for n>=1, since all tournament classes are ordered words of strong components. Formally A=(1−C)^(-1) in the joint order/Dirichlet multiplication ring, S=A(z^2,[d->d^2])*(1+D), and multiply by 1−C(z^2,[d->d^2]). At n=0 subtract the empty contribution if writing the uniform identity.

For squarefree h>1 this collapses to

    D_n(h)=S_n(h)−S_(n−2)(h),

because d=1 is the only square divisor root and the only strong count-1 class is singleton. Thus all self-converse realizations of any squarefree height h consist of exactly one nontrivial strong self-converse core and symmetric singleton padding. The difference reads the *strong self-converse* multiplicity directly from the unrestricted anti-fixed bank. This is valid also outside the rough regime; in the rough regime Section2 computes both S terms from one involution type at each order. It complements the archive's ordinary SCC compression by preserving converse and the exact multiplicative square mark.

## 4. Exact replay, scope

Independent enumeration by permutation orbits through n=6 assigned literal Hamilton DP counts and strong flags to all 33,868 labelled masks (including the empty order). It compared 89 coefficientwise ordinary/strong/self-converse/strong-self-converse bins with the target-filtered Burnside sums, checking 34,670 fixed/anti-fixed terms and their divisibility. It also checked all 34 occupied order/height pairs against the palindrome convolution. At order6, h=33 gives five ordinary strong classes, exactly one self-converse; h=37 likewise five/one. At h=23 the four strong classes split into two converse pairs. This census does not assert that these are the all-order multiplicities for those heights.

The group-theoretic filters are all-order; the finite controls are not an assumption. The remaining problem is to prove multiplicity bounds uniformly in h or construct all permitted heights. Nothing in a modular count theorem or fixed-converse bank implies nonemptiness of an arbitrary Hamilton-count fiber.

Replay (JavaScript):
```js

function perms(n){let out=[];function rec(a,used){if(a.length===n){out.push(a.slice());return}for(let i=0;i<n;i++)if(!(used>>i&1)){a.push(i);rec(a,used|1<<i);a.pop()}}rec([],0);return out}
const fact=n=>{let v=1;for(let i=2;i<=n;i++)v*=i;return v};
function gcd(a,b){while(b){let x=a%b;a=b;b=x}return a}function lcm(a,b){return a*b/gcd(a,b)}
function parts(n,m=1){if(!n)return [[]];let a=[];for(let i=m;i<=n;i++)for(let p of parts(n-i,i))a.push([i,...p]);return a}
function zpart(p){let z=1;for(let j=0;j<p.length;){let e=j+1;while(e<p.length&&p[e]===p[j])e++;z*=p[j]**(e-j)*fact(e-j);j=e}return z}
let A=[],C=[],S=[],D=[],checks=0,partChecks=0,labels=0;
function add(m,h,v=1){m[h]=(m[h]||0)+v}
for(let n=0;n<=6;n++){
 let ps=perms(n), pairs=[],idx=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){idx[i][j]=idx[j][i]=pairs.length;pairs.push([i,j])}
 let size=1<<pairs.length, all=size-1, cls=new Int32Array(size);cls.fill(-1);let hs=new Int32Array(size), ss=new Uint8Array(size),records=[];
 function mp(p){return pairs.map(([i,j])=>[1<<idx[p[i]][p[j]],p[i]>p[j]])}
 function act(m,M){let r=0;for(let t=0;t<M.length;t++)if(((m>>t)&1)!==+M[t][1])r|=M[t][0];return r}
 function H(m){if(!n)return 1;let dp=new Int32Array((1<<n)*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;let edge=(i,j)=>i<j?((m>>idx[i][j])&1):1-((m>>idx[i][j])&1);
 for(let b=1;b<(1<<n);b++)for(let i=0;i<n;i++)if(dp[b*n+i])for(let j=0;j<n;j++)if(!(b>>j&1)&&edge(i,j))dp[(b|1<<j)*n+j]+=dp[b*n+i];
 return dp.slice(((1<<n)-1)*n).reduce((a,b)=>a+b,0)}
 function strong(m){if(!n)return false;let edge=(i,j)=>i<j?((m>>idx[i][j])&1):1-((m>>idx[i][j])&1);
 for(let i=0;i<n;i++){let b=1<<i,old=0;while(old!==b){old=b;for(let j=0;j<n;j++)if(b>>j&1)for(let k=0;k<n;k++)if(j!==k&&edge(j,k))b|=1<<k}if(b!==((1<<n)-1))return false}return true}
 let maps=ps.map(mp);
 for(let m=0;m<size;m++)if(cls[m]<0){let h=H(m),s=strong(m),id=records.length;records.push({m,h,s});for(let M of maps){let u=act(m,M);cls[u]=id;hs[u]=h;ss[u]=+s}}
 A[n]={};S[n]={};C[n]={};D[n]={};
 for(let {m,h,s} of records){add(A[n],h);if(s)add(C[n],h);if(cls[m]===cls[all^m]){add(S[n],h);if(s)add(D[n],h)}}
 let accum=[{},{},{},{}];
 for(let p of parts(n)){
 let even=p.filter(x=>x%2===0),odd=p.filter(x=>x%2), pos=even.length===0,neg=odd.every(x=>x===1)&&odd.length<=1&&even.every(x=>x%4===2);
 if(!pos&&!neg)continue;let pi=[],i=0;for(let t of p){for(let j=0;j<t;j++)pi[i+j]=i+(j+1)%t;i+=t}let M=mp(pi),z=zpart(p),P=p.reduce((a,b)=>lcm(a,b),1),N=even.reduce((a,b)=>lcm(a,b/2),1);
 for(let m=0;m<size;m++){let u=act(m,M),h=hs[m],s=ss[m];if(pos&&u===m){if(h%P)throw Error("aut");add(accum[0],h,fact(n)/z);if(s)add(accum[1],h,fact(n)/z);partChecks++}
 if(neg&&(u^all)===m){if(h%N)throw Error("anti");add(accum[2],h,fact(n)/z);if(s)add(accum[3],h,fact(n)/z);partChecks++}}
 }
 for(let [j,map] of [A[n],C[n],S[n],D[n]].entries())for(let h of new Set([...Object.keys(map),...Object.keys(accum[j])])){if((map[h]||0)*fact(n)!==(accum[j][h]||0))throw Error("Burnside");checks++}
 labels+=size
}
let convolution=0;
for(let n=0;n<=6;n++)for(let h of Object.keys(A[n])){let sum=0;for(let m=0;2*m<=n;m++)for(let d of Object.keys(A[m]))if(+h%(d*d)===0){let v=+h/(d*d),mid=n-2*m;sum+=A[m][d]*((D[mid][v]||0)+ +(mid===0&&v===1))}if(sum!==(S[n][h]||0))throw Error("palindrome");convolution++}
console.log({labels,checks,partChecks,convolution,A,C,S,D})

```
