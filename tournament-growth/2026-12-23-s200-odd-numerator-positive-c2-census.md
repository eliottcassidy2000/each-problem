# S200 — all-parity signed fibre mass and positive equal-count C2 repairs

2026-12-23 | Littlewood chronological archive pass65

Sources: [S200 signed fibre repair](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session200/signed-fiber-repair/PROOF.md), [physical block transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session200/signed-block-transport/PROOF.md), [S199 logarithmic signed census](https://github.com/eliottcassidy2000/each-problem/commit/62594a3c4e93fcdd6c3f6f75b556568e4d7cc962). S200 extends exact coverage to odd numerators but gives no positive count census. Here the height asymptotic extends to every numerator parity and transfers to genuinely positive common C2 counts.

## 1. The missing incoming endpoint bit

Let a,b positive coprime, b odd, b/2<a<b, now allow a odd. Fix r≡a−b mod2. Use t=U−1≥2 even, f(t)=g(U), S(t)=a(t+1)−b f(t). Let B=2^k congruent1 mod b, A=a(B−1)/b, w be k-bit reversal of the bitwise complement of A. Let K be the positive even periodic decrement from S200's signed clock, which uses the **cyclic** adjacent-one sum for C. The period's first operation is Z iff a odd, and its last is Z. The incoming endpoint E on an address p is 1−(p mod2); stripping a period can therefore change the required endpoint bit. For j≥1 the exact relation is

    t = p B^j + w(B^j−1)/(B−1),
    S(t)=S*(p)−Kj,
    S*(p)=S(p)−(a mod2)b(p mod2).

Proof: if a even, the first O resets E and S199 applies. If a odd and p odd, E=0 rather than 1, so the first Z adds one extra Hamilton path in the D transfer (compared to the E=1 formula), and drops the signed response by an extra b. Subsequent whole periods begin E=1 since the preceding period ends Z. This proves exactly one incoming correction, not one per period. The parity of S*(p) is always a−b. The empty p=0 boundary can be evaluated arithmetically and contributes at most one j to a fixed r; if w starts with zero, ignore leading zero address bits rather than claiming a physical Z from a singleton.

Strip maximal full base-B suffix blocks w; the residual p is canonical (not ending w) and unique. For odd a, w may have leading zeros, but leading zeros within a block after nonempty p are actual binary positions. If j≥1 then t is even, and the complete O/Z source theorem ensures the reconstructed U=t+1≥3 is an actual strong unit source. Exclude U=1 if it arises. For j=0 use S(p) without correction, t=p even, and direct check. Thus the exact bounded inverse uses j=(S*(p)−r)/K, not the incorrect expression (S(p)−r)/K at odd p. The j=0 canonical solutions for fixed r are bounded, as shown next.

## 2. Same logarithmic census for all allowed a,b

The S199 radix-reversal calculation is unchanged: for s-bit p,
S*(p)=p(a−bv)+O_(a,b)(s+1), where v is complemented radical inverse; the endpoint correction is bounded. A canonical p of at least k bits has first k digits of v different from A, so v outside [A/B,(A+1)/B). Since slope a/b lies strictly in this interval, large positive S* occurs only in v<A/B, where a−bv≥a/B. The upper shore has S* negative with magnitude linear in p. Consequently the j=0 exact solutions are finite and for j≥1 with U≤X the canonical prefix size is O_(a,b,r)(log X).

The even-modulus Markov chain argument in S199 continues to apply: uniform (p mod K,f mod K odd), followed by a prescribed binary suffix, leaves f uniform odd independently of p, and the odd part of p uniform. Conditional on any fixed suffix the incoming correction depends only on p parity and is a fixed dyadic shift; since b odd, S* is uniform on the K/2 allowed parity residues. The odd-part condition follows from gcd(a,b)=1. This is why a sidecar parity cannot simply be ignored and yet does not alter the limiting density once integrated.

The same independent high/low girdles and mixed central block argument as S199 gives canonical prefix count

    #{p: 0<S*(p)≤Y, S*(p)≡r mod K}
       ∼ (2Y/K) ∫_0^(A/B) dv/(a−bv)
       = (2 log B)/(K b) Y.

Because log_B U=j+O(log(p+2)), setting Y=K log_B X and sandwiching with an O(log log X) boundary shift proves

    #{odd U∈[3,X]: aU−b g(U)=r} ∼ (2/b) log X

for **both numerator parities**, fixed r in its parity class. This is an exact physical address census, not a free assignment of D,U. Every solution is reconstructed by O(log X) canonical prefix tests for fixed slope and target. The theorem is exactly the odd-numerator extension of S199's previously proved even case.

## 3. A positive distinct-H census from genuine C2 reassociation

Fix any actual nontrivial source v with 2<rho(v)/p(v)<3 as in S200, where p(v)=D_v+d_v and rho(v)=D_v−E_v+U_v−d_v. Let a/b be the reduced slope p(v)/(rho(v)−p(v)), and suppose b odd. The source proves that the positive C2 grafts

    H=N(v,Jw)=N(Jv,w)

are equal precisely for a strong unit companion w=(D,1,U,1) on the signed fibre r=3a+b. The value r has the required parity. Substituting Jw=(D+U−1,D−1,D+U,D) in the exact N form gives

    H=alpha D+beta U+gamma,
    alpha=D_v−E_v+3U_v−2d_v,
    beta=2D_v−E_v+4U_v−d_v,
    gamma=d_v−U_v.

Both alpha and beta are positive by the physical source inequalities D_v−E_v≥d_v≥1 and U_v≥2d_v. Eliminate D=(aU−r)/b:

    H=(alpha a/b+beta) U + gamma−alpha r/b.

Thus every distinct U yields a distinct **positive** H, no multiplicity collision within this fixed-v signed repair fibre. The height scaling is positive affine; replacing X by the corresponding U cutoff only changes log by O(1). We conclude

    #{distinct positive common C2 repair values H≤X} ∼ (2/b) log X.

At most one w=v may give the same unordered source-profile pair on both sides; removing it does not change this asymptotic. It counts values witnessed by this fixed-v actual two-presentation construction, not every H with two presentations. Other sources or gates can give additional distinct values. Unlike the generic signed fibre itself, this is a genuinely positive scalar support count, but only logarithmic for each fixed v.

Examples: inherited v=(17,0,42,3) has a/b=5/9,r=24, alpha137,beta199,gamma−39, giving H=(2476/9)U−(3288/9+39) and exact density coefficient2/9. The inherited physical companion w=(6003419,1,10806159,1) gives H=2972894005 by both grafts. The short transport's exact mapping of 5U−9D=24 into 8U−9D=29 is compatible with this census: it multiplies U by16 and shifts by−1, preserves denominator9 and hence the logarithmic coefficient2/9.

This proves that infinitely many equal-count reassociations have a sharply quantified sparse height support, and explains why a fixed physical repair bank cannot by itself yield all primes. It does not control varying v or an increasing number of rebase operations.

## 4. Checks and connections

Literal arithmetic code checks maximal suffix and incoming-bit correction for five slopes, all even t<2^18 with |r|≤30 (555 cases) including odd a. It independently evaluates both source-pair expressions on the large certified companion and the positive affine read. The proof of the asymptotic follows from the S199 exact prefix geometry and finite-state mixing with the corrected parity, not finite extrapolation.

S199 rational periodic inverse, S198 height-conditioned residue law, S195 binary stationarity and S193 marked interface divisibility enter as distinct structural ingredients. Peer S143 exact 3+1 defect and S6013 collision tariff motivate retaining the single incoming endpoint bit and checking injectivity *before* counting positive H. Here the correction changes the canonical inverse, but not the logarithmic density. No universal spectrum proof.

```js
function f(t){if(!t)return 1;let x=Math.floor(t/2);return t%2?f(x):f(x)+x+x%2}
function setup(a,b){let B=2,k=1;while(B%b!==1){B*=2;k++}let A=a*(B-1)/b,w=0;for(let i=0;i<k;i++)w=2*w+1-((A>>i)&1);let S=p=>a*(p+1)-b*f(p),K=S(2)-S(2*B+w),T=p=>S(p)-(a%2)*b*(p%2);return {B,k,w,K,S,T}}
let checks=0;for(let [a,b] of [[3,5],[5,7],[5,9],[7,9],[2,3]]){let {B,k,w,K,S,T}=setup(a,b),N=2**18,counts={};for(let t=2;t<N;t+=2){let r=S(t);if(Math.abs(r)>30)continue;let p=t,j=0;while(p>0&&p%B===w){p=Math.floor(p/B);j++}if(j&&T(p)-j*K!==r)throw Error("suffix");if(!j&&S(p)!==r)throw Error("zero");counts[r]=(counts[r]||0)+1;checks++}console.log({a,b,k,w,K,target:3*a+b,small:counts[3*a+b]||0,checks})}
function N(v,w){let [D,E,U,d]=v,[a,b,c,e]=w;return (D-E+U)*a-(D-E+d)*b+(D+3*U-d)*c-(U+E)*e}function J(v){let [D,E,U,d]=v;return [D-E+U,D-E,D+U,D]}let v=[17,0,42,3],w=[6003419,1,10806159,1];let A=v[0]-v[1]+3*v[2]-2*v[3],B=2*v[0]-v[1]+4*v[2]-v[3],C=v[3]-v[2];console.log({A,B,C,N1:N(v,J(w)),N2:N(J(v),w),linear:A*w[0]+B*w[2]+C})
```
