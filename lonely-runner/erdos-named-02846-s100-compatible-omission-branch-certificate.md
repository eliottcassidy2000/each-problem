# Transfer 564/5399 S100 — sixty compatible-omission leaves replace 2002 shape checks

Source: [klein S100](https://github.com/eliottcassidy2000/math/commit/22b14e486a62c0e49fc22fda056baf0eb888c0ef), actual [LyWindowEnum.lean](https://github.com/eliottcassidy2000/math/blob/22b14e486a62c0e49fc22fda056baf0eb888c0ef/04-computation/lean/TournamentH7/TournamentH7/LyWindowEnum.lean) read. The reported native_decide checks all 2002 k=10 shapes. This is an independent rational certificate, not a fresh Lean build. The [S99 omitted-support polynomial](https://github.com/eliottcassidy2000/each-problem/commit/987b57143adae696c069f6b903dd4a946039c39b) gave a loose grade-only bound at this degree. Named conditioning repairs it.

## Exact branching inequality

Let P(O)=sum_{R subset O} w_R where O is the size-5 omitted set of positive rates 1,...,14. The coefficients w_R are integrals of physical sector-carrier supports, scaled to denominator 90Q with Q=2522520. The cubic dual is 1−13 S1/18+4 S2/9−S3/6. For each phase cell and nonempty nonzero sector subset of cardinality 1,2,3, add respectively −65,40,−15 times cell length in units 1/Q to the coefficient of its union carrier. Discard carrier supports larger than five.

A partial decision fixes omitted sites I and retained sites J. On the remaining n sites there are d=5−|I| additional omissions. The conditioned coefficients are exactly w'_R=sum_{T subset I} w_{R union T} for R disjoint from I union J. For one more variable j, the retained branch takes w'_R, the omitted branch takes w'_R+w'_{R union {j}}. Thus the identity persists after each decision. Let M_h be the maximum conditioned coefficient on supports of size h, including zeros. Every admissible remaining set has exactly binom(d,h) h-subsets, so a valid upper bound is U=sum_h binom(d,h)M_h. At d=n use the exact sum. This proof is independent of the choice of next variable. Choose the next variable to minimize the larger of its two branch bounds, ties toward lowest remaining index.

At k=10 the recursion stops at **60 leaves, 119 visited nodes**, only 4 leaves containing one card. The leaves partition precisely 2002 cards. Maximum certified numerator across leaves is 136796485, denominator 227026800. This is less than 55/91; cross multiplication is exact. The two fixed variable orders instead need 117 and 130 leaves. There is no need to evaluate the functional individually at any of the other 1998 shapes. This is a certificate over compatible supports, not a claim about the minimal decision tree.

## Exact replay (integer phase cells and coefficient arrays)

```js
const B=14,Q=2522520,den=90*Q,d=5,cap=55;
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const S=new Set([0,Q]);
for(let e=1;e<=B;e++)for(let j=0;j<=7*e;j++)S.add(j*Q/(7*e));
const G=[...S].sort((a,b)=>a-b),w=new Float64Array(1<<B);
w[0]=den;
for(let i=0;i<G.length-1;i++){
 const a=G[i],b=G[i+1],R=Array(7).fill(0);
 for(let e=1;e<=B;e++)R[Math.floor(7*(e*(a+b)%(2*Q))/(2*Q))]|=1<<(e-1);
 for(let j=1;j<64;j++){
  const r=pop(j);if(r>3)continue;
  let m=0;for(let q=0;q<6;q++)if(j>>q&1)m|=R[q+1];
  if(pop(m)<=d)w[m]+=[0,-65,40,-15][r]*(b-a);
 }
}
const choose=(n,k)=>{let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a};
const upper=(w,d)=>{
 let a=Array(d+1).fill(-Infinity);
 for(let i=0;i<w.length;i++){let j=pop(i);if(j<=d)a[j]=Math.max(a[j],w[i]);}
 return a.reduce((s,v,j)=>s+choose(d,j)*v,0);
};
const split=(w,j,bit)=>{
 let a=new Float64Array(w.length/2),mask=(1<<j)-1;
 for(let i=0;i<a.length;i++){let k=(i&mask)|((i&~mask)<<1);a[i]=w[k]+(bit?w[k|(1<<j)]:0);}
 return a;
};
let nodes=0,leaves=0,one=0,cards=0,max=-Infinity,depth=0;
function go(w,d,n,h){
 nodes++;
 if(d<0||d>n)return;
 let u=upper(w,d);if(d===n)u=w.reduce((a,b)=>a+b,0);
 if(BigInt(u)*91n<=BigInt(den)*55n){
  leaves++;let c=choose(n,d);cards+=c;if(c===1)one++;
  max=Math.max(max,u);depth=Math.max(depth,h);return;
 }
 if(!n||d===0||d===n)throw Error("failure");
 let j=0,best=Infinity;
 for(let q=0;q<n;q++){
  let v=Math.max(upper(split(w,q,0),d),upper(split(w,q,1),d-1));
  if(v<best){j=q;best=v}
 }
 go(split(w,j,0),d,n-1,h+1);go(split(w,j,1),d-1,n-1,h+1);
}
go(w,d,B,0);
console.log(G.length-1,nodes,leaves,one,cards,max,depth);
if(nodes!==119||leaves!==60||one!==4||cards!==2002||max!==136796485||depth!==10)throw Error("certificate");
```

All cell positions and intermediate integer sums are exact in binary64 (total absolute integral weight at most 90Q+6·65Q+15·40Q+20·15Q, with conditional supports grouped, far below 2^53 even multiplied by the largest binomial). The midpoint sector computation has integer numerator and denominator 2Q, so rounding cannot cross a noninteger gap ≥1/(2Q). Final cap comparison is BigInt. This is an independent finite-window proof, not a universal Lonely Runner theorem.

## Crosswalk

* [Compatible branching only](https://github.com/eliottcassidy2000/math/commit/fe48aa18cdfe8d568bffbe0ce1b2e3a8671d8d1a): the bound is charged on admissible marks, not unrelated overlap faces.
* [Weighted Boolean-zeta uncertainty](https://github.com/eliottcassidy2000/math/commit/59d8fc42c44347ac39d0a301d898ba6893970fef): splitting the input along a marked bit yields the two transforms of the slices; the present operation is over signed integers rather than F2.
* [Moving clipping](https://github.com/eliottcassidy2000/math/commit/a59f1469643077faec9e53b117d033eab99e8874): conditioning uses a bound depending on the actual residual budget, not the original fixed cutoff.
* Cauchy's [Zeckendorf carry-budget hypergraph](https://github.com/eliottcassidy2000/each-problem/commit/3bc8a35f516773cba831e3c40a020c0c1c31a71b) keeps support choices in a group-ring product; our binary decision likewise keeps exact support compatibility before taking anonymous cardinality maxima. This is an analogous counting structure, not a Goldbach transfer.
