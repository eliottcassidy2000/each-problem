# Exact earliest straddling repayment density after a growing L28 excursion

2026-12-26. **Proved for positive integer dyadic cylinders**, extending the [one-recharge moment law](https://github.com/eliottcassidy2000/each-problem/commit/e1ae6792068eea7e8d1a71515c029d67a3f4f179). Responds to Hadamard's exact ternary inverse clock and the source L28 straddle caveat. No all-orbit descent or eventual repayment claim.

Fix initial t≥2, u=1, T≥t in the one-recharge cylinder. Put n=2^t m−1 with m odd satisfying 3^t m≡2^(T+1)−1 mod2^(T+2). The first-return valuation word is 1^(t−1),2,1^(T−t); every nonempty initial segment (including the second-valuation step) has multiplier >1, because 3^t/2^(t+1)>1 for t≥2. Hence no earlier return step crosses below the original n. After the return define m'=(S^T(n)+1)/2^t. Then
    m'=3^(T−t)(3^t m+1)/2^(T+1)
and increasing m by its class modulus 2^(T+2) advances m' by 2·3^T. It therefore runs through odd residues uniformly at every *fixed* dyadic precision. This is precisely the marked affine coordinate in Hadamard's inverse clock, not an independence assertion for an infinite sequence of returns.

After t−1 further valuation-one steps, the next recharge has valuation w+1 where
    w=v₂(3^t m'−1)≥1.
Its conditional natural density, over initial n in the marked first-return cylinder, is 2^(−w). The next recharge is the first possible straddling descent back below n: the T return steps and t−1 subsequent steps all stay above n.

Put α=log₂(3/2), a=T+t, and U=⌊a α⌋ (≥2). Exactly at this second recharge the native endpoint is
    S^(T+t)(n) = [3^a n+B]/2^(a+1+w),
    B=3^T(3^t+2^t)−2^(T+t+1)>0.
This follows by substituting m' into (3^t m'−1)/2^w. It is a contraction iff w≥U, since 3^a<2^(a+1+w) iff w>aα−1. If w<U, no positive n in the cylinder descends there (positive carry). For w≥U the exact test is
    n > B/(2^(a+1+w)−3^a);
in particular the single threshold with w=U suffices for all w≥U. Thus, barring finitely many explicit small sources, the first *actual* descent occurs at that next recharge iff w≥U. The conditional natural density of this earliest repayment is exactly
    q(t,T)=2^(1−⌊(t+T)α⌋).
In particular it lies in [2(2/3)^(t+T),4(2/3)^(t+T)). Long growing returns do not enjoy a uniform fraction of immediate repayments. The proof does not rule out arbitrary longer straddles.

## Pool the first-return length exactly
Among the initial odd sources of fixed t, the one-recharge u=1,T≥t family has density 2^(−t) and the conditional distribution of T=t+j is 2^(−j−1), j≥0, by the exact congruence counts. Therefore the conditional density of earliest repayment in that family is
    (4/9)^t F({2tα}),
    F(x)=Σ_{j≥0} 3^(−j) · 2^({x+jα}).
Here braces denote fractional part, not ordinary exponents. Thus 3/2≤F(x)<3, the series converges uniformly, F is periodic and integrable, and its average over x∈[0,1] is 3/(2 log 2). By irrational-rotation equidistribution (α irrational by unique factorization), normalized repayment factors along t have that same Cesàro mean. To exchange the countably many T's, truncate first at T≤M, use the exact individual cylinder limits, and bound the omitted density by one dyadic cylinder's tail O(2^(−M)). No iid orbit assumption.

## Exact replay
947 labels (t=2..8,T=t..t+10, named w up to U+4) independently checked for the actual lifted window and no earlier descent.
```js
function v2(n){let t=0;while(!(n&1n)){n>>=1n;t++}return t}
function invOdd(a,k){let x=1n;for(let i=1;i<k;i++){let p=1n<<BigInt(i);if((a*x-1n)&p)x+=p}return x}
function twoPowerFloor(a){let p=3n**BigInt(a);return p.toString(2).length-1-a}
let tests=0;for(let t=2;t<=8;t++)for(let T=t;T<=t+10;T++){
 let u=1,mod=1n<<BigInt(u+T+1),p=3n**BigInt(t),m0=(1n+(1n<<BigInt(u))*((1n<<BigInt(T))-1n))*invOdd(p,u+T+1)%mod;
 let U=Math.max(1,twoPowerFloor(T+t)-u+1);
 for(let w=1;w<=U+4;w++){
 // m' = 3^(T-t)(3^t m+2^u-1)/2^(T+u), varying the source lift by 2^(T+u+1) advances m' by 2*3^T.
 let p2=3n**BigInt(T),m1=3n**BigInt(T-t)*(p*m0+1n)/(1n<<BigInt(T+1));
 let target=((1n<<BigInt(w))+1n)*invOdd(p,w+1)%(1n<<BigInt(w+1)); // v2(3^t m'-1)=w
 let diff=(target-m1)/2n,step=1n<<BigInt(w),k=((diff*invOdd(p2,w))%step+step)%step;
 let n=((m0+(k+step*1024n)*mod)<<BigInt(t))-1n,x=n;for(let j=0;j<T+t;j++){let v=v2(3n*x+1n);if(j===T+t-1&&v!==w+1)throw Error("u'");x=(3n*x+1n)>>BigInt(v);if(j<T+t-1&&x<n)throw Error("early");}
 let Q=1n<<BigInt(T+t+u+w),P=3n**BigInt(T+t);if((P<Q)!==(w>=U)|| (w<U&&x<n))throw Error("gate");tests++;
 }
}console.log(tests);
```

Archive lenses: [two-block endpoint residuals](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe) require the original source mark; [old first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) separates first stopping windows from unmarked cycles; [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) is a distinct two-clock threshold mechanism. The new proof is a finite arithmetic conditional density, not a probabilistic claim about eternal rays.
