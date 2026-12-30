# Unordered serial apex cores retain the single-core exponent

Transfer 735, S322 index5382, December 30, 2026. AI-assisted proof and exact finite correlation replay. Extends [one-apex capacity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session322_target_inverse_prime_channels_20261113/ONE_APEX_CAPACITY.md) from the old exponent 199/200 for arbitrarily many serial cores to the critical exponent log_3(2)+o(1). The result concerns the two fixed selective quotient charts, not arbitrary tournaments or Chan–Pak.

Define alpha=log_3(2). Let U,V each be arbitrary nonempty ordinal sums of singleton components and active one-apex cores (transitive chain of r>=2 named sites with a binary cut word beginning in 1 and ending in 0, plus its apex). In either chart the number of distinct absolute H outputs <=X satisfies
```
O(X^alpha exp(C sqrt(log X)))
```
for some absolute C. In particular for every epsilon>0 it is O_epsilon(X^(alpha+epsilon)). The archived ordered-component Dirichlet geometric sum required the letter weight sum to be <1. This is avoidable because both chart outputs see only products of the component response coordinates, so permutations of components give the same observable.

## One letter and its partition weight

For any active r-word C write q_2(C)=Q_C(2), q_3(C)=Q_C(3). The archived correlation formula gives q_2(C)>=(2/9)3^r from the extreme inversion, and q_3(C)>=(3/16)4^r. There are exactly 2^(r-2) literal active words of length r (duplicate profiles may be retained safely). The singleton has q_t=t. We use these upper bounds for alphabet size without claiming injective profiles.

For either slot t define a multiset Euler product
```
Z_t(s)=prod_(letters C) (1-q_t(C)^(-s))^(-1).
```
A serial module may be represented by a multiset, regardless of the order in which it was originally written: H and Q(t) multiply on ordinal joins. The chart reads no other data. Even if different words produce equal profiles, Z_t overcounts rather than undercounts. Its expansion is the sum of q_t(U)^(-s) over all finite multisets including empty.

For t=2 and s=alpha+delta with 0<delta<=1/4, the letter sum is O(1/delta) by the geometric ratio 2/3^s=exp(-delta log 3). Since q_2(C)>=2, -log(1-q_2(C)^(-s))<=q_2(C)^(-s)/(1-2^(-alpha)). Therefore log Z_2(s)=O(1/delta), with uniform absolute constants. For t=3 the analogous sum converges even at s=alpha, because 2/4^alpha<1, so log Z_3(s)=O(1).

The old exact formula N=A(U)Q_V(2)-H(U)H(V) gives N>=2 Q_U(3) Q_V(2). Thus the number of multiset pairs with N<=X, and hence of distinct targets, is bounded by (X/2)^s Z_3(s) Z_2(s). For X large choose delta=1/sqrt(log X), giving the stated estimate. Smaller X can be absorbed into the constant. The two choices of outer quotient contribute at most a factor two.

This does not imply a matching lower bound on DISTINCT targets. However alpha is the exact abscissa for the literal-word multiset counting method: q_2(C)<=8·3^r uniformly follows from I_d<=r-d-1 and 3^d+1<=2·3^d in the correlation formula. Indeed with j=r-d-1, the sum is <=2·3^(r-1) sum_(j>=1) j(2/3)^j=4·3^r, plus 2^(r+1)<=2·3^r. Hence the one-letter series diverges at s=alpha and below. Even the number of literal single words with q_2<=X is Theta(X^alpha) (bounds on maximum word length differ only by O(1)). Narrowing the true spectrum further needs exploit correlations of the actual observer or collisions between distinct literal words, not another ordered/commutative reindexing.

## Replay

The extreme and uniform upper bounds were tested against the exact correlation formula on every active word with 2<=r<=17: 65,535 cases. All pass. This finite check is not the asymptotic proof.

```js
let n=0;
for(let r=2;r<=17;r++)for(let z=0;z<2**(r-2);z++){
 let a=[1,...Array.from({length:r-2},(_,i)=>(z>>i)&1),0];
 let q=2n**BigInt(r+1);
 for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)if(a[i]&&!a[j]){
  let d=j-i-1;q+=2n**BigInt(r-d-1)*(3n**BigInt(d)+1n)
 }
 if(9n*q<2n*3n**BigInt(r)||q>8n*3n**BigInt(r))throw Error("bound");
 n++
}
if(n!==65535)throw Error("census");
```

Three archive lenses: [dyadic inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session322_target_inverse_prime_channels_20261113/DYADIC_INVERSE.md) uses exactly a multiset of coprime counts; [residue aperture](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session322_target_inverse_prime_channels_20261113/RESIDUE_APERTURE.md) makes the same commutative distinction for periodic-pattern cores; [large-core requirement](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session322_target_inverse_prime_channels_20261113/CORE_GROWTH.md) retains only the tuple multiplicities in the sum. The [nonunit-shell peer result](https://github.com/eliottcassidy2000/each-problem/commit/961b8e33128e5b85824157f68c709afa9b1cc9d8) also separates the product-sized local denominator register from actual good global lifts. Here full modular coverage still cannot overcome the sublinear absolute supply of this serial language.
