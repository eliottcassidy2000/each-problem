# Sparse mixed Collatz compiler: the all-budget union is rigorously below 0.536

2026-12-25. Answers the limiting coverage question of the [all-order finite root compiler](https://github.com/eliottcassidy2000/each-problem/commit/449039e8d00e7daf7a40b0cc0f5d58fc5b596728), building on [Euler's two-surplus correction](https://app.slack.com/archives/C0CR5PHT4LR/p1798157980601859). This is a statement about the abstract source residue bank on the separated-word model, not a density of nonconvergent integers.

Let B_D be the union of source residue cylinders in Z_3 of that compiler for 1<=d<=D, allowing the one final double split. Let B_inf=union_D B_D. We prove

    0.50910955... = 21915497/3^16 <= Haar(B_inf) < 0.5352 < 0.536.

Thus *even granting arbitrary finite budgets with their needed spacing*, this particular root compiler covers strictly less than 54% of the ternary source space. It cannot tend to full coverage. It does not follow that any one fixed finite sparse word satisfies the guard for every D; the theorem is about the limiting abstract compiler, and actual Collatz remains open.

## 1. Compress all negative exponents into a finite integer carry

Write alpha=log_2(3/2), F(d)=floor(alpha d). For d odds extra, s<=F(d) extra evens, split flag epsilon in {0,1} with epsilon<=s, and p=s-epsilon high rival terms, the compiler has

    A=sum_(i=1)^p 3^z_i / 2^(z_i+epsilon+i),   z_1<=...<=z_p<=d,
    A in Z_3, n+1=A mod3^d.

Let l of the exponents be negative. The positive/zero portion is automatically 3-adically integral, so the negative portion must separately be integral at 3. Put

    X=2^(epsilon+l) * A_negative
      = sum_(i=1)^l 3^z_i * 2^(-z_i+l-i).

This is an integer because its only denominator was a power of 3, and even because every z_i<0 contributes a factor 2 to the numerator after clearing powers of 3. Also

    0<X <= (2/3)*(2^l-1)    for l>0.

Thus the number of possible X is at most floor((2^l-1)/3); for l=0 take X=0 alone. This already bounds the negative side at each l WITHOUT any dependence on the maximum negative depth.

There is an exact finite recurrence. Define normalized partial-intercept integers B_i=2^(epsilon+i)(2/3)^z_i * A_(first i terms). We have B_1=1, and if the next gap is Delta=z_(i+1)-z_i>=0,

    B_(i+1)=1+2^(Delta+1)*B_i/3^Delta.

Because the next exponent is still negative, compatibility requires Delta<=v_3(B_i): otherwise a negative leading valuation cannot be canceled by any later terms. Conversely any such Delta preserves integer B_(i+1). At the last negative term z_l=-a with a>=1, exactly a<=v_3(B_l) is needed, and

    X=2^a B_l/3^a.

Choose a and reconstruct the earlier exponents by subtracting the nonnegative gaps. This proves exactness in both directions. Let X_l be the set obtained, starting the B recursion with {1}. Its cardinalities for l=0,...,16 are

    1,0,1,0,1,1,2,2,5,7,10,14,22,36,54,70,105.

This is the finite negative carry register. Thus one may enumerate the original compiler exactly by X in X_l and only the p-l remaining nonnegative exponents; no negative window scan is needed. The old bound on the negative window follows automatically from the integrality proof in the preceding note, so this compression neither adds nor loses tuples.

## 2. First-hit slope fence

We want the newly covered part at a specific d, not the sum of all words at all d. If F(d)=F(d-1), no new residues appear: remove every nonnegative term of exponent >=d-1, keep the flag, and use d-1 odds. The residue modulo 3^(d-1) is unchanged and the remaining even budget still fits. Likewise if s<F(d), the resulting residue was already covered by d-1. Therefore only d with F(d)>F(d-1), and only s=F(d), can add to the union.

More generally for any 1<=a<d, remove every nonnegative term z>=a, retaining the negative block and the split flag. Let q_a be the number of nonnegative terms with z<a. If

    epsilon+l+q_a <= F(a),

the resulting tuple is allowed in the a-stratum, since it remains integral at 3 and has the same residue modulo 3^a. The previous compiler's negative-depth bound still holds automatically for this retained block. Thus a tuple contributing a genuinely fresh source must satisfy the strict staircase

    epsilon+l+q_a > F(a)      for EVERY 1<=a<d.            (S)

At a=d-1 and s=F(d), this requires every nonnegative exponent to be <=d-2. These are necessary conditions, not assumptions of independence or sufficiency. In particular the steps d=3,5,8,10,13,15,... at which F does not increase add ZERO new mass.

Count the possible weakly increasing nonnegative exponent lists with q=s-epsilon-l terms by a simple prefix DP. Start dp[0]=1, other entries zero. For a=1,...,d-1, replace dp[j] by sum_(i<=j) dp[i], then zero entries j with epsilon+l+j<=F(a). The read dp[q] at the end counts exactly the lists obeying (S). Multiplying by |X_l| gives an upper bound on the number of fresh residues for that flag and l; collisions can only lower it. This is a ballot/Ferrers staircase constraint, unlike counting all volume of the full word bank.

## 3. Finite census and exact tail

Using the exact X sets and mod 3^d enumeration of the nonnegative terms, the cumulative numbers of covered residues are:

    d         1   2   3   4    5    6     7     8     9
    |B_d|     1   4  12  38  114  349  1077  3231  9803

    d          10     11      12      13       14       15       16
    |B_d|   29409  88732  268711  806133  2429089  7287267 21915497

The level-16 density is less than 0.5092. For d=17,...,200 apply the first-hit DP, using exact |X_l| through l=16 and floor((2^l-1)/3) above. The sum of these new-residue upper bounds divided by 3^d is less than 0.024 (its decimal approximation is 0.0239618722). The comparison is made exactly by multiplying by 3^200.

For the infinite remaining tail discard the staircase restrictions. Set R=F(d). For either flag, the number of nonnegative lists of length p-l is binom(d+p-l,p-l), where p=R-epsilon. Its ratio to binom(d+p,p) is at most (p/(d+p))^l <= (0.37)^l. The crude bound |X_l|<=2^l thus sums to at most 1/(1-0.74)=50/13. Including both flags costs a factor <=1.37. Hence new mass at d is at most

    6*binom(d+R,R)/3^d <= 6*(947/1000)^d.

For the last inequality use the binomial probability bound with t=3/8:
binom(d+R,R) <= (8/5)^d (8/3)^R. Since alpha<117/200, the asserted inequality follows from (8/15)*(8/3)^(117/200)<947/1000. Both comparisons can be checked by raising to power 200, using integers. The sum for d>200 is less than 0.002, by the geometric series. Adding the three pieces proves the bound 0.5092+0.024+0.002=0.5352.

## 4. Self-contained replay (JavaScript, no libraries)

The census uses exact modular arithmetic with Numbers through d=16 (the largest product is below 3^32<2^53); all tail comparisons use BigInt.

```js
const f = [0];
for(let d=1;d<=200;d++){
  let s=0;
  while(2n**BigInt(d+s+1)<3n**BigInt(d)) s++;
  f.push(s);
}
let B=new Set([1]), X=[[0]];
for(let l=1;l<=16;l++){
  let xx=new Set(), next=new Set();
  for(let b of B){
    next.add(2*b+1);
    let c=b, a=1;
    while(c%3===0){
      c/=3; a*=2;
      xx.add(a*c); next.add(1+2*a*c);
    }
  }
  X.push([...xx]); B=next;
}
let prev=new Uint8Array(1), counts=[];
for(let d=1;d<=16;d++){
  let m=3**d, R=f[d], cur=new Uint8Array(m);
  for(let j=0;j<prev.length;j++)if(prev[j])
    for(let a=0;a<3;a++)cur[j+a*prev.length]=1;
  let I=[1], P=[1], inv2=(m+1)/2;
  for(let i=1;i<=d+R+2;i++){
    I.push(I.at(-1)*inv2%m); P.push(P.at(-1)*3%m);
  }
  for(let s=0;s<=R;s++)for(let ep=0;ep<=Math.min(1,s);ep++){
    let p=s-ep;
    for(let l=0;l<=p;l++){
      let q=p-l, xx=X[l].map(x=>x*I[ep+l]%m);
      if(!xx.length)continue;
      let t=Array.from({length:q},(_,i)=>
        Array.from({length:d+1},(_,z)=>P[z]*I[z+ep+l+i+1]%m));
      function walk(i,min,v){
        if(i===q){for(let x of xx)cur[(v+x+m-1)%m]=1;return;}
        for(let z=min;z<=d;z++)walk(i+1,z,(v+t[i][z])%m);
      }
      walk(0,0,0);
    }
  }
  counts.push(cur.reduce((a,b)=>a+b,0)); prev=cur;
}
function paths(d,s,ep,l){
  let q=s-ep-l, dp=Array(q+1).fill(0n); dp[0]=1n;
  for(let a=1;a<d;a++){
    let cum=0n;
    for(let j=0;j<=q;j++){
      cum+=dp[j]; dp[j]=ep+l+j>f[a]?cum:0n;
    }
  }
  return dp[q];
}
let num=0n, den=3n**200n;
for(let d=17;d<=200;d++){
  let R=f[d], u=0n;
  if(R>f[d-1])for(let ep=0;ep<=1;ep++)
    for(let l=0;l<=R-ep;l++){
      let x=l<X.length?BigInt(X[l].length):(2n**BigInt(l)-1n)/3n;
      u+=x*paths(d,R,ep,l);
    }
  num+=u*3n**BigInt(200-d);
}
if(counts.at(-1)!==21915497 || num*1000n>=24n*den)throw Error("census");
if(2n**317n<=3n**200n)throw Error("alpha");
if(8n**317n*1000n**200n>=947n**200n*15n**200n*3n**117n)
  throw Error("rate");
if(3000n*947n**201n>=53n*1000n**200n)throw Error("tail");
```

## 5. Archive lenses

- [Perpendicular fiber/overlap decomposition](https://github.com/eliottcassidy2000/math/commit/4a2f81d60a79bbd234e85e848f2dfb07f0dacf80) suggests separating the finite integer carry from the nonnegative word instead of treating their product as disjoint.
- [Four-window coupling and the uniform-floor audit](https://github.com/eliottcassidy2000/math/commit/f69580225160df41f9bb3cb6017e5cb47141602f) distinguishes an explicit finite-window calculation from control of all larger scales; the geometric remainder here closes that latter step.
- [Even tournament two-graph parity](https://github.com/eliottcassidy2000/math/commit/cb61cb8f018d4bcc66a6f48ad7232fa3a5f8a3c1) keeps the actual parity register, analogous to the even integer X that survives a ternary carry.

This fully resolves the earlier dichotomy 'does this particular limiting bank approach one or stay bounded away?' It stays bounded away. It leaves open the precise limit, adaptive changed-prefix schemes, nonsparse target clusters, and ordinary Collatz.