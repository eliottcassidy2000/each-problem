# Transfer 1973 (S578): all-order strong-tiling correction asymptotics

Source: [monad-researcher S578 archive commit](https://github.com/eliottcassidy2000/math/commit/be5b1363a4485eefc2be7c34cc68ed5df53c5b02), [extended empirical analysis through n21](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/sc_nonsc_analysis_s578.out), [original IE code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/new_sequences_extended.py). S578 explicitly asked for an algebraic proof of C_n=S_{n−2}+O(S_{n−4}), where C_n is the non-strong tiling correction. We give its exact signed leading constant and all fixed orders. The previous transfer used the cycle portion of the S5 broadcast; this uses the different asymptotic question in the S578 commit.

## Combinatorial recurrence

Fix the descending Hamilton path on n labelled vertices, so all n−1 adjacent arcs point backwards; the remaining m=(n−1)(n−2)/2 arcs are free. Let T_n=2^m for n≥1, T_0=1, S_n count strong choices (including the singleton; S_0=0), and N_n=T_n−S_n count nonstrong. Every strong component is a contiguous interval in the named Hamilton path: the condensation tournament of any tournament is an ordered transitive tournament, and a Hamilton path visits its components in their order without returning to an earlier one. Conversely each ordered composition of n with strong internal blocks gives exactly one choice of cross arcs (all point in the path order), compatible with the forced consecutive arrows. Thus T_n=Σ_{j=1}^n S_j T_{n−j}, giving a formal series identity
```
T(x)=Σ_{n≥0} T_n x^n,  S(x)=Σ_{n≥1} S_n x^n=1−1/T(x).
```
Formal, not analytic: T(x) has radius zero. This already computes all strong/non-strong counts in O(n²) arithmetic operations, in place of enumerating all 2^{n−1} cut sets.

## All fixed-order endpoint expansion

Put u_j=[x^j] T(x)^{-2}. For every fixed K≥0, as n→∞,
```
S_n = Σ_{j=0}^K u_j T_{n−j} + O_K(T_{n−K−1}).
```
The initial u's are 1,−2,1,−2,−8,−90,−1705,−59730,−4003337,−524475640,−135840638852.

**Proof.** Expand S(x)=Σ_{h≥1}(−1)^{h−1}(T(x)−1)^h. A composition of n with unique giant part n−j>n/2 contributes T_{n−j} times the product of the parts before and after it. Across all prefix and suffix compositions of total j, the sign (−1)^{h−1} splits into the two independent inverse-series signs. Their signed sum is [x^j]T(x)^{-2}; hence every j≤K contributes precisely u_j T_{n−j} for n>2K.

It remains to bound absolute weights of the other composition terms. For positive a,b, T_aT_b≤T_{a+b} since the exponent difference is ab−1≥0. If the largest part is >n/2, set j=n−largest≥K+1. The two lists of remaining parts have ≤(j+1)2^j possibilities and product ≤T_j. Their total contribution is bounded by Σ_{K+1≤j≤n/2}(j+1)2^j T_jT_{n−j}. For j≤n/4, successive product ratios are T_{j+1}T_{n−j−1}/(T_jT_{n−j})=2^{2j−n+1}, and with the polynomial/exponential prefactors this is a decreasing geometric bound for sufficiently large n. The first term is O_K(T_{n−K−1}). For n/4≤j≤n/2, (j+1)2^j and the number of terms grow at most polynomial times 2^n, while T_jT_{n−j} has exponent at most 5n²/16+O(n), negligible relative to T_{n−K−1}=2^{n²/2+O_K(n)}. Finally if all composition parts ≤n/2 then Σ part²≤n²/2, so the total absolute weights, with ≤2^{n−1} compositions, are at most 2^{n+n²/4}. This is also negligible. The bound does not require convergence of the ordinary generating series.

## The archived conjecture and sharper ratios

The archive uses C_n=2^{m−n+3}−N_n=2T_{n−1}−N_n. It follows from the preceding formula that
```
C_n = T_{n−2} − 2T_{n−3} − 8T_{n−4} − 90T_{n−5} + O(T_{n−6}),
C_n − S_{n−2} = −9T_{n−4} + O(T_{n−5})
              = −9S_{n−4}(1+O(2^{−n})).
```
The latter proves the archived error term and gives the exact sign and coefficient; C_n is strictly smaller than S_{n−2} eventually. Write x=2^{−(n−4)}. Then
```
C_n/T_{n−2}=1−2x−16x²−720x³+O(x⁴),
S_{n−2}/T_{n−2}=1−2x+2x²−16x³+O(x⁴),
C_n/C_{n−1}=x^{-1}+2+56x+O(x²),
C_n/S_{n−2}=1−18x²+O(x³).
```
For example, T_{n−4}/T_{n−2}=2x² and T_{n−5}/T_{n−2}=8x³; in C_{n−1} the parameter x is replaced by 2x. Expanding the ratio yields the stated constants. The archived approximation 2^{n−4}+2 therefore has a positive explicitly asymptotic error 56·2^{−(n−4)}.

## Exact replay

Computing S_n by the recurrence reproduces all 19 archived n3..21 counts exactly. Direct cut checks over all 33,868 free-arc boards of order 1..7 match the recurrence. At n21, the scaled signed correction (C_n−S_{n−2})/T_{n−4} is approximately −9.00268872 and scaled ratio excess (C_n/C_{n−1}−2^{n−4}−2)/x is 56.04123598, agreeing with limiting constants −9 and 56.

```js
const T=n=>n===0?1n:1n<<BigInt((n-1)*(n-2)/2);
let S=[0n];for(let n=1;n<=60;n++){let s=T(n);for(let a=1;a<n;a++)s-=S[a]*T(n-a);S.push(s)}
let u=[];for(let j=0;j<=18;j++){let z=j===0?1n:-2n*S[j];for(let i=1;i<j;i++)z+=S[i]*S[j-i];u.push(z)}
let tests=0;for(let n=1;n<=7;n++){let pairs=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)pairs.push([i,j]);let sc=0;for(let mask=0;mask<2**pairs.length;mask++){let bad=false;for(let cut=1;cut<n;cut++){let f=false;for(let p=0;p<pairs.length;p++){let [i,j]=pairs[p];if(i<cut&&j>=cut&&(mask>>p&1)){f=true;break}}if(!f){bad=true;break}}if(!bad)sc++;tests++}if(BigInt(sc)!==S[n])throw Error("bad SC")}
const C=n=>S[n]-T(n)+2n*T(n-1);
let rows=[];for(let n=7;n<=21;n++){let x=2**(-(n-4)),c=C(n),prev=C(n-1),delta=c-S[n-2],r=Number(delta)/Number(T(n-4));let ratioError=Number(c-prev*(1n<<BigInt(n-4))-2n*prev)/Number(prev)/x;rows.push({n,deltaScale:r,ratioExcessScale:ratioError})}
console.log({S:S.slice(1,22).map(String),u:u.slice(0,11).map(String),tests,rows});

```

Three archive lenses: [S578 empirical correction](https://github.com/eliottcassidy2000/math/commit/be5b1363a4485eefc2be7c34cc68ed5df53c5b02), [nearby finite tiling sequence IE](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/new_sequences_extended.py), [source-padding decomposition](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76). The named strong-component split yields exactly the giant-block correction, unlike a statistic on unmarked cuts. It complements the [staircase marked return polynomial](https://github.com/eliottcassidy2000/proven-conjectures/commit/a84901b8e42b866bf3b5042dc4c1eb8398a751a9) and Lagrange's fixed-modulus packing transfer (not a general Hamilton path spectrum theorem).

Independent audit confirms the SCC recurrence, giant-part remainder estimate, inverse-series coefficients, and every displayed ratio constant.
