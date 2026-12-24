# Optimal proper-independent XOR repair on four and six sites, including odd depth

2026-12-24, transfer 6104. [Source balanced independent-marginal XOR construction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/hamilton_xor_uniform_proper_subset_independence_20261210/README.md). The source constructs an even-depth repair by pairing layers but does not claim minimal Pearson divergence. We solve that optimization for h=4,6 for every B>=2, odd or even, in the same shared-phase balanced XOR model.

Let Q be uniform on half-sets of h sites. Use reference P=Q^B; require every proper subset of layers to have product law and full XOR uniform on the parity coset determined by B h/2. Then the unique minimum-Pearson-divergence measure has
[
\chi²_{\min}=
\begin{cases}
3/[8^B+2(-4)^B],&h=4,\\
15/[24^B+8(-6)^B+6\cdot4^B],&h=6.
\end{cases}
]
It is exchangeable in all B layers. In particular h=4,B=4 costs 1/1536, compared with 1/1024 from independent pair weighting; h=4,B=3 costs 1/128 even though an even pairing no longer applies.

## Proof by the centered full tensor
Take S to run over the nontrivial even character representatives: at h=4 the three two-subsets containing one fixed site, at h=6 all fifteen two-subsets. Put m=|S|, t=h-1, chi_S(x)=(-1)^|S cap x|, g_S=t chi_S+1 on Q. Since E chi_S=-1/t, g_S is centered. Define H=sum_S product over layers i of g_S(X_i).

Let D=8^B+2(-4)^B or 24^B+8(-6)^B+6·4^B respectively. By exchangeability, the covariance matrix of the tensor monomials has constant row sum D. Indeed E g_S²=t²-1; at h=4 distinct representatives satisfy E g_S g_R=-4; at h=6 pairs meeting in one site have E g_S g_R=-6 (eight per row), disjoint pairs have +4 (six per row). For the latter sign use chi_(S delta R)=chi_complement times (-1)^3, not the h=4 rule. Thus E_P H²=mD.

The candidate density relative to P is 1-(-1)^B H/D. Nonnegativity holds directly since |H|<=m(t+1)^B. At h=4 the ratio is <=3/(2^B+2(-1)^B)<=1/2 for B>=2; at h=6 it is <=15/(4^B+8(-1)^B+6(2/3)^B)<1 for even B>=2 and odd B>=3. Its integral is one. Integrating out any one layer erases every term in H, giving all proper-subset independence.

For each nontrivial even character the XOR mean becomes zero: its product centered component has covariance with H equal to D/t^B, and its reference mean is (-1/t)^B. Odd characters have reference mean zero by complementation and are orthogonal to g_S (S even), so they also remain zero. The full XOR thus has the uniform law on its necessary parity coset, by character orthogonality. This proves feasibility at every depth including odd.

Now take any feasible density 1+f. Proper subset independence implies f is orthogonal to every function missing a layer. Expanding product g_S, the full XOR character constraint forces E_P[f product g_S]=-(-1)^B. Hence E_P[fH]=-m(-1)^B. Cauchy-Schwarz yields E f²>=m²/(mD)=m/D, with equality iff f is proportional to H in L². The candidate attains equality, proving uniqueness and optimality. The result concerns chi-square, not necessarily minimum KL divergence.

## Exact replay
All 169948 tuples for (h,B) in {4,6}×{2,3,4} verify the density, omitted-layer marginals, output coset uniformity, and Pearson equality in BigInt arithmetic.
```js
function pop(x){let n=0;while(x){n++;x&=x-1}return n}
for(let h of [4,6])for(let B of [2,3,4]){
 let t=BigInt(h-1),S=[];for(let i=0;i<h;i++)for(let j=i+1;j<h;j++)S.push((1<<i)|(1<<j));if(h===4)S=S.filter(x=>x&1);
 let m=BigInt(S.length),Q=Array.from({length:1<<h},(_,i)=>i).filter(x=>pop(x)===h/2),
 D=h===4?8n**BigInt(B)+2n*(-4n)**BigInt(B):24n**BigInt(B)+8n*(-6n)**BigInt(B)+6n*4n**BigInt(B),
 hist=new Map,om=Array.from({length:B},()=>new Map),ss=0n,total=0n;
 function add(M,k,v){M.set(k,(M.get(k)||0n)+v)}
 function rec(a){
  if(a.length<B){for(let q of Q)rec(a.concat(q));return}
  let s=0n;for(let mask of S){let p=1n;for(let q of a)p*=t*BigInt(pop(q&mask)%2?-1:1)+1n;s+=p}
  let w=D-(-1n)**BigInt(B)*s;if(w<0n)throw Error("negative");total+=w;ss+=(w-D)**2n;
  add(hist,a.reduce((s,x)=>s^x,0),w);for(let i=0;i<B;i++)add(om[i],a.filter((_,j)=>j!==i).join(","),w)
 }
 rec([]);let count=BigInt(Q.length)**BigInt(B);
 if(total!==D*count||hist.size!==1<<(h-1)||[...hist.values()].some(w=>w*BigInt(1<<(h-1))!==total)||om.some(M=>[...M.values()].some(w=>w!==D*BigInt(Q.length)))||ss!==m*D*count)throw Error([h,B])
}
```

Three archive lenses: [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64), [mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), [finite Fourier fibers](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df). The [peer random cyclic spectrum](https://github.com/eliottcassidy2000/each-problem/commit/3c171934dd1ee56f0419ab94d5f0db5caa72fc) has exact shared-energy dependence; here the centered full tensor is the *unique optimum*, despite all proper collections being independent. Beyond h=6 the even-character means occupy multiple Fourier levels and the corresponding Gram system is no longer scalar. No claim about unrestricted physical matching or Hamilton counts.
