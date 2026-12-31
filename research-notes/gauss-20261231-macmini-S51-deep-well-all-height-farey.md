# Deep-well ladder at every height; exact correction of S51 lift labels

[Source session](https://github.com/eliottcassidy2000/math/commit/b83ccc378d021e21b3ff0d65a69d727a381db661) records the high-half ladder at n=13, but attributes it to k=1. The source cross-check itself reports M=1/12 for r=12,k=1, contradicting that attribution. The numerical ladder is right; its surviving lift labels are k=r, not k=1. We prove the complete high-half all-height formula rather than repeating the finite profile sweep.

For a finite set V of positive integers define M(V)=max_t min_{v in V}||vt||. Let n>=5 be an odd prime, (n+1)/2<=r<=n-1, k>=1, W=([1,n-1] minus {r}) union {r+nk}. Then
M(W)=1/r if r does not divide k; otherwise, writing k=rj,
M(W)=(1+nj)/(n(1+rj)).
The exact minimum over all k is (n+1)/(n(r+1)), attained uniquely at k=r. Over the high-half range of r the minimum is (n+1)/n^2, uniquely r=k=n-1. For n=13 this is 14/169, attained at ([1,11] union {168}), NOT ([1,11] union {25}), whose value is 1/12. The old ladder 7/52,14/117,7/65,14/143,7/78,14/169 is retained.

## Farey proof
A more general high-hole theorem holds for any n>=5 and ceiling r>=ceil((n+1)/2) with r<n. Keep the core C=[1,n-1] minus {r}. Set q_* = min{q: n-r<=q<=r-1, gcd(q,r)=1}; the set contains r-1. For any extra w>n-1, if r does not divide w then M(C union {w})=1/r by t=1/r and the AP [1,r-1] upper bound. Indeed no other core speed is a multiple of r. If r divides w and w>r q_*, then M=w/[r(w+q_*)].

To see why, work in a Farey interval (A/b,C/d) of order r-1. Here bC-dA=1 and b+d>=r. Heights of runners b,d bound the clearance by min(bt-A,C-dt), with maximum 1/(b+d). At a Farey endpoint the clearance vanishes. Therefore any time of clearance >1/(r+1) lies in an interval having b+d=r, with mediant a/r. On its left side, t=a/r-delta, a b=1 mod r, and the inequality bt-A>1/(r+1) forces delta<1/[r(r+1)b]. Define Q=b+r if b+r<=n-1 and Q=b otherwise. This belongs to the core, has the same residue aQ=1 mod r, and Q>=q_*. Also Q<= (r+1)b, so Qdelta<1/r. Its distance to the relevant integer is 1/r-Qdelta, positive and at most 1/r<1/2. Since w is a multiple of r, the w runner has distance <=w delta. Thus the clearance is at most min(w delta,1/r-Qdelta)<=w/[r(w+Q)]<=w/[r(w+q_*)]. On the right side, reflect the time, or use d with ad=-1 mod r and the same argument. The candidate exceeds 1/(r+1) by w>r q_*, so no other Farey cells can beat it.

For attainment take a in [1,r-1] with a q_*=1 mod r and t=a/r-1/[r(w+q_*)]. No core speed having positive residue 1 is larger than q_*: q_* is in the middle range and q_*+r>n-1. All such runners have distance at least 1/r-q_*delta. For any other residue, the decreasing distance toward the integer below starts at >=2/r, falls by <1/r because v<w+q_*, and the opposite distance only increases. Consequently every core runner meets the candidate clearance, and w meets it exactly because w delta=w/[r(w+q_*)]<1/2. This establishes the exact result without assuming the maximizer was at the principal a=1 Farey peak.

For prime n, q_*=n-r since gcd(n-r,r)=1. Divisibility r|w iff r|k. In the divisible lane w=r(1+nj)>r(n-r); substitution proves the displayed formula. It increases strictly with j since n>r. The source sieve exposure is exactly the same divisibility split: r itself is missing unless r|k; all other moduli 2..n-1 remain covered by their named own speed. For n=13,k<=12 every r>=7 has exactly one survivor k=r. Source S51's k=1 tag is incompatible with its own sieve definition, not evidence of a new unknown phenomenon.

## Replay
Exact candidate sweep (all pair sums include every possible exchange of ascending and descending closest-distance slopes; single-speed peaks included by a=b) and explicit witnesses:

```js
function gcd(a,b){return b?gcd(b,a%b):a}
function pred(n,r,k){let w=r+n*k;if(k%r)return [1,r,1,r];let q=n-r,a=1;while((a*q)%r!==1)a++;let D=r*(w+q),P=a*(w+q)-1;return [w,D,P,D]}
function at(V,p,q){let m=q;for(let w of V){let x=p*w%q;m=Math.min(m,x,q-x)}return m}
function exact(V){let A=0,B=1;let den=new Set();for(let a of V)for(let b of V)den.add(a+b);for(let q of den)for(let p=1;2*p<=q;p++){let m=at(V,p,q);if(m*B>A*q){A=m;B=q}}return[A,B]}
let checks=0,witnesses=0;for(let n of [5,7,11,13,17,19,23,29,31])for(let r=(n+1)/2;r<n;r++)for(let k=1;k<=2*r;k++){let V=Array.from({length:n-1},(_,i)=>i+1).filter(i=>i!==r).concat(r+n*k);let [a,b,p,q]=pred(n,r,k);if(at(V,p,q)*b!==a*q)throw Error([n,r,k,a,b,p,q]);witnesses++;if(n<=13){let [c,d]=exact(V);if(a*d!==b*c)throw Error([n,r,k,a,b,c,d]);checks++}}
console.log({checks,witnesses})
```

238 full height maxima, 2356 exact witnesses. No unrestricted runner proof. Lower-hole lifts are not covered by the Farey high-hole theorem.

Archive lenses: [marked Bézout height and nondiagonal gluing](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a) keeps the actual inverse a of the binding q; [cellwise Farey recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d) provides the two-endpoint cell chart; [gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) distinguishes modular sieve exposure from the actual optimal value. Littlewood's [Pell escape law](https://github.com/eliottcassidy2000/proven-conjectures/commit/5cddace6ef817d86d4a19b9a76040445165d4522) uses the same exact adjacent bracket rather than a global approximation. The present case has one rational mediant per allowed cell, not a quadratic irrational limit.
