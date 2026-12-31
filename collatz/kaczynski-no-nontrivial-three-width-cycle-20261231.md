# No nontrivial shortcut Collatz cycle has max/min ≤3

A consequence of the wide-band rotation argument, now with a complete cycle exclusion using a standard linear-form bound and a tiny exact finite bank. This is NOT a proof of Collatz or an exclusion of wider cycles.

Let x_0=m<x_1<…<x_{h−1}=M be the distinct elements of a positive periodic orbit of the shortcut T. Suppose M≤3m. Let j be the odd count, l=h−j the even count; both positive. Every even element x≥2m since T(x)=x/2≥m. Every odd element x<2m since T(x)=(3x+1)/2≤3m. Thus exactly the first j sorted elements are odd. The images of even elements are all ≤M/2≤3m/2, strictly less than every odd image ≥(3m+1)/2. Within each color the map is increasing. Since it permutes the cycle, T(x_i)=x_{i+l mod h}. Transitivity of the actual cycle forces gcd(h,l)=1.

Let g_i=x_{i+1}−x_i for i=0,…,h−2. On the cyclic index set add the seam i=h−1; the two seams j−1 and h−1 occur consecutively in the order of addition by l, since j−1+l=h−1. Start at i=l−1 (the successor of h−1) and follow the index rotation until j−1. Every one of the h−2 intervening gap transitions stays in a single parity block, so g_{j−1}=3^{j−1}g_{l−1}/2^{h−2}. Hence 2^{h−2}|g_{l−1}. This includes h=2, where both gaps are the same and the factor is 1. On the other hand g_{l−1}=T(m)−T(M)=(3m+1−M)/2≤(m+1)/2 (since M≥2m). We deduce
  m ≥ 2^{h−1}−1 ≥2^{h−2}.

The product around the cycle gives 1+Λ=2^h/3^j=∏_{odd x}(1+1/(3x)). In particular Λ>0 and Λ≤exp(j/(3m))−1≤2j/(3m)<3h/2^h for h≥2. The middle inequality uses j/(3m)≤1, readily from the exponential lower bound on m. This reduces the whole finite-cycle obstruction to a two-log near coincidence.

For explicit upper h use Matveev in the real-field form of Bugeaud–Mignotte–Siksek, [Theorem 9.4, page 989](https://annals.math.princeton.edu/wp-content/uploads/annals-v163-n3-p05.pdf#page=21). Set α1=2, α2=3, exponents h,−j, field Q, B=h. The constant 1.4·30^5·2^4.5·log2·log3 <10^9. So log Λ>−10^9(1+log h). Comparing with log Λ<log(3h)−h log2 gives h<10^12 (at h=10^12 inequality fails, and derivative of h log2−log(3h)−10^9(1+log h) is positive thereafter).

An exact convergent p/q of log3/log2 is 8573543875303/5409303924479. To certify it without floating logs, compute the common CF prefix from rational intervals for both logs using 200 terms of the atanh series 2Σ t^{2k+1}/(2k+1), t=1/3 for log2 and t=1/2 for log3; floor each scaled by 10^80 and add 201 units for the upper interval. Both intervals give the same prefix:
1,1,1,2,2,3,1,5,2,23,2,2,1,1,55,1,4,3,1,1,15,1,9,2,5,7.
Since q>2·10^12, j<h<10^12, j p/q cannot be integral, and j|log3/log2−p/q|<1/(2q). Thus
  h log2−j log3 > (log2)/(2q)>1/(4q).
But for h≥60, log(1+Λ)<Λ<3h/2^h≤180/2^60<1/(4q). Hence h<60.

Exact finite arithmetic 2≤h<60, 1≤j<h, 2^h>3^j, and 2^h(2^h−3^j)<3h·3^j leaves exactly (h,j)=(2,1),(5,3),(8,5). At the latter two, the sharper product bound using m≥2^{h−1}−1 fails: (1+1/(3m_min))^j<2^h/3^j, by integer cross multiplication. At (2,1), m is the odd element and M=T(m) even; T(M)=m gives 3m+1=4m, m=1. Hence the only cycle in a band of multiplicative width at most 3 is {1,2}. ∎

## Exact finite replay
```js
const S=10n**80n;function logBounds(b){let s=0n;for(let k=0;k<200;k++)s+=2n*S/(BigInt(2*k+1)*BigInt(b)**BigInt(2*k+1));return [s,s+201n]}
let [l2,u2]=logBounds(3),[l3,u3]=logBounds(2);
let a=l3,b=u2,c=u3,d=l2,pm=0n,p=1n,qm=1n,q=0n;
while(q<=2n*10n**12n){let k=a/b;if(k!==c/d)throw Error("ambiguous");
[p,pm]=[k*p+pm,p];[q,qm]=[k*q+qm,q];[a,b,c,d]=[d,c-k*d,b,a-k*b]}
if(p!==8573543875303n||q!==5409303924479n)throw Error("convergent");
let keep=[];for(let h=2;h<60;h++)for(let j=1;j<h;j++){let a=2n**BigInt(h),b=3n**BigInt(j);if(a>b&&a*(a-b)<3n*BigInt(h)*b){let m=2n**BigInt(h-1)-1n;
let ok=(3n*m+1n)**BigInt(j)*b >= (3n*m)**BigInt(j)*a;keep.push([h,j,ok])}}
console.log(keep); // [[2,1,true],[5,3,false],[8,5,false]]
```

Consequently *every forward orbit starting and remaining entirely within a fixed finite band (R,3R], R≥1, is impossible*, since repetition would force a cycle fitting max/min≤3 and the band excludes 1. This does not provide a uniform time bound at c=3 (arbitrarily long finite bands were constructed), or exclude escape with arbitrarily late reentry.

Archive bridges: [first-defect metric](https://app.slack.com/archives/C0CR5PHT4LR/p1798691986671099), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [Pell arithmetic in Tribonacci](https://github.com/eliottcassidy2000/math/commit/32b4c109a71562ba5247d0a556dc8429f7a4e54f). The exact sorted cycle permutation is genuinely stronger than a generic trajectory's approximate log-circle.
