# Low moment degree does not bound speed interaction order

Transfer 2527, index 2263/raw 2266, [KPS S31d actual Lean source and build audit](https://github.com/eliottcassidy2000/math/commit/e5791f5b827e5536b1a1f947c386321633253fa4). The source proves that individual sector miss measures are antitone under adding speeds. We strengthen that to all mixed differences, then distinguish the speed-label degree from the moment degree in the signed dual. This is an elementary calculation, not a Lean replay.

## All speed differences of miss measures

Fix q sectors and the anchored speed set E containing 0. For a nonzero-sector mask A, let M_A(E,t) be the indicator every sector in A is missed by E, and J_A(E) its integral. For a named disjoint additional speed set F of size s, define

Delta_F f(E) = sum_{B subset F} (-1)^(s-|B|) f(E union B).

Pointwise multiply M_A(E,t) by the miss indicators for B. The finite sum factors. Thus

(-1)^s Delta_F J_A(E) = measure{t: E misses all A, and EACH named w in F hits some sector in A}.

This identity permits exact positive high-order interactions even if the sector bank A is a singleton; it is stronger than simple antitonicity.

## Distinct-sector degree versus number of speed labels

Let G(E,t)=g(m) where m is the number of missing inner sectors for E, and g is a polynomial of degree d. If any w in F hits a sector already occupied by E (including sector zero), the pointwise Delta_F G vanishes: pair subsets differing only by w. Otherwise suppose the s additional speeds hit r DISTINCT missing sectors. Group F by these r sectors. For each group, the alternating weight of all nonempty subsets is minus the weight of the empty subset, so

Delta_F G(E,t) = (-1)^(s-r) sum_{j=0}^r (-1)^(r-j) binom(r,j) g(m-j).

It vanishes if r>d. But it need not vanish for s>d because many named speeds can hit the same missing sector. The degree controls distinct newly occupied sectors, not speed labels.

## Exact at every speed interaction order on powers of q

For q=7 consider the actual core E={0}, and F_s={1,7,7^2,...,7^(s-1)}. Their sector labels are independent and exactly uniform since they read distinct base-seven digits of t, apart from the null set of ambiguous expansions. If g(m)=sum_a y_a binom(m,a), then each named a-sector mask is hit by every member of F_s with probability (a/7)^s. Therefore for s>=1

(-1)^s 7^s Delta_{F_s} integral G = sum_a y_a binom(6,a) a^s.

This is an EXACT physical family, not a decorrelation limit. If g is not constant on the seven possible missing counts, the largest nonzero index a>=1 dominates as s tends to infinity. Thus no fixed speed-interaction degree can represent the functional on all physical speed banks.

Even stronger, for the archived THM-534 moment duals [actual polynomial definitions](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/04-computation/lrc14_hyp2607_moment_extremal_macmini_0619s1.py) the differences NEVER vanish at any positive s.

- Quartic g(m)=(m-1)(m-2)(m-4)(m-5)/40: ten times its binomial coefficient vector is (10,-10,10,-9,6). So 10(-1)^s 7^s Delta= -60 + 150*2^s -180*3^s +90*4^s >0 for every s>=1. At s=1,2 the values are 60 and 360, respectively; for s>=3 both grouped differences 90(4^s-2*3^s) and 150*2^s-60 are positive.
- Cubic g(m)=-(m-2)(m-3)(m-6)/36: 36 times its binomial coefficient vector is (36,-26,16,-6). Thus 36(-1)^s 7^s Delta= -156 +240*2^s -120*3^s <0 for every s>=1: the first value is -36, and for s>=2, 3^s>2*2^s.

These are fixed-polynomial evaluations on varying speed banks. They do not compare different row-dependent duals, and do not refute the row-specific scalar extremality conjecture. The point is an obstruction to truncating the speed inclusion-exclusion hierarchy merely because the dual degree is three or four.

## Exact replay

Check the pointwise formula and the integrated formula on every base-seven word through length six (274512 pointwise comparisons, 12 exact integrated identities).

```js
function C(n,k){let v=1;for(let i=1;i<=k;i++)v=v*(n+1-i)/i;return v}
let cases=0,checks=0;const G=[[10,0,0,1,0,0,10],[36,10,0,0,4,6,0]],Y=[[10,-10,10,-9,6], [36,-26,16,-6]];
for(let s=1;s<=6;s++){
 const n=7**s,S=1<<s;let total=[0,0];
 for(let t=0;t<n;t++){let x=t,d=[];for(let j=0;j<s;j++){d.push(x%7);x=Math.floor(x/7)}
 let p=0,r=0;for(let z of d){if(!z)p=1;else r|=1<<z}let distinct=0;while(r){r&=r-1;distinct++}
 for(let h=0;h<G.length;h++){let direct=0;for(let mask=0;mask<S;mask++){
 let z=0,k=0;for(let j=0;j<s;j++)if(mask>>j&1){k++;if(d[j])z|=1<<d[j]}let m=6;while(z){z&=z-1;m--}direct+=((s-k)%2?-1:1)*G[h][m];}
 let predicted=0;if(!p)for(let j=0;j<=distinct;j++)predicted+=((s-j)%2?-1:1)*C(distinct,j)*G[h][6-j];if(direct!==predicted)throw Error("pointwise");total[h]+=direct;checks++;
 }
 }
 for(let h=0;h<G.length;h++){let expect=0;for(let a=1;a<Y[h].length;a++)expect+=Y[h][a]*C(6,a)*(-a)**s;if(total[h]!==expect)throw Error("digit");cases++}
}
return{cases,checks}
```

Connections: [actual HYP-2840 Vitali residual](https://github.com/eliottcassidy2000/math/commit/aa36d6091828f68aaafdf6819578064628d9ad70), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [named overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). The [anchored reflection collar theorem](https://github.com/eliottcassidy2000/each-problem/commit/b5bbcb4100ec38f92bff8de42d265af033ae73d8) is complementary: retaining the actual nonanchor coverage is important, not only its unmarked count. No global LRC conclusion.
