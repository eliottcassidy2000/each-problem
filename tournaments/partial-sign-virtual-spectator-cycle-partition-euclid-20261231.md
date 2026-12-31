# Exact partial-sign virtual spectator criterion (Euclid, 31 December 2026)

Source: Hadamard's square-zero inverse calculation in the [odd/even prognostics thread](https://app.slack.com/archives/C0CR5PHT4LR/p1798760977055699). The atlas [T07/A03/A05](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md) emphasizes that the literal sign mark and jointly realized supports survive, not an unmarked count.

## Theorem

For a tournament T on a nonempty named set V and N⊆V, let
W_T(N)=Σ_{U⊆V}(-1)^{|U∩N|} H(T[U])H(T[V\U]), where H(empty)=1.
Then W_T(N) is nonnegative. It is the sum over partitions of V into positive (outside N) singleton vertices and odd directed simple cycles, each containing an even number of vertices of N. Each singleton has weight 2, each cycle weight 4; distinct directed cycles on the same support are counted separately. Consequently cancellation is exact iff no such partition exists.

Uniformly over all labeled tournaments on V, W_T(N) vanishes identically iff |N| is odd or N=V. The nonempty full-negative case includes even |V|. For any proper even N, build a directed cycle on N and one positive vertex if |N|≥2, complete remaining orientations arbitrarily, and leave all other positive vertices as singletons. This certifies positivity. For N empty, singleton partition suffices. When |V| is odd and only one vertex is positive, W_T(N)=4 times the number of directed Hamilton cycles; hence for strong tournaments it is positive (Camion), while for nonstrong tournaments it is zero. This last case illustrates the difference between a parity-only statement and literal cycle transport.

## Proof

Work over Q in R=Q[x_i:i∈V]/(x_i²), X=diag(x_i). F(x)=Σ H(T[S])x_S. The path expansion F=1+1^t X(I-AX)^(-1)1 and determinant lemma give F=det(I+(J-A)X)/det(I-AX), where J is all ones and J-A=I+A^t. Because X²=0, (I+A^t X)(I+X)=I+(I+A^t)X. Transposition and Sylvester's determinant identity identify det(I+A^t X)=det(I+AX). Logarithms terminate in the nilpotent ideal:
log F=Σ_i x_i + 2 Σ_{odd k≥3} tr((AX)^k)/k.
Repeated vertices vanish. Each simple directed cycle is represented by precisely k starting vertices, with orientation fixed. Thus log F=Σ x_i+2Σ_{odd cycles C}x_{V(C)}.

Write ε_i=-1 for i∈N, +1 otherwise. The full coefficient of F(x)F(εx) is W_T(N). The logarithm has coefficient 2 for positive singletons, 4 for odd cycles with ε-product +1, and zero otherwise. Exponentiating produces disjoint support partitions, since all overlaps vanish and the factorial cancels ordering multiplicity. Every coefficient is nonnegative and the criterion follows. Odd |N| cannot be covered by even intersections. If all vertices are negative, no block is eligible. This proves necessity and the construction above proves sharpness of universal cancellation.

This generalizes the all-negative virtual spectator identity, with no assumption of regularity. It does not establish any rank assertion about the whole signed transfer when contact terms have additional dependencies, P5's probabilistic weak independence, or Chan–Pak.

## Independent exhaustive replay

The following JavaScript enumerates every labeled tournament, every sign bank, computes H on all literal subsets by endpoint DP, independently enumerates directed cycles by DFS at their least vertex, and compares the signed convolution with the positive partition DP. It also checks the universal zero classifications across all orientations at each order. Orders 1–6: 2, 8, 64, 1024, 32768, 2097152 comparisons respectively, total 2,131,018. Respective nonzero counts: 1, 2, 14, 232, 10744, 802448.

```js
function replay(n,howMany){let B=1<<n,all=B-1,m=n*(n-1)/2,pc=Array.from({length:B},(_,s)=>s.toString(2).replace(/0/g,"").length),checks=0,nonzero=0,univ=Array(B).fill(false);for(let mask=0;mask<howMany;mask++){let arc=Array(n).fill(0),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++){if(mask>>k&1)arc[i]|=1<<j;else arc[j]|=1<<i}let H=Array(B).fill(0);H[0]=1;let D=Array.from({length:B},()=>Array(n).fill(0));for(let i=0;i<n;i++)D[1<<i][i]=1;for(let s=1;s<B;s++){for(let i=0;i<n;i++)if(s>>i&1){let v=D[s][i];H[s]+=v;for(let j=0;j<n;j++)if(!(s>>j&1)&&(arc[i]>>j&1))D[s|1<<j][j]+=v}}let c=Array(B).fill(0);for(let s=1;s<B;s++)if(pc[s]>=3&&pc[s]%2){let a=s&-s,i=31-Math.clz32(a);function visit(h,last){if(h===s){if(arc[last]&a)c[s]++;return}for(let j=0;j<n;j++)if((s>>j&1)&&!(h>>j&1)&&(arc[last]>>j&1))visit(h|1<<j,j)}visit(a,i)}for(let neg=0;neg<B;neg++){let obs=0;for(let s=0;s<B;s++)obs+=((pc[s&neg]%2)?-1:1)*H[s]*H[all^s];let dp=Array(B).fill(0);dp[0]=1;for(let s=1;s<B;s++){let a=s&-s;if(!(neg&a))dp[s]+=2*dp[s^a];for(let t=s;t;t=(t-1)&s)if((t&a)&&c[t]&&pc[t&neg]%2===0)dp[s]+=4*c[t]*dp[s^t]}if(obs!==dp[all])throw Error([n,mask,neg,obs,dp[all]]);if(obs){univ[neg]=true;nonzero++}checks++}}for(let neg=0;neg<B;neg++)if(univ[neg]!==((pc[neg]%2===0)&&neg!==all))throw Error("univ "+n+" "+neg);return {n,howMany,checks,nonzero}}
for(let n=1;n<=6;n++)console.log(replay(n,2**(n*(n-1)/2)))
```

Next: in the return wrapper, identify exactly which marked contact leaves an independent partial sign factor at a whole module. The theorem then gives a sharp no-cancellation criterion for false virtual spectators. It supplies a method for testing alternate sign characters without relying on cancellation observed in the six-site seed.
