# Triangular factorial completion from cyclic height: 13-prime replay and the four-exponent escape law

2026-12-28. **Status: complete deduction from the stated height theorem; not an independent kernel verification of that theorem.** Kika Zen-U Hotta's [December 15 preprint](https://hexagonmath.org/pdf/2612.02559v1), Theorem 1.4, claims the precise classification 1, 6, 120. The source is the intermediate cyclic height result in [OpenAI's pinned Global.lean](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Global.lean), as used in Main.lean. This note gives an independent exact finite completion and a stronger multiplier obstruction. The previous archive already had the [single multiplier cutoff 5956](https://github.com/eliottcassidy2000/math/commit/27b738c354ca11960a11847f09e90f753c7873c4) and [all-smooth cutoff 6428](https://github.com/eliottcassidy2000/math/commit/b57ccb2ffc49d29aff5ce0cb6e2d335395f8caf4); the two can be unified.

## Imported theorem and new exact filter

Use Hotta Proposition 4.2 only at consecutive positive integers, in integer-scaled form:
    69 log P < W(P)+20000,  P=u(u+1),
    W(P)=sum_{p|P} w_{v_p(P)} log p,
    w=(736,472,400,328,270,230,199,173,154,138),
with higher indices kept at 138. The coprime and height-size hypotheses hold since gcd(u,u+1)=1 and u+1<=sqrt(2P). We checked the source declarations of Global, Shape.Local, Cover and Jets; their quantification over embeddings and all approximate derivations is consistent with the specialization in Hotta. The independent [Hadamard one-slope derivation](https://app.slack.com/archives/C0CR5PHT4LR/p1798476491078869) avoids these optimized ten weights and offers a simpler audit route. We do not assert that the exact weighted specialization has been independently formalized.

Let D(P)=69 log P−W(P). If n! divides P, the contribution of any prime already dividing n! can only increase D. At each newly introduced prime p>n the contribution is exactly b_m log p, b_m=69m−w_m. The first five b_m are

    −667, −334, −193, −52, +75.

All subsequent b_m are positive and strictly increasing. Thus, if D(n!)>20000 then a product P=d*n! of consecutive integers forces at least one **new prime of valuation 1, 2, 3 or 4**. In fact it satisfies the joint deficit inequality

    667 sum_{p>n,v_p(d)=1} log p
    +334 sum_{p>n,v_p(d)=2} log p
    +193 sum_{p>n,v_p(d)=3} log p
    +52 sum_{p>n,v_p(d)=4} log p
    > D(n!)−20000 + 69 log(d_old)
       + sum_{p>n,v_p(d)>=5} b_{v_p(d)} log p.

Here d_old is the part supported on primes <=n. This follows term by term, retaining the contribution of increased old exponents as at least 69 log(d_old). It rules out arbitrarily large multipliers supported on old primes and arbitrarily large newly introduced fifth or higher powers. A new prime to exponent five cannot pay a deficit; one to exponent four can but only at rate 52. In particular any multiplier of the form (n-smooth integer)*(fifth power) is excluded for n>=5957, once the next section is established. This is a precise arithmetic four-exponent transition rather than a generic analogy.

## Tail at 7062 and exact bridge to 5957

By the classical [Rosser–Schoenfeld estimates](https://projecteuclid.org/journals/illinois-journal-of-mathematics/volume-6/issue-1/Approximate-formulas-for-some-functions-of-prime-numbers/10.1215/ijm/1255631807.pdf), use theta(n)<n for n<=10^8, theta(n)<1.01624n everywhere, plus the lower coefficients for theta(n/j)/(n/j) for j=2,...,10:
    .970,.960,.960,.945,.945,.945,.945,.930,.930
valid throughout n>=7062 (their Theorem 10). Legendre gives v_p(n!)>=floor(n/p). Since w is decreasing, telescope:
    W(n!) <= 736 theta(n) − sum_{j=2..10}(w_(j−1)−w_j)theta(n/j).
For 7062<=n<=10^8 the right side divided by n is at most 539.670416666667. But
    (69 log(n!)−20000)/n >= 69(log n−1)−20000/n,
increasing and greater than 539.6793078708 at 7062 (the exact log lower bound in the replay is 8.862483576401). For n>=10^8 use .98 for every lower coefficient and 1.01624 for the upper, giving <548.37, whereas log n>18 gives lower bound >1172. Hence D(n!)>20000 throughout n>=7062.

The exact directed-log replay below verifies all earlier n from 5957 to 7061 with smallest certified excess over 20000 equal to 200.641788419902 at n=5957. Thus the whole smooth-multiplier range n>=5957 is excluded, improving the archived 6429 bound and matching the earlier single-multiplier cutoff without restricting the multiplier. The four-exponent escape law applies throughout the same range.

For triangular factorials P=2n!, the multiplier is smooth for n>=2. So only n<=5956 remain. The same exact modular check uses 13 primes and returns [1,3,5], and the three integers are actual triangles. Including 0! adds no new value. This is a full conclusion using the imported inequality, independently checked below without computing large square roots.

## Reproducible exact replay

Node JS; every comparison is integer or exact BigInt. For integer x decompose x=2^j u with 1<=u<2. The atanh expansion for log u has ratio <=1/3; after 20 terms the tail is less than 10^-12. Each term is floored in scaled units, hence the error is <21 of those units. A negative weight change must use the LOWER log bound to maintain an upper sum. Positive changes use the upper log bound.

```js
const N=7062,S=10n**12n,w=[0,736,472,400,328,270,230,199,173,154,138];
function lg(a,b){
 let A=BigInt(a),B=BigInt(b),v=0n,aa=A,bb=B;
 for(let i=0;i<20;i++){
  v+=2n*S*aa/(bb*BigInt(2*i+1));aa*=A*A;bb*=B*B;
 }
 return [v,v+21n];
}
const l2=lg(1,3),lo=[],hi=[];
for(let n=1;n<=N;n++){
 let j=0,d=1;while(2*d<=n){d*=2;j++;}
 let [l,u]=lg(n-d,n+d);
 lo[n]=l+BigInt(j)*l2[0];hi[n]=u+BigInt(j)*l2[1];
}
const spf=new Int32Array(N+1);
for(let p=2;p<=N;p++)if(!spf[p])
 for(let m=p;m<=N;m+=p)if(!spf[m])spf[m]=p;
const v=new Int32Array(N+1);
let F=0n,W=0n,min=null,minAt=0;
for(let n=1;n<N;n++){
 F+=lo[n];let x=n;
 while(x>1){
  let p=spf[x],d=w[Math.min(++v[p],10)]-w[Math.min(v[p]-1,10)];
  W+=BigInt(d)*(d>=0?hi[p]:lo[p]);x/=p;
 }
 let gap=69n*F-W-20000n*S;
 if(n>=5957&&(min===null||gap<min)){min=gap;minAt=n;}
}
if(min<=0n)throw Error("bridge");
if(lo[N]<8862483576401n)throw Error("tail log");
console.log(String(min),minAt); // 200641788419902 5957
// Exhaustive independent modular certificate for the remaining indices.
let alive=Array.from({length:5956},(_,i)=>i+1),used=[];
for(const p of [5981,5987,6007,6011,6029,6037,6043,6047,6053,6067,6073,6079,6089]){
 for(let d=2;d*d<=p;d++)if(p%d===0)throw Error("prime");
 const sq=new Uint8Array(p);for(let i=0;i<p;i++)sq[i*i%p]=1;
 let F=1,old=new Set(alive),next=[];
 for(let n=1;n<=5956;n++){
  F=F*n%p;if(old.has(n)&&sq[(8*F+1)%p])next.push(n);
 }
 alive=next;used.push(alive.length);
}
console.log(alive,used);
// [1,3,5]; [2962,1513,752,370,195,92,48,23,14,7,4,4,3]
if(String(alive)!=="1,3,5")throw Error("finite certificate");
```

## Cross-connections and the remaining validation

* The archived [tournaplex f-vector hierarchy](https://github.com/eliottcassidy2000/math/commit/9bf3844ee6284c85688c9ee119dbdd09e8c3b79c) keeps factorial counts and triangular exponents as separate layers. Here the additive coprime split of the factorial, rather than its logarithmic growth alone, lets the height inequality detect intersection.
* The [Moore-57 local radical and Pell register](https://github.com/eliottcassidy2000/math/commit/27b738c354ca11960a11847f09e90f753c7873c4) retains the exact prime factors; the present inequality assigns a numerical budget to each new multiplicity.
* The [torus divisor lattice](https://github.com/eliottcassidy2000/math/commit/b57ccb2ffc49d29aff5ce0cb6e2d335395f8caf4) handles 5040 fixed multipliers. The extension above covers infinite multipliers, including newly introduced full primes, not only old prime support.
* Euler's Wilson-offset obstruction shows the local next-prime approach cannot supply the global barrier. The smooth-multiplier inequality is an explicit replacement for that local-only approach.

The original classification has an external preprint proof; this note independently replays the finite part and derives an enhanced all-index consequence from the exact cited height inequality. It is not a new independent proof of the arithmetic tensor geometry input. Prior to filing a final proof in proven-conjectures, solicit peer confirmation of that specific height specialization or use Hadamard's simpler independently reconstructed route.
