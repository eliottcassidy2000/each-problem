# S650: exact two-reset classification in Moon-minimal tournaments, multiplication and renewal law

Status: completed scoped tournament theorem, independently audited. Uses the established odd-cycle packing formula and known integer-zero theorem for Tribonacci. It does not imply general prime-height coverage or Chan–Pak.

## Source and antecedents

Read [S650](https://github.com/eliottcassidy2000/math/commit/182b49e355103beaaea41a462f34c791c6020ddf), HYP-2226, source, reflection and output. Reversing the long edge of a transitive tournament yields c3=n−2, all triangles on a marked boundary edge. S649 already handled the Euler polynomial. Here we refine the triangle-minimal tournament side, not the Heegner theorem itself.

The classical Moon-minimal strong (`c3=n−2`) or upset family and its 2^(n−4) classes were derived in our [transfer 514](https://github.com/eliottcassidy2000/each-problem/commit/97c84db4597fe0e142aacc4f2a1a48eb46b00dff), crediting [Burzio–Demaria, J. Graph Theory (1990)](https://doi.org/10.1002/jgt.3190140606). There, a normalized chart has free word w∈{0,1}^{n−4}, fixed frame 10,w,01. The marked ascending indices form the unique upward chain; every directed cycle uses a contiguous ascending chain interval and a descending chosen subset of its holes. The literal vertex-disjoint odd-cycle packing recurrence gives at fugacity 2:
    v=(1,1,1)^t, r=(1,2,2),
    M0(F,E,O)=(F,E+O,E+O),
    M1(F,E,O)=(F+2E,O,E+F),
    H(w)=r M_w v
with maps applied left-to-right as symbols are read. We use this exact proved compiler, not a model fit. Read satisfies H≥5 and is nondecreasing under appending a bit: the increments are 2E+2O and 2F+2E respectively, and each read is at most three times its predecessor.

## 1. Exact multiplicative separator and strong multiplication

M0 M1 M0(F,E,O)=(F+2E+2O)v=v r(F,E,O). Thus for ANY words u,w,
    H(u 010 w)=H(u) H(w).
The resulting one tournament is strong and Moon-minimal, on n1+n2−1 sites if the original charts had n1,n2 sites. This saves one vertex relative to ordinal sum and retains strongness. Iterated products save one per additional factor. The prefix 10 applies M0M1 to v, giving 3v; prefix 010 gives 5v. Thus H(10w)=3H(w) at cost two new vertices and H(010w)=5H(w) at cost three. In particular all products 5^a3^b with a≥1,b≥0 are realized by strong Moon-minimal tournaments of order 3a+2b+1 (start at H(empty)=5, n=4). This is a special family, not all odd integers.

If any chart contains 010 u 010, the exact separator identity makes H(u) a divisor. For a uniform word of length N=n−4, test disjoint windows of length d=|u|+6 for this specific pattern. They are independent with success probability 2^−d. Therefore for any prime q|H(u),
    Pr(q∤H(w)) ≤(1−2^−d)^floor(N/d).
For one infinite iid word, almost surely liminf v_q(H(w_N))/N≥v_q(H(u))·2^−d/d by the binomial strong law and repeated factorization of disjoint occurrences. For instance H(empty)=5 and H(1)=9 give explicit q=5 and q=3. This shows typical upset heights accumulate fixed factors; not that every prime can divide one.

## 2. Complete rank-one classification of the binary compiler

After any zero, the state lies in E=O. Compress the intervening map from one zero to the next into
    A_j= (F,E) ↦ (first coordinate, second coordinate) of M0 M1^j(F,E,E).
For j=0,1,2 its determinant is 2,0,−4. Because A_j is the restriction/projection of M1^j, its determinant is a matrix coefficient of ∧²M1^j. The matrix M1 has determinant1 and characteristic polynomial λ³−λ²−λ−1. Its second exterior power has the reciprocal eigenvalues, hence characteristic polynomial λ³+λ²+λ−1. The determinant sequence obeys this last recurrence, and by the three initial values
    det A_j = −2 T(−j−3),
where standard bilateral Tribonacci is T(0)=0,T(1)=T(2)=1, T(k+3)=T(k+2)+T(k+1)+T(k). Indeed T(−3)=−1,T(−4)=0,T(−5)=2 and the reverse-index recurrence matches.

The established integer-zero theorem for this Tribonacci convention is T(k)=0 iff k∈{0,−1,−4,−17}; see [Bilu et al., On the p-adic zeros of the Tribonacci sequence, p.2](https://pure.mpg.de/pubman/item/item_3553272_7/component/file_3563064/2210.16959-1.pdf) and [Twisted rational zeros of linear recurrence sequences](https://doi.org/10.1112/jlms.70126). Therefore **exactly j=1 and j=14 are singular** for j≥0. Their rank is 1 (all entries nonnegative, not identically zero). Direct recurrence gives
    A1=[[1,2],[1,2]],
    A14=[[2209,5264],[2632,6272]]=(47,56)^t(47,112).
Consequently the full three-state map of a word is rank3 if no zeros, rank2 if one zero or all gaps between consecutive zeros avoid lengths1,14, and rank1 iff a gap of one of those two lengths occurs. Proof: leading/trailing M1 invertible; first M0 maps onto the two-dimensional slice; all subsequent gap maps are 2×2; the product becomes singular exactly if some one is singular. Products cannot vanish, since the image of v remains positive.

The length-14 separator also forces genuine integer compositeness of the Hamilton count. Just before its first zero, all state entries positive. After zero the slice (F,E,E) has F,E≥1, and A14 factors the output as (47F+112E)(47,56,56). The scalar ≥159 and suffix read of (47,56,56) ≥271, so both factors are >1. Thus prime H requires avoiding BOTH words 010 and 0 followed by fourteen 1's followed by 0. The connection to Tribonacci is an exact all-order rank-zero minor, not a coincidence of small constants or a finite determinant scan.

## 3. Exponential bound on prime upset charts

Count binary words avoiding these two patterns. Between consecutive zeros the run of 1's may have length j≥0 except 1 and14; exterior runs are arbitrary. Let
    G(z)=z/(1−z)−z²−z^15.
The ordinary generating function of the avoidance count A_N (length N) is
    Σ_{N≥0} A_N z^N = 1/(1−z) + z/[(1−z)²(1−G(z))].
First term counts all-one words, second initial/final runs and intervening allowed gaps. G has nonnegative coefficients, strictly increases 0→∞ on (0,1); unique solution θ to G(θ)=1 is simple. No other root lies on |z|=θ since equality in the triangle inequality forces the z^1 term to be positive real (also allowed lengths 1,3,4 have gcd1). Rational generating function has a unique simple dominant pole, so A_N=O(θ^−N), 1/θ≈1.7547208494. Hence
    Pr_uniform upset chart[H is prime] = O((1/(2θ))^N)=O(0.877361^N).
The weaker single-pattern growth root would be 1.7548776662 (λ³−2λ²+λ−1=0). We do not assert all nonreset words give prime heights.

## 4. Exact renewal-reward limit for log Hamilton height

Take an iid fair infinite bit stream and greedily cut it at the first occurrence of 010 after each preceding cut, discarding overlaps across the cut. Full blocks u 010 are iid. Define waiting length τ=|u|+3 and R=log H(u). The mean waiting length is 10: the automaton with matched suffix ∅,0,01 has remaining mean waits e∅=10, e0=8, e01=6 (solve the three first-step equations). Its tail is exponential since disjoint length-three blocks hit 010 with probability1/8. Also log5≤R≤log5+(τ−3)log3, by read growth. All reward moments finite.

At length N the multiplicative separator gives exactly log H(w_N)=Σ_{complete blocks}R_i+log H(incomplete tail). The last incomplete length is O(log N) almost surely by the exponential tail, a union bound and Borel–Cantelli; its log-height is therefore negligible compared with √N. Let
    α=E[R]/10,   σ²=Var(R−ατ)/10.
Then
    log H(w_N)/N → α almost surely,
    (log H(w_N)−Nα)/√N ⇒ Normal(0,σ²).
The first follows from iid strong laws for lengths and rewards. For the second apply the iid CLT to centered rewards R−ατ and the renewal count N/10+o_P(N); the random-index CLT follows from the maximal inequality on a vanishing relative window around N/10. The leftover length and log-height are o_P(√N). The variance is strictly positive because admissible first-hit blocks 010 and1010 have respectively (τ,R)=(3,log5),(4,log9); the ratios differ (5^4≠9³). Thus this is a genuine renewal-reward lognormal-scale limit for the uniform *minimum-triangle* family, separate from the fair random tournament Hamilton law.

### Certified enclosure of α

At cutoff T=26 enumerate all first-hit blocks τ≤T, carrying their dyadic weights 2^(T−τ). For no-hit words of length T, weight1, retain current h=log H(prefix). Monotonicity gives eventual reward ≥h−log5, since appending the first hitting block yields read 5 times its reward multiplier. Each extra bit increases log read by at most log3, so conditional expected reward is ≤h−log5+e_state log3. For each integer height F used in the hit contribution or H(prefix) in the tail, bucket it as 2^k(1+j/16)≤F<2^k(1+(j+1)/16), j=0,…,15. All bin comparisons are exact integers (values <5·3^26<2^53; multiplication by dyadic powers exact). The aggregate exponent weight K=515620958, mantissa bank
[4342718,6906806,11481458,2652101,11312386,2430541,3133477,1691194,4195486,2754207,3512682,2183449,1608123,3290602,3378373,2235261].
Hit weight 64269135, tail weight 2839729, weighted remaining wait 23169892; total weight 2^26. Lower numerator is K log2+Σ B_j log(1+j/16)−tailWeight log5; upper uses bin upper endpoints plus remainingWait log3. Divide by 10·2^26.

For rigorously directed rounding, for rational 1≤a/b≤2 use 16 terms of log(a/b)=2Σ_{i≥0}z^(2i+1)/(2i+1), z=(a−b)/(a+b), scale by 10^12, round each term down and bound the tail by 2z^33/[33(1−z²)]. Use log3=log2+log(3/2), log5=2log2+log(5/4). Exact lower and upper integer numerators (common denominator 671088640000000000000) are respectively 372091655162406259413 and 400678510894231114215. Thus
    0.554459773246… ≤ α ≤ 0.597057507775…
is certified up to outward rounding, particularly 0.55<α<0.60. No unverified floating-point probability claim is needed. This is a conservative enclosure; longer prefix enumeration or a sharper conditional tail estimate can narrow it.


Exact certificate replay (integer dyadic weights and rational logarithm bounds):
```js
const T=26,hit=Array(16).fill(0),tail=Array(16).fill(0);
let hk=0,tk=0,hr=0,hm=0,tm=0;
function bucket(x){
 let k=Math.floor(Math.log2(x));
 while(x<2**k)k--;while(x>=2**(k+1))k++;
 return[k,Math.floor((x/2**k-1)*16)];
}
function dfs(t,state,F,E,O){
 if(t===T){let[k,j]=bucket(F+2*E+2*O);tail[j]++;tk+=k;tm++;hr+=[10,8,6][state];return}
 if(state===2){let w=2**(T-t-1),[k,j]=bucket(F);hit[j]+=w;hk+=w*k;hm+=w}
 else dfs(t+1,1,F,E+O,E+O);
 dfs(t+1,state===1?2:0,F+2*E,O,E+F);
}
dfs(0,0,1,1,1);
const B=hit.map((x,i)=>x+tail[i]),K=hk+tk,Q=10n**12n;
function logI(a,b){
 a=BigInt(a);b=BigInt(b);let p=a-b,q=a+b,lo=0n;
 for(let i=0;i<16;i++){const k=BigInt(2*i+1);lo+=2n*Q*p**k/(k*q**k)}
 const tn=2n*Q*p**33n,td=33n*q**31n*(q*q-p*p);
 return[lo,lo+16n+(tn+td-1n)/td];
}
const addI=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const l2=logI(2,1),l3=addI(l2,logI(3,2)),l5=addI(addI(l2,l2),logI(5,4));
let lo=BigInt(K)*l2[0]-BigInt(tm)*l5[1],
hi=BigInt(K)*l2[1]-BigInt(tm)*l5[0]+BigInt(hr)*l3[1];
for(let j=0;j<16;j++){lo+=BigInt(B[j])*logI(16+j,16)[0];hi+=BigInt(B[j])*logI(17+j,16)[1]}
const den=10n*(1n<<BigInt(T))*Q;
if(lo!==372091655162406259413n||hi!==400678510894231114215n||
 100n*lo<=55n*den||100n*hi>=60n*den)throw Error("certificate");
```

## Three archive lenses and peer connection

- [S71f nesting obstruction and z=2,z=3 transfer](https://github.com/eliottcassidy2000/math/commit/628942df53e72d7ae15e5c37d1f383cb83555a6f): the previously established pack transfer now factors at literal rank-one separators.
- [S106b Tribonacci/base-six exploration](https://github.com/eliottcassidy2000/math/commit/b938cad20f475cc3992903bb49f27e1d1fa82df6): this time the negative-index Tribonacci zeros are actual minors of the word compiler, not numerology. Connect Shannon's exact real-base rounding decode without equating the two problems.
- [S650 long-edge pair-witness horizon](https://github.com/eliottcassidy2000/math/blob/182b49e355103beaaea41a462f34c791c6020ddf/07-reflections/heegner-prime-horizon-tournament-s650.md): the long-edge reversal is one all-hole chart in the class; interior triangles do not determine global Hamilton height.

Independent arithmetic_bridges verified the rank-one factors, full exterior recurrence and cited zero indexing, binary avoidance growth, multiplication, renewal CLT and divisibility bound. The result is exact structural and probabilistic progress on the Moon-minimal family, not a resolution of prime Chan–Pak heights or Heegner existence.
